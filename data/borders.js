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
var D=[],P=[];
D[0]=function(r,t){var rk='#2b2024';fr(r,rk,'#1a1216','#1a1216');for(var i=0;i<260;i++){var x=(i*29)%320,y=(i*47)%180;if(x<80||x>=240)r(x,y,1+(i%3),1,i%2?'#3a2c32':'#201619')}for(var y=20;y<162;y+=22){r(0,y,80,1,'#201619');r(240,y,80,1,'#201619')}
for(var x=0;x<320;x+=11){var h=5+(x*7%9);r(x,12,5,h,'#1a1216');r(x+1,12+h,3,3,'#1a1216');r(x+2,12+h+3,1,2,'#1a1216')}
glow(r,38,164,10,3);glow(r,282,164,10,3);bison(r,18,26);bison(r,6,62);hnd(r,46,48);hnd(r,10,104);for(var k=0;k<7;k++)ci(r,12+k*9,92,2,'rgba(200,110,60,.8)');
(function(x,y,c){r(x,y,18,7,c);r(x+14,y-7,4,9,c);r(x+16,y-10,7,4,c);r(x+22,y-8,2,2,c);r(x+2,y+7,2,9,c);r(x+6,y+7,2,9,c);r(x+12,y+7,2,9,c);r(x+16,y+7,2,9,c);r(x-2,y+1,3,3,c);ln(r,x+17,y-10,x+13,y-20,c);ln(r,x+19,y-10,x+23,y-20,c);ln(r,x+15,y-15,x+11,y-17,c);ln(r,x+21,y-15,x+25,y-17,c)})(250,36,'#d8a060');(function(x,y,c){r(x,y,12,5,c);r(x+9,y-5,3,7,c);r(x+10,y-7,5,3,c);r(x+1,y+5,2,6,c);r(x+9,y+5,2,6,c);ln(r,x+11,y-7,x+9,y-13,c);ln(r,x+13,y-7,x+15,y-13,c)})(276,70,'#d8a060');for(var k=0;k<5;k++){ln(r,248+k*10,16+(k%2)*4,252+k*10,22-(k%2)*4,'#d8a060')}bison(r,262,74);hnd(r,298,100);hnd(r,250,110);
flame(r,38,164,t,0,2);flame(r,282,164,t,1,2);for(var k=0;k<6;k++){r(28+((t*2+k*5)%24),130-((t+k*3)%9)*6,1,1,'#ffd060');r(272+((t*2+k*7)%24),130-((t+k*2)%9)*6,1,1,'#ffd060')}
for(var k=0;k<2;k++){var x=((t*4+k*140)%360)-20,y=3+((t+k)%2)*3;r(x,y,4,3,'#3a2a48');r(x-6,y-2,6,2,'#3a2a48');r(x+4,y-2,6,2,'#3a2a48')}};
D[1]=function(r,t){fr(r,'#8a4a3a','#5a2a20','#5a2a20');var g='#e0b040';for(var y=20;y<160;y+=16){r(0,y,80,1,'#7a3e30');r(240,y,80,1,'#7a3e30')}
for(var x=0;x<320;x+=12){r(x,3,8,2,g);r(x,3,2,7,g);r(x,8,8,2,g);r(x+4,170,10,4,x%24?'#c0392b':'#e8dcc0');r(x+4,174,10,4,x%24?'#e8dcc0':'#c0392b')}
[6,46].forEach(function(x){bx(r,x,36,20,120,'#e8dcc0','#f6efdc','#b8ac90','#6a5a40');r(x+6,40,1,112,'#cfc3a5');r(x+13,40,1,112,'#cfc3a5');bx(r,x-4,24,28,12,'#f0e6cc','#fff','#b8ac90','#6a5a40');bx(r,x-4,156,28,8,'#f0e6cc','#fff','#b8ac90','#6a5a40')});
bx(r,32,120,16,5,'#444','#777','#222');flame(r,40,120,t,0,1);glow(r,40,110,6,3);
var l=t%2,ol='#24140a';
var g2='#e0b040';r(266,12,22,3,g2);r(262,14,6,3,g2);r(286,14,6,3,g2);bx(r,272,15,10,10,g2,'#f4d060','#a08020');r(282,17,5,2,g2);r(276,24,3,114,'#8a5a2a');bx(r,266,38,24,5,g2,'#f4d060','#a08020');ci(r,277,54,6,g2);ci(r,277,54,3,'#c0392b');ci(r,277,70,6,g2);ci(r,277,70,3,'#2a56a8');bx(r,284,84,16,20,'#c0392b','#e05040','#8a281e');r(284,84,16,3,g2);for(var k=0;k<4;k++)r(285+k*4,104,2,5,g2);bx(r,266,134,24,5,'#6b4a2a');bx(r,262,118,32,16,'#b8bcc4','#e0e4ea','#8a8e96');r(262,128,32,3,'#7a7e86');r(272,112+l,12,6,'#c0392b');r(268,106+l,20,6,'#c0392b');bx(r,260,132,6,12,'#b8bcc4','#e0e4ea','#8a8e96');bx(r,290,132,6,12,'#b8bcc4','#e0e4ea','#8a8e96');
bx(r,244,56,22,64,'#c0392b','#e05040','#8a281e');r(244,56,22,3,'#e8c030');r(244,117,22,3,'#e8c030');r(255,59,1,58,'#8a281e');ci(r,255,88,6,'#e8c030');ci(r,255,88,3,'#c0392b');r(247,70,6,2,'#e8c030');r(257,70,6,2,'#e8c030');r(247,106,6,2,'#e8c030');r(257,106,6,2,'#e8c030');
r(298,30,3,112,'#8a5a2a');r(298,18,3,14,'#bbb');r(299,12,1,6,'#ddd');r(296,28,7,3,'#666');r(246,18,1,24,'#6b4a2a');r(247,18+l,14,10,'#c33');r(250,21+l,6,4,'#e8c030')};
D[2]=function(r,t){fr(r,'#e9d9b0','#d9c79a','#6b3d1a');for(var y=16;y<160;y+=6){r(2+((y>>2)%2)*3,y,4,3,'#4a7a3a');r(5,y+3,2,2,'#d4a82a');r(318-4-((y>>2)%2)*3,y,4,3,'#4a7a3a');r(313,y+3,2,2,'#d4a82a')}
bx(r,12,18,56,56,'#a22','#c44','#711');bx(r,18,24,44,44,'#3f6f8a','#5a8faa','#2a4f6a');ln(r,28,62,40,28,'#e8c030');ln(r,52,62,40,28,'#e8c030');ln(r,29,62,41,28,'#e8c030');ln(r,51,62,39,28,'#e8c030');r(32,50,16,3,'#e8c030');for(var i=0;i<7;i++){ci(r,16+i*8,22,1,'#d4a82a')}
var cs=['#a22','#3f6f8a','#c9a03a','#4a7a3a','#7a3e8a'];for(var k=0;k<5;k++){bx(r,8,90+k*13,64-(k%2)*8,12,cs[k],'#fff4',null)}
bx(r,258,150,44,8,'#c9a03a','#e8c850','#8a6a10');r(276,100,8,50,'#c9a03a');bx(r,266,92,28,8,'#c9a03a','#e8c850','#8a6a10');bx(r,270,40,20,52,'#f8f2e0','#fff','#d8d0b8');ci(r,280,30+(t%2),6,'#f5c542');ci(r,280,31+(t%2),3,'#fff6c0');glow(r,280,34,8,4,'255,200,80');
bx(r,248,120,18,22,'#2b1a0a','#4a3a2a');ln(r,258,118,266,92,'#f4f4f4');ln(r,259,118,267,92,'#f4f4f4');ci(r,267,90,2,'#fff');
var cl=['#a22','#3f6f8a','#c9a03a','#4a7a3a'];for(var x=2;x<320;x+=14){bx(r,x,1,10,9,cl[(x/14|0)%4],'#fff4',null);r(x+4,4,2,3,'#f0e2b6');bx(r,x,167,10,12,cl[((x/14|0)+2)%4],null,null)}for(var x=0;x<320;x+=5)r(x,164,3,3+((x*7)%8),['#7a3e8a','#a22','#3f6f8a','#c9a03a'][(x/5|0)%4]);var k=(t*7)%320;r(k,0,2,2,'#fff')};
D[3]=function(r,t){sky5(r,0,80);sky5(r,240,80);r(0,0,320,12,'#6b3d1a');for(var i=0;i<20;i++){var sx=8+i*16;ci(r,sx,6,4,'#24140a');ci(r,sx,6,3,i%2?'#c0392b':'#e8b830');r(sx,6,1,1,'#fff')}
ci(r,30,40,14,'#fff3a0');ci(r,30,40,11,'#fff9c8');for(var k=0;k<12;k++){var a=k*Math.PI/6+(t%2)*0.13;ln(r,30+Math.round(Math.cos(a)*17),40+Math.round(Math.sin(a)*17),30+Math.round(Math.cos(a)*(22+(k%2)*4)),40+Math.round(Math.sin(a)*(22+(k%2)*4)),'#fff3a0')}
cloud(r,48+(t%30),24,'#fff');cloud(r,250-(t%20),30,'#f4fbff');wave(r,t,100,64,'#2a6db5','#2f78c4','#dff0ff',0,80);shipP(r,2,92,t,VP);wave(r,t,100,64,'#2a6db5','#2f78c4','#dff0ff',240,80);
var cx=280,cy=66,R=30;ln(r,cx-10,cy-R+2,cx,22,'#c9b890');ln(r,cx+10,cy-R+2,cx,22,'#c9b890');
for(var dy=-R;dy<=R;dy++)for(var dx=-R;dx<=R;dx++){var d=Math.sqrt(dx*dx+dy*dy);if(d>R)continue;var c;if(d>R-1.5)c='#24140a';else if(d>R-4)c='#7a7a82';else{var a=Math.atan2(dy,dx)+Math.PI,w=Math.floor(a/(Math.PI/4))%8;c=w%2?'#e8b830':'#c0392b'}r(cx+dx,cy+dy,1,1,c)}
for(var k=0;k<8;k++){var a=k*Math.PI/4+Math.PI/8;ci(r,cx+Math.round(Math.cos(a)*(R-2)),cy+Math.round(Math.sin(a)*(R-2)),1,'#b8b8c0')}ci(r,cx,cy,9,'#24140a');ci(r,cx,cy,8,'#8a8a92');ci(r,cx,cy,6,'#b8b8c0');ci(r,cx,cy,3,'#8a8a92');
gull(r,256+(t*3)%50,26+(t%3),t);gull(r,290-(t*2)%24,18,t+1);wave(r,t,164,16,'#2a6db5','#2f78c4','#dff0ff',0,320)};
function horse(r,x,y,c,rc,t,dk){var l=t%2;r(x-6,y,6,6,c);r(x,y,32,14,c);r(x+28,y-10,8,16,c);r(x+34,y-8,12,6,c);r(x+28,y-12,4,4,c);r(x+2,y+14,4,12-l*2,c);r(x+10,y+14,4,10+l*2,c);r(x+20,y+14,4,12-l*2,c);r(x+28,y+14,4,10+l*2,c);if(dk)return;r(x+12,y-18,8,18,rc);r(x+12,y-24,8,6,'#999');r(x+20,y-28,2,48,'#4a3320');r(x+22,y-28+l*2,12,6,'#b5532f')}
D[4]=function(r,t){var lin='#d9c79a',ink='#4a3320',cs=['#b5532f','#3f6f8a','#c9a03a','#7a8a4a'];fr(r,lin,lin,lin);r(0,12,320,1,ink);r(0,164,320,1,ink);r(80,0,1,180,ink);r(239,0,1,180,ink);
for(var x=0;x<320;x+=16){r(x+2,3,6,6,cs[(x>>4)%4]);r(x+10,6,4,2,cs[((x>>4)+2)%4]);r(x+2,170,6,6,cs[((x>>4)+1)%4]);r(x+10,173,4,2,cs[((x>>4)+3)%4])}
[[8,60,0,1],[6,128,2,3]].forEach(function(h){ol(horse,r,h[0],h[1],ink,cs[h[2]],1);horse(r,h[0],h[1],cs[h[2]],cs[h[3]],t,0);r(h[0]+4,h[1]+8,24,3,cs[(h[2]+1)%4])});
r(50,24,6,4,'#fff6d0');r(56,28,4,2,'#fff6d0');r(24,30,24,2,'#b5532f');r(16,34,28,2,'#c9a03a');for(var x=14;x<60;x+=10)r(x,46,6,2,ink);
shipP(r,252,100,t,{rim:'#8a6a3a',h1:'#6a4a2a',h2:'#4a3320',h3:'#3a2810',h4:'#2a1c08',ol:ink,s1:'#b5532f',s2:'#c9a03a',a1:'#e9dcb8',b1:'#b5532f',a2:'#c9bb98',b2:'#8a3a20',dragon:0});wave(r,t,134,20,lin,'#c9b888','#3f6f8a',240,80);for(var x=4;x<80;x+=10)r(244+x,24+(x%3)*4,6,1,ink)};
D[5]=function(r,t){fr(r,'#bfe0f0','#2a5a8a','#3a7fb5');r(0,1,320,2,'#ddd');for(var x=0;x<320;x+=12)r(x+2,3+((t+(x/12|0))%2),8,7,['#c0392b','#e8b830','#3f6f8a','#fff'][(x/12|0)%4]);
wave(r,t,110,54,'#3a7fb5','#2f6fa5','#fff',0,80);wave(r,t,110,54,'#3a7fb5','#2f6fa5','#fff',240,80);bx(r,10,150,60,14,'#777','#999','#555');
bx(r,24,50,32,100,'#f4f4f4','#fff','#cfcfcf');r(25,70,30,14,'#c0392b');r(25,108,30,14,'#c0392b');bx(r,16,40,48,8,'#333','#555');bx(r,28,26,24,14,(t%2)?'#ffe27a':'#fff6b0','#fff','#d8b840');for(var i=0;i<12;i++)r(30+i,14+(i>>1),20-i*2<2?2:20-i*2,1,'#c0392b');
for(var i=0;i<60;i++){var a=(t%2?0.12:0.55),yy=34+Math.round(i*(a-0.35)*0.4);r(i%2?64+i:-1,0,0,0,'#000')}if(t%2)for(var i=0;i<18;i++)r(66+i*3,30+i,3,Math.max(1,10-i/2|0),'rgba(255,246,176,.35)');
ci(r,280,40,9,'#24140a');ci(r,280,40,7,'#667');ci(r,280,40,4,'#cfd');bx(r,276,48,8,84,'#667','#889','#445');bx(r,262,58,36,6,'#667','#889','#445');ln(r,280,132,254,106,'#445');ln(r,280,132,306,106,'#445');for(var k=0;k<3;k++){ln(r,280,132+k,254,106+k,'#667');ln(r,280,132+k,306,106+k,'#667')}r(250,102,8,6,'#667');r(302,102,8,6,'#667');bx(r,258,70,44,3,'#c9a86a');
gull(r,250+(t*3)%50,24+(t%2),t);var bx2=((t*2)%100)+10;bx(r,bx2,150,26,8,'#6b3d1a');r(bx2+12,132,1,18,'#24140a');r(bx2+13,134,10,14,'#fff')};
D[6]=function(r,t){fr(r,'#5a5a60','#6b3d1a','#7a5a3a');for(var y=0;y<164;y+=8){r(0,y,80,1,'#44444a');r(240,y,80,1,'#44444a');for(var x=(y/8%2)*8;x<80;x+=16){r(x,y,1,8,'#44444a');r(240+x,y,1,8,'#44444a')}}
for(var i=0;i<20;i++){var sx=8+i*16;ci(r,sx,6,4,'#24140a');ci(r,sx,6,3,i%2?'#a22':'#e8c030')}
function ban(x,c){bx(r,x,18,36,86,c,null,null);r(x+2,100+(t%2),32,6,c);r(x+8,106,20,4,c);r(x+12,30,12,6,'#e8c030');r(x+10,40,16,22,'#e8c030');r(x+14,46,8,10,c);r(x+16,64,4,12,'#e8c030');r(x+4,18,28,2,'#e8c030')}ban(22,'#a22');ban(262,'#2a56a8');
[[20,'#a22'],[290,'#2a56a8']].forEach(function(p,i){r(p[0]+6,128,4,26,'#6b3d1a');flame(r,p[0]+8,128,t,i,1);glow(r,p[0]+8,116,6,3)});
for(var x=0;x<320;x+=16){r(x,164,8,8,'#8a5a3a');r(x+8,172,8,8,'#8a5a3a');r(x,164,8,1,'#a87a52')}for(var x=24;x<56;x+=12){bx(r,x,150,5,8,'#c9a03a','#e8c850',null);r(x+1,142,3,8,'#eee');r(x+1,138+(t%2),3,4,'#f5c542')}};
D[7]=function(r,t){fr(r,'#c9d6d9','#99a','#4f6a2a');for(var x=2;x<320;x+=30)r(x,2,28,8,'#fff');
function flag(x,c,d){bx(r,x,14,4,150,'#ddd','#fff','#aaa');for(var i=0;i<40;i++){var off=Math.round(Math.sin((i+t*2)/5)*2);r(x+4+i,16+off,1,30,c);if(i>24)r(x+4+i,16+off,1,30,d)}r(x+16,22,10,14,'#e8c030');r(x+19,26,4,6,c)}flag(14,'#c0392b','#8a281e');flag(44,'#e8b830','#a88820');flag(242,'#2a56a8','#1a3a78');flag(272,'#fff','#bbb');
r(0,128,80,36,'#5a7a2a');r(240,128,80,36,'#5a7a2a');for(var k=0;k<2;k++){var x=4+k*34+(t%2)*2;bx(r,x,130,18,28,'#c0392b','#e05040',null);bx(r,x+2,118,14,14,'#8a8a8a','#bbb','#666');r(x+6,122,6,2,'#222');r(x+16,110,2,36,'#ddd')}
for(var k=0;k<2;k++){var x=244+k*34-(t%2)*2;bx(r,x,130,18,28,'#2a56a8','#4a76c8',null);bx(r,x+2,118,14,14,'#8a8a8a','#bbb','#666');r(x+6,122,6,2,'#222');r(x-2,110,2,36,'#ddd')}
for(var i=0;i<5;i++)ci(r,110+i*22+(t%3)*2,26-i*3,6+i,'rgba(120,120,130,.5)');for(var i=0;i<7;i++){r(i*46+(t%2),166,20,6,i%2?'#4f6a2a':'#5a7a2a')}};
D[8]=function(r,t){fr(r,'#a8d4ee','#a8d4ee','#4f8a3a');r(0,120,320,44,'#4f8a3a');r(0,160,320,2,'#555');for(var x=0;x<320;x+=8)r(x,162,4,3,'#8a6a40');cloud(r,10+(t)%40,24,'#fff');cloud(r,260-(t%20),40,'#f4fbff');
for(var y=60;y<150;y++){var w=Math.round(18+(y-60)*0.22);r(40-w/2|0,y,w,1,y%6==0?'#b8a888':'#d8c8a8')}bx(r,26,60,28,6,'#8a3a2a','#aa5a4a',null);r(38,128,8,22,'#6b3d1a');r(36,92,8,10,'#357');
var a=t*0.35;for(var k=0;k<4;k++){var an=a+k*Math.PI/2;var ex=40+Math.round(Math.cos(an)*44),ey=58+Math.round(Math.sin(an)*44);ln(r,40,58,ex,ey,'#6b4a2a');ln(r,41,58,ex+1,ey,'#6b4a2a');for(var s=10;s<44;s+=8){var px=40+Math.round(Math.cos(an)*s),py=58+Math.round(Math.sin(an)*s);ln(r,px-Math.round(Math.sin(an)*5),py+Math.round(Math.cos(an)*5),px+Math.round(Math.sin(an)*5),py-Math.round(Math.cos(an)*5),'#8a6a40')}}ci(r,40,58,4,'#333');
bx(r,270,20,6,140,'#6b4a2a','#8a6a40','#4a3220');bx(r,254,30,38,5,'#6b4a2a','#8a6a40',null);bx(r,258,50,30,4,'#6b4a2a','#8a6a40',null);for(var k=0;k<4;k++)ci(r,257+k*10,28,2,'#cde');ln(r,240,36,254,30,'#222');ln(r,292,30,320,36,'#222');if(t%6<3){r(262,24,4,3,'#222');r(263,22,2,2,'#222')}
var x=((t*3)%420)-60;bx(r,x,142,44,18,'#222','#444',null);bx(r,x+30,130,12,12,'#222','#444',null);bx(r,x+4,130,20,12,'#a33','#c55',null);ci(r,x+8,160,4,'#555');ci(r,x+34,160,4,'#555');bx(r,x-34,146,30,14,'#a33','#c55',null);bx(r,x-68,146,30,14,'#36a','#58c',null);ci(r,x+32-(t%3)*5,118-(t%3)*6,5,'rgba(235,235,235,.85)')};
D[9]=function(r,t){fr(r,'#d9e8f0','#3a6a3a','#4a7a9a');for(var x=0;x<320;x+=12){ci(r,x+4,6,7,'#3a6a3a');ci(r,x+8,4,6,'#4a8a4a')}
wave(r,t,100,64,'#4a7a9a','#3f6f8a','#b8d8e8',0,80);wave(r,t,100,64,'#4a7a9a','#3f6f8a','#b8d8e8',240,80);
bx(r,16,26,26,48,'#222','#444',null);r(16,26,26,6,'#c0392b');for(var k=0;k<5;k++)ci(r,28+k*5+(t%2),18-k*7,4+(k>>1),'rgba(230,230,230,.85)');
ci(r,40,116,32,'#24140a');ci(r,40,116,30,'#a33');ci(r,40,116,26,'#e8d8b8');for(var k=0;k<8;k++){var a=k*Math.PI/4+t*0.4;ln(r,40,116,40+Math.round(Math.cos(a)*30),116+Math.round(Math.sin(a)*30),'#a33');ln(r,41,116,41+Math.round(Math.cos(a)*30),116+Math.round(Math.sin(a)*30),'#a33')}ci(r,40,116,5,'#24140a');ci(r,40,116,3,'#a33');
bx(r,272,30,6,110,'#444','#666',null);bx(r,262,24,26,10,'#f5c542','#fff2a0','#a88820');glow(r,275,29,6,4,'255,230,120');for(var y=60;y<150;y+=16){r(246+((t+y)%2),y,2,18,'#8a9a4a');r(300-((t+y)%2),y+6,2,18,'#8a9a4a')}
var x=((t*2)%300)+10;bx(r,x,150,56,10,'#f2ede0','#fff','#c9c3b0');bx(r,x+14,142,26,10,'#f2ede0','#fff','#c9c3b0');bx(r,x+22,128,8,14,'#222','#444',null);r(x+22,128,8,3,'#c0392b');wave(r,t,164,16,'#4a7a9a','#3f6f8a','#b8d8e8',0,320)};
window.GCSE_BORDERS=window.GCSE_BORDERS||{};window.GCSE_BORDERS.D=D;window.GCSE_BORDERS.P=P;window.GCSE_BORDERS._u={ci:ci,ln:ln,bx:bx,ol:ol,wave:wave,glow:glow,flame:flame,star:star,gull:gull,cloud:cloud,hnd:hnd,bison:bison,shipP:shipP,VP:VP,night:night};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,glow=u.glow,flame=u.flame,star=u.star,night=u.night;
function fr(r,c,top,bot){r(0,0,80,180,c);r(240,0,80,180,c);r(0,0,320,12,top);r(0,164,320,16,bot)}
function keep(x,y){return x<80||x>=240||y<12}
D[10]=function(r,t){fr(r,'#0f1830','#888','#3b2f22');star(r,t,'#fff',320,180,keep);r(0,100,80,64,'#3b2f22');r(240,100,80,64,'#3b2f22');
for(var y=104;y<164;y+=12)for(var x=0;x<80;x+=24){var o=((y/12|0)%2)*12;bx(r,x+o-8,y,22,11,'#8a7a4a','#a89a68','#6a5a30','#2a2010')}ln(r,56,100,30,52,'#6b4a2a');ln(r,57,100,31,52,'#6b4a2a');r(28,48,3,6,'#ccc');bx(r,22,40,24,10,'#4a5a3a','#6a7a5a','#3a4a2a');r(16,49,36,3,'#4a5a3a');bx(r,60,64,4,38,'#6b4a2a','#8a6a40','#3a2810');bx(r,58,60,8,6,'#9ab','#cde','#567');bx(r,58,98,8,5,'#9ab','#cde','#567');
for(var y=104;y<150;y+=22){bx(r,246,y-20,4,50,'#6b4a2a','#8a6a40',null);bx(r,304,y-20,4,50,'#6b4a2a','#8a6a40',null)}for(var x=250;x<306;x+=8){ci(r,x+3,108+(x%3),3,'#888');ci(r,x+3,108+(x%3),1,'#0f1830');ci(r,x+3,134+(x%4),3,'#888');ci(r,x+3,134+(x%4),1,'#0f1830');r(x,100+(x%6),1,4,'#888');r(x+6,136,1,4,'#888')}
var fy=(t*2)%90;glow(r,40,20+fy,6,3,'255,247,176');ci(r,40,20+fy,3,'#fff7b0');glow(r,282,50+((fy+40)%80),6,3,'255,247,176');ci(r,282,50+((fy+40)%80),3,'#fff7b0');for(var k=0;k<26;k++){var rx=(k*13+t*2)%320,ry=(k*29+t*5)%180;if(rx<80||rx>=240)r(rx,ry,1,3,'#5a6a8a')}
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
D[12]=function(r,t){fr(r,'#14001f','#14001f','#4a1a6a');var cc=['#e33','#3c3','#36f','#ec0'];for(var x=4;x<320;x+=16)ci(r,x+6,6,4,cc[(t+(x>>4))%4]);var c=cc[t%4];for(var i=0;i<70;i++){r(10+i,14+i,3,2,'rgba(255,255,255,.1)');r(10+i,14+i,2,1,c.replace('#','#')+'')}
var j=t%2;ci(r,38,36-j*2,8,'#24140a');ci(r,38,36-j*2,7,'#e8b890');r(30,26-j*2,16,6,'#ec0');bx(r,28,44-j*2,22,36,'#222','#444',null);bx(r,30,50-j*2,6,12,'#e33',null,null);bx(r,54,78-j*2,24,6,'#e8c030','#fff2a0','#a88820');bx(r,72,70-j*2,6,24,'#c9a030',null,null);bx(r,30,80-j*2,8,40,'#222');bx(r,42,80-j*2,8,40-j*2,'#222');r(18,50-j*2,10,4,'#222');
ci(r,276,110,22,'#24140a');ci(r,276,110,20,'#a22');ci(r,276,110,17,'#ddd');ci(r,276,110,6,'#a22');bx(r,250,64,26,3,(t%2)?'#e8c030':'#c9a030',null,null);bx(r,290,70,26,3,(t%2)?'#c9a030':'#e8c030',null,null);ci(r,254,80,10,'#a22');ci(r,254,80,8,'#ddd');ci(r,310,86,9,'#a22');ci(r,310,86,7,'#ddd');r(274,130,4,30,'#888');r(262,158,28,3,'#888');var d=t%2;ln(r,256,56,264+d*6,70,'#ddd');ln(r,302,50,292-d*6,66,'#ddd');
for(var x=0;x<320;x+=8){var up=(t+(x>>3))%2;ci(r,x+4,172-up*3,4,'#000');if((t+x)%3==0){r(x+3,160-up*3,2,8,'#000');r(x+2,158-up*3,4,3,'#000')}if((t+x)%7==0)r(x+3,164,2,2,'#ffd060')}flame(r,10,164,t,0,1);flame(r,308,164,t,2,1)};
D[13]=function(r,t){var bg='#0b1030';fr(r,bg,bg,'#1a2a55');star(r,t,'#fff',320,180,keep);
bx(r,16,52,24,128,'#8a7a55','#a89a75','#6a5a35','#3a2a10');bx(r,18,28,20,26,'#8a7a55','#a89a75','#6a5a35','#3a2a10');for(var i=0;i<14;i++)r(26,6+i,2,22-i>1?2:1,'#6a5a35');ci(r,28,40,7,'#24140a');ci(r,28,40,6,'#f5f0c0');var a=t*0.5;ln(r,28,40,28+Math.round(Math.sin(a)*4),40-Math.round(Math.cos(a)*4),'#24140a');ln(r,28,40,28+Math.round(Math.sin(a/12)*5),40-Math.round(Math.cos(a/12)*5),'#24140a');
bx(r,40,110,38,70,'#7a6a48','#9a8a68','#5a4a28','#2a1a08');for(var k=0;k<4;k++)r(44+k*8,120,3,8,'#f5c542');
for(var k=0;k<16;k++){var an=(k+t)*Math.PI/8;ci(r,280+Math.round(Math.cos(an)*34),70+Math.round(Math.sin(an)*34),3,'#6ac');ln(r,280,70,280+Math.round(Math.cos(an)*34),70+Math.round(Math.sin(an)*34),'#345')}ci(r,280,70,5,'#6ac');ln(r,280,70,262,170,'#6ac');ln(r,280,70,298,170,'#6ac');ln(r,281,70,263,170,'#6ac');ln(r,279,70,297,170,'#6ac');
function B(cx,cy,ph,col,m){if(ph>m)return;for(var k=0;k<14;k++){var an=k*Math.PI/7;var rr=ph;r(cx+Math.round(Math.cos(an)*rr),cy+Math.round(Math.sin(an)*rr),3,3,ph>m*0.7?'#778':col);if(ph>4)r(cx+Math.round(Math.cos(an)*(rr-4)),cy+Math.round(Math.sin(an)*(rr-4)),2,2,ph>m*0.7?'#556':col)}}
B(52,30,t%16,'#f55',20);B(112,18,(t+6)%16,'#5f5',18);B(206,26,(t+10)%16,'#ff5',20);B(300,24,(t+3)%16,'#f5f',16);
wave(r,t,164,16,'#1a2a55','#243566','#3a4a85',0,320);var bxx=((t*2)%380)-30;r(bxx,170,28,6,'#556');r(bxx+8,164,10,6,'#778');r(bxx+12,158,2,6,'#f5c542')};
D[14]=function(r,t){fr(r,'#080818','#080818','#8a8a7a');star(r,t,'#fff',320,180,keep);r(0,164,320,2,'#6a6a5a');for(var x=10;x<320;x+=34){ci(r,x,172,4,'#6a6a5a');ci(r,x,172,2,'#5a5a4a')}
var y=96-((t*3)%140);bx(r,28,y,24,56,'#e8e8e8','#fff','#b8b8b8');for(var i=0;i<14;i++)r(28+i,y-i-1,24-i*2>2?24-i*2:2,1,'#d33');bx(r,34,y+12,12,12,'#4ab','#8de','#278');bx(r,16,y+36,14,20,'#d33','#f55','#a11');bx(r,50,y+36,14,20,'#d33','#f55','#a11');bx(r,32,y+56,16,6+(t%2)*6,'#f5a030','#ffe060',null);r(36,y+62,8,6+(t%2)*8,'#ffe27a');glow(r,40,y+66,6,3,'255,180,60');
ci(r,280,60,36,'#e8e8d0');ci(r,280,60,34,'#e8e8d0');ci(r,264,46,8,'#c4c4a8');ci(r,296,78,6,'#c4c4a8');ci(r,292,40,4,'#c4c4a8');ci(r,270,80,4,'#c4c4a8');r(262,96,2,60,'#ddd');for(var k=0;k<7;k++)r(264,96+k*2+Math.round(Math.sin((t+k)/2)),22,2,k%2?'#fff':'#d33');r(264,96,9,8,'#2a56a8');bx(r,286,124,22,16,'#c9a030','#e8c850','#8a6a10');bx(r,290,128,8,6,'#4ab','#8de','#278');ln(r,286,140,280,156,'#aaa');ln(r,308,140,314,156,'#aaa');r(276,155,10,2,'#aaa');r(310,155,10,2,'#aaa');
var sx=((t*6)%300)+10;r(sx,sx/5|0,5,2,'#fff');r(sx-6,(sx/5|0)-1,6,2,'#889');r(sx-12,(sx/5|0)-2,6,1,'#556')};
D[15]=function(r,t){fr(r,'#05030f','#05030f','#05030f');star(r,t,'#fff',320,180,keep);for(var i=0;i<110;i++){var a=i*0.2+t*0.12,rd=i*0.34;[0,Math.PI].forEach(function(o){var px=40+Math.round(Math.cos(a+o)*rd),py=90+Math.round(Math.sin(a+o)*rd*0.8);if(px>0&&px<80)r(px,py,2,2,i<30?'#ffe9a0':i<70?'#c9b8ff':'#8ab4ff')})}glow(r,40,90,6,3,'255,240,180');ci(r,40,90,4,'#fff4c0');
ci(r,280,90,36,'#24140a');ci(r,280,90,34,'#0a0818');for(var k=0;k<12;k++){var m=k*Math.PI/6;bx(r,278+Math.round(Math.sin(m)*30),88-Math.round(Math.cos(m)*30),5,5,k%3?'#8ab4ff':'#fff',null,null,'#05030f')}var h=t*Math.PI/6;for(var s=2;s<28;s++){r(279+Math.round(Math.sin(h)*s),89-Math.round(Math.cos(h)*s),3,3,'#fff')}var h2=t*Math.PI/36;for(var s=2;s<18;s++)r(279+Math.round(Math.sin(h2)*s),89-Math.round(Math.cos(h2)*s),3,3,'#c9b8ff');ci(r,280,90,4,'#fff');
var a2=t*0.3;ci(r,260+Math.round(Math.cos(a2)*14),150+Math.round(Math.sin(a2)*5),3,'#6ac');var cx=((t*4)%380)-30;r(cx,4+(cx/10|0),5,2,'#fff');r(cx-6,2+(cx/10|0),6,2,'#9ab');r(cx-12,(cx/10|0),6,1,'#567')};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,P=G.P,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,glow=u.glow,flame=u.flame,gull=u.gull;
function hnd(r,x,y){ci(r,x+4,y+5,7,'rgba(200,110,60,.6)');var c='#2b2024';r(x+1,y+4,6,6,c);r(x+1,y,1,5,c);r(x+3,y-2,1,6,c);r(x+5,y-2,1,6,c);r(x+7,y,1,5,c)}
function stars(r,t,W,H,c){for(var i=0;i<40;i++)if((t+i)%6<4){var x=(i*37+11)%W,y=(i*53+7)%H;if(x<7||x>=W-7||y<10||y>=H-24)r(x,y,1,1,c)}}
function mship(r,x,y,t,hc,sc1,sc2){var b=(t%4<2)?0:1;y+=b;for(var i=0;i<28;i++){var cv=(i-14)/14,top=y+Math.round(cv*cv*3),bot=y+5-Math.round(Math.pow(Math.abs(cv),2.2)*4);for(var yy=top;yy<=bot;yy++)r(x+i,yy,1,1,yy==top?'#a8703a':yy<top+3?hc:'#3a2010');r(x+i,top-1,1,1,'#24140a')}for(var j=0;j<5;j++)ci(r,x+4+j*5,y+2,1,j%2?'#c0392b':'#e8b830');r(x+13,y-14,1,16,'#24140a');for(var j=0;j<10;j++)for(var i=0;i<12;i++)r(x+8+i,y-14+j,1,1,((i>>1)%2)?sc1:sc2);r(x+26,y-4,3,4,'#24140a');r(x+27,y-5,3,2,'#24140a');r(x-2,y-3,2,4,'#24140a')}
function sides(r,W,H,c,c2){r(0,0,7,H,c);r(W-7,0,7,H,c);r(0,0,W,10,c);r(0,H-24,W,24,c);r(7,10,1,H-34,c2);r(W-8,10,1,H-34,c2);r(7,9,W-14,1,c2)}
P[0]=function(r,t,W,H){var rk='#2b2024';r(0,0,W,H,rk);for(var i=0;i<120;i++){var x=(i*29)%W,y=(i*47)%H;r(x,y,1+(i%3),1,i%2?'#3a2c32':'#201619')}r(0,0,W,10,'#1a1216');r(0,H-22,W,22,'#1a1216');for(var x=0;x<W;x+=9){var h=4+(x*7%7);r(x,10,4,h,'#1a1216');r(x+1,10+h,2,3,'#1a1216')}
glow(r,12,H-22,8,2);glow(r,W-12,H-22,8,2);hnd(r,0,28);hnd(r,W-8,60);hnd(r,0,92);hnd(r,W-8,124);flame(r,12,H-22,t,0,1);flame(r,W-12,H-22,t,1,1);for(var x=20;x<W-20;x+=6)r(x,H-10,2,2,'#c97a45');r(36,H-18,18,6,'#b4562a');r(42,H-21,6,3,'#b4562a');r(34,H-16,3,3,'#b4562a');r(38,H-12,2,4,'#b4562a');r(50,H-12,2,4,'#b4562a')};
P[1]=function(r,t,W,H){sides(r,W,H,'#8a4a3a','#5a2a20');var g='#e0b040';for(var x=0;x<W;x+=6){r(x,2,4,1,g);r(x,2,1,5,g);r(x,6,4,1,g)}for(var y=12;y<H-26;y+=14){bx(r,1,y,5,12,'#e8dcc0','#fff','#b8ac90','#6a5a40');bx(r,W-6,y,5,12,'#e8dcc0','#fff','#b8ac90','#6a5a40')}
for(var x=0;x<W;x+=6){r(x,H-12,5,6,x%12?'#c0392b':'#e8dcc0');r(x,H-6,5,6,x%12?'#e8dcc0':'#c0392b')}var x=((t*2)%110)-12,l=t%2;r(x,H-22,5,3,'#c9a030');r(x,H-26,5,3,'#c0392b');r(x,H-19,5,4,'#e8b890');r(x-1,H-15,7,6,'#b22');r(x-4,H-16,4,8,'#a22');r(x+7,H-30,1,22,'#ddd');r(x,H-9,2,3+l,'#e8b890');r(x+3,H-9,2,4-l,'#e8b890')};
P[2]=function(r,t,W,H){sides(r,W,H,'#e9d9b0','#8a6a3a');var cl=['#a22','#3f6f8a','#c9a03a','#4a7a3a'];for(var y=12;y<H-26;y+=6){r(1+((y>>2)%2)*2,y,3,3,'#4a7a3a');r(3,y+3,1,2,'#d4a82a');r(W-5-((y>>2)%2)*2,y,3,3,'#4a7a3a');r(W-4,y+3,1,2,'#d4a82a')}for(var x=1;x<W;x+=11){bx(r,x,1,9,7,cl[(x/11|0)%4],'#fff4',null);r(x+3,3,2,2,'#f0e2b6')}for(var x=0;x<W;x+=4)r(x,H-24,3,4+((x*7)%8),['#7a3e8a','#a22','#3f6f8a','#c9a03a'][(x>>2)%4]);r(0,H-14,W,14,'#6b3d1a');for(var x=0;x<W;x+=4)bx(r,x,H-13,3,10,cl[(x>>2)%4],null,null);bx(r,W-14,H-30,7,18,'#f8f2e0','#fff','#d8d0b8');ci(r,W-11,H-34+(t%2),2,'#f5c542');glow(r,W-11,H-30,5,3,'255,200,80');var k=(t*5)%W;r(k,0,2,2,'#fff')};
P[3]=function(r,t,W,H){r(0,0,W,H,'#8fd3f0');r(0,0,W,10,'#6b3d1a');for(var i=0;i<12;i++){var sx=6+i*7;ci(r,sx,5,3,'#24140a');ci(r,sx,5,2,i%2?'#c0392b':'#e8b830')}for(var y=10;y<H-24;y+=3){var o=(y>>1)%2;r(0,y,7,3,'#8a6a3a');r(o?1:3,y,2,3,'#c9a86a');r(W-7,y,7,3,'#8a6a3a');r(W-(o?3:5),y,2,3,'#c9a86a')}r(7,10,1,H-34,'#24140a');r(W-8,10,1,H-34,'#24140a');wave(r,t,H-26,26,'#2a6db5','#2f78c4','#dff0ff',0,W);var x=((t*2)%110)-30;mship(r,x,H-24,t,'#6b3d1a','#f4efe4','#d0382a');ci(r,W-14,18,5,'#fff3a0')};
P[4]=function(r,t,W,H){var lin='#d9c79a',ink='#4a3320',cs=['#b5532f','#3f6f8a','#c9a03a','#7a8a4a'];sides(r,W,H,lin,ink);for(var x=0;x<W;x+=8){r(x+1,2,4,4,cs[(x>>3)%4]);r(x+5,4,2,1,cs[((x>>3)+2)%4])}for(var y=12;y<H-26;y+=12){r(2,y,2,7,cs[3]);r(1,y+2,1,2,cs[3]);r(4,y+4,1,2,cs[3]);r(W-4,y,2,7,cs[3]);r(W-3,y+4,1,2,cs[3]);r(W-5,y+2,1,2,cs[3])}
for(var x=0;x<W;x+=8){r(x+1,H-22,4,4,cs[((x>>3)+1)%4])}wave(r,t,H-14,14,lin,'#c9b888','#3f6f8a',0,W);var x=((t*2)%110)-28;mship(r,x,H-14,t,'#6a4a2a','#e9dcb8','#b5532f');r(8,22+(t%2),3,2,'#fff6d0')};
P[5]=function(r,t,W,H){sides(r,W,H,'#2a5a8a','#1a3a5a');for(var x=0;x<W;x+=6)r(x+1,2+((t+(x/6|0))%2),4,5,['#c0392b','#e8b830','#3f6f8a','#fff'][(x/6|0)%4]);for(var y=12;y<H-26;y+=4){r(2+((y>>2)%3),y,1,1,'#ddd');r(W-3-((y>>2)%3),y,1,1,'#ddd')}wave(r,t,H-24,24,'#3a7fb5','#2f6fa5','#fff',0,W);bx(r,W-22,H-46,10,22,'#f4f4f4','#fff','#cfcfcf');r(W-21,H-40,8,4,'#c0392b');bx(r,W-24,H-50,14,5,'#333');r(W-20,H-54,6,4,(t%2)?'#ffe27a':'#fff6b0');if(t%2)for(var i=0;i<20;i++)r(W-42+i,H-52+(i>>3),1,1,'rgba(255,246,176,.6)');bx(r,W-27,H-26,20,4,'#777','#999','#555');var x=((t*2)%80)-10;bx(r,x,H-18,16,5,'#6b3d1a');r(x+7,H-28,1,10,'#24140a');r(x+8,H-27,6,8,'#fff')};
P[6]=function(r,t,W,H){sides(r,W,H,'#5a5a60','#2a2a30');for(var y=0;y<H;y+=6){r(0,y,7,1,'#44444a');r(W-7,y,7,1,'#44444a')}for(var i=0;i<12;i++){var sx=6+i*7;ci(r,sx,5,3,'#24140a');ci(r,sx,5,2,i%2?'#a22':'#e8c030')}for(var k=0;k<2;k++){var y=18+k*50;r(1,y,5,24,'#a22');r(1,y+24+(t%2),5,3,'#a22');r(2,y+6,3,6,'#e8c030');r(W-6,y,5,24,'#2a56a8');r(W-6,y+24+((t+1)%2),5,3,'#2a56a8');r(W-5,y+6,3,6,'#e8c030')}for(var x=0;x<W;x+=8){r(x,H-24,4,6,'#8a5a3a');r(x+4,H-18,4,6,'#8a5a3a')}r(0,H-12,W,12,'#7a5a3a');for(var x=0;x<W;x+=10)r(x,H-11,1,11,'#6a4a2a');flame(r,10,H-22,t,0,1);flame(r,W-10,H-22,t,1,1);bx(r,28,H-26,34,5,'#6b3d1a','#8a5a3a',null);for(var x=32;x<60;x+=9){r(x,H-32,1,6,'#eee');r(x,H-34+(t%2),1,2,'#f5c542')}};
P[7]=function(r,t,W,H){sides(r,W,H,'#5a4a2a','#3a2a14');for(var x=3;x<W;x+=9){r(x+3,1,1,8,'#ddd');r(x+4,2+(t%2),4,3,(x/9|0)%2?'#c33':'#33c')}for(var y=12;y<H-26;y+=22){r(2,y,1,18,'#ddd');r(3,y+(t%2),3,3,'#c33');r(W-3,y,1,18,'#ddd');r(W-6,y+((t+1)%2),3,3,'#33c')}r(0,H-24,W,24,'#4f6a2a');for(var k=0;k<7;k++){var x=(k*13+(t%2)+Math.floor(t/2))%W;r(x,H-16,3,6,k<4?'#c33':'#33c');r(x,H-18,3,2,'#8a8a8a');r(x+3,H-20,1,10,'#ddd')}};
P[8]=function(r,t,W,H){r(0,0,W,H,'#a8d4ee');sides(r,W,H,'#4f8a3a','#2f5a22');for(var i=0;i<60;i++)r((i*23)%W,(i*47)%H,1,1,'#3a7a2a');r(0,5,W,1,'#333');for(var x=6;x<W;x+=22){r(x,0,2,10,'#6b4a2a');if((t+x)%6<3)r(x+5,3,3,2,'#222')}for(var y=14;y<H-26;y+=10){r(1,y,2,8,'#8a6a40');r(W-3,y,2,8,'#8a6a40')}r(0,H-4,W,1,'#555');for(var x=0;x<W;x+=4)r(x,H-3,2,2,'#8a6a40');var x=((t*3)%140)-30;bx(r,x,H-14,18,9,'#222','#444',null);bx(r,x+12,H-19,6,6,'#222','#444',null);r(x+3,H-18,8,4,'#a33');bx(r,x-14,H-12,12,7,'#a33','#c55',null);ci(r,x+16-(t%3)*2,H-24-(t%3)*3,2,'rgba(235,235,235,.85)');bx(r,10,H-34,8,14,'#d8c8a8','#fff',null);r(8,H-37,12,3,'#8a3a2a');var a=t*0.4;for(var k=0;k<4;k++){var an=a+k*Math.PI/2;ln(r,14,H-30,14+Math.round(Math.cos(an)*9),H-30+Math.round(Math.sin(an)*9),'#6b4a2a')}};
P[9]=function(r,t,W,H){r(0,0,W,H,'#d9e8f0');sides(r,W,H,'#4a7a9a','#2a4a6a');for(var x=0;x<W;x+=6){ci(r,x+3,4,4,'#3a6a3a');ci(r,x+5,3,3,'#4a8a4a')}for(var y=12;y<H-26;y+=9){r(2+((t+y)%2),y,1,7,'#8a9a4a');r(W-3-((t+y)%2),y+3,1,7,'#8a9a4a')}wave(r,t,H-24,24,'#4a7a9a','#3f6f8a','#b8d8e8',0,W);var x=((t*2)%110)-24;bx(r,x,H-14,28,6,'#f2ede0','#fff','#c9c3b0');bx(r,x+6,H-20,14,6,'#f2ede0','#fff','#c9c3b0');bx(r,x+10,H-28,4,8,'#222','#444',null);r(x+10,H-28,4,2,'#c0392b');ci(r,x+9-(t%3)*2,H-32-(t%3)*3,2,'rgba(230,230,230,.85)');ci(r,x+1,H-9,4,'#a33');ci(r,x+1,H-9,2,'#e8d8b8')};
P[10]=function(r,t,W,H){sides(r,W,H,'#3b2f22','#1a140e');r(0,5,W,1,'#888');for(var x=0;x<W;x+=6)r(x,3,1,5,'#888');for(var y=12;y<H-26;y+=5){var o=(y/5|0)%2;r(o?0:2,y,5,4,'#8a7a4a');r(W-7+(o?2:0),y,5,4,'#7a6a3a')}for(var x=0;x<W;x+=11)bx(r,x,H-8,10,4,'#6b4a2a','#8a6a40',null);r(0,H-24,W,16,'#2a2016');for(var x=0;x<W;x+=18){ci(r,x+4,H-18,3,'#888');ci(r,x+4,H-18,1,'#2a2016')}var y=(t*2)%(H-20);glow(r,3,10+y,5,2,'255,247,176');ci(r,3,10+y,2,'#fff7b0');glow(r,W-4,10+((y+60)%(H-20)),5,2,'255,247,176');ci(r,W-4,10+((y+60)%(H-20)),2,'#fff7b0');for(var k=0;k<10;k++){var rx=(k*13+t*2)%W,ry=(k*29+t*5)%H;if(rx<7||rx>=W-7)r(rx,ry,1,3,'#5a6a8a')}bx(r,38,H-22+(t%6<3?0:1),12,8,'#4a5a3a','#6a7a5a',null)};
P[11]=function(r,t,W,H){sides(r,W,H,'#0a0f1e','#1a2a4a');stars(r,t,W,H,'#9fb0d0');for(var x=6;x<W;x+=20){ci(r,x+4,5,4,'#556');r(x,8,1,3,'#445')}for(var y=12;y<H-26;y++){var o=Math.round(Math.sin(t/4+y/18)*2);r(2+o,y,3,1,'rgba(180,200,240,.35)');r(W-5-o,y,3,1,'rgba(180,200,240,.35)')}for(var x=0;x<W;x+=7){var h=4+(x*5%12);bx(r,x,H-24+6-h,6,h+18,'#0f1420','#1a2430',null,'#05080f');if((t+x)%7<4)r(x+2,H-24+8-h,1,2,'#f5c542');if((t+x)%5<2)r(x+3,H-12,1,2,'#f5c542')}var px=((t*3)%110)-10;r(px,12,10,2,'#667');r(px+4,10,3,2,'#667')};
P[12]=function(r,t,W,H){sides(r,W,H,'#14001f','#000');var cc=['#e33','#3c3','#36f','#ec0'];for(var x=3;x<W;x+=9)ci(r,x+3,4,3,cc[(t+(x/9|0))%4]);for(var y=14;y<H-26;y+=18){bx(r,0,y,7,16,'#222','#444',null);ci(r,3,y+4,2,'#555');ci(r,3,y+11,2,'#555');bx(r,W-7,y,7,16,'#222','#444',null);ci(r,W-4,y+4,2,'#555');ci(r,W-4,y+11,2,'#555')}r(0,H-24,W,24,'#4a1a6a');for(var x=0;x<W;x+=6){var up=(t+(x/6|0))%2;ci(r,x+3,H-10-up*2,3,'#000');if((t+x)%3==0){r(x+2,H-20-up*2,2,7,'#000')}if((t+x)%7==0)r(x+3,H-23,2,2,'#ffd060')}flame(r,8,H-24,t,0,1);flame(r,W-8,H-24,t,2,1)};
P[13]=function(r,t,W,H){sides(r,W,H,'#0b1030','#1a2a55');stars(r,t,W,H,'#fff');function Bp(cx,cy,ph,col){if(ph>5)return;for(var k=0;k<10;k++){var a=k*Math.PI/5;r(cx+Math.round(Math.cos(a)*ph),cy+Math.round(Math.sin(a)*ph),2,2,ph>3?'#778':col)}}Bp(4,30,t%7,'#f55');Bp(W-4,70,(t+3)%7,'#5f5');Bp(4,110,(t+5)%7,'#ff5');Bp(W-4,140,(t+1)%7,'#f5f');wave(r,t,H-8,8,'#1a2a55','#243566','#3a4a85',0,W);bx(r,6,H-40,10,40,'#8a7a55','#a89a75','#6a5a35','#3a2a10');bx(r,7,H-52,8,14,'#8a7a55','#a89a75','#6a5a35','#3a2a10');r(10,H-62,2,10,'#6a5a35');ci(r,11,H-46,3,'#f5f0c0');bx(r,16,H-26,22,18,'#7a6a48','#9a8a68',null);for(var k=0;k<8;k++){var an=(k+t)*Math.PI/4;ci(r,W-22+Math.round(Math.cos(an)*12),H-30+Math.round(Math.sin(an)*12),1,'#6ac')}ln(r,W-22,H-30,W-30,H-8,'#6ac');ln(r,W-22,H-30,W-14,H-8,'#6ac');var bxx=((t*2)%120)-14;r(bxx,H-6,14,3,'#556')};
P[14]=function(r,t,W,H){sides(r,W,H,'#080818','#222244');stars(r,t,W,H,'#fff');r(0,H-24,W,24,'#8a8a7a');r(0,H-24,W,1,'#6a6a5a');for(var x=8;x<W;x+=26){ci(r,x,H-14,4,'#6a6a5a');ci(r,x,H-14,2,'#5a5a4a')}ci(r,W-16,24,8,'#e8e8d0');ci(r,W-19,21,2,'#c4c4a8');ci(r,W-12,27,1,'#c4c4a8');var y=H-30-((t*3)%(H+30));bx(r,2,y,5,14,'#e8e8e8','#fff','#b8b8b8');r(3,y-3,3,3,'#d33');r(2,y+14,5,2+(t%2)*3,'#f5a030');r(3,y+16,3,2+(t%2)*3,'#ffe27a');r(0,y+8,2,6,'#d33');r(7,y+8,2,6,'#d33');var sx=((t*5)%100)+20;r(sx,sx/4|0,3,1,'#fff');r(sx-3,(sx/4|0)-1,3,1,'#889')};
P[15]=function(r,t,W,H){sides(r,W,H,'#05030f','#223');stars(r,t,W,H,'#fff');for(var x=3;x<W-3;x+=5){var m=x%15<5?4:2;r(x,1,1,m,'#8a8aff');r(x,H-1-m,1,m,'#8a8aff')}for(var y=12;y<H-24;y+=5){var m=y%15<5?4:2;r(1,y,m,1,'#8a8aff');r(W-1-m,y,m,1,'#8a8aff')}function pp(k){var L=2*(W+H);k=((k%L)+L)%L;if(k<W)return[k,4];k-=W;if(k<H)return[W-4,k];k-=H;if(k<W)return[W-k,H-5];k-=W;return[4,H-k]}for(var j=6;j>=0;j--){var p=pp(t*4-j*3);r(p[0],p[1],3,3,j?(j>3?'#4a4a8a':'#8a8aff'):'#fff')}
for(var i=0;i<46;i++){var a=i*0.25+t*0.14,rd=i*0.5;[0,Math.PI].forEach(function(o){var px=W-24+Math.round(Math.cos(a+o)*rd*0.5),py=H-12+Math.round(Math.sin(a+o)*rd*0.35);if(py>H-24&&px>7)r(px,py,1,1,i<14?'#ffe9a0':'#8ab4ff')})}};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,glow=u.glow,flame=u.flame,gull=u.gull,cloud=u.cloud,shipP=u.shipP;
function sk5(r,x0,w,y1){var c=['#4aa8e0','#6bbcee','#8fd0f4','#b4e2f8','#d6f0fb'];for(var k=0;k<5;k++)r(x0,k*(y1/5),w,y1/5+1,c[k])}
function knight(r,x,y,t,col,col2,face){var s=t%2;bx(r,x+4,y,12,12,'#aab0bc','#d8dde6','#7a808c');r(x+6,y+5,8,2,'#222');r(x+9,y+6,2,6,'#7a808c');r(x+8,y-6+s,4,6,col);
bx(r,x-1,y+14,6,18,'#8a909c','#aab0bc','#6a707c');bx(r,x+15,y+14,6,18,'#8a909c','#aab0bc','#6a707c');bx(r,x+2,y+12,16,24,col,null,col2);r(x+9,y+14,3,20,'#fff');r(x+4,y+21,12,3,'#fff');r(x+2,y+34,16,3,'#6b4a2a');
bx(r,x+3,y+37,6,16-s,'#7a808c','#aab0bc','#555a66');bx(r,x+11,y+37,6,15+s,'#7a808c','#aab0bc','#555a66');bx(r,x+2,y+53-s,8,5,'#5a3a1a');bx(r,x+10,y+52+s,8,5,'#5a3a1a');
for(var i=0;i<24;i++){var w=14-(i>>1);r(x-14+(i>>2),y+18+i,w,1,'#24140a');if(w>2)r(x-13+(i>>2),y+19+i,w-2,1,col2)}r(x-9,y+24,5,8,'#fff');r(x+22,y+4,3,44,'#ddd');r(x+20,y+28,7,3,'#c9a030')}
function banner(r,x,y,t,c,c2){r(x,y,3,150,'#ddd');r(x-1,y-4,5,5,'#c9a030');for(var i=0;i<36;i++){var off=Math.round(Math.sin((i+t*2)/5)*2);r(x+3+i,y+4+off,1,38,i>26?c2:c);if(i<2||i>34){}}r(x+14,y+12,10,14,'#e8c030');r(x+17,y+16,4,6,c);r(x+14,y+30,10,3,'#e8c030')}
D[7]=function(r,t){sk5(r,0,80,170);sk5(r,240,80,170);for(var i=0;i<4;i++){ci(r,20+i*14+(t%3),20-i*2,6+i,'rgba(120,120,130,.45)');ci(r,260+i*14-(t%3),24-i*2,6+i,'rgba(120,120,130,.45)')}
r(0,130,80,50,'#5a7a2a');r(240,130,80,50,'#5a7a2a');r(0,130,80,3,'#6a8a3a');r(240,130,80,3,'#6a8a3a');banner(r,10,14,t,'#c0392b','#8a281e');banner(r,250,14,t+1,'#2a56a8','#1a3a78');knight(r,32,96,t,'#c0392b','#8a281e');knight(r,282,96,t+1,'#2a56a8','#1a3a78');
for(var x=0;x<80;x+=10){r(x+(t%2),170,3,6,'#4a6a1a');r(240+x-(t%2),172,3,6,'#4a6a1a')}};
D[9]=function(r,t){sk5(r,0,80,110);sk5(r,240,80,110);wave(r,t,110,70,'#4a7a9a','#3f6f8a','#b8d8e8',0,80);wave(r,t,110,70,'#4a7a9a','#3f6f8a','#b8d8e8',240,80);var b=(t%4<2)?0:1;
bx(r,2,128+b,74,12,'#f2ede0','#fff','#c9c3b0');r(2,138+b,74,2,'#c0392b');r(4,141+b,70,3,'#222');bx(r,12,108+b,50,20,'#f2ede0','#fff','#c9c3b0');for(var k=0;k<6;k++){bx(r,16+k*7,114+b,5,6,'#4a8ac8','#8ac','#2a5a88')}bx(r,22,94+b,32,14,'#f2ede0','#fff','#c9c3b0');for(var k=0;k<4;k++)bx(r,26+k*7,97+b,5,6,'#4a8ac8',null,null);r(20,92+b,36,2,'#c0392b');
bx(r,28,60+b,10,34,'#222','#444','#111');r(28,60+b,10,4,'#c0392b');r(28,70+b,10,2,'#c0392b');bx(r,44,64+b,8,30,'#222','#444','#111');r(44,64+b,8,4,'#c0392b');r(60,70+b,1,24,'#24140a');r(61,70+b+(t%2),12,7,'#c0392b');
bx(r,56,116+b,22,22,'#a33','#c55','#711');ci(r,67,130+b,9,'#e8d8b8');for(var k=0;k<8;k++){var a=k*Math.PI/4+t*0.4;ln(r,67,130+b,67+Math.round(Math.cos(a)*9),130+b+Math.round(Math.sin(a)*9),'#a33')}ci(r,67,130+b,2,'#a33');
for(var k=0;k<5;k++){ci(r,33+k*7+(t%2)*2,48+b-k*8,4+(k>>1),'rgba(235,235,235,.85)');ci(r,48+k*5+(t%2),52+b-k*8,3+(k>>1),'rgba(220,220,220,.8)')}
bx(r,268,40,5,120,'#444','#666','#222');bx(r,258,32,26,9,'#f5c542','#fff2a0','#a88820');ci(r,271,36,3,'#fff6b0');glow(r,271,38,8,4,'255,230,120');bx(r,262,150,18,8,'#333');
for(var y=60;y<160;y+=14){r(300+((t+y)%2),y,2,20,'#8a9a4a');r(246-((t+y)%2),y+8,2,20,'#8a9a4a')}var bx2=((t)%40)+250;bx(r,bx2,156,22,8,'#6b3d1a','#8a5a2a','#3a2010');r(bx2+10,148,1,8,'#24140a')};
D[8]=function(r,t){sk5(r,0,80,120);sk5(r,240,80,120);r(0,120,80,60,'#4f8a3a');r(240,120,80,60,'#4f8a3a');r(0,120,80,3,'#5fa04a');r(240,120,80,3,'#5fa04a');for(var x=0;x<80;x+=6){r(x,150+(x%3),2,6,'#d8b840');r(240+x,160+(x%4),2,6,'#d8b840')}cloud(r,10+(t%30),16,'#fff');cloud(r,252-(t%20),30,'#f4fbff');
for(var y=40;y<124;y++){var w=Math.round(16+(y-40)*0.2);r(40-w/2|0,y,w,1,y%7==0?'#b8a888':'#d8c8a8')}bx(r,24,32,32,8,'#8a3a2a','#aa5a4a',null);r(36,100,10,24,'#6b3d1a');ci(r,41,100,5,'#6b3d1a');r(35,66,10,12,'#357');r(36,67,8,4,'#7ab');
var a=t*0.3;for(var k=0;k<4;k++){var an=a+k*Math.PI/2;ln(r,40,38,40+Math.round(Math.cos(an)*38),38+Math.round(Math.sin(an)*38),'#6b4a2a');ln(r,41,38,41+Math.round(Math.cos(an)*38),38+Math.round(Math.sin(an)*38),'#6b4a2a');for(var s=8;s<38;s+=6){var px=40+Math.round(Math.cos(an)*s),py=38+Math.round(Math.sin(an)*s);ln(r,px-Math.round(Math.sin(an)*5),py+Math.round(Math.cos(an)*5),px+Math.round(Math.sin(an)*5),py-Math.round(Math.cos(an)*5),'#8a6a40')}}ci(r,40,38,5,'#24140a');ci(r,40,38,3,'#6b4a2a');
var s=Math.round(Math.sin(t/2)*1);bx(r,250,122,72,16,'#222','#444','#111');bx(r,252,108,40,16,'#222','#444','#111');bx(r,254,96,8,14,'#222','#444','#111');r(251,92,14,5,'#222');bx(r,284,108,34,34,'#a33','#c55','#711');bx(r,290,114,14,14,'#8ac','#cef','#468');r(284,104,38,4,'#222');ci(r,258,100,0,'#fff');
for(var k=0;k<3;k++){ci(r,264+k*20,142,11,'#24140a');ci(r,264+k*20,142,9,'#a33');ci(r,264+k*20,142,3,'#24140a');var an=t*0.5;r(264+k*20+Math.round(Math.cos(an)*6),142+Math.round(Math.sin(an)*6),2,2,'#ddd')}r(264,150,40,3,'#555');
for(var k=0;k<5;k++){ci(r,258+k*7+(t%3)*2,76-k*10,5+k,'rgba(235,235,235,.85)')}r(0,160,80,20,'#4f8a3a');r(240,162,80,2,'#777');for(var x=240;x<320;x+=5)r(x,164,3,2,'#8a6a40')};
D[2]=function(r,t){r(0,0,80,180,'#e9d9b0');r(240,0,80,180,'#e9d9b0');r(0,0,3,180,'#6b3d1a');r(77,0,3,180,'#6b3d1a');r(240,0,3,180,'#6b3d1a');r(317,0,3,180,'#6b3d1a');for(var y=6;y<176;y+=6){r(4+((y>>2)%2)*3,y,4,3,'#4a7a3a');r(7,y+3,2,2,'#d4a82a');r(318-4-((y>>2)%2)*3,y,0,0,'#4a7a3a');r(306+((y>>2)%2)*3,y,4,3,'#4a7a3a');r(310,y+3,2,2,'#d4a82a')}
bx(r,12,14,56,56,'#a22','#c44','#711');bx(r,18,20,44,44,'#3f6f8a','#5a8faa','#2a4f6a');r(37,23,6,38,'#e8c030');r(28,32,24,6,'#e8c030');r(37,23,6,2,'#fff2a0');r(28,32,2,6,'#fff2a0');ci(r,40,35,2,'#a22');ci(r,40,22,1,'#a22');ci(r,27,35,1,'#a22');ci(r,53,35,1,'#a22');ci(r,40,62,1,'#a22');for(var i=0;i<7;i++)ci(r,16+i*8,18,1,'#d4a82a');
var cs=['#a22','#3f6f8a','#c9a03a','#4a7a3a','#7a3e8a'];for(var k=0;k<7;k++)bx(r,8+(k%2)*3,84+k*13,62-(k%3)*6,12,cs[k%5],'#fff4',null);
bx(r,250,146,52,10,'#6b3d1a','#8a5a2a','#3a2010');bx(r,254,150,44,8,'#8a5a2a');bx(r,252,104,58,8,'#6b3d1a','#8a5a2a','#3a2010');r(256,112,4,34,'#6b3d1a');r(302,112,4,34,'#6b3d1a');
bx(r,256,84,46,24,'#6b3d1a','#8a5a2a','#3a2010');bx(r,260,70,18,18,'#f4efdc','#fff','#cfc7a8');bx(r,280,70,18,18,'#f4efdc','#fff','#cfc7a8');r(278,70,2,18,'#999');for(var k=0;k<5;k++){r(262,73+k*3,Math.min(14,(t*2+k*3)%16),1,'#2b1a0a');r(282,73+k*3,10+(k%3)*2,1,'#2b1a0a')}bx(r,260,66,38,5,'#a22','#c44','#711');bx(r,300,90,8,8,'#222','#444','#111');r(304,80,1,12,'#6b4a2a');for(var k=0;k<6;k++)r(300+Math.round(Math.sin(t/2)*1)+(k>2?1:0),62+k*3,3-(k%2),2,k%2?'#fff':'#ddd');r(302,78,1,12,'#ddd');
bx(r,244,70,6,36,'#f8f2e0','#fff','#d8d0b8');ci(r,247,64+(t%2),4,'#f5c542');ci(r,247,65+(t%2),2,'#fff6c0');glow(r,247,66,8,4,'255,200,80');bx(r,244,106,10,5,'#c9a03a');bx(r,306,60,8,46,'#d8c8a0','#e8dcb8',null);for(var k=0;k<3;k++)ci(r,310,70+k*12,3,'#3f6f8a')};
D[4]=function(r,t){var lin='#d9c79a',ink='#4a3320',cs=['#b5532f','#3f6f8a','#c9a03a','#7a8a4a'];r(0,0,80,180,lin);r(240,0,80,180,lin);r(80,0,1,180,ink);r(239,0,1,180,ink);for(var y=0;y<180;y+=16){r(2,y+2,6,6,cs[(y>>4)%4]);r(10,y+5,4,2,cs[((y>>4)+2)%4]);r(318-8,y+2,6,6,cs[((y>>4)+1)%4]);r(318-14,y+5,4,2,cs[((y>>4)+3)%4])}
function horse(x,y,c,c2,rc,l){bx(r,x,y,40,16,c,null,null,ink);r(x+4,y+4,32,2,c2);r(x+4,y+10,32,2,c2);bx(r,x+34,y-12,10,18,c,null,null,ink);bx(r,x+40,y-10,14,8,c,null,null,ink);r(x+46,y-8,2,2,ink);r(x+33,y-10,4,10,c2);r(x-8,y+2,8,6,c2);r(x-10,y+6,4,8,c2);[4,12,28,34].forEach(function(o,i){var h=16-(((i+l)%2)*3);bx(r,x+o,y+16,5,h,c,null,null,ink);r(x+o,y+16+h-3,5,3,c2)});
bx(r,x+12,y-22,12,24,'#8a909c','#aab0bc','#6a707c',ink);ci(r,x+18,y-28,6,'#24140a');ci(r,x+18,y-28,5,'#e8b890');for(var i=0;i<8;i++)r(x+14+(i>>1),y-38+i,8-(i>>1)*2<2?2:8-(i>>1)*2,1,'#8a909c');r(x+18,y-30,2,6,'#aab0bc');bx(r,x+26,y-18,10,22,rc,null,null,ink);r(x+30,y-18,2,22,'#c9a03a');r(x+27,y-8,8,2,'#c9a03a');ln(r,x+34,y+4,x+60,y-44,ink);ln(r,x+35,y+4,x+61,y-44,ink);r(x+56,y-46,10,4+l,cs[0])}
function kite(x,y,c,c2){for(var i=0;i<46;i++){var w=Math.round(30-i*0.62);if(w<2)w=2;r(x+15-(w>>1),y+i,w,1,ink);if(w>2)r(x+16-(w>>1),y+i,w-2,1,i<14?c:c2)}r(x+13,y+4,4,38,c2);r(x+4,y+14,22,4,c2);ci(r,x+15,y+16,4,'#c9a03a')}
kite(14,40,cs[0],cs[2]);kite(36,98,cs[1],cs[2]);ln(r,8,30,8,150,ink);r(7,22,3,10,'#aab0bc');ln(r,66,44,66,160,ink);r(65,36,3,10,'#aab0bc');bx(r,22,150,22,12,'#aab0bc','#d8dde6','#7a808c',ink);r(32,150,3,12,'#7a808c');
ci(r,56,26,5,'#fff6d0');ci(r,56,26,3,'#fff');ln(r,52,28,30,40,'#fff6d0');ln(r,53,29,32,44,'#fff6d0');for(var x=8;x<70;x+=10)r(x,12,6,2,ink);r(46,24,6,4,'#fff6d0');r(52,28,4,2,'#fff6d0');r(26,32,24,2,cs[0]);r(18,36,28,2,cs[2]);
shipP(r,252,104,t,{rim:'#8a6a3a',h1:'#6a4a2a',h2:'#4a3320',h3:'#3a2810',h4:'#2a1c08',ol:ink,s1:'#b5532f',s2:'#c9a03a',a1:'#e9dcb8',b1:'#b5532f',a2:'#c9bb98',b2:'#8a3a20',dragon:1});wave(r,t,134,46,lin,'#c9b888','#3f6f8a',240,80);for(var x=0;x<76;x+=10)r(244+x,24+(x%3)*4,6,2,ink);r(250,150,6,6,cs[1]);r(260,160,50,2,cs[3])};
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
flag(r,6,12,t,'#e8802a','#fff');flag(r,254,12,t+1,'#c0392b','#fff');
ln(r,40,70,20,150,'#8a6a3a');ln(r,41,70,21,150,'#8a6a3a');ln(r,40,70,60,150,'#8a6a3a');ln(r,41,70,61,150,'#8a6a3a');ln(r,40,70,40,150,'#8a6a3a');r(38,62,4,10,'#ddd');r(26,150,6,2,'#8a6a3a');
bx(r,30,100,22,10,'#7a808c','#aab0bc','#4a505c');r(24,108,34,3,'#7a808c');r(39,96,3,5,'#7a808c');
bx(r,16,132,24,22,'#c0392b','#e05040','#8a281e');r(16,136,24,2,'#e8c030');r(16,148,24,2,'#e8c030');for(var k=0;k<4;k++)ln(r,18+k*6,138,24+k*6,148,'#e8d8b8');r(8+(t%2),124,2,16,'#6b4a2a');r(44-(t%2),124,2,16,'#6b4a2a');
bx(r,248,132,46,12,'#444','#666','#222');r(292,134,6,8,'#444');r(246,130,6,16,'#555');ci(r,262,150,11,'#6b4a2a');ci(r,262,150,9,'#8a6a3a');ci(r,262,150,2,'#24140a');for(var k=0;k<8;k++){var a=k*Math.PI/4;ln(r,262,150,262+Math.round(Math.cos(a)*9),150+Math.round(Math.sin(a)*9),'#4a3220')}
for(var i=0;i<3;i++)for(var j=0;j<=i;j++)ci(r,304+j*6-i*3,160+i*5,3,'#333');bx(r,256,104,16,24,'#6b4a2a','#8a6a3a','#3a2810');r(256,110,16,2,'#444');r(256,120,16,2,'#444');

for(var x=0;x<80;x+=7){r(x+(t%2),172,2,6,'#4a6a1a');r(240+x-(t%2),174,2,6,'#4a6a1a')}
if(t%6<3){ci(r,296,126,3,'rgba(255,230,120,.9)');ci(r,300,122,5,'rgba(235,235,235,.85)')}else{ci(r,304,116,6,'rgba(220,220,220,.6)');ci(r,308,108,7,'rgba(200,200,200,.45)')}
bx(r,250,148,20,6,'#444');ci(r,256,158,6,'#6b4a2a');ci(r,256,158,2,'#24140a')};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,P=G.P,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,flame=u.flame,gull=u.gull;
function skyg(r,x0,w,y1,cols){var n=cols.length;for(var k=0;k<n;k++)r(x0,k*(y1/n),w,y1/n+1,cols[k])}
function smoke(r,cx,cy,t,n){for(var k=0;k<n;k++){var p=(t*2+k*4)%(n*4);var yy=cy-Math.round(p*1.8);var xx=cx+Math.round(p*0.8)+Math.round(Math.sin((p+k)/3));var sz=3+(p>>2);ci(r,xx,yy,sz,p<n*2?'rgba(70,70,70,.8)':'rgba(130,130,130,.55)')}}
function ring(r,x,y,rad,c){for(var j=-rad;j<=rad;j++)for(var i=-rad;i<=rad;i++){var d=i*i+j*j;if(d<=rad*rad&&d>=(rad-1)*(rad-1)*0.8)r(x+i,y+j,1,1,c)}}
D[4]=function(r,t){var sk=['#7fb6e0','#98c8ea','#b0d6f0','#c8e4f4','#dcecf8'];skyg(r,0,80,170,sk);skyg(r,240,80,170,sk);
r(0,168,80,12,'#5f8a3a');r(0,168,80,2,'#6aa044');
// keep
r(8,62,64,106,'#b8b2a0');r(8,62,6,106,'#d0cab8');r(62,62,10,106,'#8f897a');for(var i=0;i<6;i++)r(8+i*11,50,7,12,'#b8b2a0');r(8,60,64,3,'#a09a88');
for(var y=70;y<168;y+=9){r(8,y,64,1,'#a09a88');for(var x=(((y-70)/9|0)%2?14:20);x<70;x+=12)r(x,y,1,9,'#a09a88')}
for(var k=0;k<2;k++){var x=22+k*28;r(x,82,4,16,'#2a2018');r(x-1,80,6,3,'#2a2018');r(x,102,4,2,'#8a826e')}
r(34,112,12,22,'#2a2018');ci(r,40,112,6,'#2a2018');r(26,140,28,28,'#3a2a1a');ci(r,40,142,14,'#3a2a1a');for(var k=0;k<4;k++){r(30+k*6,142,1,26,'#222');}r(26,150,28,1,'#222');ci(r,40,144,10,'#5a3a20');r(30,144,20,24,'#5a3a20');r(40,134,1,34,'#3a2410');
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
wave(r,t,150,30,'#3a6a8a','#2f5a7a','#cfe0ee',0,80);r(0,148,80,3,'#6b4a2a');
r(250,70,50,80,'#9a4a3a');for(var y=76;y<146;y+=8)for(var x=(y%16?250:256);x<298;x+=12)r(x,y,5,1,'#7a3a2a');r(258,112,14,38,'#2a2018');ci(r,265,112,7,'#2a2018');r(278,112,14,38,'#2a2018');ci(r,285,112,7,'#2a2018');r(262,84,3,8,'#2a2018');r(284,84,3,8,'#2a2018');
r(246,40,58,30,'#6b4a2a');for(var x=248;x<302;x+=10){ln(r,x,40,x+10,70,'#4a3220');ln(r,x+10,40,x,70,'#4a3220')}r(246,40,58,2,'#3a2410');r(246,68,58,2,'#3a2410');r(266,46,10,12,'#222');
r(244,34,62,6,'#5a2a1a');r(250,28,50,6,'#6a3a2a');r(258,22,34,6,'#5a2a1a');r(266,16,18,6,'#6a3a2a');r(274,6,2,12,'#6b4a2a');r(276,6+(t%2),10,6,'#c0392b');
ring(r,300,56,12,'#6b4a2a');ring(r,300,56,10,'#6b4a2a');ci(r,300,56,2,'#3a2410');for(var k=0;k<4;k++){var a=t*0.5+k*Math.PI/2;ln(r,300,56,300+Math.round(Math.cos(a)*11),56+Math.round(Math.sin(a)*11),'#6b4a2a')}
r(300,48,20,3,'#6b4a2a');var h=((t*2)%28);r(317,51,1,24+h,'#444');bx(r,310,75+h,14,10,'#a8703a','#c8903a','#6a4a22');
bx(r,248,150,58,10,'#4a2a10','#6a4a2a','#2a1a08');r(262,98,2,52,'#3a2410');r(286,106,2,44,'#3a2410');r(256,112,16,2,'#eee');r(280,118,14,2,'#eee');r(250,150,60,2,'#6b3d1a');
gull(r,250+(t*3)%50,24+(t%2),t)};
D[8]=function(r,t){var sk=['#8a98a4','#9aa6b0','#aab4bc','#bac4cc','#cad2d8'];skyg(r,0,80,170,sk);skyg(r,240,80,170,sk);
r(0,100,80,70,'#9a4a3a');for(var y=104;y<168;y+=6)r(0,y,80,1,'#7a3a2a');for(var i=0;i<4;i++){r(i*20,84,12,16,'#7a3a2a');r(i*20+12,92,8,8,'#6a3030');r(i*20+2,86,8,6,'#8ab')}
for(var y=112;y<160;y+=16)for(var x=4;x<76;x+=12){r(x,y,8,10,((t+(x>>2)+y)%9<6)?'#f5c542':'#6a5a30');r(x+3,y,1,10,'#3a2a18')}
r(12,40,12,60,'#8a3a2a');r(10,40,16,4,'#444');r(12,64,12,2,'#e8d8b8');r(52,56,10,44,'#8a3a2a');r(50,56,14,3,'#444');r(52,76,10,2,'#e8d8b8');
smoke(r,18,38,t,8);smoke(r,57,54,t+3,7);r(0,168,80,12,'#3a3a32');r(0,166,80,2,'#555');
r(256,28,12,106,'#8a3a2a');r(254,28,16,4,'#444');r(256,52,12,2,'#e8d8b8');smoke(r,262,26,t+2,8);
r(244,120,40,48,'#a8704a');r(284,132,36,36,'#8a5a3a');for(var y=124;y<164;y+=14)for(var x=248;x<282;x+=12){r(x,y,5,8,'#f5c542');r(x+2,y,1,8,'#6a4a22')}for(var y=136;y<164;y+=14)for(var x=288;x<318;x+=12){r(x,y,5,8,((t+x)%7<5)?'#f5c542':'#6a5a30')}r(250,114,4,6,'#6a3a2a');r(270,114,4,6,'#6a3a2a');r(294,126,4,6,'#6a3a2a');smoke(r,252,112,t+1,3);
r(240,164,80,4,'#555');for(var x=240;x<320;x+=6)r(x,168,3,3,'#6b4a2a');
var x=((t*3)%130)-50+240;bx(r,x,146,34,14,'#222','#444','#111');bx(r,x+22,138,12,10,'#222','#444','#111');bx(r,x+4,140,14,8,'#a33','#c55','#711');ci(r,x+8,162,5,'#444');ci(r,x+24,162,5,'#444');r(x-18,150,16,10,'#a33');r(x-38,150,16,10,'#36a');smoke(r,x+30,136,t,3)};
P[4]=function(r,t,W,H){var st='#b8b2a0',sh='#8f897a';r(0,0,W,H,'#9ac8e8');r(0,0,7,H,st);r(W-7,0,7,H,st);r(0,0,W,10,st);for(var x=0;x<W;x+=11)r(x,10,7,3,st);for(var y=8;y<H-26;y+=8){r(0,y,7,1,sh);r(W-7,y,7,1,sh);r(((y>>3)%2)?3:5,y,1,8,sh);r(W-(((y>>3)%2)?4:2),y,1,8,sh)}for(var y=20;y<H-30;y+=30){r(3,y,1,8,'#2a2018');r(W-4,y,1,8,'#2a2018')}for(var i=0;i<8;i++)r(10+i*11,3,6,1,'#cfc8b4');r(0,H-24,W,24,'#5f8a3a');for(var x=4;x<W;x+=5)r(x,H-24+(x%3)*2,1,4,'#6aa044');r(W-30,H-48,2,24,'#6b4a2a');for(var i=0;i<12;i++)r(W-28+i,H-48+Math.round(Math.sin((i+t*2)/3)*1),1,6,'#b5532f')};
P[5]=function(r,t,W,H){var cs=['#b5502a','#d8b868','#6a8aa8','#c98080','#7a9a6a'];r(0,0,W,H,'#bfe0f0');r(0,0,7,H,'#6a8aa8');r(W-7,0,7,H,'#6a8aa8');for(var y=14;y<H-26;y+=14){var c=cs[(y/14|0)%5];r(0,y,7,13,c);r(W-7,y,7,13,cs[((y/14|0)+2)%5]);r(2,y+3,3,4,'#2a2018');r(W-5,y+3,3,4,'#2a2018');r(0,y,7,1,'#f0e6cc');r(W-7,y,7,1,'#f0e6cc')}for(var x=0;x<W;x+=8){var c=cs[(x>>3)%5];r(x,2,8,8,c);r(x+2,0,4,2,c);r(x+3,4,2,3,'#2a2018')}wave(r,t,H-24,24,'#3a6a8a','#2f5a7a','#cfe0ee',0,W);r(0,H-26,W,3,'#6b4a2a');var x=((t*2)%110)-30;r(x,H-22,24,4,'#4a2a10');r(x+8,H-36,1,14,'#3a2410');r(x+16,H-32,1,10,'#3a2410');r(x+4,H-30,8,1,'#eee')};
P[8]=function(r,t,W,H){r(0,0,W,H,'#b4c0c8');r(0,0,7,H,'#9a4a3a');r(W-7,0,7,H,'#9a4a3a');for(var y=4;y<H-26;y+=5){r(0,y,7,1,'#7a3a2a');r(W-7,y,7,1,'#7a3a2a')}for(var y=14;y<H-30;y+=16){r(2,y,3,5,((t+y)%9<6)?'#f5c542':'#6a5a30');r(W-5,y,3,5,((t+y)%9<6)?'#f5c542':'#6a5a30')}for(var x=14;x<W-10;x+=24){r(x,0,4,10,'#8a3a2a');r(x-1,0,6,2,'#444');smoke(r,x+2,-2+10,t+x,3)}r(0,H-24,W,24,'#3a3a32');r(0,H-26,W,2,'#555');for(var x=0;x<W;x+=4)r(x,H-8,2,2,'#6b4a2a');var x=((t*3)%140)-30;bx(r,x,H-20,18,9,'#222','#444',null);bx(r,x+12,H-25,6,6,'#222','#444',null);r(x+3,H-24,8,4,'#a33');bx(r,x-14,H-18,12,7,'#a33','#c55',null)};
})();
(function(){
var G=window.GCSE_BORDERS,u=G._u,D=G.D,P=G.P,ci=u.ci,ln=u.ln,bx=u.bx,wave=u.wave,flame=u.flame,gull=u.gull;
function rose(r,x,y,s){ci(r,x,y,s,'#b22');ci(r,x,y,Math.max(1,Math.round(s*0.62)),'#fff');ci(r,x,y,Math.max(1,Math.round(s*0.25)),'#e8c030');for(var k=0;k<5;k++){var a=k*Math.PI*2/5;ci(r,x+Math.round(Math.cos(a)*s),y+Math.round(Math.sin(a)*s),Math.max(1,s>>2),'#b22')}}
function palm(r,x,y,h,t,lean){var tx=x,ty=y;for(var i=0;i<h;i++){tx=x+Math.round(i*lean);ty=y-i;r(tx,ty,3,1,'#6b4a2a')}for(var k=-3;k<=3;k++){var sw=Math.round(Math.sin((t+k)/2));ln(r,tx+1,ty,tx+1+k*7,ty+10-Math.abs(k)*2+sw,'#2f8a3a');ln(r,tx+2,ty,tx+2+k*7,ty+11-Math.abs(k)*2+sw,'#3aaa4a')}}
D[6]=function(r,t){r(0,0,80,180,'#4a3020');r(240,0,80,180,'#4a3020');for(var x=0;x<80;x+=10){r(x,0,1,166,'#3a2414');r(240+x,0,1,166,'#3a2414')}
for(var y=8;y<110;y+=28){for(var x=2;x<80;x+=20){bx(r,x,y,16,22,'#5a3d28','#7a5a3a','#3a2414');r(x+3,y+3,10,16,'#4a3020');r(x+6,y+3,1,16,'#6b4a2a');r(x+10,y+3,1,16,'#6b4a2a')}}
r(0,0,80,4,'#2a1608');r(240,0,80,4,'#2a1608');
bx(r,16,6,48,70,'#e8e8e0','#fff','#c8c8c0');r(40,6,24,70,'#2a6a3a');r(16,76,48,4,'#c9a03a');for(var k=0;k<6;k++)r(18+k*8,80,4,6,(k%2)?'#2a6a3a':'#e8e8e0');rose(r,40,38,14);
bx(r,6,96,68,68,'#8a8478','#a8a298','#5a544a');r(14,106,52,58,'#1a0e08');r(2,90,76,8,'#6b6458');r(6,98,68,2,'#a8a298');flame(r,40,160,t,0,3);flame(r,28,160,t,1,2);flame(r,52,160,t,2,2);glow_(r,40,150,t);r(18,150,44,3,'#555');
for(var x=244;x<316;x+=4){}bx(r,252,22,56,76,'#2a3a5a','#4a5a8a','#1a2438');for(var k=0;k<14;k++){ln(r,252,22+k*6,308,22+k*6+56,'#6a7a6a');ln(r,252,22+k*6+56,308,22+k*6,'#6a7a6a')}r(252,22,56,3,'#5a3d28');r(252,95,56,3,'#5a3d28');r(278,22,4,76,'#5a3d28');
bx(r,250,2,60,16,'#2a1608');for(var k=0;k<7;k++)r(254+k*8,2,2,16,'#c9a03a');for(var k=0;k<4;k++)r(250,5+k*3,60,1,'#c9a03a');
bx(r,244,120,72,8,'#7a4a24','#9a6a3a','#4a2a10');r(250,128,6,36,'#5a3418');r(304,128,6,36,'#5a3418');r(244,138,72,3,'#6b3d1a');
[254,280,304].forEach(function(x,i){r(x,100,2,20,'#eee');r(x-1,98+((t+i)%2),4,3,'#e8501a');r(x,99+((t+i)%2),2,2,'#f5c542');r(x-2,118,6,2,'#c9a03a')});
bx(r,262,108,24,6,'#c9a03a','#e8c850','#8a6a10');ci(r,274,104,6,'#a8502a');r(268,100,12,3,'#c8803a');bx(r,292,108,8,10,'#c9a03a','#e8c850','#8a6a10');r(294,106,4,2,'#b22');bx(r,244,114,10,6,'#d8b868');
rose(r,300,60,0)};
function glow_(r,x,y,t){for(var k=3;k>=1;k--)ci(r,x,y,k*8,'rgba(255,160,60,.08)')}
D[9]=function(r,t){var sk=['#9ed0ee','#b4dcf2','#c8e6f6','#dcf0fa','#eaf6fc'];for(var k=0;k<5;k++){r(0,k*34,80,35,sk[k]);r(240,k*34,80,35,sk[k])}
r(0,110,80,18,'#2f6a3a');for(var x=-4;x<84;x+=12)ci(r,x,112+(x%5),9,x%2?'#2f5a2f':'#3a7a3a');palm(r,12,126,54,t,0.12);palm(r,58,126,44,t+2,-0.1);palm(r,36,126,36,t+4,0.05);
wave(r,t,126,54,'#4a7a9a','#3f6f8a','#b8d8e8',0,80);var b=(t%4<2)?0:1;
bx(r,6,138+b,66,12,'#f2ede0','#fff','#c9c3b0');r(6,148+b,66,2,'#c0392b');bx(r,16,120+b,44,18,'#f2ede0','#fff','#c9c3b0');for(var k=0;k<5;k++)bx(r,20+k*8,125+b,5,6,'#4a8ac8','#8ac','#2a5a88');r(16,118+b,44,2,'#c0392b');bx(r,26,104+b,10,18,'#222','#444','#111');r(26,104+b,10,3,'#c0392b');bx(r,44,108+b,8,14,'#222','#444','#111');r(44,108+b,8,3,'#c0392b');ci(r,62,142+b,8,'#a33');ci(r,62,142+b,6,'#e8d8b8');for(var k=0;k<8;k++){var a=k*Math.PI/4+t*0.4;ln(r,62,142+b,62+Math.round(Math.cos(a)*7),142+b+Math.round(Math.sin(a)*7),'#a33')}
for(var k=0;k<4;k++){ci(r,31+k*7+(t%2)*2,96+b-k*9,3+(k>>1),'rgba(235,235,235,.85)')}r(60,100+b,1,20,'#24140a');r(61,100+b+(t%2),10,6,'#c0392b');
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
P[6]=function(r,t,W,H){r(0,0,W,H,'#4a3020');r(0,0,7,H,'#5a3d28');r(W-7,0,7,H,'#5a3d28');for(var y=0;y<H;y+=8){r(0,y,7,1,'#3a2414');r(W-7,y,7,1,'#3a2414')}for(var y=14;y<H-26;y+=30){rose(r,3,y+4,3);rose(r,W-4,y+4,3)}r(0,0,W,10,'#3a2414');for(var x=2;x<W;x+=8){r(x,2,3,5,(x/8|0)%2?'#e8e8e0':'#2a6a3a')}r(0,H-24,W,24,'#6a4a2a');for(var x=0;x<W;x+=10)r(x,H-23,1,23,'#5a3a1a');flame(r,10,H-24,t,0,1);flame(r,W-10,H-24,t,1,1)};
P[9]=function(r,t,W,H){r(0,0,W,H,'#d9e8f0');r(0,0,7,H,'#2f6a3a');r(W-7,0,7,H,'#2f6a3a');for(var y=6;y<H-30;y+=11){ci(r,2,y,4,y%2?'#2f5a2f':'#3a7a3a');ci(r,W-3,y+4,4,y%2?'#3a7a3a':'#2f5a2f')}for(var x=0;x<W;x+=9){ln(r,x,0,x+5,6,'#2f9a3a');ln(r,x+9,0,x+4,6,'#3aaa4a')}wave(r,t,H-24,24,'#4a7a9a','#3f6f8a','#b8d8e8',0,W);var x=((t*2)%110)-24;bx(r,x,H-14,28,6,'#f2ede0','#fff','#c9c3b0');bx(r,x+6,H-20,14,6,'#f2ede0','#fff','#c9c3b0');bx(r,x+10,H-28,4,8,'#222','#444',null);r(x+10,H-28,4,2,'#c0392b');ci(r,x+9-(t%3)*2,H-32-(t%3)*3,2,'rgba(230,230,230,.85)');ci(r,x+1,H-9,4,'#a33');ci(r,x+1,H-9,2,'#e8d8b8')};
})();
(function(){
var G=window.GCSE_BORDERS,D=G.D,ci=G._u.ci,bx=G._u.bx;
function berg(r,x,y,w,h){for(var k=0;k<h;k++){var hw=Math.round(w/2*(1-Math.abs(k-h/2)/(h/2)*0.6));r(x+w/2-hw,y+k,hw*2,1,k<h/3?'#ffffff':'#c8e6f6')}}
D[16]=function(r,t){
// sky with aurora
for(var y=0;y<180;y+=6){var c=y<90?'#0b1a2e':'#0e2236';r(0,y,320,6,c)}
for(var k=0;k<6;k++){var base=18+k*9;for(var x=0;x<320;x+=4){var yy=base+Math.round(Math.sin((x+t*6+k*40)/22)*4);r(x,yy,4,3,k%2?'rgba(90,220,160,.55)':'rgba(120,200,255,.35)')}}
for(var i=0;i<50;i++){var sx=(i*37)%320,sy=(i*19)%60;if(sx<80||sx>=240)r(sx,sy,1,1,'#fff')}
// ice floor
r(0,126,320,54,'#e8f4fb');for(var x=0;x<320;x+=12)r(x,130+(x%7),6,1,'#b8dbec');r(0,126,320,2,'#c8e6f6');
// left: Endurance in pack ice
ci(r,20,116,0,'#fff');
r(4,134,72,40,'#dff0f8');
berg(r,6,112,22,26);berg(r,50,104,18,34);berg(r,62,126,14,18);
var sx=14,sy=110;r(sx,sy,46,8,'#5a3a1e');r(sx+2,sy+8,42,5,'#3a2410');r(sx+4,sy+13,38,3,'#2a1a0a');
r(sx+8,sy-28,2,28,'#6b4a2a');r(sx+22,sy-34,2,34,'#6b4a2a');r(sx+36,sy-24,2,24,'#6b4a2a');
for(var k=0;k<3;k++){var mx=sx+6+k*14;r(mx-4,sy-24,10,12,'#e8e0cc');r(mx-3,sy-14,8,1,'#c9bfa8')}
r(sx+20,sy-30,8,4,'#c0392b');r(sx+22,sy-29,3,1,'#e8c030');
// flag on mast, trailing
r(sx+22,sy-34,1,1,'#fff');
// right: tent, sledge, Union Jack
bx(r,250,122,36,8,'#8a6a3a','#a8803a','#5a3d18');r(254,108,14,14,'#c9a030');r(254,108,14,2,'#e8c850');r(261,100,1,8,'#6b4a2a');r(259,104,6,3,'#e8c030');
var fx=274,fy=108;r(fx,fy-16,1,30,'#6b4a2a');r(fx+1,fy-16,18,10,'#1a3a8a');for(var k=0;k<3;k++){r(fx+1+k*6,fy-16,1,10,'#fff');}r(fx+1,fy-11,18,1,'#fff');r(fx+8,fy-16,2,10,'#c0392b');r(fx+1,fy-14,18,2,'#c0392b');
bx(r,262,130,30,8,'#6b3d1a','#8a5a2a','#3a2010');
r(266,138,2,8,'#3a2010');r(286,138,2,8,'#3a2010');
ci(r,308,146,4,'#2a1a0a');ci(r,308,146,3,'#e8e8e8');
};
})();
(function(){
var G=window.GCSE_BORDERS,D=G.D,ci=G._u.ci,bx=G._u.bx;
function sea(r,y0,y1,t){for(var y=y0;y<y1;y+=4){r(0,y,320,4,(y/4|0)%2?'#2f6a8a':'#3a7a9a');for(var x=(y/4|0)%8;x<320;x+=14)r(x+((t+y)%6),y+1,4,1,'#8ac0d8')}}
function hull(r,x,y,w,c){r(x,y,w,8,c);r(x,y+8,w,2,'#1a2a3a');r(x+2,y-3,w-4,3,'#e8e0cc');for(var k=0;k<3;k++)r(x+4+k*(w/4|0),y-10,4,7,'#e8e0cc');r(x+(w>>1),y-16,1,6,'#6b4a2a')}
D[17]=function(r,t){
for(var y=0;y<120;y+=6)r(0,y,320,6,y<60?'#2a3a5a':'#3a5a7a');
for(var k=0;k<6;k++)for(var x=0;x<320;x+=8)r(x+((t+k)%4),6+k*4,5,1,'rgba(200,220,240,.12)');
sea(r,120,180,t);
// left: Spanish galleon under sail
r(10,70,60,4,'#6a4a2a');r(10,70,60,2,'#8a6a3a');
var gx=12,gy=74;r(gx,gy,50,12,'#5a3418');r(gx+2,gy+10,46,3,'#3a2010');
for(var k=0;k<2;k++){var mx=gx+12+k*20;r(mx,gy-40,2,40,'#6b4a2a');r(mx-14,gy-30,30,20,'#e8dcc0');r(mx-14,gy-30,30,1,'#c9bfa0');for(var j=0;j<4;j++)r(mx-12,gy-26+j*4,26,1,'#c9bfa0')}
r(gx+4,gy-44,1,44,'#6b4a2a');r(gx+4,gy-44,12,8,'#c0392b');r(gx+6,gy-42,4,4,'#e8c030');
r(gx+36,gy-22,14,22,'#6b3d1a');r(gx+38,gy-18,10,4,'#c9a030');
for(var k=0;k<4;k++)r(gx+6+k*10,gy+3,4,3,'#1a1008');
r(gx+52,gy+4,6,4,'#eee');ci(r,gx+60,gy+6,0,'#fff');
// right: English fireboats and beacon
hull(r,236,114,30,'#3a2a1a');hull(r,272,122,34,'#3a2a1a');
for(var k=0;k<5;k++){var fx=246+k*5;r(fx,96-((t+k)%3)*2,4,4,'#ff8a2a');r(fx+1,92-((t+k)%3)*2,2,4,'#ffe060')}
r(282,108,20,3,'#ff7a3a');r(286,104,12,2,'#ffb060');
r(296,40,4,44,'#6b4a2a');bx(r,284,24,28,20,'#2a1a10','#4a3020','#1a0e06');var bf=(t%3);r(292-bf,6+bf,12,20,'#ff8a2a');r(295,10,6,14,'#ffe060');r(298,4,2,6,'#ffe060');
for(var k=0;k<4;k++)r(260+k*6,140,2,20,'#4a3018');
};
D[18]=function(r,t){
for(var y=0;y<180;y+=6)r(0,y,320,6,y<100?'#0a0f1e':'#14182a');
for(var k=0;k<40;k++){var a=k*0.3+t/10;var sx=160+Math.round(Math.cos(a)*120),sy=60+Math.round(Math.sin(a)*22);if(sx<80||sx>=240)r(sx,sy,1,1,'#3a4a6a')}
for(var i=0;i<60;i++){var sx2=(i*37)%320,sy2=(i*19)%70;if(sx2<80||sx2>=240)r(sx2,sy2,1,1,'#fff')}
var a2=t/10;ci(r,160+Math.round(Math.cos(a2)*120),60+Math.round(Math.sin(a2)*22),2,'#ffe27a');
// left: missile launch pad gantry
r(0,140,80,40,'#3a3a40');r(0,140,80,2,'#555');
r(16,70,4,72,'#8a8a94');r(40,70,4,72,'#8a8a94');for(var y=76;y<140;y+=10){r(16,y,28,1,'#8a8a94');r(16,y+5,28,1,'#6a6a74')}
r(22,50,16,22,'#c9c9d0');r(22,50,16,2,'#f0f0f5');r(28,36,4,14,'#e8e8f0');r(29,32,2,4,'#f0f0f5');
if(t%4<2){ci(r,30,80,8,'rgba(255,160,60,.5)');ci(r,30,80,4,'rgba(255,230,160,.7)')}
// right: Berlin Wall
r(244,116,72,64,'#8a8a8a');for(var x=244;x<316;x+=12)r(x,116,1,64,'#6a6a6a');for(var y=124;y<180;y+=12)r(244,y,72,1,'#6a6a6a');
r(256,128,20,6,'#c0392b');r(280,144,22,8,'#2a56a8');r(262,156,16,4,'#e8c030');
r(300,80,4,40,'#555');r(294,76,16,6,'#333');r(298,71,8,4,(t%2)?'#fff6b0':'#ffe27a');
for(var k=0;k<3;k++)r(256+k*20,164,2,14,'#222');
};
D[19]=function(r,t){
for(var y=0;y<100;y+=5)r(0,y,320,5,y<60?'#f4c8a0':'#f8dcb0');
ci(r,250,36,14,'#ffe6a0');
sea(r,100,180,t);
// left: ship at quay
r(0,130,80,50,'#8a7a6a');for(var x=0;x<80;x+=10)r(x,130,1,50,'#6a5a4a');
r(0,100,80,32,'#f4f4f4');r(0,122,80,3,'#2a3a7a');r(0,126,80,2,'#c0392b');
for(var k=0;k<12;k++)r(2+k*6,108,3,4,'#3a3a4a');
r(40,66,30,22,'#f4f4f4');r(44,70,4,4,'#2a3a7a');r(52,70,4,4,'#2a3a7a');r(60,70,4,4,'#2a3a7a');r(52,58,8,8,'#c0392b');r(54,60,4,4,'#222');
r(10,100+((t%2)?0:1),60,2,'#8a5a2a');
// right: quay, cranes and cases
r(240,130,80,50,'#8a7a6a');r(240,146,80,3,'#6a5a4a');
var cx=262;r(cx,40,4,92,'#c9a030');r(cx+4,40,30,4,'#c9a030');r(cx+30,40,2,20,'#c9a030');r(cx+28,58,6,4,'#333');r(cx-6,50,8,6,'#333');
for(var k=0;k<3;k++){var sy=124-k*8;bx(r,246+k*4,sy,18,8,'#8a5a2a','#a8703a','#3a2010');r(248+k*4,sy+3,14,1,'#c9a030')}
for(var k=0;k<2;k++){bx(r,282+k*8,128-k*0,8,8,'#6b3d1a','#8a5a2a','#3a2010')}
r(300,108,12,8,'#2a56a8');r(300,108,12,2,'#c0392b');
var fy=((t)%4<2)?0:1;r(312,70+fy,1,30,'#6b4a2a');r(313,70+fy,8,5,'#c0392b');r(313,70+fy,4,5,'#2a3a7a');
};
D[20]=function(r,t){
for(var y=0;y<120;y+=6)r(0,y,320,6,y<70?'#14101c':'#1c1424');
for(var k=0;k<60;k++){var sx=(k*29)%320,sy=(k*13)%60;if(sx<80||sx>=240)r(sx,sy,1,1,'#fff')}
// left: neon cabaret marquee and tower block
for(var x=0;x<80;x+=8){var on=(t+(x>>3))%3;r(x,40,4,4,on?'#ff5a8a':'#4a1a2a')}
r(0,60,80,120,'#2a2030');for(var y=70;y<180;y+=12)for(var x=6;x<76;x+=14)r(x,y,6,6,((t+x+y)%5<2)?'#ffd060':'#3a2a30');
r(16,20,48,20,'#4a3a50');r(18,22,44,2,'#ff5a8a');r(18,34,44,2,'#5ae0ff');for(var x=20;x<60;x+=6)r(x,26,3,4,(x+t)%12<6?'#ffd060':'#3a2a30');
// right: Bauhaus block and tram
r(244,40,32,140,'#d8d0c0');for(var y=50;y<170;y+=20)for(var x=248;x<272;x+=10)ci(r,x,y,2,'#4a3a2a');
r(278,88,36,92,'#e8e0d0');r(282,96,8,8,'#4a3a2a');r(296,96,8,8,'#4a3a2a');r(282,112,8,8,'#4a3a2a');r(296,112,8,8,'#4a3a2a');
r(240,170,80,10,'#444');var tx=((t*3)%110)-20;r(tx+244,160,30,10,'#c0392b');r(tx+244,162,30,2,'#e8c030');r(tx+246,166,4,4,'#222');r(tx+264,166,4,4,'#222');
};
})();
(function(){
var G=window.GCSE_BORDERS,D=G.D,ci=G._u.ci,ln=G._u.ln,bx=G._u.bx;
function st(r,n,seed,c){for(var i=0;i<n;i++){var x=(i*seed)%320,y=(i*(seed/2|0)+7)%96;if(x<80||x>=240)r(x,y,1,1,c)}}
function ridge(r,x0,x1,base,amp,c,seed){for(var x=x0;x<x1;x++){var h=Math.round(amp*(0.5+0.5*Math.sin(x/seed))+amp*0.3*Math.sin(x/(seed*0.37)));r(x,base-h,1,h,c)}}
function aurora(r,t,y0,amp){var cs=['#3ad08a','#5ae0b0','#2ab0a0','#7a6ae0'];for(var k=0;k<4;k++){for(var x=0;x<320;x+=2){if(x>80&&x<240)continue;var yy=y0+k*6+Math.round(Math.sin((x+t*4+k*50)/18)*amp);r(x,yy,2,4,cs[k]);r(x,yy+4,2,2,'rgba(60,200,160,.25)')}}}
D[16]=function(r,t){
for(var y=0;y<120;y++){var f=y/120;var c=f<0.5?'#0a1a30':(f<0.8?'#0e2a44':'#17405a');r(0,y,320,1,c)}
st(r,70,97,'#fff');st(r,30,53,'#9ac8e0');
aurora(r,t,14,3);
// distant ridge
ridge(r,0,320,116,18,'#1c3a58',9);ridge(r,0,320,116,10,'#26486a',6);
// ice plain
for(var y=116;y<180;y++){var f=(y-116)/64;r(0,y,320,1,f<0.5?'#dcecf6':'#c4dcec')}
for(var i=0;i<26;i++){var sx=(i*31)%320,sy=118+(i*7)%56;r(sx,sy,10+(i%5)*2,1,'#a8c8dc');r(sx+3,sy+2,6,1,'#f4fbff')}
// left: Endurance trapped in pack ice (low, under the menu's lower edge)
var hx=8,hy=120;
for(var k=0;k<5;k++){var fx=hx-6+k*17,fw=10+(k%3)*3;r(fx,hy+6+(k%2),fw,4,'#f4fbff');r(fx,hy+10+(k%2),fw,2,'#a8c8dc')}
r(hx,hy,66,6,'#5a3418');r(hx+2,hy+6,62,4,'#3a2010');r(hx+64,hy-1,4,3,'#7a4a24');
for(var x=hx+4;x<hx+64;x+=6)r(x,hy+1,1,5,'#7a4a24');r(hx,hy-1,66,1,'#8a5a30');
for(var k=0;k<3;k++){var mx=hx+14+k*18;r(mx,hy-44,2,44,'#6b4a2a');r(mx-1,hy-44,4,1,'#c9a030');
  r(mx-10,hy-38,22,16,'#e8e0cc');r(mx-10,hy-38,22,1,'#fff');r(mx-8,hy-22,18,1,'#c9bfa8');
  for(var j=0;j<4;j++)r(mx-9,hy-36+j*4,20,1,'#d6cdb4')}
r(hx+26,hy-52,3,8,'#c0392b');r(hx+27,hy-51,6,4,'#c0392b');r(hx+28,hy-50,4,1,'#e8c030');
r(hx+2,hy-4,4,8,'#3a2010');
// right: expedition camp, sledge and dogs
r(252,130,40,4,'#3a2a1a');r(254,134,36,2,'#2a1a0a');
ln(r,256,126,268,104,'#c8c0a8');ln(r,268,104,288,104,'#c8c0a8');ln(r,288,104,284,126,'#c8c0a8');
for(var y=104;y<126;y++){var hw=Math.round((y-104)*0.45);r(272-hw,y,hw*2+1,1,y<112?'#dcd6c4':'#b8b2a0')}
r(271,96,2,10,'#6b4a2a');r(272,94,8,4,'#c0392b');
r(282,118,16,10,'#8a5a2a');r(282,118,16,1,'#c9a030');r(288,120,4,4,'#c9a030');
r(304,122,4,8,'#6b3d1a');r(306,118,6,4,'#8a5a2a');
for(var d=0;d<2;d++){var dx=256+d*18;r(dx,140,10,6,'#e8e8e8');r(dx+8,137,4,4,'#e8e8e8');r(dx+9,138,1,1,'#222');r(dx-2,146,2,4,'#e8e8e8');r(dx+8,146,2,4,'#e8e8e8')}
ci(r,310,162,4,'#fff');ci(r,312,160,2,'#fff');r(309,163,2,2,'#222');r(313,165,3,1,'#c0392b');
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
r(gx,gy,70,10,'#5a3418');r(gx+2,gy+10,66,4,'#3a2010');r(gx+4,gy+14,62,2,'#2a1608');
r(gx+64,gy-4,6,6,'#5a3418');
for(var k=0;k<7;k++)r(gx+8+k*8,gy+3,3,3,'#1a0e06');
r(gx+4,gy-6,62,2,'#c9a030');
r(gx+4,gy-14,18,8,'#7a4a24');r(gx+44,gy-14,22,8,'#7a4a24');r(gx+4,gy-14,62,1,'#c9a030');
for(var k=0;k<5;k++)r(gx+8+k*10,gy-11,3,3,'#1a0e06');
for(var k=0;k<6;k++)r(gx+48+k*3,gy-11,2,3,'#1a0e06');
for(var k=0;k<3;k++){var mx=gx+18+k*20;r(mx,gy-70,2,70,'#6b4a2a');
  var sh=k===1?2:0;r(mx-14,gy-62,30,22,'#e8dcc0');r(mx-14,gy-62,30,2,'#c9bfa0');r(mx-14,gy-40,30,1,'#c9bfa0');
  r(mx-12,gy-48,26,5,'#c0392b');r(mx-8,gy-46,4,2,'#fff');r(mx+4,gy-46,4,2,'#fff');
  r(mx-14,gy-60+sh,30,1,'#fff')}
r(gx+30,gy-82,2,12,'#6b4a2a');r(gx+31,gy-82,10,6,'#c0392b');r(gx+32,gy-80,5,2,'#e8c030');
for(var p=0;p<4;p++){var py=gy-18-p*2,pp=(t+p*3)%12;ci(r,gx+74+pp,py-pp,2,'rgba(230,230,230,.55)')}
ci(r,gx+70,gy-30,6,'rgba(200,190,190,.2)');
// right: English fireships and the beacon
var ex=248;
for(var k=0;k<4;k++){var fx=ex+k*16,fy=112+(k%2)*6;r(fx,fy,14,6,'#4a2a10');r(fx+1,fy-2,12,2,'#7a4a24');
  var fl=(t+k)%3;r(fx+3,fy-8-fl,8,8,'#ff7a2a');r(fx+5,fy-10-fl,4,6,'#ffe060');r(fx+6,fy-12-fl,2,3,'#fff3b0');}
r(296,108,22,4,'#c44a10');
r(254,74,4,46,'#6a4a2a');bx(r,250,118,12,6,'#2a1a0a',null,null,'#1a0e06');
for(var k=0;k<6;k++)r(252+k*2,86+k*3,2,2,'#ffb060');
r(298,40,4,70,'#5a3a20');r(292,28,16,14,'#2a1a10');var bf=t%3;r(297,22-bf,6,10,'#ff9a30');r(298,18-bf,4,6,'#ffe060');
ci(r,300,22,12,'rgba(255,160,60,.15)');ci(r,300,22,8,'rgba(255,190,90,.2)');
ln(r,246,160,314,160,'#2a4a6a');
};
D[18]=function(r,t){
for(var y=0;y<180;y++){var c=y<90?'#05070f':(y<130?'#0b1028':'#10163a');r(0,y,320,1,c)}
st(r,140,97,'#fff');st(r,60,41,'#8ab4ff');
var cx=160,cy=52,a=t/12;
for(var k=0;k<72;k++){var an=k*Math.PI/36;var px=cx+Math.round(Math.cos(an)*110),py=cy+Math.round(Math.sin(an)*26);if(px<80||px>=240)r(px,py,1,1,'#3a4a7a')}
var sa=a;var sx=cx+Math.round(Math.cos(sa)*110),sy=cy+Math.round(Math.sin(sa)*26);if(sx<80||sx>=240)ci(r,sx,sy,1,'#ffe27a');
// left: missile gantry and rocket on pad
r(0,132,80,48,'#3a3a44');r(0,132,80,2,'#555');
for(var x=0;x<80;x+=4)r(x,126,2,6,'#888');
bx(r,36,44,8,88,'#c8c8d0','#e8e8f0','#8a8a96','#4a4a54');
for(var y=50;y<128;y+=8){r(36,y,8,1,'#8a8a96')}
r(20,58,6,70,'#8a8a94');r(20,58,6,1,'#c9c9d0');for(var y=60;y<128;y+=8){r(20,y,6,1,'#5a5a64');r(26,y+4,8,1,'#5a5a64')}
r(54,66,6,62,'#8a8a94');r(54,66,6,1,'#c9c9d0');for(var y=72;y<128;y+=8){r(54,y,6,1,'#5a5a64')}
r(26,76,28,1,'#6a6a74');r(26,96,28,1,'#6a6a74');
ci(r,40,36,3,'#ffe27a');ci(r,40,36,2,'#fff8d0');
r(14,100,52,4,'#5a5a64');
if(t%4<2){for(var k=0;k<4;k++)ci(r,30+k*5,130-k*4,3,'rgba(220,220,230,.4)')}
for(var k=0;k<3;k++){var fx=6+k*24;r(fx,118,2,14,'#4a4a54');r(fx-2,116,6,2,'#ffe27a');r(fx,112,2,6,'rgba(255,240,180,.25)')}
// right: Berlin Wall with watchtower and searchlight
r(244,96,72,84,'#8a8a8a');for(var x=244;x<316;x+=12)r(x,96,1,84,'#6a6a6a');for(var y=104;y<180;y+=12)r(244,y,72,1,'#6a6a6a');
r(256,110,20,8,'#c0392b');r(280,128,24,8,'#2a56a8');r(248,146,14,8,'#e8c030');r(266,150,18,6,'#ddd');r(288,160,22,8,'#222');r(296,116,14,6,'#eee');
r(244,176,72,4,'#5a5a5a');for(var x=244;x<316;x+=4)r(x,178,3,2,'#4a4a4a');
for(var x=240;x<320;x+=4){r(x,92,2,4,'#333');r(x,94,4,1,'#aaa')}
r(300,58,6,40,'#555');r(294,54,18,6,'#333');r(298,50,10,4,'#444');
var sl=(t%40)/40;ln(r,302,56,240+Math.round(sl*70),96,'rgba(255,255,220,.22)');ln(r,302,56,240+Math.round(sl*70)+4,96,'rgba(255,255,220,.18)');
r(302,54,4,3,'#ffffe0');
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
r(hx,hy,74,22,'#f4f4f4');r(hx,hy+18,74,4,'#a22');r(hx,hy+22,74,4,'#2a2a2a');
r(hx+4,hy+6,64,1,'#c9c9d0');for(var x=hx+4;x<hx+70;x+=6)r(x,hy+4,3,3,'#2a3a6a');
r(hx+14,hy-14,40,14,'#eee');r(hx+14,hy-14,40,2,'#c9c9d0');for(var x=hx+18;x<hx+50;x+=6)r(x,hy-10,3,3,'#2a3a6a');
r(hx+26,hy-26,10,12,'#c0392b');r(hx+27,hy-22,8,2,'#111');
r(hx+18,hy-34,2,20,'#6b4a2a');r(hx+52,hy-34,2,20,'#6b4a2a');r(hx+18,hy-34,38,1,'#6b4a2a');
for(var p=0;p<3;p++){r(hx+21+p*2,hy-36+p*2,6,1,'#f4f4f4')}
r(hx+68,hy-6,4,8,'#222');
for(var k=0;k<4;k++)r(hx+6+k*10,hy-2,6,4,'#1a1a1a');
ci(r,hx+10,hy+17,2,'#fff3b0');
r(hx-2,hy+26,80,4,'#8a7a6a');
// right: Tilbury quay with cranes, cases and shed
r(240,132,80,48,'#8a7a6a');for(var x=240;x<320;x+=10)r(x,132,1,48,'#6a5a4a');r(240,150,80,2,'#6a5a4a');
bx(r,250,112,52,22,'#c8b8a0','#e0d0b0','#8a7a6a');for(var x=252;x<300;x+=4)r(x,114,1,18,'#9a8a70');r(252,116,48,2,'#a8402a');
r(266,120,10,12,'#3a2a1a');
var cx=296;r(cx,38,4,96,'#c9a030');r(cx-2,38,28,4,'#c9a030');r(cx-2,38,4,96,'#c9a030');
for(var y=44;y<130;y+=8)r(cx+1,y,1,6,'#8a6a10');ln(r,cx+26,42,cx+26,70,'#8a6a10');r(cx+24,70,4,4,'#333');r(cx+20,74+(t%6),12,3,'#333');
var kc=(t%8);r(cx+24,76+kc,1,6,'#555');
var stk=[[246,140],[262,140],[278,140],[254,132],[270,132]];
stk.forEach(function(p,i){bx(r,p[0],p[1],16,8,'#8a5a2a','#a8703a','#3a2010');r(p[0]+2,p[1]+3,12,1,'#c9a030')});
bx(r,250,130,14,6,'#2a3a7a','#4a5a9a','#1a2050');r(253,132,8,1,'#c9a030');
bx(r,266,127,14,6,'#5a2a1a','#7a4a2a','#3a1a10');r(268,130,10,1,'#c9a030');
r(264,152,10,10,'#2a3a7a');r(264,152,10,2,'#c0392b');
bx(r,280,144,20,10,'#6b3d1a','#8a5a2a','#3a2010');r(284,146,12,1,'#c9a030');
r(304,144,8,10,'#eee');r(304,144,8,2,'#c0392b');
for(var k=0;k<3;k++)ci(r,246+k*26,172,1,'#222');
};
D[20]=function(r,t){
for(var y=0;y<120;y++){var f=y/120;var c=f<0.5?'#140e26':(f<0.85?'#2a1438':'#3a1a3a');r(0,y,320,1,c)}
st(r,40,71,'#fff');
// Zeppelin
var zx=((t*1)%360)-40;bx(r,zx+200,20,36,8,'#8a8a94','#a8a8b4','#4a4a54');r(zx+196,22,6,4,'#6a6a74');r(zx+232,18,5,4,'#6a6a74');r(zx+208,28,22,2,'#6a6a74');
// Berlin skyline
for(var x=0;x<320;x+=10){var h=20+((x*17)%34);if(x>80&&x<240&&x%30)continue;r(x,120-h,9,h,'#1a1420')}
for(var k=0;k<7;k++){var wx=6+k*12;var tw=14+((k*9)%12);r(wx,120-tw-22,4,22+tw,'#2a2030');r(wx-2,120-tw-22,8,2,'#2a2030')}
r(268,62,8,58,'#2a2030');ci(r,272,58,6,'#2a2030');r(270,44,4,18,'#2a2030');ci(r,272,44,2,'#ffe27a');
for(var y=86;y<120;y+=4)for(var x=266;x<280;x+=3)if((t+x+y)%7<2)r(x,y,1,2,'#ffd060');
// searchlight beams
var b=(t%60)/60;ln(r,30,116,30+Math.round(Math.sin(b*6)*40),10,'rgba(255,240,200,.18)');ln(r,290,116,290-Math.round(Math.sin(b*6)*50),10,'rgba(255,240,200,.15)');
// left: tenement with balconies and neon
r(0,88,80,92,'#2a2030');
for(var y=94;y<176;y+=12)for(var x=6;x<78;x+=16){var on=((t+x+y)%6)<4;r(x,y,8,8,on?'#ffb050':'#3a2a30')}
for(var x=4;x<80;x+=16){r(x-1,118,10,1,'#4a3a40');r(x-1,118,1,6,'#4a3a40');r(x+8,118,1,6,'#4a3a40')}
bx(r,8,88,64,8,'#ff3a8a','#ff7ab0','#a0124a');r(12,91,6,2,'#fff');r(24,91,10,2,'#fff');r(40,91,8,2,'#fff');
r(4,140,72,1,'#5a4a50');
for(var x=0;x<80;x+=8){r(x,172,6,4,'#1a1420')}
// right: Bauhaus block with ribbon windows and a tram
bx(r,246,96,64,56,'#e8e0d0','#fff8ec','#b8ae9a');
for(var y=104;y<146;y+=12){r(250,y,56,6,'#3a4a5a');r(250,y,56,1,'#6a7a8a')}
r(246,94,64,3,'#c9c0ae');ci(r,278,132,2,'#3a4a5a');
r(300,108,10,44,'#d8d0c0');for(var y=112;y<148;y+=8)r(302,y,6,4,(t+y)%5<3?'#ffd060':'#3a4a5a');
r(240,152,80,28,'#3a3040');r(240,156,80,1,'#5a4a60');
var tr=((t*3)%130)-30;bx(r,240+tr,152,36,12,'#c0392b','#e05040','#7a1a10');for(var k=0;k<5;k++)r(242+tr+k*7,154,4,4,'#ffd060');r(240+tr+2,164,6,4,'#222');r(240+tr+26,164,6,4,'#222');r(240+tr,147,36,1,'#e8c030');
ln(r,240,150,320,150,'#888');
};
})();
