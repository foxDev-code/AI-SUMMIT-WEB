varying vec2 uv0;
uniform sampler2D dust;
uniform float aspect,clockTime,flight,bank,pitch,zoom,speed,dawn;
uniform vec2 aim;
const float TAU=6.2831853;
mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float glow(float d,float w){return exp(-abs(d)/w);}
float noise2d(vec2 p){return texture2D(dust,p/256.).r;}
vec2 hash(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.xx+p3.yz)*p3.zy);
}
float cloud(vec2 p){
 float sum=0.;
 float weight=.5;
 for(int i=0;i<5;i++){
   sum+=noise2d(p)*weight;
   p=mat2(1.57,1.31,-1.31,1.57)*p;
   weight*=.5;
 }
 return sum;
}
float stars(vec2 p,float size){
 vec2 id=floor(p);
 vec2 h=hash(id);
 vec2 d=fract(p)-.1-.8*h;
 float b=fract(67.89*h.x+39.08*h.y);
 float rad=dot(d,d);
 return pow(b,10.)*(exp(-rad*size)+.035*exp(-rad*size*.035))*(.85+.25*sin(clockTime*1.6+150.*h.y));
}
// Thin, rotating filaments. Polar sampling keeps the flow continuous at the seam.
float flow(float r, float a, float t){
 float twist=a-t/pow(max(.7,r),1.45)+log(max(.1,r))*1.8;
 float source=r*37.+.52*sin(3.*twist)+.26*sin(7.*twist-r*8.);
 vec2 uv=vec2(source,sin(twist)*3.);
 return cloud(uv)*(.48+noise2d(uv*vec2(6.,1.)));
}
vec3 eclipse(vec2 sky, float radius, float t, vec3 blue, vec3 violet, vec3 white){
 vec2 p=rotate(-.155-bank+.32*dawn)*sky/radius;
 float r=max(.001,length(p)), a=atan(p.y,p.x), d=r-1.;
 vec2 ray=p/r;

 vec2 bent=ray*(r-1./max(r,.7));
 float fog=cloud(2.*bent+vec2(t*.04,7.));
 float density=smoothstep(.17,.88,fog);
 vec3 tint=mix(blue,violet,.5+.48*sin(a*2.+.4));
 vec3 col=vec3(.009,.016,.038)+tint*density*.15;
 col+=white*(stars(bent*14.,295.)+.4*stars(bent*40.,245.));
 float arc=flow(r,a,t);
 float corona=glow(d,.26+fog*.13)*(.19+density*.92)*(.2+arc*1.2);
 float blast=.92+.5*sin(a*3.-t*.3)+.57*sin(a*2.+1.);
 vec2 flare=p-vec2(cos(1.84+.19*sin(t)),sin(1.84+.19*sin(t)));
 col+=white*(glow(length(flare),.043)*2.3+glow(abs(flare.y),.005)*glow(flare.x,.25)*.65);
 float arcDist=d-.125-.026*sin(a*4.+t);
 col+=white*glow(arcDist,.0015)*.47*smoothstep(.3,.85,cos(a*3.-t));
 col+=tint*(.33+blast*1.24)*corona;
 col+=mix(blue,white,.3)*glow(d,.14)*.51*(.4+arc*2.)*blast;
 col+=white*glow(d-.055,.002)*.25*max(0.,sin(a*5.+t));
 col+=mix(white,tint,.63)*glow(d,.045)*(.36+arc)*(.65+blast);
 col+=white*glow(d,.004)*2.;
 // The accretion disk curves around the silhouette. A second image is lensed below it.
 float side=max(.01,abs(p.x));
 float k=clamp(.165+pitch,.048,.47);
 float height=k*pow(max(side-.72,0.),.69);
 float v=p.y-height*.65;
 float belt=abs(v)/(k*.58+.07);
 float gas=cloud(vec2(2.*side-t,120.*v+sin(a*2.+t)*.9))+.28*noise2d(vec2(side*2.,v*390.));
 float edges=glow(v,.016+side*.004)*.77+glow(v+.015,.044)*.4;
 col+=mix(tint,white,.35)*smoothstep(.86,1.05,r)*exp(-.77*max(0.,side-1.))*
    (.24*glow(v,.34)+pow(gas*1.34,4.)*exp(-belt*1.36)+edges*gas*1.8);
 col+=white*glow(v,.003)*1.48*glow(side-1.22,1.06);
 col*=smoothstep(-.009,.002,d);
 col+=white*glow(d,.002)*1.5;
 col+=tint*glow(d,.038)*.31;
 col+=mix(vec3(.008,.018,.048),blue*.13,pow(clamp(r,0.,1.),4.))*(1.-smoothstep(-.12,.01,d));
 return col;
}
void main(){
 float t=clockTime*.28+speed;
 float push=smoothstep(.015,.67,flight);
 vec2 screen=(uv0-.5)*vec2(aspect,1.);
 vec3 blue=mix(vec3(.085,.52,1.42),vec3(.98,.21,.24),dawn);
 vec3 violet=mix(vec3(.52,.25,1.22),vec3(1.,.53,.19),dawn);
 vec3 white=mix(vec3(.83,.97,1.),vec3(1.,.93,.76),dawn);
 float radius=min(.306,aspect*.422)*zoom*(1.+.19*sin(dawn*3.14159))/(1.-.95*push);
 vec2 center=(vec2(0.,.034)+aim*vec2(.027,.018))*(1.-push);
 float waterline=-.232-.09*push;
 float below=waterline-screen.y;
 float water=step(0.,below)*(1.-smoothstep(.025,.31,flight));
 vec2 sky=screen;
 float ripple=0.;
 if(water>.0){
   // Intersect a perspective ray with the lake and sample waves at two scales.
   float z=1./(.075+below);
   vec2 uv=vec2(screen.x*z*4.,z*8.);
   float wave=cloud(uv*vec2(.79,1.34)+vec2(-t*.8,t*1.4))-.49;
   float grain=noise2d(uv*vec2(1.9,3.)-vec2(t,t*3.))-.5;
   float cursor=length((screen-aim*vec2(aspect,1.)*.5)*vec2(1.,3.4));
   ripple=(wave+.34*grain+.12*sin(cursor*61.-t*12.)*exp(-cursor*4.));
   sky.y=waterline+below*.9+(.014+.79*below)*ripple;
   sky.x+=ripple*(.012+.23*below);
 }
 vec3 col=eclipse(sky-center,radius,t,blue,violet,white);
 // Glints have finite lifetimes and trail their leading edge.
 for(int j=0;j<3;j++){
   float epoch=clockTime*.1+float(j)*.32;
   float u=fract(epoch);
   vec2 origin=vec2((float(j)-1.)*.62+.27,.48);
   vec2 streak=rotate(-.51)*(sky-origin)+vec2(u*1.96-.5,0.);
   col+=white*glow(streak.y,.0011)*glow(streak.x,.084)*smoothstep(-.004,.0,streak.x)
     *smoothstep(.14,.26,u)*(1.-smoothstep(.36,.46,u))*smoothstep(radius,radius+.02,length(sky-center));
 }
 float landFade=1.-smoothstep(.02,.39,flight);
 float elevation=sky.y-waterline;
 vec3 mist=mix(violet,blue,.48+.38*sin(sky.x*6.+1.5));
 col+=landFade*glow(elevation,.119)*mist*(.83+.8*cloud(sky*vec2(3.,8.)));
 col+=landFade*glow(elevation,.029)*white*.87;
 // Parallax ridges, with crags cut by ridged noise at increasing frequencies.
 if(elevation<.53 && landFade>0.){
   for(int i=0;i<4;i++){
     float j=float(i);
     float x=sky.x+aim.x*(j+1.)*.009;
     float steep=pow(min(1.18,abs(x)/aspect*2.),1.55);
     vec2 uv=vec2(x*4.+j*46.,j*31.04);
     float f=cloud(uv);
     float h=(.008+steep*.355)*(.35+f*f*1.35-.08*j)-.009-.027*j;
     h+=(cloud(uv*vec2(5.,1.))-.5)*.114*steep;
     float mask=smoothstep(-.001,.001,h-elevation);
     float edge=glow(h-elevation,.024);
     vec3 rock=mix(mist,blue,.6)*(.39-.127*j);
     float ridge=cloud(vec2(x*136.+elevation*55.*sign(x),elevation*37.+j));
     rock+=white*edge*(.018+.49*pow(ridge,4.))*(1.-.29*j);
     rock*=.48+ridge;
     rock+=mist*.39*glow(elevation,.042)*(1.-j*.3);
     col=mix(col,rock,mask*landFade);
   }
 }
 if(water>0.){
   vec3 reflection=col*(.51+ripple*.63)+mist*.087;
   reflection+=white*pow(max(0.,ripple+.24),5.)*1.5;
   col=mix(col,reflection,water);
 }
 float tunnel=smoothstep(.24,.54,flight)*(1.-smoothstep(.66,.98,flight));
 vec2 ray=screen-aim*.045;
 float len=length(ray)+.001;
 vec2 polar=vec2(atan(ray.y,ray.x)*145.,log(len)*4.-flight*56.-t*4.);
 float streak=pow(noise2d(polar)*.68+noise2d(polar*.38)*.32,6.);
 col=mix(col,vec3(.009,.018,.049)+mix(blue,violet,noise2d(polar*.2))*(.12+4.*streak)*(.14+len),tunnel);
 vec2 field=screen+aim*.012;
 vec3 archive=vec3(.01,.024,.066)+mist*.22*cloud(field*3.+t*.12)+white*(stars(field*62.,270.)+stars(field*151.,160.)*.38);
 col=mix(col,archive,smoothstep(.63,.92,flight));
 col=1.-exp(-col);
 col+=.017*(hash(gl_FragCoord.xy).x-.5);
 gl_FragColor=vec4(col,1.);
}
