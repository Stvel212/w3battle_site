// Read-only inspection. Never execute or rewrite code from a .w3x archive.
using System;
using System.IO;
using System.IO.Compression;
using System.Text;
public static class HostMapInspection {
    static readonly uint[] Table = MakeTable();
    static uint[] MakeTable() {
        uint[] t=new uint[0x500]; uint seed=0x100001;
        for(int i=0;i<256;i++) for(int n=0;n<5;n++) { seed=(seed*125+3)%0x2aaaab; uint a=(seed&0xffff)<<16; seed=(seed*125+3)%0x2aaaab; t[i+n*256]=a|(seed&0xffff); }
        return t;
    }
    static uint Hash(string s,int kind) {
        uint a=0x7fed7fed,b=0xeeeeeeee;
        unchecked { foreach(byte c in Encoding.ASCII.GetBytes(s.ToUpperInvariant())) {a=Table[kind*256+c]^(a+b);b=c+a+b+(b<<5)+3;} }
        return a;
    }
    static byte[] Decrypt(byte[] data,uint key) {
        byte[] o=(byte[])data.Clone();uint b=0xeeeeeeee;
        unchecked { for(int i=0;i+4<=data.Length;i+=4) {b+=Table[0x400+(key&255)];uint c=BitConverter.ToUInt32(data,i)^(key+b);key=((~key<<21)+0x11111111)|(key>>11);b=c+b+(b<<5)+3;Array.Copy(BitConverter.GetBytes(c),0,o,i,4);} }
        return o;
    }
    static byte[] Slice(byte[] b,long at,int count) {
        if(at<0 || count<0 || at>b.Length-count) throw new InvalidDataException("Map archive is truncated.");
        byte[] o=new byte[count];Array.Copy(b,at,o,0,count);return o;
    }
    static byte[] Unpack(byte[] b,int size) {
        if(b.Length==size) return b;
        if(b.Length<3 || b[0]!=2) throw new InvalidDataException("Unsupported map compression.");
        // MPQ zlib: DeflateStream on .NET Framework takes raw DEFLATE, without zlib's header/checksum.
        using(var input=new MemoryStream(b,3,b.Length-3)) using(var unzip=new DeflateStream(input,CompressionMode.Decompress)) using(var output=new MemoryStream()) {
            byte[] buf=new byte[4096];int n;
            while((n=unzip.Read(buf,0,buf.Length))>0) {if(output.Length+n>size) throw new InvalidDataException("Oversized map metadata.");output.Write(buf,0,n);}
            if(output.Length!=size) throw new InvalidDataException("Incomplete map metadata.");return output.ToArray();
        }
    }
    static byte[] ReadW3i(byte[] b) {
        int start=-1;
        for(int i=0;i<=b.Length-32;i+=512) if(b[i]==77 && b[i+1]==80 && b[i+2]==81 && b[i+3]==26) {start=i;break;}
        if(start<0) throw new InvalidDataException("No MPQ archive.");
        int version=BitConverter.ToUInt16(b,start+12),shift=BitConverter.ToUInt16(b,start+14);
        if(version>1 || shift>8) throw new InvalidDataException("Unsupported MPQ header.");
        uint hn=BitConverter.ToUInt32(b,start+24),bn=BitConverter.ToUInt32(b,start+28);
        if(hn==0 || hn>262144 || bn>262144) throw new InvalidDataException("Invalid MPQ tables.");
        byte[] ht=Decrypt(Slice(b,(long)start+BitConverter.ToUInt32(b,start+16),checked((int)hn*16)),Hash("(hash table)",3));
        byte[] bt=Decrypt(Slice(b,(long)start+BitConverter.ToUInt32(b,start+20),checked((int)bn*16)),Hash("(block table)",3));
        uint pos=Hash("war3map.w3i",0)%hn,a=Hash("war3map.w3i",1),h=Hash("war3map.w3i",2),index=uint.MaxValue;
        for(uint k=0;k<hn;k++,pos=(pos+1)%hn) {int p=(int)pos*16;uint bi=BitConverter.ToUInt32(ht,p+12);if(bi==uint.MaxValue)break;if(BitConverter.ToUInt32(ht,p)==a && BitConverter.ToUInt32(ht,p+4)==h && bi<bn){index=bi;break;}}
        if(index==uint.MaxValue) throw new InvalidDataException("No war3map.w3i.");
        int at=(int)index*16;uint offset=BitConverter.ToUInt32(bt,at),packed=BitConverter.ToUInt32(bt,at+4),size=BitConverter.ToUInt32(bt,at+8),flags=BitConverter.ToUInt32(bt,at+12);
        if(size<32 || size>1048576 || packed>2097152) throw new InvalidDataException("Invalid map metadata size.");
        byte[] data=Slice(b,(long)start+offset,(int)packed);uint key=Hash("war3map.w3i",3);
        if((flags&0x20000)!=0) unchecked {key=(key+offset)^size;}
        bool enc=(flags&0x10000)!=0;
        if((flags&0x1000000)!=0) return (flags&0x200)!=0?Unpack(enc?Decrypt(data,key):data,(int)size):(enc?Decrypt(data,key):data);
        if((flags&0x300)==0) return enc?Decrypt(data,key):data;
        if((flags&0x100)!=0) throw new InvalidDataException("Unsupported PKWARE map metadata.");
        int sector=512<<shift,ns=((int)size+sector-1)/sector;
        byte[] offsets=Slice(data,0,(ns+1)*4);if(enc) offsets=Decrypt(offsets,unchecked(key-1));
        using(var output=new MemoryStream()) { for(int i=0;i<ns;i++) {uint x=BitConverter.ToUInt32(offsets,i*4),y=BitConverter.ToUInt32(offsets,(i+1)*4);if(y<x)throw new InvalidDataException("Invalid sector.");byte[] s=Slice(data,x,checked((int)(y-x)));if(enc)s=Decrypt(s,unchecked(key+(uint)i));s=Unpack(s,Math.Min(sector,(int)size-i*sector));output.Write(s,0,s.Length);}return output.ToArray(); }
    }
    static string Z(byte[] b,ref int p) {int begin=p;while(p<b.Length && b[p]!=0 && p-begin<4096)p++;if(p>=b.Length || p-begin>=4096)throw new InvalidDataException("Invalid metadata text.");string s=Encoding.UTF8.GetString(b,begin,p-begin);p++;return s;}
    static int I(byte[] b,ref int p) {if(p<0 || p>b.Length-4)throw new InvalidDataException();int n=BitConverter.ToInt32(b,p);p+=4;return n;}
    public static string Inspect(string path) {
        var info=new FileInfo(path);if(info.Length<512 || info.Length>536870912)throw new InvalidDataException("Invalid map size.");
        byte[] b=File.ReadAllBytes(path);if(Encoding.ASCII.GetString(b,0,4)!="HM3W")throw new InvalidDataException("No Warcraft map header.");
        int p=8;string title=Z(b,ref p);if(p>512)throw new InvalidDataException("Map title exceeds the bot header window.");string clean=System.Text.RegularExpressions.Regex.Replace(title,@"\|[cC][0-9a-fA-F]{8}|\|[rR]","").Trim();
        // Exactly the map families recognized by verified bot1-20261124.1, not every future map.
        if(!System.Text.RegularExpressions.Regex.IsMatch(clean,@"^Survival Chaos Reborn (?:1\.59b(?:_fix[0-9]{1,3})?|1\.59c) Ranked$",System.Text.RegularExpressions.RegexOptions.IgnoreCase))throw new InvalidDataException("Map title is not supported by this bot build.");
        byte[] d=ReadW3i(b);int format=BitConverter.ToInt32(d,0);if(format<28 || format>33)throw new InvalidDataException("Unsupported map metadata format.");
        p=28;for(int i=0;i<4;i++)Z(d,ref p);p+=32+16+8;int flags=I(d,ref p);if((flags&0x20)!=0)throw new InvalidDataException("Fixed Player Settings must be disabled by the map author.");
        bool found=false;
        for(int begin=p;begin<Math.Min(d.Length-4,65536) && !found;begin++) {
            if(BitConverter.ToInt32(d,begin)!=17)continue;
            try {int q=begin+4;for(int i=0;i<17;i++) {int num=I(d,ref q),type=I(d,ref q);I(d,ref q);I(d,ref q);string name=Z(d,ref q);q+=format>=31?24:16;if(num!=i || type!=(i<4 || i==16?1:2) || (i==16 && name!="HostBot"))throw new InvalidDataException();}
                if(I(d,ref q)!=5)continue;int[] masks={0x1111,0x2222,0x4444,0x8888,0x10000};for(int i=0;i<5;i++){I(d,ref q);if(I(d,ref q)!=masks[i])throw new InvalidDataException();Z(d,ref q);}found=true;
            } catch(InvalidDataException) {} catch(ArgumentException) {}
        }
        if(!found)throw new InvalidDataException("Expected four players, twelve computers, and HostBot in slot 17.");
        return clean;
    }
}
