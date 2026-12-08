(function(){
function ci(r,cx,cy,q,c){for(var dy=-q;dy<=q;dy++)for(var dx=-q;dx<=q;dx++)if(dx*dx+dy*dy<=q*q+q*0.6)r(cx+dx,cy+dy,1,1,c)}
function ln(r,x0,y0,x1,y1,c){var n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(var i=0;i<=n;i++)r(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),1,1,c)}
function bx(r,x,y,w,h,c,hi,lo,ol){r(x,y,w,h,ol||'#24140a');r(x+1,y+1,w-2,h-2,c);if(hi)r(x+1,y+1,w-2,1,hi);if(lo){r(x+1,y+h-2,w-2,1,lo);r(x+w-2,y+1,1,h-2,lo)}}
function ol(fn,r,x,y,d,a,b){[[-1,0],[1,0],[0,-1],[0,1]].forEach(function(o){fn(r,x+o[0],y+o[1],d,a,b)})}
function wave(r,t,y0,h,cA,cB,cF,x0,w){for(var k=0;k<h;k+=6)r(x0,y0+k,w,6,k<h/3?cA:cB);for(var yy=y0+4;yy<y0+h;yy+=9)for(var x=x0-20;x<x0+w;x+=24){var xx=x+((t*3+yy*2)%24);r(xx,yy,8,1,cF);r(xx+2,yy-1,4,1,cF)}}
function glow(r,x,y,n,s,c){for(var k=n;k>0;k--)ci(r,x,y,k*s,'rgba('+(c||'255,'+(110+k*6)+',40')+',.05)')}
function flame(r,x,y,t,i,s){var h=(9+((t+i)%3)*2)*s;r(x-4*s,y-2,8*s,3,'#3a2010');r(x-3*s,y-h,6*s,h,'#e8501a');r(x-2*s,y-h-3*s,4*s,h,'#f58a1a');r(x-s,y-h+3*s,2*s,h-3*s,'#ffe060');r(x,y-h+6*s,s,h-6*s,'#fff7c0')}
function star(r,t,c,W,H,keep){for(var i=0;i<70;i++)if((t+i)%6<4){var x=(i*37+11)%W,y=(i*53+7)%H;if(keep(x,y))r(x,y,1,1,c)}}
function gull(r,x,y,t){var f=t%2;r(x,y,3,1,'#fff');r(x-3,y-f,3,1,'#fff');r(x+3,y-f,3,1,'#fff');r(x+1,y+1,1,1,'#bbb')}
function cloud(r,x,y,c){r(x+4,y,14,3,c);r(x,y+3,26,4,c);r(x+6,y+7,16,2,'#c4dff0')}
function sideKeep(x,y){return x<80||x>=240||y<12}
function sky5(r,x0,w){var c=['#4aa8e0','#6bbcee','#8fd0f4','#b4e2f8','#d6f0fb'];for(var k=0;k<5;k++)r(x0,12+k*14,w,14,c[k])}
function night(r,x0,w,a,b){for(var k=0;k<6;k++)r(x0,k*30,w,30,k<3?a:b)}
function shipP(r,x,y,t,p){var b=(t%4<2)?0:1;y+=b;
for(var i=0;i<60;i++){var cv=(i-30)/30,top=y+Math.round(cv*cv*7),bot=y+12-Math.round(Math.pow(Math.abs(cv),2.2)*9);for(var yy=top;yy<=bot;yy++){var k=yy-top;r(x+i,yy,1,1,k==0?p.rim:k<3?p.h1:k<6?p.h2:k<9?p.h3:p.h4)}r(x+i,top-1,1,1,p.ol);r(x+i,bot+1,1,1,p.ol)}
for(var j=0;j<8;j++){var sx=x+5+j*7,sy=y+4+Math.round(Math.pow((5+j*7-30)/30,2)*7);ci(r,sx,sy,3,p.ol);ci(r,sx,sy,2,j%2?p.s1:p.s2);r(sx,sy,1,1,'#fff')}
if(p.dragon){for(var k=0;k<16;k++){var px=x+58+Math.round(k*0.7),py=y+1-Math.round(k*1.1);r(px,py,4,4,p.ol);r(px+1,py+1,2,2,p.h2)}r(x+68,y-20,9,6,p.ol);r(x+69,y-19,7,4,p.h1);r(x+75,y-17,5,3,p.ol);r(x+76,y-16,3,1,p.h1);r(x+71,y-18,2,2,'#fff');r(x+72,y-18,1,1,'#000');r(x+70,y-22,2,3,p.ol);r(x+74,y-23,2,4,p.ol);for(var k=0;k<10;k++){r(x-2-Math.round(k*0.5),y-1-k,3,3,p.ol);r(x-1-Math.round(k*0.5),y-k,1,1,p.h1)}}
r(x+28,y-44,3,52,p.ol);r(x+29,y-44,1,52,p.rim);r(x+10,y-42,40,3,p.ol);r(x+11,y-41,38,1,p.rim);
for(var j=0;j<28;j++){var off=Math.round(Math.sin(j/28*Math.PI)*3)+((t%4<2)?0:1);for(var i=0;i<34;i++){var sxp=x+12+i+off,syp=y-38+j,st=((i>>2)%2);r(sxp,syp,1,1,i>26?(st?p.a2:p.b2):(st?p.a1:p.b1))}}
r(x+12,y-10,36,1,'#9a8a6a');ln(r,x+10,y-41,x-4,y+2,'#c9b890');ln(r,x+50,y-41,x+62,y-2,'#c9b890');ln(r,x+30,y-44,x+62,y-2,'#c9b890');
for(var o=0;o<6;o++){var ox=x+8+o*9;r(ox,y+8,1,1,p.ol);ln(r,ox,y+9,ox-3+((t+o)%2)*2,y+16,p.rim)}}
var VP={rim:'#a8703a',h1:'#7a4a22',h2:'#6b3d1a',h3:'#5a3016',h4:'#3a2010',ol:'#24140a',s1:'#c0392b',s2:'#e8b830',a1:'#f4efe4',b1:'#d0382a',a2:'#c8c0b0',b2:'#9a2a20',dragon:1};
function bis(r,x,y,c){r(x+6,y+6,26,12,c);r(x+8,y+1,12,6,c);r(x,y+8,10,10,c);r(x-1,y+6,3,2,c);r(x+1,y+17,6,4,c);r(x+8,y+18,4,12,c);r(x+14,y+18,4,10,c);r(x+24,y+18,4,12,c);r(x+29,y+18,4,10,c);r(x+32,y+8,2,10,c)}
function bison(r,x,y){ol(bis,r,x,y,'#120a06');bis(r,x,y,'#b4562a');r(x+6,y+13,26,5,'#8a3e22');r(x+8,y+1,12,2,'#c8683a');r(x+1,y+17,6,4,'#6a2e18');r(x+3,y+10,2,2,'#f4e4c0');r(x+4,y+11,1,1,'#000');r(x-2,y+5,2,2,'#f0e0c0');r(x+10,y+9,10,1,'#c8683a')}
function hnd(r,x,y){ci(r,x+6,y+8,11,'rgba(200,110,60,.55)');ci(r,x+6,y+8,8,'rgba(210,130,70,.7)');var c='#2b2024';r(x+1,y+7,10,9,c);r(x+1,y,2,8,c);r(x+4,y-3,2,10,c);r(x+7,y-3,2,10,c);r(x+10,y,2,8,c);r(x-3,y+8,4,2,c);r(x+3,y+16,6,3,c)}
function man(r,x,y,t,c){var u=t%2;r(x+1,y,5,5,c);r(x+2,y+5,3,10,c);r(x-2+u,y+7,4,2,c);r(x+5,y+6-u,6,2,c);r(x+1,y+15,2,8-u,c);r(x+4,y+15,2,7+u,c);r(x+9,y-10,1,34,'#d8c8a0');r(x+8,y-12,3,3,'#d8c8a0')}
function fr(r,c,top,bot,W){r(0,0,80,180,c);r(240,0,80,180,c);r(0,0,W||320,12,top);r(0,164,W||320,16,bot)}
var D=[];
D[0]=function(r,t){var rk='#2b2024';fr(r,rk,'#1a1216','#1a1216');for(var i=0;i<260;i++){var x=(i*29)%320,y=(i*47)%180;if(x<80||x>=240)r(x,y,1+(i%3),1,i%2?'#3a2c32':'#201619')}for(var y=20;y<162;y+=22){r(0,y,80,1,'#201619');r(240,y,80,1,'#201619')}
for(var x=0;x<320;x+=11){var h=5+(x*7%9);r(x,12,5,h,'#1a1216');r(x+1,12+h,3,3,'#1a1216');r(x+2,12+h+3,1,2,'#1a1216')}
glow(r,38,164,10+(t%4<2?1:0),3);glow(r,282,164,10+(t%4<2?1:0),3);bison(r,18,26);bison(r,6,62);hnd(r,46,48);hnd(r,10,104);for(var k=0;k<7;k++)ci(r,12+k*9,92,2,'rgba(200,110,60,.8)');
(function(x,y,c){r(x,y,18,7,c);r(x+14,y-7,4,9,c);r(x+16,y-10,7,4,c);r(x+22,y-8,2,2,c);r(x+2,y+7,2,9,c);r(x+6,y+7,2,9,c);r(x+12,y+7,2,9,c);r(x+16,y+7,2,9,c);r(x-2,y+1,3,3,c);ln(r,x+17,y-10,x+13,y-20,c);ln(r,x+19,y-10,x+23,y-20,c);ln(r,x+15,y-15,x+11,y-17,c);ln(r,x+21,y-15,x+25,y-17,c)})(250,36,'#d8a060');(function(x,y,c){r(x,y,12,5,c);r(x+9,y-5,3,7,c);r(x+10,y-7,5,3,c);r(x+1,y+5,2,6,c);r(x+9,y+5,2,6,c);ln(r,x+11,y-7,x+9,y-13,c);ln(r,x+13,y-7,x+15,y-13,c)})(276,70,'#d8a060');for(var k=0;k<5;k++){ln(r,248+k*10,16+(k%2)*4,252+k*10,22-(k%2)*4,'#d8a060')}bison(r,262,74);hnd(r,298,100);hnd(r,250,110);
for(var sk2=0;sk2<4;sk2++){var sa=(t*1.5+sk2*15)%60;var sxa=38+Math.round(Math.sin((t+sk2*5)/4)*3)+(sa>>3);ci(r,sxa,150-sa,2+(sa/15|0),'rgba(150,140,140,'+(0.35-sa/200).toFixed(2)+')');var sxb=282+Math.round(Math.sin((t+sk2*5)/4)*3)+(sa>>3);ci(r,sxb,150-sa,2+(sa/15|0),'rgba(150,140,140,'+(0.35-sa/200).toFixed(2)+')')}flame(r,38,164,t,0,2);flame(r,282,164,t,1,2);for(var k=0;k<6;k++){r(28+((t*2+k*5)%24),130-((t+k*3)%9)*6,1,1,'#ffd060');r(272+((t*2+k*7)%24),130-((t+k*2)%9)*6,1,1,'#ffd060')}
for(var k=0;k<2;k++){var x=((t*4+k*140)%360)-20,y=3+((t+k)%2)*3;r(x,y,4,3,'#3a2a48');r(x-6,y-2,6,2,'#3a2a48');r(x+4,y-2,6,2,'#3a2a48')}};
D[1]=function(r,t){
/* Roman aqueduct: a dawn sky with a low sun, distant hills and cypresses, a stone channel carried on arches with
   coursed masonry, keystones and moss, water flowing and dripping from the channel, and grass with a stone path. */
var sky=['#2e5f9e','#4a7fc0','#6c9fd6','#9cc4e6','#cfe3ef','#f2e2bd','#f6cf95'];
var wl=function(ox,rt){
  for(var b=0;b<7;b++)r(ox,b*16,80,16,sky[b]);
  /* low sun with a soft halo */
  glow(r,ox+62,22,12,4,'255,236,170');
  ci(r,ox+62,22,8,'#fff1b8');ci(r,ox+62,22,6,'#fffbe0');
  /* drifting clouds */
  for(var c=0;c<2;c++){var cx=ox+((t*0.25+c*45)%100)-12,cy=14+c*12;r(cx,cy,16,2,'#fbf6ea');r(cx+3,cy-2,8,2,'#fbf6ea');r(cx+12,cy+1,6,1,'#f0e8d4')}
  /* swallows crossing the sky */
  for(var k=0;k<3;k++){var bx=ox+((t*0.9+k*31)%100)-10,by=34+k*7+(k%2);ln(r,bx-2,by-1,bx,by,'#2b2118');ln(r,bx,by,bx+2,by-1,'#2b2118')}
  /* distant hills, then nearer ridge */
  for(var x=0;x<80;x++){var h=Math.round(14+7*Math.sin(x/9)+4*Math.sin(x/3.7));r(ox+x,108-h,1,h+2,'#7d9c7a');var h2=Math.round(9+5*Math.sin((x+11)/7)+2*Math.sin(x/2.3));r(ox+x,118-h2,1,h2+2,'#5f7f57')}
  /* cypresses, swaying from the top */
  var cyp=function(x,base,h){for(var j=0;j<h;j++){var w=Math.max(1,Math.round(2.6*(1-j/h)+0.5));var sw=Math.round(Math.sin((t+j)/7)*(j/h)*1.2);r(x-w+sw,base-j,w*2,1,j%3?'#2f4f30':'#3d6a3a')}};
  if(rt){
  /* right panel: no aqueduct. Grass and a stone terrace, a plinth with a bronze helmet, and a red cloak streaming from a pole */
  r(ox,152,80,4,'#4e5e2a');r(ox,156,80,24,'#5a6a30');r(ox,156,80,1,'#7a8a40');
  for(var g2=0;g2<80;g2+=5){var gs2=(((t+g2)%6)<3)?0:1;r(ox+g2+gs2,154+(g2%3),1,2,'#7a8a40');r(ox+g2+3,160,1,1,'#4a5a24')}
  cyp(ox+4,158,38);
  r(ox+4,170,72,4,'#b8ab8a');for(var j3=0;j3<72;j3+=9)r(ox+4+j3,170,1,4,'#8e8266');
  r(ox+14,166,1,1,'#f0e08a');r(ox+60,167,1,1,'#e8a0b0');
  /* plinth with a moulded cap */
  r(ox+24,136,32,34,'#c8bca0');r(ox+24,136,32,1,'#e6dcc2');r(ox+24,169,32,1,'#7a6a52');r(ox+24,136,1,34,'#e6dcc2');r(ox+55,136,1,34,'#7a6a52');
  r(ox+20,132,40,5,'#e6dcc2');r(ox+20,136,40,1,'#7a6a52');
  /* bronze helmet: dome, brim, cheek guards and a red crest that ripples in the wind */
  var hcx=ox+40,hcy=124;
  for(var dy=-11;dy<=0;dy++){var hw3=Math.round(Math.sqrt(121-dy*dy));r(hcx-hw3,hcy+dy,hw3*2,1,dy<-7?'#e8c870':'#b8862e')}
  r(hcx-12,hcy,24,3,'#8a6a20');r(hcx-11,hcy+1,22,1,'#5a4214');
  r(hcx-9,hcy+3,5,7,'#a8782a');r(hcx+4,hcy+3,5,7,'#a8782a');
  for(var cr2=0;cr2<16;cr2++){var cwv=Math.round(Math.sin((t+cr2*2)/3)*1.4);r(hcx-6+cr2,hcy-12-(cr2>>3)+cwv,1,3,cr2%2?'#b22222':'#d64a3a')}
  /* a pole with a red cloak streaming from it */
  r(ox+58,96,1,38,'#6b4a2a');r(ox+56,96,5,2,'#8a6a40');
  for(var cl2=0;cl2<18;cl2++){var wv2=Math.round(Math.sin((t+cl2*1.5)/2.5)*(cl2/18)*4);var len2=24+(cl2%3)*2;r(ox+59+cl2,98,1,len2+wv2,cl2%4<2?'#a8282a':'#c84a4a')}
  for(var fo=0;fo<18;fo+=5)r(ox+59+fo,100,1,6,'#e88a7a');
  }else{
  /* channel: stone coping, water flowing left to right, a dark joint beneath */
  r(ox,40,80,3,'#e6dcc2');r(ox,43,80,1,'#8a7a5a');
  r(ox,44,80,4,'#2f78c4');
  for(var x=0;x<80;x++){if((((x-t*1.5)%8)+8)%8===0)r(ox+x,45,3,1,'#9fd4f5');if((((x-t*2.2)%11)+11)%11===0)r(ox+x,47,2,1,'#6fb6ea')}
  r(ox,48,80,2,'#8a7a5a');r(ox,50,80,1,'#4a3a28');
  /* arches: two round-headed openings per panel, each on a masonry block that rises from the ground to the channel */
  for(var k=0;k<2;k++){var bx0=ox+k*40;
    r(bx0,52,40,100,'#b9a88a');
    for(var y=52;y<152;y+=7){r(bx0,y,40,1,'#8e7e62');var vj=((y/7|0)%2)?4:12;for(var q=vj;q<40;q+=16)r(bx0+q,y+1,1,5,'#a09070')}
    /* round-headed opening (radius 16): sky above the springing, a distant hill below */
    for(var i=0;i<32;i++){var hh=Math.round(Math.sqrt(Math.max(0,256-(i-15.5)*(i-15.5))));var yy=96-hh;r(bx0+8+i,yy,1,152-yy,'#9cc4e6');r(bx0+8+i,128,1,24,'#6f8f6e');r(bx0+8+i,yy-1,1,1,'#e6dac0')}
    /* the arch shadow at the crown and a keystone */
    r(bx0+8,96,1,56,'#7a6a52');r(bx0+39,96,1,56,'#7a6a52');
    r(bx0+23,78,3,5,'#e6dac0');r(bx0+23,78,3,1,'#fff6e0');
    /* pier light and shade, shadow at the foot of the arch, moss at the base */
    r(bx0,52,1,100,'#e6dac0');r(bx0+7,52,1,100,'#7a6a52');
    r(bx0+8,146,32,6,'rgba(30,22,14,.28)');
    r(bx0+1,120,1,1,'#5f8a3a');r(bx0+3,132,1,1,'#5f8a3a');r(bx0+41,140,1,1,'#4f7a2a');
    /* a drip falling from the channel through the spandrel into the arch */
    var dyw=52+((t*3+k*23)%80);r(bx0+23,dyw,1,3,'#9fd4f5');
  }
  /* ground: grass with a stone path and small flowers */
  r(ox,152,80,4,'#4e5e2a');r(ox,156,80,24,'#5a6a30');r(ox,156,80,1,'#7a8a40');
  for(var g=0;g<80;g+=5){var gs=(((t+g)%6)<3)?0:1;r(ox+g+gs,154+(g%3),1,2,'#7a8a40');r(ox+g+3,160,1,1,'#4a5a24')}
  cyp(ox+2,158,40);cyp(ox+77,158,34);
  r(ox+6,172,68,4,'#b8ab8a');for(var j2=0;j2<68;j2+=9)r(ox+6+j2,172,1,4,'#8e8266');
  r(ox+14,168,1,1,'#f0e08a');r(ox+41,166,1,1,'#e8a0b0');r(ox+63,169,1,1,'#f0e08a');
  /* life on the road: a donkey pulling a loaded cart, and a traveller with a staff, both walking the path */
  var stp=Math.round(t/3)%2;
  var cxp=ox+((t*0.5)%120)-24;
  var wheel=function(wx){ci(r,wx,170,3,'#3a2a1a');ci(r,wx,170,2,'#8a6a40');for(var sp=0;sp<4;sp++){var sa=t*0.4+sp*Math.PI/2;r(wx+Math.round(Math.cos(sa)*2),170+Math.round(Math.sin(sa)*2),1,1,'#3a2a1a')}};
  r(cxp-14,163,8,5,'#9a8a7a');r(cxp-17,160,4,4,'#9a8a7a');r(cxp-18,159,2,2,'#7a6a5a');r(cxp-16,159,1,1,'#3a2a1a');
  r(cxp-13,168,1,5-stp,'#6a5a4a');r(cxp-10,168,1,5+stp,'#6a5a4a');r(cxp-6,168,1,5-stp,'#6a5a4a');r(cxp-3,168,1,5+stp,'#6a5a4a');
  ln(r,cxp-6,164,cxp-14,166,'#5a3a1a');
  r(cxp-5,159,14,5,'#8a5a2a');r(cxp-5,159,14,1,'#c09060');r(cxp-3,155,5,4,'#d8c890');r(cxp+4,155,4,4,'#c8b480');
  wheel(cxp+1);wheel(cxp+8);
  var px=ox+((t*0.35+30)%130)-25;var ws=Math.round(t/2)%2;
  ci(r,px,160,2,'#e8b890');r(px-2,158,4,2,'#5a3a20');r(px-2,162,4,6,'#7a4a2a');r(px-2,162,1,6,'#5a3a20');
  r(px-2,168,1,4+ws,'#3a2a20');r(px+1,168,1,4-ws,'#3a2a20');ln(r,px+4,157,px+4,173,'#6b4a2a');r(px+3,157,2,2,'#b8a880');
  }
};
wl(0,false);wl(240,true);
};
D[3]=function(r,t){sky5(r,0,80);sky5(r,240,80);r(0,0,320,12,'#4aa8e0');
ci(r,30,40,14,'#fff3a0');ci(r,30,40,11,'#fff9c8');for(var k=0;k<12;k++){var a=k*Math.PI/6+(t%2)*0.13;ln(r,30+Math.round(Math.cos(a)*17),40+Math.round(Math.sin(a)*17),30+Math.round(Math.cos(a)*(22+(k%2)*4)),40+Math.round(Math.sin(a)*(22+(k%2)*4)),'#fff3a0')}
cloud(r,48+(t%30),24,'#fff');cloud(r,250-(t%20),30,'#f4fbff');wave(r,t,100,64,'#2a6db5','#2f78c4','#dff0ff',0,80);shipP(r,2,92,t,VP);wave(r,t,100,64,'#2a6db5','#2f78c4','#dff0ff',240,80);
var cx=280,cy=66,R=30;ln(r,cx-10,cy-R+2,cx,22,'#c9b890');ln(r,cx+10,cy-R+2,cx,22,'#c9b890');
for(var dy=-R;dy<=R;dy++)for(var dx=-R;dx<=R;dx++){var d=Math.sqrt(dx*dx+dy*dy);if(d>R)continue;var c;if(d>R-1.5)c='#24140a';else if(d>R-4)c='#7a7a82';else{var a=Math.atan2(dy,dx)+Math.PI,w=Math.floor(a/(Math.PI/4))%8;c=w%2?'#e8b830':'#c0392b'}r(cx+dx,cy+dy,1,1,c)}
for(var k=0;k<8;k++){var a=k*Math.PI/4+Math.PI/8;ci(r,cx+Math.round(Math.cos(a)*(R-2)),cy+Math.round(Math.sin(a)*(R-2)),1,'#b8b8c0')}ci(r,cx,cy,9,'#24140a');ci(r,cx,cy,8,'#8a8a92');ci(r,cx,cy,6,'#b8b8c0');ci(r,cx,cy,3,'#8a8a92');
gull(r,256+(t*3)%50,26+(t%3),t);gull(r,290-(t*2)%24,18,t+1);wave(r,t,164,16,'#2a6db5','#2f78c4','#dff0ff',0,320)};
function horse(r,x,y,c,rc,t,dk){var l=t%2;r(x-6,y,6,6,c);r(x,y,32,14,c);r(x+28,y-10,8,16,c);r(x+34,y-8,12,6,c);r(x+28,y-12,4,4,c);r(x+2,y+14,4,12-l*2,c);r(x+10,y+14,4,10+l*2,c);r(x+20,y+14,4,12-l*2,c);r(x+28,y+14,4,10+l*2,c);if(dk)return;r(x+12,y-18,8,18,rc);r(x+12,y-24,8,6,'#999');r(x+20,y-28,2,48,'#4a3320');r(x+22,y-28+l*2,12,6,'#b5532f')}
window.GCSE_BORDERS=window.GCSE_BORDERS||{};window.GCSE_BORDERS.D=D;window.GCSE_BORDERS._u={ci:ci,ln:ln,bx:bx,ol:ol,wave:wave,glow:glow,flame:flame,star:star,gull:gull,cloud:cloud,hnd:hnd,bison:bison,shipP:shipP,VP:VP,night:night};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,glow=u.glow,flame=u.flame,star=u.star,night=u.night;
function fr(r,c,top,bot){r(0,0,80,180,c);r(240,0,80,180,c);r(0,0,320,12,top);r(0,164,320,16,bot)}
function keep(x,y){return x<80||x>=240||y<12}
D[10]=function(r,t){fr(r,'#0f1830','#888','#3b2f22');star(r,t,'#fff',320,180,keep);
/* trench walls: earth in shaded bands with a lit lip along the top */
for(var wx=0;wx<320;wx+=240){r(wx,100,80,64,'#3b2f22');r(wx,100,80,2,'#5a4a30');r(wx,102,80,1,'#24190e');for(var y=106;y<164;y+=6)r(wx,y,80,1,'#2e2418')}
/* sandbag parapet on the left, outlined */
for(var y=104;y<164;y+=12)for(var x=0;x<80;x+=24){var o=((y/12|0)%2)*12;bx(r,x+o-8,y,22,11,'#8a7a4a','#a89a68','#6a5a30','#2a2010')}
/* duckboard posts and barbed wire on the right */
for(var y=104;y<150;y+=22){bx(r,246,y-20,4,50,'#6b4a2a','#8a6a40',null);bx(r,304,y-20,4,50,'#6b4a2a','#8a6a40',null)}
for(var x=250;x<306;x+=8){ci(r,x+3,108+(x%3),3,'#888');ci(r,x+3,108+(x%3),1,'#0f1830');ci(r,x+3,134+(x%4),3,'#888');ci(r,x+3,134+(x%4),1,'#0f1830');r(x,100+(x%6),1,4,'#888');r(x+6,136,1,4,'#888')}
/* two illumination flares, each on its own timing: they rise bright, drift down under a parachute and fade */
var fl=0;
for(var k=0;k<2;k++){var ph=((t+k*45)%90)/90;var fx=k?282:38,fy2=14+Math.round(ph*ph*60);var bright=ph<0.15?ph/0.15:(ph>0.85?(1-ph)/0.15:1);
  if(bright>fl)fl=bright;
  if(ph<0.9){ln(r,fx-5,fy2-9,fx,fy2-14,'#b8b8c0');ln(r,fx+5,fy2-9,fx,fy2-14,'#b8b8c0');r(fx-5,fy2-15,11,2,'#e8e0c8');r(fx-4,fy2-16,9,1,'#fff8e0')}
  glow(r,fx,fy2,8,3,'255,247,176');ci(r,fx,fy2,3,'#fff7b0');ci(r,fx,fy2,2,'#ffffff')}
/* the flare light falls on the trench floor and the parapets */
if(fl>0){var la='rgba(255,240,180,'+(0.10*fl).toFixed(2)+')';r(0,100,80,64,la);r(240,100,80,64,la)}
for(var k2=0;k2<26;k2++){var rx=(k2*13+t*2)%320,ry=(k2*29+t*5)%180;if(rx<80||rx>=240)r(rx,ry,1,3,'#5a6a8a')}
for(var x=0;x<320;x+=12){bx(r,x,168,10,4,'#6b4a2a','#8a6a40',null)}for(var x=0;x<320;x+=12)r(x+4,12,2,6,'#888')};
D[11]=function(r,t){fr(r,'#0a0f1e','#0a0f1e','#0f1420');star(r,t,'#9fb0d0',320,180,keep);
bx(r,10,128,40,24,'#334','#556',null);ci(r,40,100,14,'#24140a');ci(r,40,100,12,'#556');ci(r,40,100,8,'#cfe');var a=Math.sin(t/4)*0.5;for(var i=0;i<90;i++){var bxp=40+Math.round(Math.sin(a)*i*0.7),byp=100-i;r(bxp-(i>>3),byp,4+(i>>2),1,'rgba(180,200,240,.28)')}
ci(r,296,34,14,'#e8e8d0');ci(r,300,30,12,'#0a0f1e');
for(var x=0;x<320;x+=14){var h=12+(x*7%30);bx(r,x,164-h,12,h+16,'#0f1420','#1a2430',null,'#05080f');if((t+x)%7<4)r(x+3,170-h,2,2,'#f5c542');if((t+x)%5<2)r(x+7,176-h+8,2,2,'#f5c542')}
var bw=Math.round(Math.sin(t/3)*1);function bal(cx,cy,sc){for(var dy=-13*sc;dy<=13*sc;dy++)for(var dx=-28*sc;dx<=28*sc;dx++){var e=(dx*dx)/(28*sc*28*sc)+(dy*dy)/(13*sc*13*sc);if(e<=1){var c=dy<-4*sc?'#d8e0ec':dy<3*sc?'#aab6c8':'#6a7688';if(e>0.86)c='#24303e';r(cx+dx,cy+dy,1,1,c)}}r(cx+20*sc,cy-18*sc,6*sc,14*sc,'#7a8698');r(cx+20*sc,cy+6*sc,6*sc,14*sc,'#7a8698');r(cx+24*sc,cy-6*sc,8*sc,12*sc,'#8a96a8');r(cx-16*sc,cy-6*sc,2,2,'#fff')}
bal(270+bw,56,1.3);ln(r,268+bw,72,266,146,'#8a96a8');ln(r,269+bw,72,267,146,'#8a96a8');ln(r,274+bw,72,278,146,'#8a96a8');
bx(r,244,146,48,14,'#4a5a3a','#6a7a5a','#2a3a1a');bx(r,276,138,16,10,'#4a5a3a','#6a7a5a','#2a3a1a');r(280,140,8,4,'#9ab');ci(r,254,160,5,'#111');ci(r,254,160,2,'#555');ci(r,282,160,5,'#111');ci(r,282,160,2,'#555');ci(r,262,142,4,'#8a7a4a');
bal(258,96,0.6);ln(r,258,104,256,138,'#667');
var px=((t*3)%300)+10;r(px,24,26,5,'#667');r(px+10,19,6,5,'#667');r(px+22,22,10,3,'#556');if(t%5<2){ci(r,100+(t*7)%100,24,5,'#ffd060');ci(r,100+(t*7)%100,24,2,'#fff')}
};
D[13]=function(r,t){var bg='#0b1030';fr(r,bg,bg,'#1a2a55');star(r,t,'#fff',320,180,keep);
bx(r,16,52,24,128,'#8a7a55','#a89a75','#6a5a35','#3a2a10');bx(r,18,28,20,26,'#8a7a55','#a89a75','#6a5a35','#3a2a10');for(var i=0;i<14;i++)r(26,6+i,2,22-i>1?2:1,'#6a5a35');ci(r,28,40,7,'#24140a');ci(r,28,40,6,'#f5f0c0');var a=t*0.5;ln(r,28,40,28+Math.round(Math.sin(a)*4),40-Math.round(Math.cos(a)*4),'#24140a');ln(r,28,40,28+Math.round(Math.sin(a/12)*5),40-Math.round(Math.cos(a/12)*5),'#24140a');
bx(r,40,110,38,70,'#7a6a48','#9a8a68','#5a4a28','#2a1a08');for(var k=0;k<4;k++)r(44+k*8,120,3,8,'#f5c542');
for(var k=0;k<16;k++){var an=(k+t)*Math.PI/8;ci(r,280+Math.round(Math.cos(an)*34),70+Math.round(Math.sin(an)*34),3,'#6ac');ln(r,280,70,280+Math.round(Math.cos(an)*34),70+Math.round(Math.sin(an)*34),'#345')}ci(r,280,70,5,'#6ac');ln(r,280,70,262,170,'#6ac');ln(r,280,70,298,170,'#6ac');ln(r,281,70,263,170,'#6ac');ln(r,279,70,297,170,'#6ac');
function B(cx,cy,ph,col,m){if(ph>m)return;for(var k=0;k<14;k++){var an=k*Math.PI/7;var rr=ph;r(cx+Math.round(Math.cos(an)*rr),cy+Math.round(Math.sin(an)*rr),3,3,ph>m*0.7?'#778':col);if(ph>4)r(cx+Math.round(Math.cos(an)*(rr-4)),cy+Math.round(Math.sin(an)*(rr-4)),2,2,ph>m*0.7?'#556':col)}}
B(52,30,t%16,'#f55',20);B(112,18,(t+6)%16,'#5f5',18);B(206,26,(t+10)%16,'#ff5',20);B(300,24,(t+3)%16,'#f5f',16);var rk=function(cx,cy,bp){if(bp>=10){var p=(bp-10)/6;var yy=Math.round(164-(164-cy)*p);r(cx,yy,1,2,'#ffe0a0');r(cx,yy+3,1,1,'rgba(255,200,120,.5)')}};rk(52,30,t%16);rk(112,18,(t+6)%16);rk(206,26,(t+10)%16);rk(300,24,(t+3)%16);
wave(r,t,164,16,'#1a2a55','#243566','#3a4a85',0,320);var bxx=((t*2)%380)-30;r(bxx,170,28,6,'#556');r(bxx+8,164,10,6,'#778');r(bxx+12,158,2,6,'#f5c542')};
D[14]=function(r,t){fr(r,'#080818','#080818','#8a8a7a');star(r,t,'#fff',320,180,keep);r(0,164,320,2,'#6a6a5a');for(var x=10;x<320;x+=34){ci(r,x,172,4,'#6a6a5a');ci(r,x,172,2,'#5a5a4a')}
var y=96-((t*3)%140);bx(r,28,y,24,56,'#e8e8e8','#fff','#b8b8b8');for(var i=0;i<14;i++)r(28+i,y-i-1,24-i*2>2?24-i*2:2,1,'#d33');bx(r,34,y+12,12,12,'#4ab','#8de','#278');bx(r,16,y+36,14,20,'#d33','#f55','#a11');bx(r,50,y+36,14,20,'#d33','#f55','#a11');bx(r,32,y+56,16,6+(t%2)*6,'#f5a030','#ffe060',null);r(36,y+62,8,6+(t%2)*8,'#ffe27a');glow(r,40,y+66,6,3,'255,180,60');
ci(r,280,60,36,'#e8e8d0');ci(r,280,60,34,'#e8e8d0');ci(r,264,46,8,'#c4c4a8');ci(r,296,78,6,'#c4c4a8');ci(r,292,40,4,'#c4c4a8');ci(r,270,80,4,'#c4c4a8');r(262,96,2,60,'#ddd');for(var k=0;k<7;k++)r(264,96+k*2+Math.round(Math.sin((t+k)/2)),22,2,k%2?'#fff':'#d33');r(264,96,9,8,'#2a56a8');bx(r,286,124,22,16,'#c9a030','#e8c850','#8a6a10');bx(r,290,128,8,6,'#4ab','#8de','#278');ln(r,286,140,280,156,'#aaa');ln(r,308,140,314,156,'#aaa');r(276,155,10,2,'#aaa');r(310,155,10,2,'#aaa');
var sx=((t*6)%300)+10;r(sx,sx/5|0,5,2,'#fff');r(sx-6,(sx/5|0)-1,6,2,'#889');r(sx-12,(sx/5|0)-2,6,1,'#556')};
D[15]=function(r,t){fr(r,'#05030f','#05030f','#05030f');star(r,t,'#fff',320,180,keep);for(var i=0;i<110;i++){var a=i*0.2+t*0.12,rd=i*0.34;[0,Math.PI].forEach(function(o){var px=40+Math.round(Math.cos(a+o)*rd),py=90+Math.round(Math.sin(a+o)*rd*0.8);if(px>0&&px<80)r(px,py,2,2,i<30?'#ffe9a0':i<70?'#c9b8ff':'#8ab4ff')})}glow(r,40,90,6+(t%3),3,'255,240,180');ci(r,40,90,4,'#fff4c0');
ci(r,280,90,36,'#24140a');ci(r,280,90,34,'#0a0818');for(var k=0;k<12;k++){var m=k*Math.PI/6;bx(r,278+Math.round(Math.sin(m)*30),88-Math.round(Math.cos(m)*30),5,5,k%3?'#8ab4ff':'#fff',null,null,'#05030f')}var h=t*Math.PI/6;for(var s=2;s<28;s++){r(279+Math.round(Math.sin(h)*s),89-Math.round(Math.cos(h)*s),3,3,'#fff')}var h2=t*Math.PI/36;for(var s=2;s<18;s++)r(279+Math.round(Math.sin(h2)*s),89-Math.round(Math.cos(h2)*s),3,3,'#c9b8ff');ci(r,280,90,4,'#fff');var sec=Math.floor(t)%60*Math.PI/30;for(var s3=2;s3<32;s3++)r(279+Math.round(Math.sin(sec)*s3),89-Math.round(Math.cos(sec)*s3),1,1,'#e33');
var a2=t*0.3;ci(r,260+Math.round(Math.cos(a2)*14),150+Math.round(Math.sin(a2)*5),3,'#6ac');var cx=((t*4)%380)-30;r(cx,4+(cx/10|0),5,2,'#fff');r(cx-6,2+(cx/10|0),6,2,'#9ab');r(cx-12,(cx/10|0),6,1,'#567');var c2=((t*3+70)%220)-60;r(c2,40+(c2*0.3|0),3,2,'#fff');r(c2-5,39+(c2*0.3|0),5,1,'#9ab');r(c2-10,38+(c2*0.3|0),5,1,'#567')};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,glow=u.glow,flame=u.flame,gull=u.gull;
function hnd(r,x,y){ci(r,x+4,y+5,7,'rgba(200,110,60,.6)');var c='#2b2024';r(x+1,y+4,6,6,c);r(x+1,y,1,5,c);r(x+3,y-2,1,6,c);r(x+5,y-2,1,6,c);r(x+7,y,1,5,c)}
function stars(r,t,W,H,c){for(var i=0;i<40;i++)if((t+i)%6<4){var x=(i*37+11)%W,y=(i*53+7)%H;if(x<7||x>=W-7||y<10||y>=H-24)r(x,y,1,1,c)}}
function mship(r,x,y,t,hc,sc1,sc2){var b=(t%4<2)?0:1;y+=b;for(var i=0;i<28;i++){var cv=(i-14)/14,top=y+Math.round(cv*cv*3),bot=y+5-Math.round(Math.pow(Math.abs(cv),2.2)*4);for(var yy=top;yy<=bot;yy++)r(x+i,yy,1,1,yy==top?'#a8703a':yy<top+3?hc:'#3a2010');r(x+i,top-1,1,1,'#24140a')}for(var j=0;j<5;j++)ci(r,x+4+j*5,y+2,1,j%2?'#c0392b':'#e8b830');r(x+13,y-14,1,16,'#24140a');for(var j=0;j<10;j++)for(var i=0;i<12;i++)r(x+8+i,y-14+j,1,1,((i>>1)%2)?sc1:sc2);r(x+26,y-4,3,4,'#24140a');r(x+27,y-5,3,2,'#24140a');r(x-2,y-3,2,4,'#24140a')}
function sides(r,W,H,c,c2){r(0,0,7,H,c);r(W-7,0,7,H,c);r(0,0,W,10,c);r(0,H-24,W,24,c);r(7,10,1,H-34,c2);r(W-8,10,1,H-34,c2);r(7,9,W-14,1,c2)}
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,glow=u.glow,flame=u.flame,gull=u.gull,cloud=u.cloud,shipP=u.shipP;
function sk5(r,x0,w,y1){var c=['#4aa8e0','#6bbcee','#8fd0f4','#b4e2f8','#d6f0fb'];for(var k=0;k<5;k++)r(x0,k*(y1/5),w,y1/5+1,c[k])}
function knight(r,x,y,t,col,col2,face){var s=t%2;bx(r,x+4,y,12,12,'#aab0bc','#d8dde6','#7a808c');r(x+6,y+5,8,2,'#222');r(x+9,y+6,2,6,'#7a808c');r(x+8,y-6+s,4,6,col);
bx(r,x-1,y+14,6,18,'#8a909c','#aab0bc','#6a707c');bx(r,x+15,y+14,6,18,'#8a909c','#aab0bc','#6a707c');bx(r,x+2,y+12,16,24,col,null,col2);r(x+9,y+14,3,20,'#fff');r(x+4,y+21,12,3,'#fff');r(x+2,y+34,16,3,'#6b4a2a');
bx(r,x+3,y+37,6,16-s,'#7a808c','#aab0bc','#555a66');bx(r,x+11,y+37,6,15+s,'#7a808c','#aab0bc','#555a66');bx(r,x+2,y+53-s,8,5,'#5a3a1a');bx(r,x+10,y+52+s,8,5,'#5a3a1a');
for(var i=0;i<24;i++){var w=14-(i>>1);r(x-14+(i>>2),y+18+i,w,1,'#24140a');if(w>2)r(x-13+(i>>2),y+19+i,w-2,1,col2)}r(x-9,y+24,5,8,'#fff');r(x+22,y+4,3,44,'#ddd');r(x+20,y+28,7,3,'#c9a030')}
function banner(r,x,y,t,c,c2){r(x,y,3,150,'#ddd');r(x-1,y-4,5,5,'#c9a030');for(var i=0;i<36;i++){var off=Math.round(Math.sin((i+t*2)/5)*2);r(x+3+i,y+4+off,1,38,i>26?c2:c);if(i<2||i>34){}}r(x+14,y+12,10,14,'#e8c030');r(x+17,y+16,4,6,c);r(x+14,y+30,10,3,'#e8c030')}
D[2]=function(r,t){
// stone walls laid in courses, a little darker at the joints, lit from the window side
for(var side=0;side<2;side++){var ox=side*240;for(var y=0;y<180;y+=12){var off=((y/12)|0)%2?8:0;r(ox,y,80,12,'#c9bfa6');r(ox,y+11,80,1,'#9d9480');r(ox,y,80,1,'#d9d0b6');for(var x=off;x<80;x+=16)r(ox+x,y,1,11,'#9d9480')}}
r(0,0,3,180,'#6b3d1a');r(77,0,3,180,'#6b3d1a');r(240,0,3,180,'#6b3d1a');r(317,0,3,180,'#6b3d1a');
// oil lamp hanging from a chain above the scribe
r(40,0,1,10,'#6a6a60');bx(r,36,10,8,6,'#8a6a3a','#c9a030',null);r(39,13,2,3,'#ffb030');glow(r,40,14,6,3,'255,200,80');
// crucifix in a stone niche on the wall behind the scribe, in place of the bookshelf
r(24,22,32,52,'#a89c80');r(24,22,32,1,'#7a7060');r(26,24,28,1,'#bfb49a');r(24,22,1,52,'#7a7060');r(55,22,1,52,'#7a7060');
r(36,30,8,44,'#2a1608');r(37,31,6,42,'#6b3d1a');r(37,31,2,42,'#8a5a2a');
r(28,41,24,8,'#2a1608');r(29,42,22,6,'#6b3d1a');r(29,42,22,1,'#8a5a2a');
r(34,70,12,3,'#c9a030');r(28,76,24,2,'#6b3d1a');
// left: a monk writing in a book at a scriptorium desk (quill moves, candle flickers)
bx(r,6,118,68,8,'#6b3d1a','#8a5a2a','#3a2010');r(10,126,6,50,'#5a3418');r(64,126,6,50,'#5a3418');
r(14,108,52,13,'#24140a');r(16,110,24,9,'#f6efdc');r(40,110,24,9,'#efe6cc');r(16,110,24,1,'#ffffff');r(39,110,2,9,'#8a7a5a');
/* the scribe writes six lines across the open book, one after another, holds, then the page is blank again */
var WC=56,wk=t%WC,wl=Math.floor(wk/8),qlx=18,qly=112;
for(var li=0;li<6;li++){var lx=li<3?18:42,ly=112+(li%3)*2,L=0;
  if(li<wl)L=20;else if(li===wl&&wk<48)L=Math.round(((wk%8)+1)/8*20);
  if(L>0)r(lx,ly,L,1,'#4a3a2a');
  if(li===Math.min(wl,5)){qlx=lx+L;qly=ly}
}
ci(r,64,114,3,'#24140a');r(62,111,4,1,'#4a3a6a');
var qx=qlx,qy=qly;ln(r,qx-3,qy-6,qx,qy,'#2a1a0a');r(qx,qy,1,1,'#24140a');
ci(r,73,106,5+(t%4<2?1:0),'rgba(255,200,80,.12)');r(71,104,4,13,'#24140a');r(72,104,2,12,'#f4e6c0');r(72,104,1,12,'#fffbe8');r(72,101+(t%2),2,3,'#ffb030');
bx(r,250,146,52,10,'#6b3d1a','#8a5a2a','#3a2010');bx(r,254,150,44,8,'#8a5a2a');bx(r,252,104,58,8,'#6b3d1a','#8a5a2a','#3a2010');r(256,112,4,34,'#6b3d1a');r(302,112,4,34,'#6b3d1a');
bx(r,256,84,46,24,'#6b3d1a','#8a5a2a','#3a2010');bx(r,260,70,18,18,'#f4efdc','#fff','#cfc7a8');bx(r,280,70,18,18,'#f4efdc','#fff','#cfc7a8');r(278,70,2,18,'#999');for(var k=0;k<5;k++){r(262,73+k*3,Math.min(14,(t*2+k*3)%16),1,'#2b1a0a');r(282,73+k*3,10+(k%3)*2,1,'#2b1a0a')}bx(r,260,66,38,5,'#a22','#c44','#711');bx(r,300,90,8,8,'#222','#444','#111');r(304,80,1,12,'#6b4a2a');for(var k=0;k<6;k++)r(300+Math.round(Math.sin(t/2)*1)+(k>2?1:0),62+k*3,3-(k%2),2,k%2?'#fff':'#ddd');r(302,78,1,12,'#ddd');
bx(r,244,70,6,36,'#f8f2e0','#fff','#d8d0b8');ci(r,247,64+(t%2),4,'#f5c542');ci(r,247,65+(t%2),2,'#fff6c0');glow(r,247,66,8,4,'255,200,80');bx(r,244,106,10,5,'#c9a03a');bx(r,306,60,8,46,'#d8c8a0','#e8dcb8',null);for(var k=0;k<3;k++)ci(r,310,70+k*12,3,'#3f6f8a')
// arched window in the upper right, with rain falling past the glass
var wcx=274;for(var yy=14;yy<62;yy++){var hw=yy<30?Math.round(Math.sqrt(Math.max(0,16*16-(30-yy)*(30-yy)))):16;var ow=hw+2;r(wcx-ow,yy,ow*2,1,'#6b5f4c');r(wcx-hw,yy,hw*2,1,yy<30?'#5d7f9c':'#86a6b8')}
for(var k=0;k<14;k++){var rxw=wcx-15+((k*7+t*3)%30);var ryw=14+((k*13+t*5)%48);r(rxw,ryw,1,3,'#e8f4ff')}
r(wcx,14,1,48,'#6b5f4c');r(wcx-16,30,32,1,'#6b5f4c');r(wcx-20,62,40,3,'#8a7a62');r(wcx-20,65,40,1,'#5a4a38');glow(r,wcx,40,12,5,'190,215,235')};
D[12]=function(r,t){r(0,0,80,180,'#14001f');r(240,0,80,180,'#14001f');var cc=['#e33','#3c3','#36f','#ec0'];for(var i=0;i<40;i++){r(10+i,8+i*2,2,1,'rgba(255,255,255,.12)');r(70-i,8+i*2,2,1,'rgba(255,255,255,.12)')}ci(r,12,6,5,cc[t%4]);ci(r,68,6,5,cc[(t+1)%4]);ci(r,252,6,5,cc[(t+2)%4]);ci(r,308,6,5,cc[(t+3)%4]);
r(0,156,80,24,'#4a1a6a');r(240,156,80,24,'#4a1a6a');var j=t%2;glow(r,40,60,10,4,'255,255,220');
bx(r,16,100,48,56,'#222','#444','#111');ci(r,40,112,8,'#555');ci(r,40,112,5,'#222');ci(r,40,136,10,'#555');ci(r,40,136,6,'#222');
var g=t%2;r(38,16,4,56,'#6b3d1a');bx(r,35,6,10,12,'#222','#444','#111');for(var k=0;k<3;k++){r(33,8+k*3,2,2,'#ccc');r(45,8+k*3,2,2,'#ccc')}bx(r,24,68,32,30,'#c0392b','#e05040','#8a281e');r(30,76,20,3,'#222');r(30,84,20,3,'#222');ci(r,40,92,3,'#ddd');r(36,18,1,52,'#ddd');r(40,18,1,52,'#ddd');r(42+g,18,1,52,'#aaa');r(60,40,2,62,'#888');ci(r,61,38,3,'#444');r(56,100,12,3,'#888');
bx(r,248,120,70,8,'#222');ci(r,280,120,26,'#24140a');ci(r,280,120,24,'#a22');ci(r,280,120,20,'#ddd');ci(r,280,120,7,'#a22');ci(r,260,92,11,'#24140a');ci(r,260,92,9,'#ddd');ci(r,300,92,11,'#24140a');ci(r,300,92,9,'#ddd');
bx(r,252,64,28,4,(t%2)?'#e8c030':'#c9a030',null,null);bx(r,290,56,28,4,(t%2)?'#c9a030':'#e8c030',null,null);ci(r,272,74,0,'#fff');
r(279,24,2,40,'#888');ci(r,280,22,4,'#444');ci(r,280,22,2,'#aaa');r(276,64,8,2,'#888');ci(r,254,50,10,(t%2)?'#e8c030':'#c9a030');ci(r,254,50,3,'#fff6a0');ci(r,308,44,9,(t%2)?'#c9a030':'#e8c030');ci(r,308,44,3,'#fff6a0');r(253,50,2,22,'#888');r(307,44,2,24,'#888');bx(r,296,100,22,16,'#222','#444','#111');ci(r,307,108,5,'#555');
for(var x=0;x<80;x+=8){var up=(t+(x>>3))%2;ci(r,x+4,170-up*3,4,'#000');r(240+x,168-((t+x)%2)*3,0,0,'#000');ci(r,244+x,170-(((t+(x>>3)+1))%2)*3,4,'#000');if((t+x)%3==0){r(x+3,156-up*3,2,8,'#000');r(x+2,154-up*3,4,3,'#000')}if((t+x)%7==0)r(x+3,158,2,2,'#ffd060')}flame(r,8,156,t,0,1);flame(r,312,156,t,2,1)};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx,cloud=u.cloud;
function sk(r,x0,w){var c=['#6aa8d8','#86bce6','#a4d0ee','#c2e0f4','#dcecf6'];for(var k=0;k<5;k++)r(x0,k*26,w,27,c[k])}
function flag(r,x,y,t,c,c2){r(x,y,3,120,'#6b4a2a');r(x-1,y-4,5,5,'#c9a030');for(var i=0;i<38;i++){var o=Math.round(Math.sin((i+t*2)/5)*2);r(x+3+i,y+3+o,1,26,c);}for(var i=0;i<38;i++){var o=Math.round(Math.sin((i+t*2)/5)*2);r(x+3+i,y+3+o,1,3,c2);r(x+3+i,y+26+o,1,3,c2)}r(x+14,y+10,12,12,c2)}
function pike(r,x,y,t){var s=t%2;
r(x+14,y-60,2,120,'#8a6a3a');r(x+13,y-70,4,12,'#ddd');r(x+14,y-72,2,3,'#fff');
bx(r,x-6,y+66,8,6-s,'#222');bx(r,x+4,y+66,8,6+s,'#222');
bx(r,x-5,y+46,6,20-s,'#d8d0c0','#fff','#a8a090');bx(r,x+5,y+46,6,20+s,'#d8d0c0','#fff','#a8a090');
bx(r,x-7,y+34,18,14,'#6b4a2a','#8a6a3a','#3a2810');
bx(r,x-8,y+14,20,22,'#c8a060','#e0b878','#8a6a38');bx(r,x-6,y+15,16,12,'#aab0bc','#d8dde6','#6a707c');
for(var i=0;i<20;i++)r(x-8+(i*0.8|0),y+15+i,4,2,'#e8802a');
r(x-8,y+34,20,3,'#3a2810');r(x+1,y+33,3,5,'#c9a030');
bx(r,x-12,y+16,6,16,'#c8a060','#e0b878','#8a6a38');ln(r,x+10,y+18,x+14,y+28,'#c8a060');ln(r,x+11,y+18,x+15,y+28,'#c8a060');r(x+12,y+26,5,5,'#e8b890');r(x-12,y+32,5,4,'#e8b890');
ci(r,x+2,y+8,6,'#24140a');ci(r,x+2,y+8,5,'#e8b890');r(x-1,y+8,2,2,'#222');r(x+4,y+8,2,2,'#222');r(x,y+12,5,1,'#a8706a');
r(x-5,y+1,14,6,'#7a808c');r(x-4,y-1,12,3,'#aab0bc');r(x+1,y-4,3,4,'#7a808c');r(x-9,y+6,22,2,'#7a808c');r(x-9,y+6,22,1,'#aab0bc');r(x+9,y+8,3,5,'#7a808c')}
function cav(r,x,y,t,sx){var s=t%2,w=Math.round(Math.sin(t)*2);
ln(r,x-10,y+58,x+12,y+8,'#444');ln(r,x-11,y+58,x+11,y+8,'#444');r(x-12,y+54,6,12,'#8a5a2a');r(x-14,y+52,8,6,'#8a5a2a');
bx(r,x-4,y+68-s,10,6,'#5a3a1a');bx(r,x+6,y+68+s,10,6,'#5a3a1a');
bx(r,x-4,y+52,10,18-s,'#6b3d1a','#8a5a2a','#3a2010');bx(r,x+6,y+52,10,18+s,'#6b3d1a','#8a5a2a','#3a2010');r(x-5,y+50,12,4,'#8a5a2a');r(x+5,y+50,12,4,'#8a5a2a');
bx(r,x-5,y+38,22,14,'#6b3d1a','#8a5a2a','#3a2010');
bx(r,x-6,y+14,22,26,'#c0392b','#e05040','#8a281e');for(var i=0;i<22;i++)r(x-6+(i*0.9|0),y+15+i,4,2,'#2a56a8');
for(var k=0;k<4;k++)r(x+3,y+16+k*5,2,2,'#e8c030');r(x-6,y+38,22,3,'#3a2010');
bx(r,x-11,y+16,6,16,'#c0392b','#e05040','#8a281e');bx(r,x+16,y+16,5,14,'#c0392b','#e05040','#8a281e');r(x-11,y+32,5,4,'#e8b890');r(x+16,y+30,5,4,'#e8b890');
r(x-4,y+12,16,4,'#fff');for(var i=0;i<16;i+=2)r(x-4+i,y+15,1,2,'#d8d8d8');
ci(r,x+4,y+6,6,'#24140a');ci(r,x+4,y+6,5,'#e8b890');r(x+1,y+6,2,2,'#222');r(x+6,y+6,2,2,'#222');r(x+2,y+10,6,1,'#a8706a');r(x+3,y+11,3,1,'#6b3d1a');
r(x-4,y+4,3,14,'#6b3d1a');r(x+9,y+4,3,14,'#6b3d1a');r(x-4,y+18,2,3,'#6b3d1a');
r(x-8,y+1,26,3,'#5a3a1a');r(x-3,y-8,16,10,'#5a3a1a');r(x-3,y-1,16,2,'#c0392b');
for(var i=0;i<14;i++)r(x+10+i,y-10+Math.round(Math.sin((i+t)/3)*2)+(i>>2),2,2,i%2?'#fff':'#e8e8e8')}
D[7]=function(r,t){sk(r,0,80);sk(r,240,80);
for(var i=0;i<5;i++){ci(r,12+i*13+(t%3),22-i,5+i,'rgba(110,110,120,.5)');ci(r,256+i*13-(t%3),28-i,5+i,'rgba(110,110,120,.5)')}
r(0,128,80,52,'#5a7a2a');r(240,128,80,52,'#5a7a2a');r(0,128,80,3,'#74a03a');r(240,128,80,3,'#74a03a');
for(var x=8;x<76;x+=11){r(x,60,1,70,'#8a6a3a');r(x-1,56,3,5,'#ccc')}
for(var x=250;x<316;x+=12){r(x,70,1,60,'#8a6a3a');r(x-1,66,3,4,'#ccc')}
flag(r,6,12,t,'#2a4a8a','#fff');flag(r,254,12,t+1,'#8a1c1c','#e8c030');
ln(r,40,70,20,150,'#8a6a3a');ln(r,41,70,21,150,'#8a6a3a');ln(r,40,70,60,150,'#8a6a3a');ln(r,41,70,61,150,'#8a6a3a');ln(r,40,70,40,150,'#8a6a3a');r(38,62,4,10,'#ddd');r(26,150,6,2,'#8a6a3a');
bx(r,30,100,22,10,'#7a808c','#aab0bc','#4a505c');r(24,108,34,3,'#7a808c');r(39,96,3,5,'#7a808c');
bx(r,16,132,24,22,'#c0392b','#e05040','#8a281e');r(16,136,24,2,'#e8c030');r(16,148,24,2,'#e8c030');for(var k=0;k<4;k++)ln(r,18+k*6,138,24+k*6,148,'#e8d8b8');r(8+(t%2),124,2,16,'#6b4a2a');r(44-(t%2),124,2,16,'#6b4a2a');
bx(r,248,132,46,12,'#444','#666','#222');r(292,134,6,8,'#444');r(246,130,6,16,'#555');ci(r,262,150,11,'#6b4a2a');ci(r,262,150,9,'#8a6a3a');ci(r,262,150,2,'#24140a');for(var k=0;k<8;k++){var a=k*Math.PI/4;ln(r,262,150,262+Math.round(Math.cos(a)*9),150+Math.round(Math.sin(a)*9),'#4a3220')}
for(var i=0;i<3;i++)for(var j=0;j<=i;j++)ci(r,304+j*6-i*3,160+i*5,3,'#333');bx(r,256,104,16,24,'#6b4a2a','#8a6a3a','#3a2810');r(256,110,16,2,'#444');r(256,120,16,2,'#444');

for(var x=0;x<80;x+=7){r(x+(t%2),172,2,6,'#4a6a1a');r(240+x-(t%2),174,2,6,'#4a6a1a')}
if(t%6<3){ci(r,296,126,3,'rgba(255,230,120,.9)');ci(r,300,122,5,'rgba(235,235,235,.85)')}else{ci(r,304,116,6,'rgba(220,220,220,.6)');ci(r,308,108,7,'rgba(200,200,200,.45)')}
bx(r,250,148,20,6,'#444');ci(r,256,158,6,'#6b4a2a');ci(r,256,158,2,'#24140a');var cf=t%30;if(cf<3)ci(r,300,137,4,'rgba(255,220,120,.9)');for(var cs=0;cs<4;cs++){var ca=(cf+cs*7)%30;ci(r,298+(ca>>2),136-(ca>>1),2+(ca/8|0),'rgba(170,160,150,'+(0.6-ca/60).toFixed(2)+')')}for(var ar=0;ar<3;ar++){var ph3=(t*1.5+ar*14)%40;var ay=70-Math.round(Math.sin(ph3/40*Math.PI)*22);r(10+Math.round(ph3*1.8),ay,3,1,'#6b4a2a');r(12+Math.round(ph3*1.8),ay,1,1,'#c9c9d0')}};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,flame=u.flame,gull=u.gull;
function skyg(r,x0,w,y1,cols){var n=cols.length;for(var k=0;k<n;k++)r(x0,k*(y1/n),w,y1/n+1,cols[k])}
function smoke(r,cx,cy,t,n){for(var k=0;k<n;k++){var p=(t*2+k*4)%(n*4);var yy=cy-Math.round(p*1.8);var xx=cx+Math.round(p*0.8)+Math.round(Math.sin((p+k)/3));var sz=3+(p>>2);ci(r,xx,yy,sz,p<n*2?'rgba(70,70,70,.8)':'rgba(130,130,130,.55)')}}
function ring(r,x,y,rad,c){for(var j=-rad;j<=rad;j++)for(var i=-rad;i<=rad;i++){var d=i*i+j*j;if(d<=rad*rad&&d>=(rad-1)*(rad-1)*0.8)r(x+i,y+j,1,1,c)}}
D[4]=function(r,t){var sk=['#7fb6e0','#98c8ea','#b0d6f0','#c8e4f4','#dcecf8'];skyg(r,0,80,170,sk);skyg(r,240,80,170,sk);
r(0,168,80,12,'#5f8a3a');r(0,168,80,2,'#6aa044');
// keep
r(8,62,64,106,'#b8b2a0');r(8,62,6,106,'#d0cab8');r(62,62,10,106,'#8f897a');for(var i=0;i<6;i++)r(8+i*11,50,7,12,'#b8b2a0');r(8,60,64,3,'#a09a88');
for(var y=70;y<168;y+=9){r(8,y,64,1,'#a09a88');for(var x=(((y-70)/9|0)%2?14:20);x<70;x+=12)r(x,y,1,9,'#a09a88')}
for(var k=0;k<2;k++){var x=22+k*28;r(x,82,4,16,'#2a2018');r(x-1,80,6,3,'#2a2018');r(x,102,4,2,'#8a826e')}
r(34,112,12,22,'#2a2018');ci(r,40,112,6,'#2a2018');/* the gate: stone surround, dark passage, and two oak doors that swing open, then shut */ci(r,40,142,15,'#6b5f4c');r(26,142,28,26,'#1a1208');ci(r,40,142,13,'#1a1208');var gph=(t%40)/40;var gop=gph<0.15?gph/0.15:(gph<0.6?1:(gph<0.75?1-(gph-0.6)/0.15:0));var glw=Math.round(14*(1-gop));if(glw>0){r(26,144,glw,24,'#5a3a20');r(54-glw,144,glw,24,'#5a3a20');r(26,150,glw,1,'#222');r(54-glw,156,glw,1,'#222');r(26+(glw>>1),144,1,24,'#3a2410');r(54-glw+(glw>>1),144,1,24,'#3a2410')}function kn(x,y,st){r(x,y,4,4,'#aab2bc');r(x,y+2,4,1,'#24140a');r(x-1,y+4,6,6,'#8a909c');r(x,y+5,4,4,'#c0392b');r(x-2,y+4,2,4,'#6b4a2a');r(x+5,y-3,1,12,'#6b4a2a');r(x+5,y-4,1,2,'#c9c9d0');r(x,y+10,2,3+st,'#5a5f6a');r(x+3,y+10,2,3-st,'#5a5f6a');r(x,y+13+st,2,1,'#222');r(x+3,y+13-st,2,1,'#222')}for(var k2=0;k2<2;k2++){var age=(t*0.6+k2*15)%30;if(gop<0.5&&age<14)continue;kn(38-Math.round(age*0.9),150+Math.round(age*0.45),Math.round(t/2)%2)}
r(40,22,2,30,'#6b4a2a');for(var i=0;i<24;i++)r(42+i,22+Math.round(Math.sin((i+t*2)/4)*2),1,14,'#b5532f');r(48,27,8,2,'#e8c030');r(51,24,2,8,'#e8c030');
flame(r,12,150,t,0,1);r(10,154,6,2,'#555');flame(r,68,150,t,2,1);r(66,154,6,2,'#555');
// motte and bailey
for(var y=96;y<170;y++){var hw=16+Math.round((y-96)*0.5);r(Math.max(240,280-hw),y,Math.min(80,hw*2),1,y%4?'#6a9a3a':'#5f8a3a')}
for(var x=244;x<318;x+=4){var yy=92+Math.round(Math.max(0,Math.abs(x-280)-16)*1.0);r(x,yy,3,14,'#6b4a2a');r(x+1,yy-2,1,2,'#6b4a2a')}
r(262,56,36,40,'#8a6a3a');for(var x=264;x<298;x+=4)r(x,56,1,40,'#6b4a2a');r(272,68,8,12,'#222');r(274,76,6,2,'#6b4a2a');
r(258,50,44,6,'#6b3d1a');r(262,44,36,6,'#7a4a2a');r(268,38,24,6,'#7a4a2a');r(274,32,12,6,'#7a4a2a');
r(280,12,2,22,'#6b4a2a');for(var i=0;i<18;i++)r(282+i,12+Math.round(Math.sin((i+t*2+2)/4)*2),1,9,'#b5532f');r(288,15,6,2,'#e8c030');
r(272,140,16,28,'#3a2a1a');ci(r,280,142,8,'#3a2a1a');r(240,160,80,8,'#4f7a3a');
for(var y=150;y<180;y+=4){}};
D[5]=function(r,t){var sk=['#9ed0ee','#b4dcf2','#c8e6f6','#dcf0fa','#eaf6fc'];skyg(r,0,80,150,sk);skyg(r,240,80,150,sk);
function house(x,w,top,c,trim){r(x,top,w,150-top,c);r(x+2,top-5,w-4,5,c);r(x+5,top-10,w-10,5,c);r(x+8,top-15,w-16,5,c);r(x+11,top-19,w-22,4,c);r(x+(w>>1)-1,top-26,2,8,'#e8c030');ci(r,x+(w>>1),top-27,2,'#e8c030');
r(x,top,w,2,trim);r(x+2,top-5,w-4,1,trim);r(x+5,top-10,w-10,1,trim);for(var y=top+8;y<138;y+=16){for(var k=0;k<3;k++){var wx=x+4+k*Math.floor((w-8)/3);r(wx-1,y-2,7,1,trim);r(wx,y,5,10,'#2a2018');r(wx+2,y,1,10,'#6a5a40');r(wx,y+4,5,1,'#6a5a40')}}
r(x+(w>>1)-4,134,8,16,'#3a2a1a');ci(r,x+(w>>1),134,4,'#3a2a1a')}
house(0,26,74,'#b5502a','#f0e6cc');house(26,26,50,'#d8b868','#fff6dc');house(52,28,92,'#6a8aa8','#e8f0f8');
wave(r,t,150,30,'#3a6a8a','#2f5a7a','#cfe0ee',0,80);r(0,148,80,3,'#6b4a2a');var by2=Math.round(Math.sin(t/2));r(12,158+by2,22,4,'#5a3a1a');r(12,158+by2,22,1,'#8a5a2a');r(16,152+by2,1,6,'#6b4a2a');r(17,152+by2,6,3,'#eee');
r(250,70,50,80,'#9a4a3a');for(var y=76;y<146;y+=8)for(var x=(y%16?250:256);x<298;x+=12)r(x,y,5,1,'#7a3a2a');r(258,112,14,38,'#2a2018');ci(r,265,112,7,'#2a2018');r(278,112,14,38,'#2a2018');ci(r,285,112,7,'#2a2018');r(262,84,3,8,'#2a2018');r(284,84,3,8,'#2a2018');
r(246,40,58,30,'#6b4a2a');for(var x=248;x<302;x+=10){ln(r,x,40,x+10,70,'#4a3220');ln(r,x+10,40,x,70,'#4a3220')}r(246,40,58,2,'#3a2410');r(246,68,58,2,'#3a2410');r(266,46,10,12,'#222');
r(244,34,62,6,'#5a2a1a');r(250,28,50,6,'#6a3a2a');r(258,22,34,6,'#5a2a1a');r(266,16,18,6,'#6a3a2a');r(274,6,2,12,'#6b4a2a');r(276,6+(t%2),10,6,'#c0392b');
ring(r,300,56,12,'#6b4a2a');ring(r,300,56,10,'#6b4a2a');ci(r,300,56,2,'#3a2410');for(var k=0;k<4;k++){var a=t*0.5+k*Math.PI/2;ln(r,300,56,300+Math.round(Math.cos(a)*11),56+Math.round(Math.sin(a)*11),'#6b4a2a')}
r(300,48,20,3,'#6b4a2a');var h=((t*2)%28);r(317,51,1,24+h,'#444');bx(r,310,75+h,14,10,'#a8703a','#c8903a','#6a4a22');
bx(r,248,150,58,10,'#4a2a10','#6a4a2a','#2a1a08');r(262,98,2,52,'#3a2410');r(286,106,2,44,'#3a2410');r(256,112,16,2,'#eee');r(280,118,14,2,'#eee');r(250,150,60,2,'#6b3d1a');
gull(r,250+(t*3)%50,24+(t%2),t);gull(r,20+Math.round(Math.sin(t/4)*12),40+Math.round(Math.cos(t/4)*4),t+3);gull(r,300+Math.round(Math.cos(t/5)*10),30+Math.round(Math.sin(t/5)*5),t+5)};
D[8]=function(r,t){var sk=['#8a98a4','#9aa6b0','#aab4bc','#bac4cc','#cad2d8'];skyg(r,0,80,170,sk);skyg(r,240,80,170,sk);
r(0,100,80,70,'#9a4a3a');for(var y=104;y<168;y+=6)r(0,y,80,1,'#7a3a2a');for(var i=0;i<4;i++){r(i*20,84,12,16,'#7a3a2a');r(i*20+12,92,8,8,'#6a3030');r(i*20+2,86,8,6,'#8ab')}
for(var y=112;y<160;y+=16)for(var x=4;x<76;x+=12){r(x,y,8,10,((t+(x>>2)+y)%9<6)?'#f5c542':'#6a5a30');r(x+3,y,1,10,'#3a2a18')}
r(12,40,12,60,'#8a3a2a');r(10,40,16,4,'#444');r(12,64,12,2,'#e8d8b8');r(52,56,10,44,'#8a3a2a');r(50,56,14,3,'#444');r(52,76,10,2,'#e8d8b8');
smoke(r,18,38,t,8);smoke(r,57,54,t+3,7);r(0,168,80,12,'#3a3a32');r(0,166,80,2,'#555');
r(256,28,12,106,'#8a3a2a');r(254,28,16,4,'#444');r(256,52,12,2,'#e8d8b8');smoke(r,262,26,t+2,8);
r(244,120,40,48,'#a8704a');r(284,132,36,36,'#8a5a3a');for(var y=124;y<164;y+=14)for(var x=248;x<282;x+=12){r(x,y,5,8,'#f5c542');r(x+2,y,1,8,'#6a4a22')}for(var y=136;y<164;y+=14)for(var x=288;x<318;x+=12){r(x,y,5,8,((t+x)%7<5)?'#f5c542':'#6a5a30')}r(250,114,4,6,'#6a3a2a');r(270,114,4,6,'#6a3a2a');r(294,126,4,6,'#6a3a2a');smoke(r,252,112,t+1,3);
r(240,164,80,4,'#555');for(var x=240;x<320;x+=6)r(x,168,3,3,'#6b4a2a');
var x=((t*3)%130)-50+240;bx(r,x,146,34,14,'#222','#444','#111');bx(r,x+22,138,12,10,'#222','#444','#111');bx(r,x+4,140,14,8,'#a33','#c55','#711');ci(r,x+8,162,5,'#444');ci(r,x+24,162,5,'#444');r(x-18,150,16,10,'#a33');r(x-38,150,16,10,'#36a');smoke(r,x+30,136,t,3)};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,flame=u.flame,gull=u.gull;
function rose(r,x,y,s){ci(r,x,y,s,'#b22');ci(r,x,y,Math.max(1,Math.round(s*0.62)),'#fff');ci(r,x,y,Math.max(1,Math.round(s*0.25)),'#e8c030');for(var k=0;k<5;k++){var a=k*Math.PI*2/5;ci(r,x+Math.round(Math.cos(a)*s),y+Math.round(Math.sin(a)*s),Math.max(1,s>>2),'#b22')}}
function palm(r,x,y,h,t,lean){var tx=x,ty=y;for(var i=0;i<h;i++){tx=x+Math.round(i*lean);ty=y-i;r(tx,ty,3,1,'#6b4a2a')}for(var k=-3;k<=3;k++){var sw=Math.round(Math.sin((t+k)/2));ln(r,tx+1,ty,tx+1+k*7,ty+10-Math.abs(k)*2+sw,'#2f8a3a');ln(r,tx+2,ty,tx+2+k*7,ty+11-Math.abs(k)*2+sw,'#3aaa4a')}}
D[6]=function(r,t){r(0,0,80,180,'#4a3020');r(240,0,80,180,'#4a3020');for(var x=0;x<80;x+=10){r(x,0,1,166,'#3a2414');r(240+x,0,1,166,'#3a2414')}
for(var y=8;y<110;y+=28){for(var x=2;x<80;x+=20){bx(r,x,y,16,22,'#5a3d28','#7a5a3a','#3a2414');r(x+3,y+3,10,16,'#4a3020');r(x+6,y+3,1,16,'#6b4a2a');r(x+10,y+3,1,16,'#6b4a2a')}}
r(0,0,80,4,'#2a1608');r(240,0,80,4,'#2a1608');
bx(r,16,6,48,70,'#e8e8e0','#fff','#c8c8c0');r(40,6,24,70,'#2a6a3a');r(16,76,48,4,'#c9a03a');for(var k=0;k<6;k++)r(18+k*8,80,4,6,(k%2)?'#2a6a3a':'#e8e8e0');rose(r,40,38,14);
bx(r,6,96,68,68,'#8a8478','#a8a298','#5a544a');r(14,106,52,58,'#1a0e08');r(2,90,76,8,'#6b6458');r(6,98,68,2,'#a8a298');flame(r,40,160,t,0,3);flame(r,28,160,t,1,2);flame(r,52,160,t,2,2);glow_(r,40,150,t);for(var sp=0;sp<5;sp++){var sy3=150-((t*3+sp*11)%50);r(34+((sp*7+(t>>2))%12),sy3,1,1,'#ffb030')}r(18,150,44,3,'#555');
for(var x=244;x<316;x+=4){}bx(r,252,22,56,76,'#2a3a5a','#4a5a8a','#1a2438');for(var k=0;k<14;k++){ln(r,252,22+k*6,308,22+k*6+56,'#6a7a6a');ln(r,252,22+k*6+56,308,22+k*6,'#6a7a6a')}r(252,22,56,3,'#5a3d28');r(252,95,56,3,'#5a3d28');r(278,22,4,76,'#5a3d28');
bx(r,250,2,60,16,'#2a1608');for(var k=0;k<7;k++)r(254+k*8,2,2,16,'#c9a03a');for(var k=0;k<4;k++)r(250,5+k*3,60,1,'#c9a03a');
bx(r,244,120,72,8,'#7a4a24','#9a6a3a','#4a2a10');r(250,128,6,36,'#5a3418');r(304,128,6,36,'#5a3418');r(244,138,72,3,'#6b3d1a');
[254,280,304].forEach(function(x,i){r(x,100,2,20,'#eee');r(x-1,98+((t+i)%2),4,3,'#e8501a');r(x,99+((t+i)%2),2,2,'#f5c542');r(x-2,118,6,2,'#c9a03a')});
bx(r,262,108,24,6,'#c9a03a','#e8c850','#8a6a10');ci(r,274,104,6,'#a8502a');r(268,100,12,3,'#c8803a');bx(r,292,108,8,10,'#c9a03a','#e8c850','#8a6a10');r(294,106,4,2,'#b22');bx(r,244,114,10,6,'#d8b868');
rose(r,300,60,0);r(240,168,80,12,'#3a2414');var dx2=240+((t*0.8)%64);var dl=Math.round(t/2)%2;r(dx2,160,9,5,'#222');r(dx2+7,156,4,4,'#222');r(dx2+1,165,1,3-dl,'#222');r(dx2+6,165,1,3+dl,'#222');r(dx2-2,158,2,1,'#222')};
function glow_(r,x,y,t){for(var k=3;k>=1;k--)ci(r,x,y,k*8+(t%4<2?2:0),'rgba(255,160,60,.08)')}
D[9]=function(r,t){var sk=['#9ed0ee','#b4dcf2','#c8e6f6','#dcf0fa','#eaf6fc'];for(var k=0;k<5;k++){r(0,k*34,80,35,sk[k]);r(240,k*34,80,35,sk[k])}
r(0,110,80,18,'#2f6a3a');for(var x=-4;x<84;x+=12)ci(r,x,112+(x%5),9,x%2?'#2f5a2f':'#3a7a3a');palm(r,12,126,54,t,0.12);palm(r,58,126,44,t+2,-0.1);palm(r,36,126,36,t+4,0.05);
wave(r,t,126,54,'#4a7a9a','#3f6f8a','#b8d8e8',0,80);var b=(t%4<2)?0:1;
bx(r,6,138+b,66,12,'#f2ede0','#fff','#c9c3b0');r(6,148+b,66,2,'#c0392b');bx(r,16,120+b,44,18,'#f2ede0','#fff','#c9c3b0');for(var k=0;k<5;k++)bx(r,20+k*8,125+b,5,6,'#4a8ac8','#8ac','#2a5a88');r(16,118+b,44,2,'#c0392b');bx(r,26,104+b,10,18,'#222','#444','#111');r(26,104+b,10,3,'#c0392b');bx(r,44,108+b,8,14,'#222','#444','#111');r(44,108+b,8,3,'#c0392b');ci(r,62,142+b,8,'#a33');ci(r,62,142+b,6,'#e8d8b8');for(var k=0;k<8;k++){var a=k*Math.PI/4+t*0.4;ln(r,62,142+b,62+Math.round(Math.cos(a)*7),142+b+Math.round(Math.sin(a)*7),'#a33')}
for(var k=0;k<4;k++){ci(r,31+k*7+(t%2)*2,96+b-k*9,3+(k>>1),'rgba(235,235,235,.85)')}r(60,100+b,1,20,'#24140a');r(61,100+b+(t%2),10,6,'#c0392b');
for(var fs=0;fs<4;fs++){var fo=(t*2+fs*5)%12;r(56+fo,150+b,1,1,'#fff')}gull(r,(t*1.2)%110-20,20+(t%3),t);for(var sp2=0;sp2<6;sp2++)r(4+((sp2*17+t*2)%70),114+(sp2%3)*5,2,1,'#fff7d0');
// right: desk of exploration
var mx=250,my=22,pk='#e8829a',cr='#e8dcb0';bx(r,mx-3,my-4,66,62,'#8a6a3a','#a8803a','#5a3d18');r(mx-1,my-2,62,58,'#a8cce0');
r(mx+4,my+4,16,8,pk);r(mx+6,my+12,12,6,cr);r(mx+8,my+18,6,4,cr);r(mx+22,my+3,6,5,cr);r(mx+14,my+25,8,14,cr);r(mx+16,my+39,5,7,cr);
r(mx+29,my+8,2,3,pk);r(mx+31,my+9,8,5,cr);r(mx+30,my+16,12,18,cr);r(mx+33,my+16,5,3,pk);r(mx+37,my+21,4,7,pk);r(mx+33,my+30,7,5,pk);r(mx+29,my+22,4,4,pk);r(mx+40,my+27,3,6,cr);
r(mx+39,my+5,19,10,cr);r(mx+43,my+16,5,6,pk);r(mx+51,my+17,3,5,pk);r(mx+48,my+32,10,7,pk);r(mx+59,my+41,2,4,pk);r(mx+55,my+25,3,3,pk);
for(var k=0;k<14;k++){var q=k+((t>>1)%2);r(mx+30+Math.round(q*1.1),my+11+Math.round(Math.sin(q/3)*2)+Math.round(q*1.1),1,1,'#b22')}r(mx+31+((t*2)%16),my+36-Math.round(((t*2)%16)*0.1),2,2,'#fff');
for(var x=mx;x<mx+60;x+=15)r(x,my-2,1,58,'rgba(255,255,255,.25)');for(var y=my+8;y<my+54;y+=14)r(mx-1,y,62,1,'rgba(255,255,255,.25)');ci(r,mx+3,my+50,3,'#fff');ln(r,mx+3,my+50,mx+3,my+47,'#b22');
bx(r,244,128,72,8,'#6b3d1a','#8a5a2a','#3a2010');r(250,136,6,28,'#5a3418');r(304,136,6,28,'#5a3418');
r(270,120,2,8,'#8a6a10');ci(r,271,106,14,'#2a5a8a');ci(r,271,106,13,'#2a6aa8');r(262,98,8,10,'#4a8a3a');r(274,104,10,8,'#4a8a3a');r(266,114,6,5,'#4a8a3a');r(258,106,26,1,'#1a3a5a');for(var k=0;k<4;k++){var a=t*0.3+k;r(271+Math.round(Math.sin(a)*12),106+Math.round(Math.cos(a)*3),1,10,'rgba(255,255,255,.18)')}r(268,120,10,3,'#c9a03a');
ln(r,288,110,314,92,'#c9a03a');ln(r,289,110,315,92,'#c9a03a');ln(r,288,111,314,93,'#a8801a');r(310,88,8,6,'#c9a03a');ln(r,296,114,290,128,'#5a3418');ln(r,306,102,314,128,'#5a3418');
ci(r,252,122,5,'#c9a03a');ci(r,252,122,4,'#fff');ln(r,252,122,252+Math.round(Math.sin(t)*3),122-Math.round(Math.cos(t)*3),'#b22')};
})();
(function(){
var G=window.GCSE_BORDERS,D=G.D,ci=G._u.ci,bx=G._u.bx;
function berg(r,x,y,w,h){for(var k=0;k<h;k++){var hw=Math.round(w/2*(1-Math.abs(k-h/2)/(h/2)*0.6));r(x+w/2-hw,y+k,hw*2,1,k<h/3?'#ffffff':'#c8e6f6')}}
})();
(function(){
var G=window.GCSE_BORDERS,D=G.D,ci=G._u.ci,bx=G._u.bx;
function sea(r,y0,y1,t){for(var y=y0;y<y1;y+=4){r(0,y,320,4,(y/4|0)%2?'#2f6a8a':'#3a7a9a');for(var x=(y/4|0)%8;x<320;x+=14)r(x+((t+y)%6),y+1,4,1,'#8ac0d8')}}
function hull(r,x,y,w,c){r(x,y,w,8,c);r(x,y+8,w,2,'#1a2a3a');r(x+2,y-3,w-4,3,'#e8e0cc');for(var k=0;k<3;k++)r(x+4+k*(w/4|0),y-10,4,7,'#e8e0cc');r(x+(w>>1),y-16,1,6,'#6b4a2a')}
})();
(function(){
var G=window.GCSE_BORDERS,D=G.D,ci=G._u.ci,ln=G._u.ln,bx=G._u.bx;
function st(r,n,seed,c){for(var i=0;i<n;i++){var x=(i*seed)%320,y=(i*(seed/2|0)+7)%96;if(x<80||x>=240)r(x,y,1,1,c)}}
function ridge(r,x0,x1,base,amp,c,seed){for(var x=x0;x<x1;x++){var h=Math.round(amp*(0.5+0.5*Math.sin(x/seed))+amp*0.3*Math.sin(x/(seed*0.37)));r(x,base-h,1,h,c)}}
function aurora(r,t,y0,amp){var cs=['#3ad08a','#5ae0b0','#2ab0a0','#7a6ae0'];for(var k=0;k<4;k++){for(var x=0;x<320;x+=2){if(x>80&&x<240)continue;var yy=y0+k*6+Math.round(Math.sin((x+t*4+k*50)/18)*amp);r(x,yy,2,4,cs[k]);r(x,yy+4,2,2,'rgba(60,200,160,.25)')}}}
D[16]=function(r,t){
/* Shackleton. Left panel (x 0-80, the phone view and the desktop left panel): the Endurance is caught between two bergs,
   crushed and sinks; the camp is set up on the ice and a lifeboat leaves. Right panel (x 240-320): a penguin colony on the ice. */
var p=(t%150)/150;
var lerp=function(a,b,u){return a+(b-a)*Math.max(0,Math.min(1,u))};
var cl=function(u){return Math.max(0,Math.min(1,u))};
var floe=function(x,y,w,h){r(x-1,y-1,w+2,h+2,'#5a7a92');r(x,y,w,h,'#dcecf6');r(x,y,w,1,'#ffffff');r(x+1,y+h-1,Math.max(0,w-2),1,'#8fb4cc')};
var WL=110;                       /* waterline: the sea surface the hull sits in */
for(var y=0;y<120;y++){var f=y/120;var c=f<0.5?'#0a1a30':(f<0.8?'#0e2a44':'#17405a');r(0,y,320,1,c)}
st(r,70,97,'#fff');st(r,30,53,'#9ac8e0');
aurora(r,t,14,3);
ridge(r,0,320,116,18,'#1c3a58',9);ridge(r,0,320,116,10,'#26486a',6);
/* ice plain and the open sea between the floes */
for(var y2=116;y2<180;y2++){var f2=(y2-116)/64;r(0,y2,320,1,f2<0.5?'#dcecf6':'#c4dcec')}
for(var i=0;i<26;i++){var sx0=(i*31)%320,sy0=118+(i*7)%56;if(sx0>=70&&sx0<236){r(sx0,sy0,10+(i%5)*2,1,'#a8c8dc');r(sx0+3,sy0+2,6,1,'#f4fbff')}}
/* the ship, in the left panel: sails in from behind the menu, then the bergs close and crush her */
var SX=40;
var sx=p<0.14?lerp(110,SX,p/0.14):SX;
var cu=cl((p-0.32)/0.10);                 /* crush: 0 to 1 as the bergs press in */
var sinkU=cl((p-0.42)/0.13), s=Math.round(sinkU*18), tilt=sinkU*0.45;
var inward=Math.round(cu*6);
var dyS=function(x){return Math.round(tilt*(x-sx))+s};
var pix=function(x,y,c){if(x>=0&&x<320&&y>=0&&y<WL+8)r(x,y,1,1,c)};
var rr=function(x,y,w,h,c){if(y>=0&&y<WL+8){var hh=Math.min(h,WL+8-y);if(hh>0)r(x,y,w,hh,c)}};
if(sinkU<=0.6){
/* hull: black, rounded stern to the left, raked bow to the right; squashed and buckled by the bergs */
var hullTop=99;
for(var x=sx-30+inward;x<=sx+26-inward;x++){var u=(x-(sx-30))/56;var depth=Math.max(3,Math.round((11-cu*3)*Math.sqrt(Math.sin(Math.PI*Math.max(0,Math.min(1,u))))));var bow=x>sx+14?Math.round((x-sx-14)*0.5):0;var bulge=Math.round(cu*2*Math.sin(Math.PI*u));var top=hullTop+dyS(x)+bulge-bow;
  pix(x,top-1,'#000');
  for(var k=0;k<depth;k++)pix(x,top+k,k==0?'#8a8a92':(k<depth-2?'#1a1a22':'#0c0c12'));
  pix(x,top+depth,'#000')}
/* deck house */
rr(sx-10,hullTop+dyS(sx-10)-4,8,4,'#2a2a32');
/* the white funnel, with a black band at the top, amidships between the middle and rear masts */
var fx=sx+4,fy=hullTop+dyS(fx)-10;
rr(fx,fy,5,10,'#f2f2f0');rr(fx,fy,5,2,'#1a1a22');rr(fx,fy+9,5,1,'#8a8a92');
/* masts with square sails; the middle mast leans and snaps as the bergs close */
var mt=[sx-18,sx-2,sx+12];
for(var m=0;m<3;m++){var mx=mt[m];var base=hullTop+dyS(mx);var lean=(m===1)?Math.round(cu*4):0;var h=(m===1&&cu>0.85)?26:40;
  for(var j=0;j<h;j++){var off=Math.round(lean*(j/40));pix(mx+off,base-j,'#6b4a2a')}
  if(h>=40){for(var j2=0;j2<12;j2++)for(var i2=0;i2<12;i2++){var c2=(i2==5)?'#c8c0a8':'#e8e0c8';if(j2==0||j2==11)c2='#8a8270';pix(mx-6+i2+lean,base-30+j2,c2)}
    for(var q=mx-7;q<=mx+6;q++)pix(q,base-31,'#6b4a2a')}
}
var bx2=sx+26,by2=hullTop+dyS(bx2);
for(var q2=0;q2<=10;q2++)pix(bx2+q2,by2-2-(q2>>1),'#6b4a2a');
/* splinters flying off the crush */
if(cu>0.5)for(var sp=0;sp<6;sp++){var sy3=(t*3+sp*11)%20;pix(sx-8+sp*3,hullTop-sy3,'#8a6a3a')}
}
/* the sea surface: the hull sits in it, and it covers the hull as she sinks */
r(0,WL,320,8,'#1f5a80');r(0,WL,320,1,'#5a9ac0');
for(var w=0;w<40;w++){var wx=(w*29+t*2)%320;r(wx,WL+3+(w%3),6,1,'#4a86b0')}
/* bubbles rise from where she went down */
if(sinkU>0.5&&p<0.6)for(var bb=0;bb<6;bb++){var by4=WL-((t*2+bb*9)%14);r(sx-12+bb*5,by4,1,1,'rgba(230,245,255,.8)')}
/* the camp floe, drifting, once she is gone: on the foreground ice in front of the sea, inside the left panel */
if(p>=0.56){
  var cd=Math.round((p-0.56)*8);
  floe(10+cd,152,64,8);
  /* canvas tents: pale fabric, dark outline, a dark doorway opening at the front */
  var tent=function(tx,ty,w,h){
    for(var j=0;j<h;j++){var hw=Math.round((w/2)*(1-j/h));var y=ty-j;r(tx+w/2-hw-1,y,1,1,'#08080c');r(tx+w/2+hw,y,1,1,'#08080c');r(tx+w/2-hw,y,hw*2,1,j<h-2?'#e8dcc0':'#c9b890')}
    r(tx,ty+1,w+2,1,'#08080c');
    var dx=tx+Math.floor(w/2)-2;
    r(dx,ty-3,4,3,'#1a120a');r(dx+1,ty-4,2,1,'#1a120a');
    r(dx-1,ty,1,1,'#08080c');r(dx+4,ty,1,1,'#08080c');
  };
  tent(18+cd,151,18,13);tent(42+cd,151,15,10);
  r(55+cd,136,1,16,'#4a3a2a');var fl=(t%4<2)?0:1;r(56+cd,136,6+fl,4,'#c33');
}
/* the lifeboat leaves the camp: it is pushed out onto the sea and sails right, out of the left panel */
if(p>=0.64){
  var lx=Math.round(12+(p-0.64)*260),lyb=WL-4;
  rr(lx,lyb,14,4,'#2a1a0a');rr(lx,lyb,14,1,'#e8e0cc');
  for(var j4=0;j4<12;j4++)pix(lx+6,lyb-j4,'#6b4a2a');
  for(var j3=0;j3<8;j3++)rr(lx+7,lyb-11+j3,8-j3,1,'#f4f0e6');
}
/* the bergs: in front of the hull, closing from either side, pressing in and holding */
var berg=function(x,base,w,h){for(var j=0;j<h;j++){var f3=j/h;var hw=Math.max(1,Math.round((w/2)*(0.45+0.55*Math.sqrt(f3))));var y=base-h+j;
  r(x-hw,y,hw*2,1,j<2?'#ffffff':(j<h*0.6?'#e4f2fa':'#b8d6e8'));r(x-hw-1,y,1,1,'#5a7a92');r(x+hw,y,1,1,'#5a7a92');if(hw>2)r(x+hw-2,y,2,1,'#8fb4cc')}
  r(x-(w/2|0)-1,base,w+2,1,'#5a7a92')};
var lTouch=sx-30, rTouch=sx+26;
var lbx=p<0.10?-40:lerp(-40,lTouch-8,(p-0.10)/0.22)+(cu>0?inward:0);
var rbx=p<0.10?110:lerp(110,rTouch+8,(p-0.10)/0.22)-(cu>0?inward:0);
if(p>=0.56){lbx=lerp(lTouch-8,-40,(p-0.56)/0.2);rbx=lerp(rTouch+8,110,(p-0.56)/0.2)}
berg(lbx,116,28,26);berg(rbx,116,28,26);
/* the right panel: a penguin colony standing on a floe, a chick among them, waddling in place */
var pg=function(x,y,c,ph){var b=(t+ph)%8<4?0:-1;y+=b;
  r(x-2,y-10,5,5,c);r(x-3,y-6,7,6,c);r(x-2,y-5,5,5,'#f4f4f2');
  r(x+3,y-8,2,1,'#f0a030');r(x-4,y-5,1,3,c);r(x+4,y-5,1,3,c);
  r(x-2,y,2,1,'#f0a030');r(x+1,y,2,1,'#f0a030')};
/* background orca, further back in the sea: it breaks the sea surface, shows its dorsal fin and back, then dives beneath the surface; it returns on a cycle */
var OWV=118, OTOP=110, oph=(t%18)/18;
var oup=oph<0.3?oph/0.3:(oph<0.55?1:(oph<0.85?1-(oph-0.55)/0.3:0));
var ohx=292+Math.round(Math.sin(t/3)), ohy=Math.round(OWV-oup*8);
var ocl=function(x,y,w,h,c){var y0=Math.max(y,OTOP),y1=Math.min(y+h,OWV);if(y1>y0)r(x,y0,w,y1-y0,c)};
if(oup>0){
  var ob='#14141c', owh='#f0f0f0';
  ocl(ohx+6,ohy-4,2,1,ob);ocl(ohx+5,ohy-3,3,1,ob);ocl(ohx+5,ohy-2,2,1,ob);
  ocl(ohx+1,ohy,12,5,ob);
  ocl(ohx-1,ohy+1,3,2,ob);ocl(ohx-3,ohy-1,2,2,ob);ocl(ohx-3,ohy+3,2,2,ob);
  ocl(ohx+3,ohy+3,8,2,owh);
  ocl(ohx+9,ohy+1,2,1,owh);
}
floe(242,140,76,12);
pg(256,140,'#14141c',0);pg(270,140,'#14141c',3);pg(298,140,'#14141c',5);pg(312,140,'#14141c',1);
pg(284,140,'#14141c',2);
/* snow storm over the whole scene */
r(0,0,320,180,'rgba(220,236,246,0.10)');
for(var k=0;k<70;k++){var sx2=((k*37+t*5-k%4*3)%340)-10,sy2=((k*53+t*7)%190)-6;var fz=k%3;r(sx2,sy2,fz?1:2,fz?1:2,fz?'rgba(255,255,255,.9)':'rgba(255,255,255,.7)');if(k%2)r(sx2-3,sy2-1,3,1,'rgba(255,255,255,.4)')}
};
D[17]=function(r,t){
for(var y=0;y<100;y++){var f=y/100;var c=f<0.45?'#1a2a50':(f<0.75?'#5a3a6a':(f<0.9?'#b8546a':'#f0844a'));r(0,y,320,1,c)}
for(var k=0;k<8;k++){r(((k*53+t*2)%360)-20,30+k*6,50,1,'rgba(255,220,180,.10)')}
r(260,16,12,12,'#fff3d0');r(264,18,8,8,'#fff8e8');
st(r,40,77,'#fff');
r(0,100,320,80,'#1a4a66');
for(var y=104;y<180;y+=4){for(var x=((y/4|0)%3)*5;x<320;x+=15){r(x+((t+y)%7),y,6,1,'#4a8aaa');r(x+2+((t+y)%5),y+2,3,1,'#9ad0e8')}}
// left: Spanish galleon in profile
var gx=6,gy=118;
r(gx-1,gy-1,72,12,'#120a04');r(gx,gy,70,10,'#5a3418');r(gx,gy,70,1,'#8a5a2a');r(gx,gy+7,70,3,'#4a2a12');r(gx+2,gy+10,66,4,'#3a2010');r(gx+4,gy+14,62,2,'#2a1608');
r(gx+64,gy-4,6,6,'#5a3418');
for(var k=0;k<7;k++)r(gx+8+k*8,gy+3,3,3,'#1a0e06');
r(gx+4,gy-6,62,2,'#c9a030');
r(gx+4,gy-14,18,8,'#7a4a24');r(gx+44,gy-14,22,8,'#7a4a24');r(gx+4,gy-14,62,1,'#c9a030');
for(var k=0;k<5;k++)r(gx+8+k*10,gy-11,3,3,'#1a0e06');
for(var k=0;k<6;k++)r(gx+48+k*3,gy-11,2,3,'#1a0e06');
for(var k=0;k<3;k++){var mx=gx+18+k*20;r(mx,gy-70,2,70,'#6b4a2a');
  var sh=k===1?2:0;r(mx-15,gy-63,32,24,'#120a04');r(mx-14,gy-62,30,22,'#e8dcc0');r(mx-14,gy-62,30,2,'#c9bfa0');r(mx-14,gy-40,30,1,'#c9bfa0');
  r(mx-12,gy-48,26,5,'#c0392b');r(mx-8,gy-46,4,2,'#fff');r(mx+4,gy-46,4,2,'#fff');
  r(mx-14,gy-60+sh,30,1,'#fff')}
r(gx+30,gy-82,2,12,'#6b4a2a');r(gx+31,gy-82,10,6,'#c0392b');r(gx+32,gy-80,5,2,'#e8c030');
for(var p=0;p<4;p++){var py=gy-18-p*2,pp=(t+p*3)%12;ci(r,gx+74+pp,py-pp,2,'rgba(230,230,230,.55)')}
ci(r,gx+70,gy-30,6,'rgba(200,190,190,.2)');
// fireships on both panels, burning and trailing smoke
var fship=function(r,fx,fy,t,k){ci(r,fx+13,fy+2,18,'rgba(255,120,40,.14)');r(fx,fy,26,8,'#3a2010');r(fx+2,fy-2,22,2,'#5a3418');r(fx+4,fy-14,2,12,'#4a2a10');
  for(var j=0;j<4;j++){var fl=(t+j+k)%4,x2=fx+3+j*5;r(x2,fy-12-fl*2,4,8+fl*2,(j+k)%2?'#ff7a2a':'#ffb030');r(x2+1,fy-16-fl*2,2,5,'#ffe060')}
  for(var s2=0;s2<4;s2++){var sy=fy-22-((t*2+s2*7+k*5)%34);ci(r,fx+8+s2*4,sy,2+(s2%2),'rgba(70,60,60,.55)')}};
fship(r,2,146,t,0);fship(r,40,152,t,1);
/* right panel: a parish church under the Religious Settlement of 1559, seen from the nave: whitewashed walls, a plain-glass window with light falling across the pews, the royal arms over the table, an English Bible on a lectern, a pulpit, and candles on the table */
r(240,0,80,180,'#ece6d6');
for(var wq=0;wq<80;wq+=16)r(240+wq,0,1,180,'#e0d8c4');
/* the window: arched, plain glass with leading */
r(262,22,36,70,'#bfe0f0');
for(var wa=0;wa<6;wa++)r(262+wa,22-wa,36-wa*2,1,'#5a4a3a');
for(var lx=262;lx<298;lx+=9)r(lx,22,1,70,'#5a4a3a');
for(var ly=22;ly<92;ly+=14)r(262,ly,36,1,'#5a4a3a');
/* light falling from the window, widening as it reaches the pews */
for(var lk=0;lk<50;lk++)r(Math.round(262-lk*0.4+Math.sin((t+lk)/4)),92+lk,Math.round(36+lk*0.3),1,'rgba(255,240,190,0.12)');
/* the royal arms over the table: a shield, a crown and a gold border */
r(266,98,28,18,'#f2e6b8');r(266,98,28,1,'#c9a030');r(266,115,28,1,'#c9a030');r(266,98,1,18,'#c9a030');r(293,98,1,18,'#c9a030');
r(270,101,20,12,'#2a4a8a');r(270,101,20,1,'#c9a030');r(279,101,2,12,'#c9a030');r(271,106,18,1,'#c9a030');
r(275,95,8,2,'#c9a030');
/* the communion table with a white cloth and two candles that flicker */
r(262,132,36,4,'#f8f4ea');r(262,136,36,2,'#d8d0c0');
r(267,124,2,8,'#f2ead0');r(291,124,2,8,'#f2ead0');
var fl=(t%3<1)?0:1;r(267,120+fl,2,3,'#ffb030');r(267,121+fl,1,1,'#fff2a0');r(291,120+(1-fl),2,3,'#ffb030');r(291,121+(1-fl),1,1,'#fff2a0');
/* the lectern with an open English Bible */
r(246,128,8,2,'#6a4a2a');r(249,130,2,14,'#6a4a2a');r(245,143,10,2,'#6a4a2a');
r(245,124,12,4,'#f2ead8');r(245,124,12,1,'#7a6a50');r(251,124,1,4,'#7a6a50');
/* the pulpit */
r(302,118,16,28,'#7a5a34');r(302,118,16,2,'#a88050');
for(var pl=122;pl<146;pl+=6)r(304,pl,12,1,'#5a3e22');
/* the floor and box pews */
r(240,146,80,34,'#8a6a40');
for(var pb=146;pb<180;pb+=6)r(240,pb,80,1,'#6a4e2a');
for(var pr=0;pr<2;pr++){var py=150+pr*14;r(240,py,80,5,'#4a3018');r(240,py-4,80,2,'#5a3e22')}
/* dust motes drifting in the light */
for(var dm=0;dm<8;dm++){var dmx=264+((dm*23+t*0.7)%34), dmy=30+((dm*17+t*0.4)%90);r(Math.floor(dmx),Math.floor(dmy),1,1,'#fff8e0')}

};
D[18]=function(r,t){
function ell(x,y,rx,ry,c){for(var dy=-ry;dy<=ry;dy++){var w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/(ry*ry))));if(w>0)r(x-w,y+dy,2*w,1,c)}}
// LEFT PANEL: mushroom cloud, 40-tick loop
var f=t%40, base=150;
r(0,0,80,100,'#1b0f08');
var hz=['#2a1608','#3a1e0a','#4e2a0e','#653612','#7e4416','#96541c'];
for(var k=0;k<6;k++)r(0,100+k*10,80,10,hz[k]);
// warm tint from the blast, fades out after tick 28
var warm=f<8?0.4+0.6*(f/8):(f<28?1-(f-8)/20*0.3:Math.max(0,0.7*(1-(f-28)/12)));
if(f>=1&&warm>0)r(0,0,80,180,'rgba(255,120,40,'+Math.min(0.55,(warm*0.45)).toFixed(2)+')');
// flash
if(f<2)r(0,0,80,180,f?'#fff3c0':'#ffffff');
// city silhouette, windows burning briefly
for(var x=0;x<80;x+=6){var h=6+((x*5)%11);r(x,152-h,5,h+28,'#0a0604');if(f>=2&&f<14&&((x*3+f)%4)===0)r(x+2,150-h+3,1,1,'#ffb020')}
r(0,152,80,28,'#0a0604');
// heat glow along the horizon
if(f>=1&&f<16)r(0,base-2,80,3,'rgba(255,160,60,'+(0.8*(1-f/16)).toFixed(2)+')');
if(f>=1){
  var grow=Math.min(1,(f-1)/7);
  var cy=122-Math.min(16,Math.max(0,f-8)*0.9);
  var R=Math.round(4+30*grow);
  // dust surge spreading along the ground
  if(f>=2&&f<18){var rd=(f-2)*3;r(40-rd,base-1,rd*2,2,'rgba(190,130,80,.55)');r(40-rd+2,base-3,rd*2-4,2,'rgba(190,130,80,.3)')}
  // shockwave ring
  if(f<14){var rr=(f-1)*4.5+6;for(var a=0;a<28;a++){var ax=40+Math.round(rr*Math.cos(a*Math.PI/14)),ay=cy+Math.round(rr*0.4*Math.sin(a*Math.PI/14));if(ax>=0&&ax<80&&ay>=0&&ay<180)r(ax,ay,2,1,'rgba(255,235,180,.75)')}}
  // stem rising from the ground, with a slight wobble
  var stemH=Math.min(74,Math.max(0,(f-4)*5)), top=cy-stemH;
  if(stemH>0)for(var y=Math.round(top);y<base;y++){var fr=(base-y)/Math.max(1,base-top),w=6+Math.round(fr*3),ox=Math.round(Math.sin((y+t)/3)*1.2);r(40-(w>>1)+ox,y,w,1,f<24?'#b8783e':'#7a5030')}
  // fireball cools from white-hot to red as it rises
  if(f<24){ell(40,cy,R,Math.round(R*0.9),'#8a1a0a');ell(40,cy,Math.round(R*0.82),Math.round(R*0.74),'#ff5a14');ell(40,cy,Math.round(R*0.58),Math.round(R*0.5),'#ffb020');ell(40,cy,Math.round(R*0.3),Math.round(R*0.25),'#fff6c8')}
  // mushroom cap with billowing edges, lit on top and shaded below
  if(stemH>=30){
    var capY=Math.round(top-6), capR=Math.round(10+26*Math.min(1,(f-10)/12)), ry=Math.max(3,Math.round(capR*0.42));
    var lit=f<24?'#e89a5a':'#9a6a44', dark=f<24?'#7a4422':'#5a3c26';
    for(var dy=-ry;dy<=ry;dy++){
      var half=capR*Math.sqrt(Math.max(0,1-(dy*dy)/(ry*ry)))+Math.sin(dy*1.3+t*0.5)*1.6;
      var w2=Math.max(1,Math.round(half));
      r(40-w2,capY+dy,2*w2,1,dy<0?lit:dark);
    }
    // smoke puffs drifting off the cap
    for(var p=0;p<5;p++){var px=Math.round(40+Math.sin(p*2.1+t*0.2)*(capR*0.8)),py=capY+Math.round(ry*0.6)+p%2;ell(px,py,3+(p%2),2,'rgba(90,60,40,.75)')}
  }
}
// RIGHT PANEL: the Berlin Wall, night, 9 November 1989
var sky=['#070a16','#0a0f1f','#0d1426','#101a30','#14203a','#18264a','#1b2c52','#1f3258','#243a60','#2a4168','#33496f','#3d5378','#4a5d82','#5a6b8c','#6c7a96','#7f8ba0','#939ba9','#a8aeb4'];
for(var k2=0;k2<18;k2++)r(240,k2*10,80,10,sky[k2]);
for(var i=0;i<12;i++){if((t+i)%5<3){r(240+(i*37)%76,(i*23)%60,1,1,'#fff')}}
r(240,140,80,8,'#c9c4b0');r(240,148,80,32,'#3a3a3c');
for(var sx=240;sx<320;sx+=16){
  r(sx+1,52,14,88,'#bdbdb5');r(sx+1,48,14,4,'#d8d8d0');r(sx,49,1,2,'#8a8a82');r(sx+15,49,1,2,'#8a8a82');
  r(sx,52,1,88,'#8a8a82');
}
// graffiti patches on the slabs
r(250,80,10,14,'#d6342c');r(266,104,8,10,'#f2c230');r(282,68,12,8,'#2a6fb8');r(300,118,10,12,'#2ea58a');r(258,70,6,2,'#fff');
// breach with light, and people on top
r(262,90,22,50,'#3a3420');
r(265,96,16,44,(t%2)?'#ffe9a0':'#fff3c4');
for(var p=0;p<3;p++){var px=266+p*6,py=80,wv=(t+p)%2;r(px,py,3,8,'#0a0a0a');r(px,py-3,3,3,'#0a0a0a');r(px+2,py-5-wv,1,3,'#0a0a0a')}
// watchtower
r(300,6,22,3,'#2e2e2e');r(302,8,18,10,'#4b4b48');r(304,11,14,3,(t%2)?'#ffd870':'#c9a030');r(306,18,10,40,'#9a9a92');
// Trabant crossing the death strip
var cx=320-((t*3)%110);
r(cx,154,22,8,'#4b1d1d');r(cx+4,162,4,4,'#111');r(cx+14,162,4,4,'#111');r(cx+6,150,10,4,'#3a1414');
r(cx+22,155,2,2,'#fff6c0');r(cx+24,155,10,3,'rgba(255,246,192,.22)');
};
D[19]=function(r,t){
for(var y=0;y<110;y++){var f=y/110;var c=f<0.4?'#e8a870':(f<0.7?'#f4c890':'#fbe4bc');r(0,y,320,1,c)}
var sx=250,sy=108;for(var k=0;k<12;k++){var an=k*Math.PI/6+t*0.01;ln(r,sx,sy,sx+Math.round(Math.cos(an)*70),sy+Math.round(Math.sin(an)*70),'rgba(255,240,200,.08)')}
ci(r,sx,sy,22,'#ffe27a');ci(r,sx,sy,16,'#fff3c0');
for(var k=0;k<3;k++){var gx=((t*2+k*60)%340)-10;r(gx,30+k*12,14,3,'rgba(255,255,255,.75)');r(gx+4,28+k*12,6,2,'rgba(255,255,255,.75)')}
// water
for(var y=110;y<180;y++){var f=(y-110)/70;r(0,y,320,1,f<0.5?'#3a6a8a':'#2a5a7a')}
for(var y=112;y<180;y+=3){for(var x=((y/3|0)%4)*4;x<320;x+=12)r(x+((t+y)%8),y,4,1,'#9ac8e0')}
// left: Empire Windrush in profile
var hx=2,hy=110;
r(hx-1,hy-1,76,24,'#2a2a2a');r(hx,hy,74,22,'#f4f4f4');r(hx,hy,74,1,'#ffffff');r(hx,hy+18,74,4,'#a22');r(hx,hy+22,74,4,'#2a2a2a');
r(hx+4,hy+6,64,1,'#c9c9d0');for(var x=hx+4;x<hx+70;x+=6)r(x,hy+4,3,3,'#2a3a6a');
r(hx+13,hy-15,42,16,'#2a2a2a');r(hx+14,hy-14,40,14,'#eee');r(hx+14,hy-14,40,2,'#c9c9d0');for(var x=hx+18;x<hx+50;x+=6)r(x,hy-10,3,3,'#2a3a6a');
r(hx+25,hy-27,12,14,'#2a2a2a');r(hx+26,hy-26,10,12,'#c0392b');r(hx+27,hy-22,8,2,'#111');
r(hx+18,hy-34,2,20,'#6b4a2a');r(hx+52,hy-34,2,20,'#6b4a2a');r(hx+18,hy-34,38,1,'#6b4a2a');
for(var p=0;p<3;p++){r(hx+21+p*2,hy-36+p*2+((t+p)%2),6,1,'#f4f4f4')}
r(hx+68,hy-6,4,8,'#222');
for(var k=0;k<4;k++)r(hx+6+k*10,hy-2,6,4,'#1a1a1a');
for(var sm=0;sm<5;sm++){var sa2=(t*1.2+sm*11)%50;ci(r,hx+31+(sa2>>3),hy-28-sa2*0.9,2+(sa2/12|0),'rgba(70,70,80,'+(0.55-sa2/110).toFixed(2)+')')}ci(r,hx+10,hy+17,2,'#fff3b0');for(var bs=0;bs<4;bs++)r(hx+72+((t+bs*3)%5),hy+10-((t+bs)%4),1,1,'#fff');window.GCSE_BORDERS._u.gull(r,(t*1.3)%90-5,50+(t%2)*3,t);
r(hx-2,hy+26,80,4,'#8a7a6a');
// right: Jorvik on the Ouse: thatched timber-framed houses with wattle walls behind a plank jetty, and a longship moored at the water's edge
[[240,26],[266,28],[294,26]].forEach(function(h){var hx3=h[0], hw=h[1], hc=hx3+hw/2;
  r(hx3,104,hw,26,'#d8c8a0');
  for(var px3=hx3;px3<=hx3+hw;px3+=6)r(px3,104,1,26,'#4a2e18');
  r(hx3,114,hw,1,'#4a2e18');
  for(var k=0;k<20;k++){var rw=Math.max(1,Math.round((hw/2+3)*(1-k/20)));r(Math.round(hc-rw),104-k,rw*2,1,(k+(t>>3))%2?'#b8903a':'#a07a2a')}
  r(Math.round(hc)-3,116,6,14,'#2a1a10');
  r(hx3+3,108,4,4,'#2a1a10');
});
/* the plank jetty and its piles */
r(240,130,80,8,'#7a5a34');for(var jx=240;jx<320;jx+=4)r(jx,130,1,8,'#5a4024');
for(var pxj=242;pxj<320;pxj+=20)r(pxj,138,2,10,'#4a2e18');
/* the mast and the striped sail, each column falling to its own length as the wind moves it */
r(280,108,2,36,'#6b4a2a');
for(var sx3=0;sx3<26;sx3++){var sh3=20+Math.round(Math.sin((t+sx3)/3)*1.5);r(266+sx3,112,1,sh3,(sx3>>2)%2?'#f2ead8':'#c0392b')}
/* the longship: hull, strakes, shields along the gunwale, and a dragon prow */
r(246,142,70,4,'#6b3d1a');r(246,146,70,4,'#4a2a10');r(254,150,56,4,'#3a1e08');r(266,154,32,3,'#2a1404');
for(var shl=250;shl<312;shl+=8)ci(r,shl,143,2,(shl/8|0)%2?'#c0392b':'#e8c030');
r(312,134,4,12,'#6b3d1a');r(312,130,6,5,'#6b3d1a');r(316,131,1,1,'#fff');
};
D[20]=function(r,t){
/* night sky with a red glow from the fire, stars */
for(var y=0;y<120;y++){var f=y/120;r(0,y,320,1,f<0.5?'#140e10':(f<0.8?'#24161a':'#3a1e18'))}
for(var k=0;k<22;k++)r((k*29+7)%320,4+(k*11)%34,1,1,(k%4)?'#ffffff':'#c8c0d8');
/* street with cobbles and a fire reflection */
r(0,150,320,30,'#2a2624');
for(var cy=152;cy<180;cy+=5)for(var cx=((cy>>2)%2)*4;cx<320;cx+=8)r(cx,cy,7,4,(cx+cy)%3?'#3a3430':'#34302c');
r(0,150,320,1,'#4a4440');
/* left panel: west wing */
r(0,84,80,66,'#8a7f70');
for(var by=86;by<150;by+=8)for(var bx=((by>>3)%2)*5;bx<80;bx+=10)r(bx,by,9,1,'#7a6f60');
r(0,80,80,5,'#6a6058'); r(0,79,80,1,'#9a9080');
/* pediment over the centre bay */
for(var py=60;py<80;py++){var pw=Math.round((py-60)*0.6);r(40-pw,py,pw*2,1,'#8a7f70');r(40-pw,py,1,1,'#a09484')}
r(33,70,14,1,'#6a6058');
for(var x=4;x<80;x+=9){r(x,94,3,54,'#b5aa98');r(x-1,93,5,2,'#d0c6b4');r(x-1,147,5,2,'#d0c6b4')}
/* window bays: frame, glowing glass with broken panes */
for(var y2=98;y2<146;y2+=24)for(var x2=6;x2<76;x2+=12){
  r(x2-1,y2-1,8,12,'#3a342e');
  var lit=((t+x2+y2)%5<3);
  r(x2,y2,6,10,lit?'#ff7a2a':'#2a1e18');
  if(lit){r(x2+1,y2+1,4,4,'#ffd060');r(x2+2,y2+6,2,3,'#c84a1a')}
  if((x2+y2)%3===0)r(x2+4,y2+7,2,1,'#2a1e18');
}
/* left flames: three layers per tongue, moving */
for(var k2=0;k2<8;k2++){var fh=8+((t+k2*3)%6)*3,fx=5+k2*9;
  r(fx,80-fh,5,fh,'#c8401a');r(fx+1,80-fh+1,3,fh-2,'#ff7a2a');r(fx+2,80-fh+3,1,fh-6,'#ffe060');
  r(fx+1,80-fh-2,2,2,'#ffd060');}
/* sparks rising from the fire */
for(var k3=0;k3<6;k3++){var sy=76-((t*3+k3*13)%44);r(8+k3*12+((t+k3)%3),sy,1,1,'#ffb040')}
/* smoke, two layers */
for(var k4=0;k4<4;k4++){var sy2=60-((t*2+k4*11)%40);ci(r,18+k4*17,sy2,3+(k4%2),'rgba(70,64,62,.5)')}
for(var k5=0;k5<3;k5++){var sy3=44-((t+k5*15)%30);ci(r,30+k5*18,sy3,5,'rgba(50,46,44,.35)')}
/* right panel: a shopfront on the street, a barrow heaped with banknotes at the kerb, a tower of bundles, and notes scattered over the cobbles and blowing across the panel */
r(240,84,80,66,'#8a7f70'); r(240,80,80,5,'#6a6058'); r(240,79,80,1,'#9a9080');
for(var by2=86;by2<150;by2+=8)for(var bx2=240+((by2>>3)%2)*5;bx2<320;bx2+=10)r(bx2,by2,9,1,'#7a6f60');
r(248,98,58,2,'#c0392b');
for(var aw=248;aw<306;aw+=6)r(aw,100,3,10,(aw/6|0)%2?'#c0392b':'#f2ede0');
r(250,110,54,34,'#3a342e');
r(252,112,50,30,((t>>3)%2)?'#e8b060':'#d89a48');r(252,112,50,1,'#fff0c0');
for(var sh=0;sh<4;sh++)r(252+sh*13,112,1,30,'#6a4a2a');
r(256,118,8,6,'#f2ede0');r(278,122,8,6,'#f2ede0');
/* the street: a kerb and cobbles across the panel */
r(240,150,80,30,'#3a2e26');r(240,150,80,2,'#6a5a48');
for(var cy=156;cy<180;cy+=6)for(var cx3=240+((cy>>3)%2)*4;cx3<320;cx3+=8)r(cx3,cy,7,1,'#5a4a3a');
/* barrow heaped with banknotes on the street: a handle reaching left, a wooden box, a heap of notes spilling over the rim, and a wheel on the cobbles */
r(240,162,12,2,'#3a2a18');r(240,160,2,4,'#3a2a18');
r(252,160,36,8,'#6a5230');r(252,160,36,1,'#8a7050');r(254,168,32,3,'#5a4228');
for(var brow=0;brow<4;brow++)for(var bn=0;bn<7-brow;bn++)r(254+brow+bn*4,158-brow*3-(bn%2),5,3,(bn+brow)%2?'#8fbf7a':'#f2e6b8');
ci(r,276,174,6,'#1a120a');ci(r,276,174,2,'#8a7a5a');
/* a tower of banknote bundles on the street, its top courses swaying, a note lifting off */
for(var tr=0;tr<9;tr++){var ty2=178-(tr+1)*4, tw2=(tr%2)?22:20, tx2=292+(tr%2?0:1), sway=(tr>=6)?Math.round(Math.sin((t+tr)/2)*1):0;
  r(tx2+sway,ty2,tw2,4,tr%3?'#f2e6b8':'#8fbf7a');r(tx2+sway,ty2,tw2,1,'#fff8e0');r(tx2+sway+Math.floor(tw2/2),ty2,1,4,'#c0392b')}
if(t%5<3)r(304+(t%6),130-(t%4),6,3,'#f2e6b8');
/* notes scattered over the cobbles, stirring in the wind */
for(var sc=0;sc<10;sc++){var scx=244+((sc*37)%66)+Math.round(Math.sin((t+sc)/2)), scy=160+((sc*11)%16);r(scx,scy,6,3,'#f2e6b8');r(scx,scy+1,6,1,'#6aa86a')}
/* notes blowing across the panel, larger and brighter */
for(var nn=0;nn<18;nn++){
  var nx=240+((nn*43+t*(1.4+(nn%3)*0.6))%110)-15;
  var ny=12+((nn*29+t*(0.5+(nn%2)*0.3))%130);
  var tw=(t+nn*3)%8, nw=tw<4?6:3, nc=nn%3?'#f2e6b8':'#8fbf7a';
  if(nx>=240&&nx<320&&ny<150){r(nx,ny,nw,3,nc);r(nx,ny,nw,1,'#fff8e0');r(nx+1,ny+1,1,1,'#7a6a40')}
}
for(var hn=0;hn<8;hn++){var hx=240+((hn*71+t*1.8)%100)-10, hy=4+((hn*17+t*0.4)%26);if(hx>=240&&hx<320){r(hx,hy,5,2,'#e8dcc0');r(hx+1,hy,3,1,'#fff8e0')}}
/* a fire engine in the street, pumping water up into the burning west wing */
var engine=function(x,base){
  r(x,base-14,14,10,'#b3261e');r(x,base-14,14,1,'#e05a48');
  r(x+3,base-12,6,4,'#9ad0e8');
  r(x+14,base-12,28,8,'#c8302a');r(x+14,base-12,28,1,'#e05a48');
  r(x+20,base-16,8,4,'#ffd060');
  r(x+16,base-20,22,1,'#d8d0c0');for(var lx=x+17;lx<x+38;lx+=4)r(lx,base-22,1,2,'#d8d0c0');
  r(x+36,base-16,6,4,'#8a8a92');
  ci(r,x+6,base-2,3,'#111');ci(r,x+34,base-2,3,'#111');
  r(x,base,42,1,'#0a0a0a');
};
var jet=function(nx,ny,tx,ty){
  for(var i2=0;i2<26;i2++){var u=((i2/26)+(t%12)/12)%1;var px=nx+(tx-nx)*u,py=ny+(ty-ny)*u-46*Math.sin(Math.PI*u);r(Math.round(px),Math.round(py),2,1,'rgba(190,230,255,.92)')}
  ci(r,tx,ty,3,'rgba(200,230,255,.45)');
};
engine(6,172);jet(46,156,40,96);
/* glow on the street */
r(0,140,320,40,'rgba(255,120,40,.10)');
}
})();

/* special backgrounds (Roman wall, Spanish Armada, Weimar Berlin): only the two side panels are drawn, like the Roman wall, and the middle is left clear */
(function(){var D=window.GCSE_BORDERS&&window.GCSE_BORDERS.D;if(!D)return;[1,17,19,20].forEach(function(i){var f=D[i];if(!f)return;D[i]=function(r,t,W,H){var side=function(a,b,w,h,c){var x0=a,x1=a+w;if(x0<80)r(x0,b,Math.min(x1,80)-x0,h,c);if(x1>240)r(Math.max(x0,240),b,x1-Math.max(x0,240),h,c)};return f(side,t,W,H)}})})();

/* Scene upgrades (Trench, Battlefield, Searchlights, Rock stage, Elizabeth Tower). Each wraps the original art and paints on top. */
(function(){
var G=window.GCSE_BORDERS;if(!G||!G.D||!G._u)return;
var u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx;
var NAVY='#0b1030';

/* Trench: a sentry in a helmet behind the parapet, with a rifle and a periscope */
var trench=D[10];
D[10]=function(r,t){trench(r,t);
  bx(r,31,98,16,8,'#4a5a3a','#60704a','#2a3420');            /* shoulders on the parapet */
  ci(r,39,92,4,'#c9a57a');                                   /* face */
  bx(r,33,84,12,7,'#4a5a3a','#6a7a50','#2a3420');            /* helmet */
  r(31,89,16,2,'#2a3420');                                   /* helmet brim */
  ln(r,46,101,62,93,'#1a1a14');ln(r,46,102,62,94,'#2a2a20'); /* rifle */
  bx(r,61,84,5,20,'#555','#777','#222');                     /* periscope tube */
  r(61,84,5,3,'#aab');                                       /* mirror */
};

/* Battlefield: a mounted rider in a red coat charging on the right, and blue musketeers in front of the pikes on the left */
var battle=D[7];
D[7]=function(r,t){battle(r,t);
  var x=238,y=100,f=t%2,H='#2a1e12',HI='#5a4028',LO='#1a100a';
  bx(r,x,y,28,11,H,HI,LO);                                   /* body */
  bx(r,x+22,y-8,6,11,H,HI,LO);                               /* neck */
  bx(r,x+24,y-14,9,7,H,HI,LO);                               /* head */
  r(x+26,y-17,2,3,H);                                        /* ear */
  r(x-4,y+2,5,3,H);                                          /* tail */
  r(x+2,y+9,3,11-(f?3:0),LO);r(x+8,y+9,3,11,LO);r(x+17,y+9,3,11,LO);r(x+23,y+9,3,11-(f?0:3),LO); /* legs */
  bx(r,x+8,y-14,10,14,'#c33','#e05040','#7a1a1a');           /* rider's coat */
  ci(r,x+13,y-18,3,'#c9a57a');                               /* face */
  bx(r,x+7,y-23,12,4,'#222','#444','#000');                  /* hat */
  r(x+17,y-26,2,4,'#e8c030');                                /* plume */
  ln(r,x+20,y-6,x+29,y-4,'#111');                            /* reins */
  for(var k=0;k<3;k++){var mx=56+k*6;                        /* musketeers in blue */
    bx(r,mx,118,5,12,'#2a3a7a','#4a5aa0','#111');ci(r,mx+2,115,2,'#c9a57a');r(mx-1,113,7,2,'#222')}
};

/* Searchlights: a Spitfire with a roundel, prop and canopy crossing the beams */
var search=D[11];
D[11]=function(r,t){search(r,t);
  var cx=282,cy=22+Math.round(Math.sin(t/3)),c='#c8d0e0',hi='#e8eef8',ed='#5a6478';
  for(var dy=-6;dy<=6;dy++){var hw=Math.round(18*Math.sqrt(Math.max(0,1-(dy*dy)/36)));r(cx-hw-1,cy+dy,hw*2+2,1,ed)}  /* wing outline */
  for(var dy2=-6;dy2<=6;dy2++){var hw2=Math.round(18*Math.sqrt(Math.max(0,1-(dy2*dy2)/36)));r(cx-hw2,cy+dy2,hw2*2,1,c)}  /* wing */
  bx(r,cx-18,cy-2,34,5,c,hi,ed);                             /* fuselage */
  bx(r,cx+14,cy-1,5,3,c,hi,ed);                              /* nose */
  ci(r,cx+20,cy,3,'#333');ci(r,cx+20,cy,1,'#999');           /* propeller disc */
  r(cx+3,cy-4,6,2,'#9ad');                                   /* canopy */
  bx(r,cx-24,cy-9,7,11,c,hi,ed);                             /* tail fin */
  r(cx-25,cy-1,9,2,c);                                       /* tailplane */
  ci(r,cx-6,cy+3,3,'#c33');ci(r,cx-6,cy+3,2,'#fff');ci(r,cx-6,cy+3,1,'#33c');  /* roundel */
};

/* Rock stage: a drum kit with shaded shells and a Union Jack on the right */
var rock=D[12];
D[12]=function(r,t){rock(r,t);
  r(240,84,80,72,'#14001f');                                 /* clear the target */
  ci(r,278,124,16,'#111');ci(r,278,124,14,'#e8e0d0');ci(r,278,124,13,'#d0c8b8');ci(r,278,124,4,'#c33');ci(r,276,121,2,'#fff');  /* bass drum */
  ci(r,256,102,9,'#111');ci(r,256,102,7,'#c33');ci(r,254,100,2,'#e88');    /* left tom */
  ci(r,300,102,10,'#111');ci(r,300,102,8,'#36f');ci(r,298,100,2,'#8af');   /* right tom */
  ln(r,266,110,274,122,'#888');ln(r,267,110,275,122,'#888');ln(r,290,110,282,122,'#888');ln(r,291,110,283,122,'#888');  /* stands */
  bx(r,248,120,70,8,'#222','#444','#111');                  /* riser */
  r(240,22,30,18,'#1b2a6e');                                 /* Union Jack */
  ln(r,240,22,270,40,'#fff');ln(r,241,22,271,40,'#fff');ln(r,270,22,240,40,'#fff');ln(r,269,22,239,40,'#fff');
  ln(r,240,22,270,40,'#c33');ln(r,270,22,240,40,'#c33');
  r(240,30,30,2,'#fff');r(255,22,2,18,'#fff');r(240,31,30,1,'#c33');r(256,22,1,18,'#c33');
};

/* London: the Elizabeth Tower (Big Ben is the bell inside it) */
var london=D[13];
D[13]=function(r,t){london(r,t);
  var ST='#c9b78a',HI='#dcd0a8',SH='#a89868',DK='#4a3e28',FC='#f4f0e0',GD='#d4a84a',SP='#8a7a55',SL='#222';
  r(16,0,24,164,NAVY);r(16,164,24,16,'#1a2a55');             /* clear the old tower; restore the water */
  bx(r,21,22,14,6,SP,'#a09064',DK);bx(r,22,14,12,8,SP,'#a09064',DK);bx(r,24,8,8,6,SP,'#a09064',DK);  /* spire */
  r(26,3,4,5,SP);r(27,0,2,3,GD);r(26,3,1,5,'#a09064');
  bx(r,20,28,16,12,ST,HI,SH);                                /* belfry */
  r(22,31,2,6,SL);r(27,31,2,6,SL);r(32,31,2,6,SL);           /* louvres */
  bx(r,17,24,2,6,SP,'#a09064',DK);bx(r,37,24,2,6,SP,'#a09064',DK);  /* pinnacles */
  bx(r,20,40,16,20,ST,HI,SH);                                /* clock stage */
  bx(r,20,60,16,104,ST,HI,SH);                               /* shaft */
  var cx=28,cy=50,R=9,dy,half;
  for(dy=-R;dy<=R;dy++){half=Math.floor(Math.sqrt(R*R-dy*dy));r(cx-half,cy+dy,2*half,1,DK)}   /* clock rim */
  for(dy=-R+2;dy<=R-2;dy++){half=Math.floor(Math.sqrt((R-2)*(R-2)-dy*dy));r(cx-half,cy+dy,2*half,1,FC)}  /* face */
  [[0,-7],[0,7],[-7,0],[7,0]].forEach(function(p){r(cx+p[0],cy+p[1],1,1,DK)});  /* hour marks */
  var a=t*0.5;
  ln(r,cx,cy,cx+Math.round(Math.sin(a)*6),cy-Math.round(Math.cos(a)*6),SL);      /* minute hand */
  ln(r,cx,cy,cx+Math.round(Math.sin(a/12)*4),cy-Math.round(Math.cos(a/12)*4),SL);/* hour hand */
  r(22,92,3,12,DK);r(23,90,1,2,DK);r(31,92,3,12,DK);r(32,90,1,2,DK);            /* lancets */
  r(22,116,3,12,DK);r(23,114,1,2,DK);r(31,116,3,12,DK);r(32,114,1,2,DK);
};
})();
