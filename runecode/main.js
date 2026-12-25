var zm=0,ad=1,Vm=2;var Ef=1,vh=2,mi=3,Zn=0,rn=1,Hn=2,Xi=0,nr=1,od=2,ld=3,cd=4,Hm=5,xs=100,Gm=101,Wm=102,qm=103,Xm=104,jm=200,$m=201,Ym=202,Km=203,rc=204,ac=205,Jm=206,Zm=207,Qm=208,eg=209,tg=210,ng=211,ig=212,sg=213,rg=214,oc=0,lc=1,cc=2,ar=3,hc=4,uc=5,dc=6,fc=7,Tf=0,ag=1,og=2,ji=0,lg=1,cg=2,hg=3,da=4,ug=5,dg=6,fg=7,hd="attached",pg="detached",Cf=300,or=301,lr=302,pc=303,mc=304,Go=306,_s=1e3,gi=1001,Zr=1002,Vt=1003,yh=1004;var Zs=1005;var sn=1006,$r=1007;var Jn=1008;var vi=1009,Rf=1010,kf=1011,Qr=1012,_h=1013,ws=1014,Wn=1015,fa=1016,wh=1017,Sh=1018,cr=1020,If=35902,Pf=1021,Lf=1022,En=1023,Nf=1024,Df=1025,ir=1026,hr=1027,Mh=1028,Ah=1029,Ff=1030,Eh=1031;var Th=1033,lo=33776,co=33777,ho=33778,uo=33779,gc=35840,bc=35841,xc=35842,vc=35843,yc=36196,_c=37492,wc=37496,Sc=37808,Mc=37809,Ac=37810,Ec=37811,Tc=37812,Cc=37813,Rc=37814,kc=37815,Ic=37816,Pc=37817,Lc=37818,Nc=37819,Dc=37820,Fc=37821,fo=36492,Oc=36494,Uc=36495,Of=36283,Bc=36284,zc=36285,Vc=36286,Ch=2200,Rh=2201,mg=2202,ur=2300,dr=2301,Tl=2302,Qs=2400,er=2401,po=2402,kh=2500,gg=2501,Uf=0,Wo=1,pa=2,bg=3200,xg=3201;var Bf=0,vg=1,Wi="",Mt="srgb",Yt="srgb-linear",qo="linear",gt="srgb";var Os=7680;var ud=519,yg=512,_g=513,wg=514,zf=515,Sg=516,Mg=517,Ag=518,Eg=519,Hc=35044;var dd="300 es",bi=2e3,mo=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,Yr=Math.PI/180,fr=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function jt(n,e,t){return Math.max(e,Math.min(t,n))}function Ih(n,e){return(n%e+e)%e}function Tg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cg(n,e,t){return n!==e?(t-n)/(e-n):0}function Kr(n,e,t){return(1-t)*n+t*e}function Rg(n,e,t,i){return Kr(n,e,1-Math.exp(-t*i))}function kg(n,e=1){return e-Math.abs(Ih(n,e*2)-e)}function Ig(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Pg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ng(n,e){return n+Math.random()*(e-n)}function Dg(n){return n*(.5-Math.random())}function Fg(n){n!==void 0&&(fd=n);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Og(n){return n*Yr}function Ug(n){return n*fr}function Bg(n){return(n&n-1)===0&&n!==0}function zg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Qi={DEG2RAD:Yr,RAD2DEG:fr,generateUUID:qn,clamp:jt,euclideanModulo:Ih,mapLinear:Tg,inverseLerp:Cg,lerp:Kr,damp:Rg,pingpong:kg,smoothstep:Ig,smootherstep:Pg,randInt:Lg,randFloat:Ng,randFloatSpread:Dg,seededRandom:Fg,degToRad:Og,radToDeg:Ug,isPowerOfTwo:Bg,ceilPowerOfTwo:zg,floorPowerOfTwo:Vg,setQuaternionFromProperEuler:Hg,normalize:mt,denormalize:Gn},Xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],b=s[0],m=s[3],f=s[6],_=s[1],M=s[4],v=s[7],L=s[2],T=s[5],C=s[8];return r[0]=a*b+o*_+l*L,r[3]=a*m+o*M+l*T,r[6]=a*f+o*v+l*C,r[1]=c*b+u*_+h*L,r[4]=c*m+u*M+h*T,r[7]=c*f+u*v+h*C,r[2]=d*b+p*_+g*L,r[5]=d*m+p*M+g*T,r[8]=d*f+p*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*c-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Ge;function Vf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gg(){let n=ea("canvas");return n.style.display="block",n}var pd={};function Xr(n){n in pd||(pd[n]=!0,console.warn(n))}function Wg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function qg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Je={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(n.r=xi(n.r),n.g=xi(n.g),n.b=xi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(n.r=sr(n.r),n.g=sr(n.g),n.b=sr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wi?qo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var md=[.64,.33,.3,.6,.15,.06],gd=[.2126,.7152,.0722],bd=[.3127,.329],xd=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[Yt]:{primaries:md,whitePoint:bd,transfer:qo,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:gd,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:md,whitePoint:bd,transfer:gt,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:gd,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});var Us,Gc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Us===void 0&&(Us=ea("canvas")),Us.width=e.width,Us.height=e.height;let i=Us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Us}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jg=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $g=0,Gt=class n extends yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,s=gi,r=sn,a=Jn,o=En,l=vi,c=n.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=qn(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Cf;Gt.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(p+1)/2,L=(f+1)/2,T=(u+d)/4,C=(h+b)/4,O=(g+m)/4;return M>v&&M>L?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=C/i):v>L?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=O/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=O/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-b)/_,this.z=(d-u)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wc=class extends yi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Gt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new go(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Wc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bo=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends Gt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(h!==b||l!==d||c!==p||u!==g){let m=1-o,f=l*d+c*p+u*g+h*b,_=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let L=Math.sqrt(M),T=Math.atan2(L,f*_);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}let v=o*_;if(l=l*m+d*v,c=c*m+p*v,u=u*m+g*v,h=h*m+b*v,m===1-o){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new I,yd=new an,$t=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),Fa.subVectors(this.max,Ur),Bs.subVectors(e.a,Ur),zs.subVectors(e.b,Ur),Vs.subVectors(e.c,Ur),Ui.subVectors(zs,Bs),Bi.subVectors(Vs,zs),us.subVectors(Bs,Vs);let t=[0,-Ui.z,Ui.y,0,-Bi.z,Bi.y,0,-us.z,us.y,Ui.z,0,-Ui.x,Bi.z,0,-Bi.x,us.z,0,-us.x,-Ui.y,Ui.x,0,-Bi.y,Bi.x,0,-us.y,us.x,0];return!Il(t,Bs,zs,Vs,Fa)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Bs,zs,Vs,Fa))?!1:(Oa.crossVectors(Ui,Bi),t=[Oa.x,Oa.y,Oa.z],Il(t,Bs,zs,Vs,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ci=[new I,new I,new I,new I,new I,new I,new I,new I],Un=new I,Da=new $t,Bs=new I,zs=new I,Vs=new I,Ui=new I,Bi=new I,us=new I,Ur=new I,Fa=new I,Oa=new I,ds=new I;function Il(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ds.fromArray(n,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),u=i.dot(ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Yg=new $t,Br=new I,Pl=new I,gn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Pl)),this.expandByPoint(Br.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new I,Ll=new I,Ua=new I,zi=new I,Nl=new I,Ba=new I,Dl=new I,Ss=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ll.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),o=zi.dot(this.direction),l=-zi.dot(Ua),c=zi.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let b=1/u;h*=b,d*=b,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ll).addScaledVector(Ua,d),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,s,r){Nl.subVectors(t,e),Ba.subVectors(i,e),Dl.crossVectors(Nl,Ba);let a=this.direction.dot(Dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,e);let l=o*this.direction.dot(Ba.crossVectors(zi,Ba));if(l<0)return null;let c=o*this.direction.dot(Nl.cross(zi));if(c<0||l+c>a)return null;let u=-o*zi.dot(Dl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,b,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,b=c*h;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,b=c*h;t[0]=d-b*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,b=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+b,t[1]=l*h,t[5]=b*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=b-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+b,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kg,e,Jg)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Vi.crossVectors(i,fn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Vi.crossVectors(i,fn)),Vi.normalize(),za.crossVectors(fn,Vi),s[0]=Vi.x,s[4]=za.x,s[8]=fn.x,s[1]=Vi.y,s[5]=za.y,s[9]=fn.y,s[2]=Vi.z,s[6]=za.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],b=i[6],m=i[10],f=i[14],_=i[3],M=i[7],v=i[11],L=i[15],T=s[0],C=s[4],O=s[8],A=s[12],S=s[1],k=s[5],q=s[9],H=s[13],$=s[2],Q=s[6],X=s[10],se=s[14],W=s[3],ce=s[7],ge=s[11],Re=s[15];return r[0]=a*T+o*S+l*$+c*W,r[4]=a*C+o*k+l*Q+c*ce,r[8]=a*O+o*q+l*X+c*ge,r[12]=a*A+o*H+l*se+c*Re,r[1]=u*T+h*S+d*$+p*W,r[5]=u*C+h*k+d*Q+p*ce,r[9]=u*O+h*q+d*X+p*ge,r[13]=u*A+h*H+d*se+p*Re,r[2]=g*T+b*S+m*$+f*W,r[6]=g*C+b*k+m*Q+f*ce,r[10]=g*O+b*q+m*X+f*ge,r[14]=g*A+b*H+m*se+f*Re,r[3]=_*T+M*S+v*$+L*W,r[7]=_*C+M*k+v*Q+L*ce,r[11]=_*O+M*q+v*X+L*ge,r[15]=_*A+M*H+v*se+L*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*o*d+i*c*d+s*o*p-i*l*p)+b*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*a*h-i*a*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],f=e[15],_=h*m*c-b*d*c+b*l*p-o*m*p-h*l*f+o*d*f,M=g*d*c-u*m*c-g*l*p+a*m*p+u*l*f-a*d*f,v=u*b*c-g*h*c+g*o*p-a*b*p-u*o*f+a*h*f,L=g*h*l-u*b*l-g*o*d+a*b*d+u*o*m-a*h*m,T=t*_+i*M+s*v+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=_*C,e[1]=(b*d*r-h*m*r-b*s*p+i*m*p+h*s*f-i*d*f)*C,e[2]=(o*m*r-b*l*r+b*s*c-i*m*c-o*s*f+i*l*f)*C,e[3]=(h*l*r-o*d*r-h*s*c+i*d*c+o*s*p-i*l*p)*C,e[4]=M*C,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*C,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*p+t*l*p)*C,e[8]=v*C,e[9]=(g*h*r-u*b*r-g*i*p+t*b*p+u*i*f-t*h*f)*C,e[10]=(a*b*r-g*o*r+g*i*c-t*b*c-a*i*f+t*o*f)*C,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*C,e[12]=L*C,e[13]=(u*b*s-g*h*s+g*i*d-t*b*d-u*i*m+t*h*m)*C,e[14]=(g*o*s-a*b*s-g*i*l+t*b*l+a*i*m-t*o*m)*C,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,b=a*u,m=a*h,f=o*h,_=l*c,M=l*u,v=l*h,L=i.x,T=i.y,C=i.z;return s[0]=(1-(b+f))*L,s[1]=(p+v)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(d+f))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+M)*C,s[9]=(m-_)*C,s[10]=(1-(d+b))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let c=1/r,u=1/a,h=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=bi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===bi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===mo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=bi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*c,p=(i+s)*u,g,b;if(o===bi)g=(a+r)*h,b=-2*h;else if(o===mo)g=r*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hs=new I,Bn=new ze,Kg=new I(0,0,0),Jg=new I(1,1,1),Vi=new I,za=new I,fn=new I,_d=new ze,wd=new an,Qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zg=0,Sd=new I,Gs=new an,ui=new ze,Va=new I,zr=new I,Qg=new I,e0=new an,Md=new I(1,0,0),Ad=new I(0,1,0),Ed=new I(0,0,1),Td={type:"added"},t0={type:"removed"},Ws={type:"childadded",child:null},Fl={type:"childremoved",child:null},Tt=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Qn,i=new an,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ge}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return Sd.copy(e).applyQuaternion(this.quaternion),this.position.add(Sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Va.copy(e):Va.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(zr,Va,this.up):ui.lookAt(Va,zr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(ui),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t0),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Qg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new I(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new I,di=new I,Ol=new I,fi=new I,qs=new I,Xs=new I,Cd=new I,Ul=new I,Bl=new I,zl=new I,Vl=new ht,Hl=new ht,Gl=new ht,vs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zn.subVectors(s,t),di.subVectors(i,t),Ol.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(di),l=zn.dot(Ol),c=di.dot(di),u=di.dot(Ol),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Vl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),Vl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,i),Gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Hl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,i,s){return zn.subVectors(i,t),di.subVectors(e,t),zn.cross(di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),zn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,i),Xs.subVectors(r,i),Ul.subVectors(e,i);let l=qs.dot(Ul),c=Xs.dot(Ul);if(l<=0&&c<=0)return t.copy(i);Bl.subVectors(e,s);let u=qs.dot(Bl),h=Xs.dot(Bl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(qs,a);zl.subVectors(e,r);let p=qs.dot(zl),g=Xs.dot(zl);if(g>=0&&p<=g)return t.copy(r);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Xs,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Cd.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Cd,o);let f=1/(m+b+d);return a=b*f,o=d*f,t.copy(i).addScaledVector(qs,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=Ih(e,1),t=jt(t,0,1),i=jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wl(a,r,e+1/3),this.g=Wl(a,r,e),this.b=Wl(a,r,e-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=Hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Je.fromWorkingColorSpace(Xt.copy(this),e),Math.round(jt(Xt.r*255,0,255))*65536+Math.round(jt(Xt.g*255,0,255))*256+Math.round(jt(Xt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Xt.copy(this),t);let i=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Mt){Je.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,s=Xt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Ha);let i=Kr(Hi.h,Ha.h,t),s=Kr(Hi.s,Ha.s,t),r=Kr(Hi.l,Ha.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new ke;ke.NAMES=Hf;var n0=0,bn=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=qn(),this.name="",this.blending=nr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==ac&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ei=class extends bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new I,Ga=new Xe,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}};var xo=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vo=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var en=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},i0=0,An=new ze,ql=new Tt,js=new I,pn=new $t,Vr=new $t,Bt=new I,xn=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?vo:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(pn.min,Vr.min),pn.expandByPoint(Bt),Bt.addVectors(pn.max,Vr.max),pn.expandByPoint(Bt)):(pn.expandByPoint(Vr.min),pn.expandByPoint(Vr.max))}pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Bt.fromBufferAttribute(o,c),l&&(js.fromBufferAttribute(e,c),Bt.add(js)),s=Math.max(s,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let O=0;O<i.count;O++)o[O]=new I,l[O]=new I;let c=new I,u=new I,h=new I,d=new Xe,p=new Xe,g=new Xe,b=new I,m=new I;function f(O,A,S){c.fromBufferAttribute(i,O),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let k=1/(p.x*g.y-g.x*p.y);isFinite(k)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(k),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(k),o[O].add(b),o[A].add(b),o[S].add(b),l[O].add(m),l[A].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let O=0,A=_.length;O<A;++O){let S=_[O],k=S.start,q=S.count;for(let H=k,$=k+q;H<$;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new I,v=new I,L=new I,T=new I;function C(O){L.fromBufferAttribute(s,O),T.copy(L);let A=o[O];M.copy(A),M.sub(L.multiplyScalar(L.dot(A))).normalize(),v.crossVectors(T,A);let k=v.dot(l[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,k)}for(let O=0,A=_.length;O<A;++O){let S=_[O],k=S.start,q=S.count;for(let H=k,$=k+q;H<$;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Dt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rd=new ze,fs=new Ss,Wa=new gn,kd=new I,qa=new I,Xa=new I,ja=new I,Xl=new I,$a=new I,Id=new I,Ya=new I,zt=class extends Tt{constructor(e=new xn,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Xl.fromBufferAttribute(h,e),a?$a.addScaledVector(Xl,u):$a.addScaledVector(Xl.sub(t),u))}t.add($a)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Wa.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Wa,kd)===null||fs.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Rd),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,L=M;v<L;v+=3){let T=o.getX(v),C=o.getX(v+1),O=o.getX(v+2);s=Ka(this,f,e,i,c,u,h,T,C,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=Ka(this,a,e,i,c,u,h,_,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,L=M;v<L;v+=3){let T=v,C=v+1,O=v+2;s=Ka(this,f,e,i,c,u,h,T,C,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let _=m,M=m+1,v=m+2;s=Ka(this,a,e,i,c,u,h,_,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function s0(n,e,t,i,s,r,a,o){let l;if(e.side===rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Zn,o),l===null)return null;Ya.copy(o),Ya.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:n}}function Ka(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,qa),n.getVertexPosition(l,Xa),n.getVertexPosition(c,ja);let u=s0(n,e,t,i,qa,Xa,ja,Id);if(u){let h=new I;vs.getBarycoord(Id,qa,Xa,ja,h),s&&(u.uv=vs.getInterpolatedAttribute(s,o,l,c,h,new Xe)),r&&(u.uv1=vs.getInterpolatedAttribute(r,o,l,c,h,new Xe)),a&&(u.normal=vs.getInterpolatedAttribute(a,o,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};vs.getNormal(qa,Xa,ja,d.normal),u.face=d,u.barycoord=h}return u}var na=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2));function g(b,m,f,_,M,v,L,T,C,O,A){let S=v/C,k=L/O,q=v/2,H=L/2,$=T/2,Q=C+1,X=O+1,se=0,W=0,ce=new I;for(let ge=0;ge<X;ge++){let Re=ge*k-H;for(let je=0;je<Q;je++){let bt=je*S-q;ce[b]=bt*_,ce[m]=Re*M,ce[f]=$,c.push(ce.x,ce.y,ce.z),ce[b]=0,ce[m]=0,ce[f]=T>0?1:-1,u.push(ce.x,ce.y,ce.z),h.push(je/C),h.push(1-ge/O),se+=1}}for(let ge=0;ge<O;ge++)for(let Re=0;Re<C;Re++){let je=d+Re+Q*ge,bt=d+Re+Q*(ge+1),Y=d+(Re+1)+Q*(ge+1),re=d+(Re+1)+Q*ge;l.push(je,bt,re),l.push(bt,Y,re),W+=6}o.addGroup(p,W,A),p+=W,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function r0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var a0={clone:pr,merge:Qt},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new I,Pd=new Xe,Ld=new Xe,Pt=class extends yo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Ld),t.subVectors(Ld,Pd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Ys=1,Xc=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt($s,Ys,e,t);s.layers=this.layers,this.add(s);let r=new Pt($s,Ys,e,t);r.layers=this.layers,this.add(r);let a=new Pt($s,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Pt($s,Ys,e,t);o.layers=this.layers,this.add(o);let l=new Pt($s,Ys,e,t);l.layers=this.layers,this.add(l);let c=new Pt($s,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_o=class extends Gt{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jc=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new _o(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new na(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Xi});r.uniforms.tEquirect.value=t;let a=new zt(s,r),o=t.minFilter;return t.minFilter===Jn&&(t.minFilter=sn),new Xc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},jl=new I,c0=new I,h0=new Ge,Vn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=jl.subVectors(i,t).cross(c0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(jl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h0.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new gn,Ja=new I,ia=class{constructor(e=new Vn,t=new Vn,i=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],b=s[10],m=s[11],f=s[12],_=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-p,v-f).normalize(),i[1].setComponents(l+r,d+c,m+p,v+f).normalize(),i[2].setComponents(l+a,d+u,m+g,v+_).normalize(),i[3].setComponents(l-a,d-u,m-g,v-_).normalize(),i[4].setComponents(l-o,d-h,m-b,v-M).normalize(),t===bi)i[5].setComponents(l+o,d+h,m+b,v+M).normalize();else if(t===mo)i[5].setComponents(o,h,b,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u0(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],b=h[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let b=h[p];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wo=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],b=[],m=[];for(let f=0;f<u;f++){let _=f*d-a;for(let M=0;M<c;M++){let v=M*h-r;g.push(v,-_,0),b.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let M=_+c*f,v=_+c*(f+1),L=_+1+c*(f+1),T=_+1+c*f;p.push(M,v,T),p.push(v,L,T)}this.setIndex(p),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(b,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,A0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,E0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,D0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,F0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,O0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ib=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ab=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ub=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,db=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_b=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ab=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ob=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$b=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ex=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ax=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ax=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ox=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ux=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:d0,alphahash_pars_fragment:f0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:b0,aomap_fragment:x0,aomap_pars_fragment:v0,batching_pars_vertex:y0,batching_vertex:_0,begin_vertex:w0,beginnormal_vertex:S0,bsdfs:M0,iridescence_fragment:A0,bumpmap_pars_fragment:E0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:k0,color_fragment:I0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:N0,common:D0,cube_uv_reflection_fragment:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:U0,displacementmap_vertex:B0,emissivemap_fragment:z0,emissivemap_pars_fragment:V0,colorspace_fragment:H0,colorspace_pars_fragment:G0,envmap_fragment:W0,envmap_common_pars_fragment:q0,envmap_pars_fragment:X0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:sb,envmap_vertex:$0,fog_vertex:Y0,fog_pars_vertex:K0,fog_fragment:J0,fog_pars_fragment:Z0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:eb,lights_lambert_fragment:tb,lights_lambert_pars_fragment:nb,lights_pars_begin:ib,lights_toon_fragment:rb,lights_toon_pars_fragment:ab,lights_phong_fragment:ob,lights_phong_pars_fragment:lb,lights_physical_fragment:cb,lights_physical_pars_fragment:hb,lights_fragment_begin:ub,lights_fragment_maps:db,lights_fragment_end:fb,logdepthbuf_fragment:pb,logdepthbuf_pars_fragment:mb,logdepthbuf_pars_vertex:gb,logdepthbuf_vertex:bb,map_fragment:xb,map_pars_fragment:vb,map_particle_fragment:yb,map_particle_pars_fragment:_b,metalnessmap_fragment:wb,metalnessmap_pars_fragment:Sb,morphinstance_vertex:Mb,morphcolor_vertex:Ab,morphnormal_vertex:Eb,morphtarget_pars_vertex:Tb,morphtarget_vertex:Cb,normal_fragment_begin:Rb,normal_fragment_maps:kb,normal_pars_fragment:Ib,normal_pars_vertex:Pb,normal_vertex:Lb,normalmap_pars_fragment:Nb,clearcoat_normal_fragment_begin:Db,clearcoat_normal_fragment_maps:Fb,clearcoat_pars_fragment:Ob,iridescence_pars_fragment:Ub,opaque_fragment:Bb,packing:zb,premultiplied_alpha_fragment:Vb,project_vertex:Hb,dithering_fragment:Gb,dithering_pars_fragment:Wb,roughnessmap_fragment:qb,roughnessmap_pars_fragment:Xb,shadowmap_pars_fragment:jb,shadowmap_pars_vertex:$b,shadowmap_vertex:Yb,shadowmask_pars_fragment:Kb,skinbase_vertex:Jb,skinning_pars_vertex:Zb,skinning_vertex:Qb,skinnormal_vertex:ex,specularmap_fragment:tx,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ax,uv_pars_fragment:ox,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:hx,background_vert:ux,background_frag:dx,backgroundCube_vert:fx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:bx,depth_frag:xx,distanceRGBA_vert:vx,distanceRGBA_frag:yx,equirect_vert:_x,equirect_frag:wx,linedashed_vert:Sx,linedashed_frag:Mx,meshbasic_vert:Ax,meshbasic_frag:Ex,meshlambert_vert:Tx,meshlambert_frag:Cx,meshmatcap_vert:Rx,meshmatcap_frag:kx,meshnormal_vert:Ix,meshnormal_frag:Px,meshphong_vert:Lx,meshphong_frag:Nx,meshphysical_vert:Dx,meshphysical_frag:Fx,meshtoon_vert:Ox,meshtoon_frag:Ux,points_vert:Bx,points_frag:zx,shadow_vert:Vx,shadow_frag:Hx,sprite_vert:Gx,sprite_frag:Wx},ae={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Kn={basic:{uniforms:Qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Qt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Qt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Qt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Qt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Qt([ae.points,ae.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Qt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Qt([ae.common,ae.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Qt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Qt([ae.sprite,ae.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Qt([ae.common,ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Qt([ae.lights,ae.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Kn.physical={uniforms:Qt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Za={r:0,b:0,g:0},ms=new Qn,qx=new ze;function Xx(n,e,t,i,s,r,a){let o=new ke(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function b(_){let M=!1,v=g(_);v===null?f(o,l):v&&v.isColor&&(f(v,1),M=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Go)?(u===void 0&&(u=new zt(new na(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:pr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ms.copy(M.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(ms)),u.material.toneMapped=Je.getTransfer(v.colorSpace)!==gt,(h!==v||d!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new zt(new wo(2,2),new ti({name:"BackgroundMaterial",uniforms:pr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Je.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,M){_.getRGB(Za,Gf(n)),i.buffers.color.setClear(Za.r,Za.g,Za.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:b,addToRenderList:m}}function jx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,k,q,H,$){let Q=!1,X=h(H,q,k);r!==X&&(r=X,c(r.object)),Q=p(S,H,q,$),Q&&g(S,H,q,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(S,k,q,H),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,k,q){let H=q.wireframe===!0,$=i[S.id];$===void 0&&($={},i[S.id]=$);let Q=$[k.id];Q===void 0&&(Q={},$[k.id]=Q);let X=Q[H];return X===void 0&&(X=d(l()),Q[H]=X),X}function d(S){let k=[],q=[],H=[];for(let $=0;$<t;$++)k[$]=0,q[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,k,q,H){let $=r.attributes,Q=k.attributes,X=0,se=q.getAttributes();for(let W in se)if(se[W].location>=0){let ge=$[W],Re=Q[W];if(Re===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor)),ge===void 0||ge.attribute!==Re||Re&&ge.data!==Re.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(S,k,q,H){let $={},Q=k.attributes,X=0,se=q.getAttributes();for(let W in se)if(se[W].location>=0){let ge=Q[W];ge===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));let Re={};Re.attribute=ge,ge&&ge.data&&(Re.data=ge.data),$[W]=Re,X++}r.attributes=$,r.attributesNum=X,r.index=H}function b(){let S=r.newAttributes;for(let k=0,q=S.length;k<q;k++)S[k]=0}function m(S){f(S,0)}function f(S,k){let q=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;q[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),$[S]!==k&&(n.vertexAttribDivisor(S,k),$[S]=k)}function _(){let S=r.newAttributes,k=r.enabledAttributes;for(let q=0,H=k.length;q<H;q++)k[q]!==S[q]&&(n.disableVertexAttribArray(q),k[q]=0)}function M(S,k,q,H,$,Q,X){X===!0?n.vertexAttribIPointer(S,k,q,$,Q):n.vertexAttribPointer(S,k,q,H,$,Q)}function v(S,k,q,H){b();let $=H.attributes,Q=q.getAttributes(),X=k.defaultAttributeValues;for(let se in Q){let W=Q[se];if(W.location>=0){let ce=$[se];if(ce===void 0&&(se==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),se==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),ce!==void 0){let ge=ce.normalized,Re=ce.itemSize,je=e.get(ce);if(je===void 0)continue;let bt=je.buffer,Y=je.type,re=je.bytesPerElement,Ee=Y===n.INT||Y===n.UNSIGNED_INT||ce.gpuType===_h;if(ce.isInterleavedBufferAttribute){let he=ce.data,Ne=he.stride,Be=ce.offset;if(he.isInstancedInterleavedBuffer){for(let $e=0;$e<W.locationSize;$e++)f(W.location+$e,he.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let $e=0;$e<W.locationSize;$e++)m(W.location+$e);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let $e=0;$e<W.locationSize;$e++)M(W.location+$e,Re/W.locationSize,Y,ge,Ne*re,(Be+Re/W.locationSize*$e)*re,Ee)}else{if(ce.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)f(W.location+he,ce.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let he=0;he<W.locationSize;he++)m(W.location+he);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let he=0;he<W.locationSize;he++)M(W.location+he,Re/W.locationSize,Y,ge,Re*re,Re/W.locationSize*he*re,Ee)}}else if(X!==void 0){let ge=X[se];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(W.location,ge);break;case 3:n.vertexAttrib3fv(W.location,ge);break;case 4:n.vertexAttrib4fv(W.location,ge);break;default:n.vertexAttrib1fv(W.location,ge)}}}}_()}function L(){O();for(let S in i){let k=i[S];for(let q in k){let H=k[q];for(let $ in H)u(H[$].object),delete H[$];delete k[q]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let k=i[S.id];for(let q in k){let H=k[q];for(let $ in H)u(H[$].object),delete H[$];delete k[q]}delete i[S.id]}function C(S){for(let k in i){let q=i[k];if(q[S.id]===void 0)continue;let H=q[S.id];for(let $ in H)u(H[$].object),delete H[$];delete q[S.id]}}function O(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function $x(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*d[b];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==En&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let O=C===fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==vi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!O)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:L,maxSamples:T}}function Kx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Vn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,M=_*4,v=f.clippingState||null;l.value=v,v=u(g,d,M,p);for(let L=0;L!==M;++L)v[L]=t[L];f.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let f=p+b*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,v=p;M!==b;++M,v+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function Jx(n){let e=new WeakMap;function t(a,o){return o===pc?a.mapping=or:o===mc&&(a.mapping=lr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===mc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new jc(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var mr=class extends yo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tr=4,Nd=[.125,.215,.35,.446,.526,.582],ys=20,$l=new mr,Dd=new ke,Yl=null,Kl=0,Jl=0,Zl=!1,bs=(1+Math.sqrt(5))/2,Ks=1/bs,Fd=[new I(-bs,Ks,0),new I(bs,Ks,0),new I(-Ks,0,bs),new I(Ks,0,bs),new I(0,bs,-Ks),new I(0,bs,Ks),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],So=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Yl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Kl,Jl),this._renderer.xr.enabled=Zl,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:fa,format:En,colorSpace:Yt,depthBuffer:!1},s=Od(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zx(r)),this._blurMaterial=Qx(r,e,t)}return s}_compileMaterial(e){let t=new zt(this._lodPlanes[0],e);this._renderer.compile(t,$l)}_sceneToCubeUV(e,t,i,s){let o=new Pt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Dd),u.toneMapping=ji,u.autoClear=!1;let p=new ei({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new zt(new na,p),b=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,b=!0):(p.color.copy(Dd),b=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):_===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let M=this._cubeSize;Qa(s,_*M,f>2?M:0,M,M),u.setRenderTarget(s),b&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===or||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ud());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,$l)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fd[(s-r-1)%Fd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new zt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ys-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let f=[],_=0;for(let C=0;C<ys;++C){let O=C/b,A=Math.exp(-O*O/2);f.push(A),C===0?_+=A:C<m&&(_+=2*A)}for(let C=0;C<f.length;C++)f[C]=f[C]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let v=this._sizeLods[s],L=3*v*(s>M-tr?s-M+tr:0),T=4*(this._cubeSize-v);Qa(t,L,T,3*v,2*v),l.setRenderTarget(t),l.render(h,$l)}};function Zx(n){let e=[],t=[],i=[],s=n,r=n-tr+1+Nd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-tr?l=Nd[a-n+tr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,b=3,m=2,f=1,_=new Float32Array(b*g*p),M=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,O=T>2?0:-1,A=[C,O,0,C+2/3,O,0,C+2/3,O+1,0,C,O,0,C+2/3,O+1,0,C,O+1,0];_.set(A,b*g*T),M.set(d,m*g*T);let S=[T,T,T,T,T,T];v.set(S,f*g*T)}let L=new xn;L.setAttribute("position",new Dt(_,b)),L.setAttribute("uv",new Dt(M,m)),L.setAttribute("faceIndex",new Dt(v,f)),e.push(L),s>tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Od(n,e,t){let i=new _i(n,e,t);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Qx(n,e,t){let i=new Float32Array(ys),s=new I(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ud(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Bd(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ev(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===pc||l===mc,u=l===or||l===lr;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new So(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new So(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function tv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nv(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let m=0,f=b.length;m<f;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let b=p[g];for(let m=0,f=b.length;m<f;m++)e.update(b[m],n.ARRAY_BUFFER)}}function c(h){let d=[],p=h.index,g=h.attributes.position,b=0;if(p!==null){let _=p.array;b=p.version;for(let M=0,v=_.length;M<v;M+=3){let L=_[M+0],T=_[M+1],C=_[M+2];d.push(L,T,T,C,C,L)}}else if(g!==void 0){let _=g.array;b=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let L=M+0,T=M+1,C=M+2;d.push(L,T,T,C,C,L)}}else return;let m=new(Vf(d)?vo:xo)(d,1);m.version=b;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function iv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,b,0,g);let f=0;for(let _=0;_<g;_++)f+=p[_]*b[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rv(n,e,t){let i=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let A=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),b===!0&&(M=3);let v=o.attributes.position.count*M,L=1;v>e.maxTextureSize&&(L=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*L*4*h),C=new bo(T,v,L,h);C.type=Wn,C.needsUpdate=!0;let O=M*4;for(let S=0;S<h;S++){let k=m[S],q=f[S],H=_[S],$=v*L*4*S;for(let Q=0;Q<k.count;Q++){let X=Q*O;p===!0&&(s.fromBufferAttribute(k,Q),T[$+X+0]=s.x,T[$+X+1]=s.y,T[$+X+2]=s.z,T[$+X+3]=0),g===!0&&(s.fromBufferAttribute(q,Q),T[$+X+4]=s.x,T[$+X+5]=s.y,T[$+X+6]=s.z,T[$+X+7]=0),b===!0&&(s.fromBufferAttribute(H,Q),T[$+X+8]=s.x,T[$+X+9]=s.y,T[$+X+10]=s.z,T[$+X+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new Xe(v,L)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function av(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Mo=class extends Gt{constructor(e,t,i,s,r,a,o,l,c,u=ir){if(u!==ir&&u!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ir&&(i=ws),i===void 0&&u===hr&&(i=cr),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qf=new Gt,zd=new Mo(1,1),Xf=new bo,jf=new qc,$f=new _o,Vd=[],Hd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function Sr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;qd.set(i),n.uniformMatrix2fv(this.addr,!1,qd),Ot(t,i)}}function dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Wd.set(i),n.uniformMatrix3fv(this.addr,!1,Wd),Ot(t,i)}}function fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Gd.set(i),n.uniformMatrix4fv(this.addr,!1,Gd),Ot(t,i)}}function pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zd.compareFunction=zf,r=zd):r=qf,t.setTexture2D(e||r,s)}function Sv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jf,s)}function Mv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||$f,s)}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Xf,s)}function Ev(n){switch(n){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return bv;case 5125:return xv;case 36294:return vv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Av}}function Tv(n,e){n.uniform1fv(this.addr,e)}function Cv(n,e){let t=Sr(e,this.size,2);n.uniform2fv(this.addr,t)}function Rv(n,e){let t=Sr(e,this.size,3);n.uniform3fv(this.addr,t)}function kv(n,e){let t=Sr(e,this.size,4);n.uniform4fv(this.addr,t)}function Iv(n,e){let t=Sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pv(n,e){let t=Sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lv(n,e){let t=Sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nv(n,e){n.uniform1iv(this.addr,e)}function Dv(n,e){n.uniform2iv(this.addr,e)}function Fv(n,e){n.uniform3iv(this.addr,e)}function Ov(n,e){n.uniform4iv(this.addr,e)}function Uv(n,e){n.uniform1uiv(this.addr,e)}function Bv(n,e){n.uniform2uiv(this.addr,e)}function zv(n,e){n.uniform3uiv(this.addr,e)}function Vv(n,e){n.uniform4uiv(this.addr,e)}function Hv(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||qf,r[a])}function Gv(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function Wv(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$f,r[a])}function qv(n,e,t){let i=this.cache,s=e.length,r=Xo(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xf,r[a])}function Xv(n){switch(n){case 5126:return Tv;case 35664:return Cv;case 35665:return Rv;case 35666:return kv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Nv;case 35667:case 35671:return Dv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Uv;case 36294:return Bv;case 36295:return zv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return qv}}var $c=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},Yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function Xd(n,e){n.seq.push(e),n.map[e.id]=e}function jv(n,e,t){let i=n.name,s=i.length;for(Ql.lastIndex=0;;){let r=Ql.exec(i),a=Ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xd(t,c===void 0?new $c(o,n,e):new Yc(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Kc(o),Xd(t,h)),t=h}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);jv(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function jd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $v=37297,Yv=0;function Kv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var $d=new Ge;function Jv(n){Je._getMatrix($d,Je.workingColorSpace,n);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case qo:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Kv(n.getShaderSource(e),a)}else return s}function Zv(n,e){let t=Jv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qv(n,e){let t;switch(e){case lg:t="Linear";break;case cg:t="Reinhard";break;case hg:t="Cineon";break;case da:t="ACESFilmic";break;case dg:t="AgX";break;case fg:t="Neutral";break;case ug:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eo=new I;function ey(){Je.getLuminanceCoefficients(eo);let n=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function ny(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jr(n){return n!==""}function Kd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(n){return n.replace(sy,ay)}var ry=new Map;function ay(n,e){let t=qe[e];if(t===void 0){let i=ry.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jc(t)}var oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(n){return n.replace(oy,ly)}function ly(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function hy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case lr:e="ENVMAP_TYPE_CUBE";break;case Go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function dy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tf:e="ENVMAP_BLENDING_MULTIPLY";break;case ag:e="ENVMAP_BLENDING_MIX";break;case og:e="ENVMAP_BLENDING_ADD";break}return e}function fy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function py(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cy(t),c=hy(t),u=uy(t),h=dy(t),d=fy(t),p=ty(t),g=ny(r),b=s.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jr).join(`
`),f.length>0&&(f+=`
`)):(m=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),f=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?qe.tonemapping_pars_fragment:"",t.toneMapping!==ji?Qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),ey(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Jc(a),a=Kd(a,t),a=Jd(a,t),o=Jc(o),o=Kd(o,t),o=Jd(o,t),a=Zd(a),o=Zd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=_+m+a,v=_+f+o,L=jd(s,s.VERTEX_SHADER,M),T=jd(s,s.FRAGMENT_SHADER,v);s.attachShader(b,L),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(k){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(b).trim(),H=s.getShaderInfoLog(L).trim(),$=s.getShaderInfoLog(T).trim(),Q=!0,X=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,L,T);else{let se=Yd(s,L,"vertex"),W=Yd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+q+`
`+se+`
`+W)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(H===""||$==="")&&(X=!1);X&&(k.diagnostics={runnable:Q,programLog:q,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(L),s.deleteShader(T),O=new rr(s,b),A=iy(s,b)}let O;this.getUniforms=function(){return O===void 0&&C(this),O};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,$v)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=T,this}var my=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qc(e),t.set(e,i)),i}},Qc=class{constructor(e){this.id=my++,this.code=e,this.usedTimes=0}};function gy(n,e,t,i,s,r,a){let o=new ta,l=new Zc,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,S,k,q,H){let $=q.fog,Q=H.geometry,X=A.isMeshStandardMaterial?q.environment:null,se=(A.isMeshStandardMaterial?t:e).get(A.envMap||X),W=se&&se.mapping===Go?se.image.height:null,ce=g[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Re=ge!==void 0?ge.length:0,je=0;Q.morphAttributes.position!==void 0&&(je=1),Q.morphAttributes.normal!==void 0&&(je=2),Q.morphAttributes.color!==void 0&&(je=3);let bt,Y,re,Ee;if(ce){let pt=Kn[ce];bt=pt.vertexShader,Y=pt.fragmentShader}else bt=A.vertexShader,Y=A.fragmentShader,l.update(A),re=l.getVertexShaderID(A),Ee=l.getFragmentShaderID(A);let he=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Be=H.isInstancedMesh===!0,$e=H.isBatchedMesh===!0,Et=!!A.map,st=!!A.matcap,It=!!se,F=!!A.aoMap,Sn=!!A.lightMap,tt=!!A.bumpMap,nt=!!A.normalMap,Pe=!!A.displacementMap,_t=!!A.emissiveMap,Ie=!!A.metalnessMap,E=!!A.roughnessMap,y=A.anisotropy>0,B=A.clearcoat>0,K=A.dispersion>0,Z=A.iridescence>0,j=A.sheen>0,Te=A.transmission>0,ue=y&&!!A.anisotropyMap,be=B&&!!A.clearcoatMap,rt=B&&!!A.clearcoatNormalMap,te=B&&!!A.clearcoatRoughnessMap,ye=Z&&!!A.iridescenceMap,Le=Z&&!!A.iridescenceThicknessMap,Oe=j&&!!A.sheenColorMap,_e=j&&!!A.sheenRoughnessMap,it=!!A.specularMap,We=!!A.specularColorMap,vt=!!A.specularIntensityMap,P=Te&&!!A.transmissionMap,le=Te&&!!A.thicknessMap,G=!!A.gradientMap,J=!!A.alphaMap,pe=A.alphaTest>0,de=!!A.alphaHash,Ve=!!A.extensions,Ct=ji;A.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Wt={shaderID:ce,shaderType:A.type,shaderName:A.name,vertexShader:bt,fragmentShader:Y,defines:A.defines,customVertexShaderID:re,customFragmentShaderID:Ee,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:$e,batchingColor:$e&&H._colorsTexture!==null,instancing:Be,instancingColor:Be&&H.instanceColor!==null,instancingMorph:Be&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Yt,alphaToCoverage:!!A.alphaToCoverage,map:Et,matcap:st,envMap:It,envMapMode:It&&se.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:Sn,bumpMap:tt,normalMap:nt,displacementMap:d&&Pe,emissiveMap:_t,normalMapObjectSpace:nt&&A.normalMapType===vg,normalMapTangentSpace:nt&&A.normalMapType===Bf,metalnessMap:Ie,roughnessMap:E,anisotropy:y,anisotropyMap:ue,clearcoat:B,clearcoatMap:be,clearcoatNormalMap:rt,clearcoatRoughnessMap:te,dispersion:K,iridescence:Z,iridescenceMap:ye,iridescenceThicknessMap:Le,sheen:j,sheenColorMap:Oe,sheenRoughnessMap:_e,specularMap:it,specularColorMap:We,specularIntensityMap:vt,transmission:Te,transmissionMap:P,thicknessMap:le,gradientMap:G,opaque:A.transparent===!1&&A.blending===nr&&A.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:de,combine:A.combine,mapUv:Et&&b(A.map.channel),aoMapUv:F&&b(A.aoMap.channel),lightMapUv:Sn&&b(A.lightMap.channel),bumpMapUv:tt&&b(A.bumpMap.channel),normalMapUv:nt&&b(A.normalMap.channel),displacementMapUv:Pe&&b(A.displacementMap.channel),emissiveMapUv:_t&&b(A.emissiveMap.channel),metalnessMapUv:Ie&&b(A.metalnessMap.channel),roughnessMapUv:E&&b(A.roughnessMap.channel),anisotropyMapUv:ue&&b(A.anisotropyMap.channel),clearcoatMapUv:be&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:rt&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:_e&&b(A.sheenRoughnessMap.channel),specularMapUv:it&&b(A.specularMap.channel),specularColorMapUv:We&&b(A.specularColorMap.channel),specularIntensityMapUv:vt&&b(A.specularIntensityMap.channel),transmissionMapUv:P&&b(A.transmissionMap.channel),thicknessMapUv:le&&b(A.thicknessMap.channel),alphaMapUv:J&&b(A.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(nt||y),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(Et||J),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:je,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Et&&A.map.isVideoTexture===!0&&Je.getTransfer(A.map.colorSpace)===gt,decodeVideoTextureEmissive:_t&&A.emissiveMap.isVideoTexture===!0&&Je.getTransfer(A.emissiveMap.colorSpace)===gt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Hn,flipSided:A.side===rn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ve&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&A.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function f(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let k in A.defines)S.push(k),S.push(A.defines[k]);return A.isRawShaderMaterial===!1&&(_(S,A),M(S,A),S.push(n.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function _(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function M(A,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),A.push(o.mask)}function v(A){let S=g[A.type],k;if(S){let q=Kn[S];k=a0.clone(q.uniforms)}else k=A.uniforms;return k}function L(A,S){let k;for(let q=0,H=u.length;q<H;q++){let $=u[q];if($.cacheKey===S){k=$,++k.usedTimes;break}}return k===void 0&&(k=new py(n,S,A,r),u.push(k)),k}function T(A){if(--A.usedTimes===0){let S=u.indexOf(A);u[S]=u[u.length-1],u.pop(),A.destroy()}}function C(A){l.remove(A)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:O}}function by(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ef(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,g,b,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=b,f.group=m),e++,f}function o(h,d,p,g,b,m){let f=a(h,d,p,g,b,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,b,m){let f=a(h,d,p,g,b,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||xy),i.length>1&&i.sort(d||ef),s.length>1&&s.sort(d||ef)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function vy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new tf,n.set(i,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function yy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ke};break;case"SpotLight":t={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function _y(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var wy=0;function Sy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function My(n){let e=new yy,t=_y(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new ze,a=new ze;function o(c){let u=0,h=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,_=0,M=0,v=0,L=0,T=0,C=0;c.sort(Sy);for(let A=0,S=c.length;A<S;A++){let k=c[A],q=k.color,H=k.intensity,$=k.distance,Q=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=q.r*H,h+=q.g*H,d+=q.b*H;else if(k.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(k.sh.coefficients[X],H);C++}else if(k.isDirectionalLight){let X=e.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let se=k.shadow,W=t.get(k);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=k.shadow.matrix,_++}i.directional[p]=X,p++}else if(k.isSpotLight){let X=e.get(k);X.position.setFromMatrixPosition(k.matrixWorld),X.color.copy(q).multiplyScalar(H),X.distance=$,X.coneCos=Math.cos(k.angle),X.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),X.decay=k.decay,i.spot[b]=X;let se=k.shadow;if(k.map&&(i.spotLightMap[L]=k.map,L++,se.updateMatrices(k),k.castShadow&&T++),i.spotLightMatrix[b]=se.matrix,k.castShadow){let W=t.get(k);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.spotShadow[b]=W,i.spotShadowMap[b]=Q,v++}b++}else if(k.isRectAreaLight){let X=e.get(k);X.color.copy(q).multiplyScalar(H),X.halfWidth.set(k.width*.5,0,0),X.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=X,m++}else if(k.isPointLight){let X=e.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),X.distance=k.distance,X.decay=k.decay,k.castShadow){let se=k.shadow,W=t.get(k);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=k.shadow.matrix,M++}i.point[g]=X,g++}else if(k.isHemisphereLight){let X=e.get(k);X.skyColor.copy(k.color).multiplyScalar(H),X.groundColor.copy(k.groundColor).multiplyScalar(H),i.hemi[f]=X,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let O=i.hash;(O.directionalLength!==p||O.pointLength!==g||O.spotLength!==b||O.rectAreaLength!==m||O.hemiLength!==f||O.numDirectionalShadows!==_||O.numPointShadows!==M||O.numSpotShadows!==v||O.numSpotMaps!==L||O.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,O.directionalLength=p,O.pointLength=g,O.spotLength=b,O.rectAreaLength=m,O.hemiLength=f,O.numDirectionalShadows=_,O.numPointShadows=M,O.numSpotShadows=v,O.numSpotMaps=L,O.numLightProbes=C,i.version=wy++)}function l(c,u){let h=0,d=0,p=0,g=0,b=0,m=u.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let M=c[f];if(M.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(M.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=i.hemi[b];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:i}}function nf(n){let e=new My(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ay(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(n),e.set(s,[o])):r>=a.length?(o=new nf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var eh=class extends bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cy(n,e,t){let i=new ia,s=new Xe,r=new Xe,a=new ht,o=new eh({depthPacking:xg}),l=new th,c={},u=t.maxTextureSize,h={[Zn]:rn,[rn]:Zn,[Hn]:Hn},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Ey,fragmentShader:Ty}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new xn;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new zt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ef;let f=this.type;this.render=function(T,C,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=n.getRenderTarget(),S=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Xi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let H=f!==mi&&this.type===mi,$=f===mi&&this.type!==mi;for(let Q=0,X=T.length;Q<X;Q++){let se=T[Q],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ce=W.getFrameExtents();if(s.multiply(ce),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,W.mapSize.y=r.y)),W.map===null||H===!0||$===!0){let Re=this.type!==mi?{minFilter:Vt,magFilter:Vt}:{};W.map!==null&&W.map.dispose(),W.map=new _i(s.x,s.y,Re),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ge=W.getViewportCount();for(let Re=0;Re<ge;Re++){let je=W.getViewport(Re);a.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),q.viewport(a),W.updateMatrices(se,Re),i=W.getFrustum(),v(C,O,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===mi&&_(W,O),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(A,S,k)};function _(T,C){let O=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _i(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,O,d,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,O,p,b,null)}function M(T,C,O,A){let S=null,k=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)S=k;else if(S=O.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let q=S.uuid,H=C.uuid,$=c[q];$===void 0&&($={},c[q]=$);let Q=$[H];Q===void 0&&(Q=S.clone(),$[H]=Q,C.addEventListener("dispose",L)),S=Q}if(S.visible=C.visible,S.wireframe=C.wireframe,A===mi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let q=n.properties.get(S);q.light=O}return S}function v(T,C,O,A,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===mi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let H=e.update(T),$=T.material;if(Array.isArray($)){let Q=H.groups;for(let X=0,se=Q.length;X<se;X++){let W=Q[X],ce=$[W.materialIndex];if(ce&&ce.visible){let ge=M(T,ce,A,S);T.onBeforeShadow(n,T,C,O,H,ge,W),n.renderBufferDirect(O,null,H,ge,T,W),T.onAfterShadow(n,T,C,O,H,ge,W)}}}else if($.visible){let Q=M(T,$,A,S);T.onBeforeShadow(n,T,C,O,H,Q,null),n.renderBufferDirect(O,null,H,Q,T,null),T.onAfterShadow(n,T,C,O,H,Q,null)}}let q=T.children;for(let H=0,$=q.length;H<$;H++)v(q[H],C,O,A,S)}function L(T){T.target.removeEventListener("dispose",L);for(let O in c){let A=c[O],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var Ry={[oc]:lc,[cc]:dc,[hc]:fc,[ar]:uc,[lc]:oc,[dc]:cc,[fc]:hc,[uc]:ar};function ky(n,e){function t(){let P=!1,le=new ht,G=null,J=new ht(0,0,0,0);return{setMask:function(pe){G!==pe&&!P&&(n.colorMask(pe,pe,pe,pe),G=pe)},setLocked:function(pe){P=pe},setClear:function(pe,de,Ve,Ct,Wt){Wt===!0&&(pe*=Ct,de*=Ct,Ve*=Ct),le.set(pe,de,Ve,Ct),J.equals(le)===!1&&(n.clearColor(pe,de,Ve,Ct),J.copy(le))},reset:function(){P=!1,G=null,J.set(-1,0,0,0)}}}function i(){let P=!1,le=!1,G=null,J=null,pe=null;return{setReversed:function(de){if(le!==de){let Ve=e.get("EXT_clip_control");le?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let Ct=pe;pe=null,this.setClear(Ct)}le=de},getReversed:function(){return le},setTest:function(de){de?he(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(de){G!==de&&!P&&(n.depthMask(de),G=de)},setFunc:function(de){if(le&&(de=Ry[de]),J!==de){switch(de){case oc:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case uc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=de}},setLocked:function(de){P=de},setClear:function(de){pe!==de&&(le&&(de=1-de),n.clearDepth(de),pe=de)},reset:function(){P=!1,G=null,J=null,pe=null,le=!1}}}function s(){let P=!1,le=null,G=null,J=null,pe=null,de=null,Ve=null,Ct=null,Wt=null;return{setTest:function(pt){P||(pt?he(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(pt){le!==pt&&!P&&(n.stencilMask(pt),le=pt)},setFunc:function(pt,Fn,oi){(G!==pt||J!==Fn||pe!==oi)&&(n.stencilFunc(pt,Fn,oi),G=pt,J=Fn,pe=oi)},setOp:function(pt,Fn,oi){(de!==pt||Ve!==Fn||Ct!==oi)&&(n.stencilOp(pt,Fn,oi),de=pt,Ve=Fn,Ct=oi)},setLocked:function(pt){P=pt},setClear:function(pt){Wt!==pt&&(n.clearStencil(pt),Wt=pt)},reset:function(){P=!1,le=null,G=null,J=null,pe=null,de=null,Ve=null,Ct=null,Wt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,_=null,M=null,v=null,L=null,T=null,C=new ke(0,0,0),O=0,A=!1,S=null,k=null,q=null,H=null,$=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=se>=2);let ce=null,ge={},Re=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),bt=new ht().fromArray(Re),Y=new ht().fromArray(je);function re(P,le,G,J){let pe=new Uint8Array(4),de=n.createTexture();n.bindTexture(P,de),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<G;Ve++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(le+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return de}let Ee={};Ee[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(ar),tt(!1),nt(ad),he(n.CULL_FACE),F(Xi);function he(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Ne(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Be(P,le){return h[P]!==le?(n.bindFramebuffer(P,le),h[P]=le,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function $e(P,le){let G=p,J=!1;if(P){G=d.get(le),G===void 0&&(G=[],d.set(le,G));let pe=P.textures;if(G.length!==pe.length||G[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ve=pe.length;de<Ve;de++)G[de]=n.COLOR_ATTACHMENT0+de;G.length=pe.length,J=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,J=!0);J&&n.drawBuffers(G)}function Et(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let st={[xs]:n.FUNC_ADD,[Gm]:n.FUNC_SUBTRACT,[Wm]:n.FUNC_REVERSE_SUBTRACT};st[qm]=n.MIN,st[Xm]=n.MAX;let It={[jm]:n.ZERO,[$m]:n.ONE,[Ym]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[tg]:n.SRC_ALPHA_SATURATE,[Qm]:n.DST_COLOR,[Jm]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[ac]:n.ONE_MINUS_SRC_ALPHA,[eg]:n.ONE_MINUS_DST_COLOR,[Zm]:n.ONE_MINUS_DST_ALPHA,[ng]:n.CONSTANT_COLOR,[ig]:n.ONE_MINUS_CONSTANT_COLOR,[sg]:n.CONSTANT_ALPHA,[rg]:n.ONE_MINUS_CONSTANT_ALPHA};function F(P,le,G,J,pe,de,Ve,Ct,Wt,pt){if(P===Xi){b===!0&&(Ne(n.BLEND),b=!1);return}if(b===!1&&(he(n.BLEND),b=!0),P!==Hm){if(P!==m||pt!==A){if((f!==xs||v!==xs)&&(n.blendEquation(n.FUNC_ADD),f=xs,v=xs),pt)switch(P){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case od:n.blendFunc(n.ONE,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case od:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}_=null,M=null,L=null,T=null,C.set(0,0,0),O=0,m=P,A=pt}return}pe=pe||le,de=de||G,Ve=Ve||J,(le!==f||pe!==v)&&(n.blendEquationSeparate(st[le],st[pe]),f=le,v=pe),(G!==_||J!==M||de!==L||Ve!==T)&&(n.blendFuncSeparate(It[G],It[J],It[de],It[Ve]),_=G,M=J,L=de,T=Ve),(Ct.equals(C)===!1||Wt!==O)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Wt),C.copy(Ct),O=Wt),m=P,A=!1}function Sn(P,le){P.side===Hn?Ne(n.CULL_FACE):he(n.CULL_FACE);let G=P.side===rn;le&&(G=!G),tt(G),P.blending===nr&&P.transparent===!1?F(Xi):F(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let J=P.stencilWrite;o.setTest(J),J&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(P){S!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),S=P)}function nt(P){P!==zm?(he(n.CULL_FACE),P!==k&&(P===ad?n.cullFace(n.BACK):P===Vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),k=P}function Pe(P){P!==q&&(X&&n.lineWidth(P),q=P)}function _t(P,le,G){P?(he(n.POLYGON_OFFSET_FILL),(H!==le||$!==G)&&(n.polygonOffset(le,G),H=le,$=G)):Ne(n.POLYGON_OFFSET_FILL)}function Ie(P){P?he(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function E(P){P===void 0&&(P=n.TEXTURE0+Q-1),ce!==P&&(n.activeTexture(P),ce=P)}function y(P,le,G){G===void 0&&(ce===null?G=n.TEXTURE0+Q-1:G=ce);let J=ge[G];J===void 0&&(J={type:void 0,texture:void 0},ge[G]=J),(J.type!==P||J.texture!==le)&&(ce!==G&&(n.activeTexture(G),ce=G),n.bindTexture(P,le||Ee[P]),J.type=P,J.texture=le)}function B(){let P=ge[ce];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Le(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Oe(P){bt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),bt.copy(P))}function _e(P){Y.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function it(P,le){let G=c.get(le);G===void 0&&(G=new WeakMap,c.set(le,G));let J=G.get(P);J===void 0&&(J=n.getUniformBlockIndex(le,P.name),G.set(P,J))}function We(P,le){let J=c.get(le).get(P);l.get(le)!==J&&(n.uniformBlockBinding(le,J,P.__bindingPointIndex),l.set(le,J))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,ge={},h={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,_=null,M=null,v=null,L=null,T=null,C=new ke(0,0,0),O=0,A=!1,S=null,k=null,q=null,H=null,$=null,bt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ne,bindFramebuffer:Be,drawBuffers:$e,useProgram:Et,setBlending:F,setMaterial:Sn,setFlipSided:tt,setCullFace:nt,setLineWidth:Pe,setPolygonOffset:_t,setScissorTest:Ie,activeTexture:E,bindTexture:y,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:ye,texImage3D:Le,updateUBOMapping:it,uniformBlockBinding:We,texStorage2D:rt,texStorage3D:te,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:ue,compressedTexSubImage3D:be,scissor:Oe,viewport:_e,reset:vt}}function sf(n,e,t,i){let s=Iy(i);switch(t){case Pf:return n*e;case Nf:return n*e;case Df:return n*e*2;case Mh:return n*e/s.components*s.byteLength;case Ah:return n*e/s.components*s.byteLength;case Ff:return n*e*2/s.components*s.byteLength;case Eh:return n*e*2/s.components*s.byteLength;case Lf:return n*e*3/s.components*s.byteLength;case En:return n*e*4/s.components*s.byteLength;case Th:return n*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bc:case vc:return Math.max(n,16)*Math.max(e,8)/4;case gc:case xc:return Math.max(n,8)*Math.max(e,8)/2;case yc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fo:case Oc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Of:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zc:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iy(n){switch(n){case vi:case Rf:return{byteLength:1,components:1};case Qr:case kf:case fa:return{byteLength:2,components:1};case wh:case Sh:return{byteLength:2,components:4};case ws:case _h:case Wn:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Py(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):ea("canvas")}function b(E,y,B){let K=1,Z=Ie(E);if((Z.width>B||Z.height>B)&&(K=B/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(K*Z.width),Te=Math.floor(K*Z.height);h===void 0&&(h=g(j,Te));let ue=y?g(j,Te):h;return ue.width=j,ue.height=Te,ue.getContext("2d").drawImage(E,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+Te+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){n.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,y,B,K,Z=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=y;if(y===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),y===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),y===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),y===n.RGBA){let Te=Z?qo:Je.getTransfer(K);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=Te===gt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(E,y){let B;return E?y===null||y===ws||y===cr?B=n.DEPTH24_STENCIL8:y===Wn?B=n.DEPTH32F_STENCIL8:y===Qr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ws||y===cr?B=n.DEPTH_COMPONENT24:y===Wn?B=n.DEPTH_COMPONENT32F:y===Qr&&(B=n.DEPTH_COMPONENT16),B}function L(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vt&&E.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),O(y),y.isVideoTexture&&u.delete(y)}function C(E){let y=E.target;y.removeEventListener("dispose",C),S(y)}function O(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,K=d.get(B);if(K){let Z=K[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(E),Object.keys(K).length===0&&d.delete(B)}i.remove(E)}function A(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,K=d.get(B);delete K[y.__cacheKey],a.memory.textures--}function S(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Z=0;Z<y.__webglFramebuffer[K].length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[K][Z]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,Z=B.length;K<Z;K++){let j=i.get(B[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(B[K])}i.remove(E)}let k=0;function q(){k=0}function H(){let E=k;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function $(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Q(E,y){let B=i.get(E);if(E.isVideoTexture&&Pe(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,E,y);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function X(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function se(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function W(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){re(B,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let ce={[_s]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[Zr]:n.MIRRORED_REPEAT},ge={[Vt]:n.NEAREST,[yh]:n.NEAREST_MIPMAP_NEAREST,[Zs]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[$r]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},Re={[yg]:n.NEVER,[Eg]:n.ALWAYS,[_g]:n.LESS,[zf]:n.LEQUAL,[wg]:n.EQUAL,[Ag]:n.GEQUAL,[Sg]:n.GREATER,[Mg]:n.NOTEQUAL};function je(E,y){if(y.type===Wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===sn||y.magFilter===$r||y.magFilter===Zs||y.magFilter===Jn||y.minFilter===sn||y.minFilter===$r||y.minFilter===Zs||y.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ce[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ce[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ce[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ge[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ge[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Vt||y.minFilter!==Zs&&y.minFilter!==Jn||y.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function bt(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let K=y.source,Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));let j=$(y);if(j!==E.__cacheKey){Z[j]===void 0&&(Z[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[j].usedTimes++;let Te=Z[E.__cacheKey];Te!==void 0&&(Z[E.__cacheKey].usedTimes--,Te.usedTimes===0&&A(y)),E.__cacheKey=j,E.__webglTexture=Z[j].texture}return B}function Y(E,y,B){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);let Z=bt(E,y),j=y.source;t.bindTexture(K,E.__webglTexture,n.TEXTURE0+B);let Te=i.get(j);if(j.version!==Te.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);let ue=Je.getPrimaries(Je.workingColorSpace),be=y.colorSpace===Wi?null:Je.getPrimaries(y.colorSpace),rt=y.colorSpace===Wi||ue===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let te=b(y.image,!1,s.maxTextureSize);te=_t(y,te);let ye=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),Oe=M(y.internalFormat,ye,Le,y.colorSpace,y.isVideoTexture);je(K,y);let _e,it=y.mipmaps,We=y.isVideoTexture!==!0,vt=Te.__version===void 0||Z===!0,P=j.dataReady,le=L(y,te);if(y.isDepthTexture)Oe=v(y.format===hr,y.type),vt&&(We?t.texStorage2D(n.TEXTURE_2D,1,Oe,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Oe,te.width,te.height,0,ye,Le,null));else if(y.isDataTexture)if(it.length>0){We&&vt&&t.texStorage2D(n.TEXTURE_2D,le,Oe,it[0].width,it[0].height);for(let G=0,J=it.length;G<J;G++)_e=it[G],We?P&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ye,Le,_e.data):t.texImage2D(n.TEXTURE_2D,G,Oe,_e.width,_e.height,0,ye,Le,_e.data);y.generateMipmaps=!1}else We?(vt&&t.texStorage2D(n.TEXTURE_2D,le,Oe,te.width,te.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,ye,Le,te.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,te.width,te.height,0,ye,Le,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){We&&vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Oe,it[0].width,it[0].height,te.depth);for(let G=0,J=it.length;G<J;G++)if(_e=it[G],y.format!==En)if(ye!==null)if(We){if(P)if(y.layerUpdates.size>0){let pe=sf(_e.width,_e.height,y.format,y.type);for(let de of y.layerUpdates){let Ve=_e.data.subarray(de*pe/_e.data.BYTES_PER_ELEMENT,(de+1)*pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,de,_e.width,_e.height,1,ye,Ve)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,_e.width,_e.height,te.depth,ye,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Oe,_e.width,_e.height,te.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,_e.width,_e.height,te.depth,ye,Le,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,G,Oe,_e.width,_e.height,te.depth,0,ye,Le,_e.data)}else{We&&vt&&t.texStorage2D(n.TEXTURE_2D,le,Oe,it[0].width,it[0].height);for(let G=0,J=it.length;G<J;G++)_e=it[G],y.format!==En?ye!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ye,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,G,Oe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?P&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ye,Le,_e.data):t.texImage2D(n.TEXTURE_2D,G,Oe,_e.width,_e.height,0,ye,Le,_e.data)}else if(y.isDataArrayTexture)if(We){if(vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Oe,te.width,te.height,te.depth),P)if(y.layerUpdates.size>0){let G=sf(te.width,te.height,y.format,y.type);for(let J of y.layerUpdates){let pe=te.data.subarray(J*G/te.data.BYTES_PER_ELEMENT,(J+1)*G/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,ye,Le,pe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Le,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,te.width,te.height,te.depth,0,ye,Le,te.data);else if(y.isData3DTexture)We?(vt&&t.texStorage3D(n.TEXTURE_3D,le,Oe,te.width,te.height,te.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Le,te.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,te.width,te.height,te.depth,0,ye,Le,te.data);else if(y.isFramebufferTexture){if(vt)if(We)t.texStorage2D(n.TEXTURE_2D,le,Oe,te.width,te.height);else{let G=te.width,J=te.height;for(let pe=0;pe<le;pe++)t.texImage2D(n.TEXTURE_2D,pe,Oe,G,J,0,ye,Le,null),G>>=1,J>>=1}}else if(it.length>0){if(We&&vt){let G=Ie(it[0]);t.texStorage2D(n.TEXTURE_2D,le,Oe,G.width,G.height)}for(let G=0,J=it.length;G<J;G++)_e=it[G],We?P&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,ye,Le,_e):t.texImage2D(n.TEXTURE_2D,G,Oe,ye,Le,_e);y.generateMipmaps=!1}else if(We){if(vt){let G=Ie(te);t.texStorage2D(n.TEXTURE_2D,le,Oe,G.width,G.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Le,te)}else t.texImage2D(n.TEXTURE_2D,0,Oe,ye,Le,te);m(y)&&f(K),Te.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function re(E,y,B){if(y.image.length!==6)return;let K=bt(E,y),Z=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let j=i.get(Z);if(Z.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+B);let Te=Je.getPrimaries(Je.workingColorSpace),ue=y.colorSpace===Wi?null:Je.getPrimaries(y.colorSpace),be=y.colorSpace===Wi||Te===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let rt=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let J=0;J<6;J++)!rt&&!te?ye[J]=b(y.image[J],!0,s.maxCubemapSize):ye[J]=te?y.image[J].image:y.image[J],ye[J]=_t(y,ye[J]);let Le=ye[0],Oe=r.convert(y.format,y.colorSpace),_e=r.convert(y.type),it=M(y.internalFormat,Oe,_e,y.colorSpace),We=y.isVideoTexture!==!0,vt=j.__version===void 0||K===!0,P=Z.dataReady,le=L(y,Le);je(n.TEXTURE_CUBE_MAP,y);let G;if(rt){We&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,it,Le.width,Le.height);for(let J=0;J<6;J++){G=ye[J].mipmaps;for(let pe=0;pe<G.length;pe++){let de=G[pe];y.format!==En?Oe!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,de.width,de.height,Oe,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,it,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,de.width,de.height,Oe,_e,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,it,de.width,de.height,0,Oe,_e,de.data)}}}else{if(G=y.mipmaps,We&&vt){G.length>0&&le++;let J=Ie(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,it,J.width,J.height)}for(let J=0;J<6;J++)if(te){We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye[J].width,ye[J].height,Oe,_e,ye[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,it,ye[J].width,ye[J].height,0,Oe,_e,ye[J].data);for(let pe=0;pe<G.length;pe++){let Ve=G[pe].image[J].image;We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Ve.width,Ve.height,Oe,_e,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,it,Ve.width,Ve.height,0,Oe,_e,Ve.data)}}else{We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Oe,_e,ye[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,it,Oe,_e,ye[J]);for(let pe=0;pe<G.length;pe++){let de=G[pe];We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Oe,_e,de.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,it,Oe,_e,de.image[J])}}}m(y)&&f(n.TEXTURE_CUBE_MAP),j.__version=Z.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ee(E,y,B,K,Z,j){let Te=r.convert(B.format,B.colorSpace),ue=r.convert(B.type),be=M(B.internalFormat,Te,ue,B.colorSpace),rt=i.get(y),te=i.get(B);if(te.__renderTarget=y,!rt.__hasExternalTextures){let ye=Math.max(1,y.width>>j),Le=Math.max(1,y.height>>j);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,j,be,ye,Le,y.depth,0,Te,ue,null):t.texImage2D(Z,j,be,ye,Le,0,Te,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),nt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Z,te.__webglTexture,0,tt(y)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Z,te.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,Z=K&&K.isDepthTexture?K.type:null,j=v(y.stencilBuffer,Z),Te=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=tt(y);nt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,j,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,E)}else{let K=y.textures;for(let Z=0;Z<K.length;Z++){let j=K[Z],Te=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),be=M(j.internalFormat,Te,ue,j.colorSpace),rt=tt(y);B&&nt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,be,y.width,y.height):nt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,be,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,be,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);let Z=K.__webglTexture,j=tt(y);if(y.depthTexture.format===ir)nt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(y.depthTexture.format===hr)nt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Be(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ne(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),he(y.__webglDepthbuffer[K],E,!1);else{let Z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),he(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(E,y,B){let K=i.get(E);y!==void 0&&Ee(K.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Be(E)}function Et(E){let y=E.texture,B=i.get(E),K=i.get(y);E.addEventListener("dispose",C);let Z=E.textures,j=E.isWebGLCubeRenderTarget===!0,Te=Z.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ue]=[];for(let be=0;be<y.mipmaps.length;be++)B.__webglFramebuffer[ue][be]=n.createFramebuffer()}else B.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)B.__webglFramebuffer[ue]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ue=0,be=Z.length;ue<be;ue++){let rt=i.get(Z[ue]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&nt(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ue=0;ue<Z.length;ue++){let be=Z[ue];B.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ue]);let rt=r.convert(be.format,be.colorSpace),te=r.convert(be.type),ye=M(be.internalFormat,rt,te,be.colorSpace,E.isXRRenderTarget===!0),Le=tt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ye,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,B.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),he(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),je(n.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Ee(B.__webglFramebuffer[ue][be],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else Ee(B.__webglFramebuffer[ue],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(y)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,be=Z.length;ue<be;ue++){let rt=Z[ue],te=i.get(rt);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),je(n.TEXTURE_2D,rt),Ee(B.__webglFramebuffer,E,rt,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),m(rt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),je(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Ee(B.__webglFramebuffer[be],E,y,n.COLOR_ATTACHMENT0,ue,be);else Ee(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,ue,0);m(y)&&f(ue),t.unbindTexture()}E.depthBuffer&&Be(E)}function st(E){let y=E.textures;for(let B=0,K=y.length;B<K;B++){let Z=y[B];if(m(Z)){let j=_(E),Te=i.get(Z).__webglTexture;t.bindTexture(j,Te),f(j),t.unbindTexture()}}}let It=[],F=[];function Sn(E){if(E.samples>0){if(nt(E)===!1){let y=E.textures,B=E.width,K=E.height,Z=n.COLOR_BUFFER_BIT,j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(E),ue=y.length>1;if(ue)for(let be=0;be<y.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<y.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let rt=i.get(y[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,Z,n.NEAREST),l===!0&&(It.length=0,F.length=0,It.push(n.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(It.push(j),F.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let be=0;be<y.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let rt=i.get(y[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,rt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function tt(E){return Math.min(s.maxSamples,E.samples)}function nt(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(E){let y=a.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function _t(E,y){let B=E.colorSpace,K=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Yt&&B!==Wi&&(Je.getTransfer(B)===gt?(K!==En||Z!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function Ie(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=$e,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=nt}function Ly(n,e){function t(i,s=Wi){let r,a=Je.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return n.BYTE;if(i===kf)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===_h)return n.INT;if(i===ws)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===fa)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===En)return n.RGBA;if(i===Nf)return n.LUMINANCE;if(i===Df)return n.LUMINANCE_ALPHA;if(i===ir)return n.DEPTH_COMPONENT;if(i===hr)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===Ff)return n.RG;if(i===Eh)return n.RG_INTEGER;if(i===Th)return n.RGBA_INTEGER;if(i===lo||i===co||i===ho||i===uo)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===bc||i===xc||i===vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===_c||i===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yc||i===_c)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sc||i===Mc||i===Ac||i===Ec||i===Tc||i===Cc||i===Rc||i===kc||i===Ic||i===Pc||i===Lc||i===Nc||i===Dc||i===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fo||i===Oc||i===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fo)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Of||i===Bc||i===zc||i===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var nh=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mn=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ny={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ny)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Gt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ti({vertexShader:Dy,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new wo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends yi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,b=new ih,m=t.getContextAttributes(),f=null,_=null,M=[],v=[],L=new Xe,T=null,C=new Pt;C.viewport=new ht;let O=new Pt;O.viewport=new ht;let A=[C,O],S=new nh,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=M[Y];return re===void 0&&(re=new Jr,M[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=M[Y];return re===void 0&&(re=new Jr,M[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=M[Y];return re===void 0&&(re=new Jr,M[Y]=re),re.getHandSpace()};function H(Y){let re=v.indexOf(Y.inputSource);if(re===-1)return;let Ee=M[re];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,c||a),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<M.length;Y++){let re=v[Y];re!==null&&(v[Y]=null,M[Y].disconnect(re))}k=null,q=null,b.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,_=null,bt.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new _i(p.framebufferWidth,p.framebufferHeight,{format:En,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,Ee=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?hr:ir,Ee=m.stencil?cr:ws);let Ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new _i(d.textureWidth,d.textureHeight,{format:En,type:vi,depthTexture:new Mo(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(Y){for(let re=0;re<Y.removed.length;re++){let Ee=Y.removed[re],he=v.indexOf(Ee);he>=0&&(v[he]=null,M[he].disconnect(Ee))}for(let re=0;re<Y.added.length;re++){let Ee=Y.added[re],he=v.indexOf(Ee);if(he===-1){for(let Be=0;Be<M.length;Be++)if(Be>=v.length){v.push(Ee),he=Be;break}else if(v[Be]===null){v[Be]=Ee,he=Be;break}if(he===-1)break}let Ne=M[he];Ne&&Ne.connect(Ee)}}let X=new I,se=new I;function W(Y,re,Ee){X.setFromMatrixPosition(re.matrixWorld),se.setFromMatrixPosition(Ee.matrixWorld);let he=X.distanceTo(se),Ne=re.projectionMatrix.elements,Be=Ee.projectionMatrix.elements,$e=Ne[14]/(Ne[10]-1),Et=Ne[14]/(Ne[10]+1),st=(Ne[9]+1)/Ne[5],It=(Ne[9]-1)/Ne[5],F=(Ne[8]-1)/Ne[0],Sn=(Be[8]+1)/Be[0],tt=$e*F,nt=$e*Sn,Pe=he/(-F+Sn),_t=Pe*-F;if(re.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ne[10]===-1)Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Ie=$e+Pe,E=Et+Pe,y=tt-_t,B=nt+(he-_t),K=st*Et/E*Ie,Z=It*Et/E*Ie;Y.projectionMatrix.makePerspective(y,B,K,Z,Ie,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ce(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let re=Y.near,Ee=Y.far;b.texture!==null&&(b.depthNear>0&&(re=b.depthNear),b.depthFar>0&&(Ee=b.depthFar)),S.near=O.near=C.near=re,S.far=O.far=C.far=Ee,(k!==S.near||q!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),k=S.near,q=S.far),C.layers.mask=Y.layers.mask|2,O.layers.mask=Y.layers.mask|4,S.layers.mask=C.layers.mask|O.layers.mask;let he=Y.parent,Ne=S.cameras;ce(S,he);for(let Be=0;Be<Ne.length;Be++)ce(Ne[Be],he);Ne.length===2?W(S,C,O):S.projectionMatrix.copy(C.projectionMatrix),ge(Y,S,he)};function ge(Y,re,Ee){Ee===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)};let Re=null;function je(Y,re){if(u=re.getViewerPose(c||a),g=re,u!==null){let Ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let he=!1;Ee.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let Be=0;Be<Ee.length;Be++){let $e=Ee[Be],Et=null;if(p!==null)Et=p.getViewport($e);else{let It=h.getViewSubImage(d,$e);Et=It.viewport,Be===0&&(e.setRenderTargetTextures(_,It.colorTexture,d.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(_))}let st=A[Be];st===void 0&&(st=new Pt,st.layers.enable(Be),st.viewport=new ht,A[Be]=st),st.matrix.fromArray($e.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray($e.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Et.x,Et.y,Et.width,Et.height),Be===0&&(S.matrix.copy(st.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(st)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Be=h.getDepthInformation(Ee[0]);Be&&Be.isValid&&Be.texture&&b.init(e,Be,s.renderState)}}for(let Ee=0;Ee<M.length;Ee++){let he=v[Ee],Ne=M[Ee];he!==null&&Ne!==void 0&&Ne.update(he,re,c||a)}Re&&Re(Y,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let bt=new Wf;bt.setAnimationLoop(je),this.setAnimationLoop=function(Y){Re=Y},this.dispose=function(){}}},gs=new Qn,Oy=new ze;function Uy(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Gf(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,_,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===rn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===rn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,gs.copy(v),gs.x*=-1,gs.y*=-1,gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(gs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function By(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let v=M.program;i.uniformBlockBinding(_,v)}function c(_,M){let v=s[_.id];v===void 0&&(g(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",m));let L=M.program;i.updateUBOMapping(_,L);let T=e.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function u(_){let M=h();_.__bindingPointIndex=M;let v=n.createBuffer(),L=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],v=_.uniforms,L=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,C=v.length;T<C;T++){let O=Array.isArray(v[T])?v[T]:[v[T]];for(let A=0,S=O.length;A<S;A++){let k=O[A];if(p(k,T,A,L)===!0){let q=k.__offset,H=Array.isArray(k.value)?k.value:[k.value],$=0;for(let Q=0;Q<H.length;Q++){let X=H[Q],se=b(X);typeof X=="number"||typeof X=="boolean"?(k.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,q+$,k.__data)):X.isMatrix3?(k.__data[0]=X.elements[0],k.__data[1]=X.elements[1],k.__data[2]=X.elements[2],k.__data[3]=0,k.__data[4]=X.elements[3],k.__data[5]=X.elements[4],k.__data[6]=X.elements[5],k.__data[7]=0,k.__data[8]=X.elements[6],k.__data[9]=X.elements[7],k.__data[10]=X.elements[8],k.__data[11]=0):(X.toArray(k.__data,$),$+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,M,v,L){let T=_.value,C=M+"_"+v;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{let O=L[C];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return L[C]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function g(_){let M=_.uniforms,v=0,L=16;for(let C=0,O=M.length;C<O;C++){let A=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,k=A.length;S<k;S++){let q=A[S],H=Array.isArray(q.value)?q.value:[q.value];for(let $=0,Q=H.length;$<Q;$++){let X=H[$],se=b(X),W=v%L,ce=W%se.boundary,ge=W+ce;v+=ce,ge!==0&&L-ge<se.storage&&(v+=L-ge),q.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=se.storage}}}let T=v%L;return T>0&&(v+=L-T),_.__size=v,_.__cache={},this}function b(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var gr=class{constructor(e={}){let{canvas:t=Gg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=ji,this.toneMappingExposure=1;let v=this,L=!1,T=0,C=0,O=null,A=-1,S=null,k=new ht,q=new ht,H=null,$=new ke(0),Q=0,X=t.width,se=t.height,W=1,ce=null,ge=null,Re=new ht(0,0,X,se),je=new ht(0,0,X,se),bt=!1,Y=new ia,re=!1,Ee=!1,he=new ze,Ne=new ze,Be=new I,$e=new ht,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function It(){return O===null?W:1}let F=i;function Sn(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",de,!1),F===null){let N="webgl2";if(F=Sn(N,w),F===null)throw Sn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let tt,nt,Pe,_t,Ie,E,y,B,K,Z,j,Te,ue,be,rt,te,ye,Le,Oe,_e,it,We,vt,P;function le(){tt=new tv(F),tt.init(),We=new Ly(F,tt),nt=new Yx(F,tt,e,We),Pe=new ky(F,tt),nt.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),_t=new sv(F),Ie=new by,E=new Py(F,tt,Pe,Ie,nt,We,_t),y=new Jx(v),B=new ev(v),K=new u0(F),vt=new jx(F,K),Z=new nv(F,K,_t,vt),j=new av(F,Z,K,_t),Oe=new rv(F,nt,E),te=new Kx(Ie),Te=new gy(v,y,B,tt,nt,vt,te),ue=new Uy(v,Ie),be=new vy,rt=new Ay(tt),Le=new Xx(v,y,B,Pe,j,p,l),ye=new Cy(v,j,nt),P=new By(F,_t,nt,Pe),_e=new $x(F,tt,_t),it=new iv(F,tt,_t),_t.programs=Te.programs,v.capabilities=nt,v.extensions=tt,v.properties=Ie,v.renderLists=be,v.shadowMap=ye,v.state=Pe,v.info=_t}le();let G=new sh(v,F);this.xr=G,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(X,se,!1))},this.getSize=function(w){return w.set(X,se)},this.setSize=function(w,N,z=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,se=N,t.width=Math.floor(w*W),t.height=Math.floor(N*W),z===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(X*W,se*W).floor()},this.setDrawingBufferSize=function(w,N,z){X=w,se=N,W=z,t.width=Math.floor(w*z),t.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(k)},this.getViewport=function(w){return w.copy(Re)},this.setViewport=function(w,N,z,V){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,N,z,V),Pe.viewport(k.copy(Re).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(je)},this.setScissor=function(w,N,z,V){w.isVector4?je.set(w.x,w.y,w.z,w.w):je.set(w,N,z,V),Pe.scissor(q.copy(je).multiplyScalar(W).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(w){Pe.setScissorTest(bt=w)},this.setOpaqueSort=function(w){ce=w},this.setTransparentSort=function(w){ge=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(w=!0,N=!0,z=!0){let V=0;if(w){let D=!1;if(O!==null){let ne=O.texture.format;D=ne===Th||ne===Eh||ne===Ah}if(D){let ne=O.texture.type,fe=ne===vi||ne===ws||ne===Qr||ne===cr||ne===wh||ne===Sh,Se=Le.getClearColor(),Me=Le.getClearAlpha(),Ue=Se.r,He=Se.g,Ae=Se.b;fe?(g[0]=Ue,g[1]=He,g[2]=Ae,g[3]=Me,F.clearBufferuiv(F.COLOR,0,g)):(b[0]=Ue,b[1]=He,b[2]=Ae,b[3]=Me,F.clearBufferiv(F.COLOR,0,b))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT),z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),be.dispose(),rt.dispose(),Ie.dispose(),y.dispose(),B.dispose(),j.dispose(),vt.dispose(),P.dispose(),Te.dispose(),G.dispose(),G.removeEventListener("sessionstart",Zu),G.removeEventListener("sessionend",Qu),hs.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=_t.autoReset,N=ye.enabled,z=ye.autoUpdate,V=ye.needsUpdate,D=ye.type;le(),_t.autoReset=w,ye.enabled=N,ye.autoUpdate=z,ye.needsUpdate=V,ye.type=D}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ve(w){let N=w.target;N.removeEventListener("dispose",Ve),Ct(N)}function Ct(w){Wt(w),Ie.remove(w)}function Wt(w){let N=Ie.get(w).programs;N!==void 0&&(N.forEach(function(z){Te.releaseProgram(z)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,V,D,ne){N===null&&(N=Et);let fe=D.isMesh&&D.matrixWorld.determinant()<0,Se=Om(w,N,z,V,D);Pe.setMaterial(V,fe);let Me=z.index,Ue=1;if(V.wireframe===!0){if(Me=Z.getWireframeAttribute(z),Me===void 0)return;Ue=2}let He=z.drawRange,Ae=z.attributes.position,lt=He.start*Ue,yt=(He.start+He.count)*Ue;ne!==null&&(lt=Math.max(lt,ne.start*Ue),yt=Math.min(yt,(ne.start+ne.count)*Ue)),Me!==null?(lt=Math.max(lt,0),yt=Math.min(yt,Me.count)):Ae!=null&&(lt=Math.max(lt,0),yt=Math.min(yt,Ae.count));let wt=yt-lt;if(wt<0||wt===1/0)return;vt.setup(D,V,Se,z,Me);let nn,ut=_e;if(Me!==null&&(nn=K.get(Me),ut=it,ut.setIndex(nn)),D.isMesh)V.wireframe===!0?(Pe.setLineWidth(V.wireframeLinewidth*It()),ut.setMode(F.LINES)):ut.setMode(F.TRIANGLES);else if(D.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),Pe.setLineWidth(Ce*It()),D.isLineSegments?ut.setMode(F.LINES):D.isLineLoop?ut.setMode(F.LINE_LOOP):ut.setMode(F.LINE_STRIP)}else D.isPoints?ut.setMode(F.POINTS):D.isSprite&&ut.setMode(F.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ut.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ut.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ce=D._multiDrawStarts,li=D._multiDrawCounts,dt=D._multiDrawCount,On=Me?K.get(Me).bytesPerElement:1,Fs=Ie.get(V).currentProgram.getUniforms();for(let dn=0;dn<dt;dn++)Fs.setValue(F,"_gl_DrawID",dn),ut.render(Ce[dn]/On,li[dn])}else if(D.isInstancedMesh)ut.renderInstances(lt,wt,D.count);else if(z.isInstancedBufferGeometry){let Ce=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,li=Math.min(z.instanceCount,Ce);ut.renderInstances(lt,wt,li)}else ut.render(lt,wt)};function pt(w,N,z){w.transparent===!0&&w.side===Hn&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,Na(w,N,z),w.side=Zn,w.needsUpdate=!0,Na(w,N,z),w.side=Hn):Na(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),f=rt.get(z),f.init(N),M.push(f),z.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),w!==z&&w.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let V=new Set;return w.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ne=D.material;if(ne)if(Array.isArray(ne))for(let fe=0;fe<ne.length;fe++){let Se=ne[fe];pt(Se,z,D),V.add(Se)}else pt(ne,z,D),V.add(ne)}),M.pop(),f=null,V},this.compileAsync=function(w,N,z=null){let V=this.compile(w,N,z);return new Promise(D=>{function ne(){if(V.forEach(function(fe){Ie.get(fe).currentProgram.isReady()&&V.delete(fe)}),V.size===0){D(w);return}setTimeout(ne,10)}tt.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Fn=null;function oi(w){Fn&&Fn(w)}function Zu(){hs.stop()}function Qu(){hs.start()}let hs=new Wf;hs.setAnimationLoop(oi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(w){Fn=w,G.setAnimationLoop(w),w===null?hs.stop():hs.start()},G.addEventListener("sessionstart",Zu),G.addEventListener("sessionend",Qu),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(N),N=G.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,N,O),f=rt.get(w,M.length),f.init(N),M.push(f),Ne.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ne),Ee=this.localClippingEnabled,re=te.init(this.clippingPlanes,Ee),m=be.get(w,_.length),m.init(),_.push(m),G.enabled===!0&&G.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&El(ne,N,-1/0,v.sortObjects)}El(w,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ce,ge),st=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,st&&Le.addToRenderList(m,w),this.info.render.frame++,re===!0&&te.beginShadows();let z=f.state.shadowsArray;ye.render(z,w,N),re===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,D=m.transmissive;if(f.setupLights(),N.isArrayCamera){let ne=N.cameras;if(D.length>0)for(let fe=0,Se=ne.length;fe<Se;fe++){let Me=ne[fe];td(V,D,w,Me)}st&&Le.render(w);for(let fe=0,Se=ne.length;fe<Se;fe++){let Me=ne[fe];ed(m,w,Me,Me.viewport)}}else D.length>0&&td(V,D,w,N),st&&Le.render(w),ed(m,w,N);O!==null&&(E.updateMultisampleRenderTarget(O),E.updateRenderTargetMipmap(O)),w.isScene===!0&&w.onAfterRender(v,w,N),vt.resetDefaultState(),A=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],re===!0&&te.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function El(w,N,z,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){V&&$e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ne);let fe=j.update(w),Se=w.material;Se.visible&&m.push(w,fe,Se,z,$e.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let fe=j.update(w),Se=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$e.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$e.copy(fe.boundingSphere.center)),$e.applyMatrix4(w.matrixWorld).applyMatrix4(Ne)),Array.isArray(Se)){let Me=fe.groups;for(let Ue=0,He=Me.length;Ue<He;Ue++){let Ae=Me[Ue],lt=Se[Ae.materialIndex];lt&&lt.visible&&m.push(w,fe,lt,z,$e.z,Ae)}}else Se.visible&&m.push(w,fe,Se,z,$e.z,null)}}let ne=w.children;for(let fe=0,Se=ne.length;fe<Se;fe++)El(ne[fe],N,z,V)}function ed(w,N,z,V){let D=w.opaque,ne=w.transmissive,fe=w.transparent;f.setupLightsView(z),re===!0&&te.setGlobalState(v.clippingPlanes,z),V&&Pe.viewport(k.copy(V)),D.length>0&&La(D,N,z),ne.length>0&&La(ne,N,z),fe.length>0&&La(fe,N,z),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function td(w,N,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new _i(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?fa:vi,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ne=f.state.transmissionRenderTarget[V.id],fe=V.viewport||k;ne.setSize(fe.z,fe.w);let Se=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor($),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),st&&Le.render(z);let Me=v.toneMapping;v.toneMapping=ji;let Ue=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),re===!0&&te.setGlobalState(v.clippingPlanes,V),La(w,z,V),E.updateMultisampleRenderTarget(ne),E.updateRenderTargetMipmap(ne),tt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ae=0,lt=N.length;Ae<lt;Ae++){let yt=N[Ae],wt=yt.object,nn=yt.geometry,ut=yt.material,Ce=yt.group;if(ut.side===Hn&&wt.layers.test(V.layers)){let li=ut.side;ut.side=rn,ut.needsUpdate=!0,nd(wt,z,V,nn,ut,Ce),ut.side=li,ut.needsUpdate=!0,He=!0}}He===!0&&(E.updateMultisampleRenderTarget(ne),E.updateRenderTargetMipmap(ne))}v.setRenderTarget(Se),v.setClearColor($,Q),Ue!==void 0&&(V.viewport=Ue),v.toneMapping=Me}function La(w,N,z){let V=N.isScene===!0?N.overrideMaterial:null;for(let D=0,ne=w.length;D<ne;D++){let fe=w[D],Se=fe.object,Me=fe.geometry,Ue=V===null?fe.material:V,He=fe.group;Se.layers.test(z.layers)&&nd(Se,N,z,Me,Ue,He)}}function nd(w,N,z,V,D,ne){w.onBeforeRender(v,N,z,V,D,ne),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),D.onBeforeRender(v,N,z,V,w,ne),D.transparent===!0&&D.side===Hn&&D.forceSinglePass===!1?(D.side=rn,D.needsUpdate=!0,v.renderBufferDirect(z,N,V,D,w,ne),D.side=Zn,D.needsUpdate=!0,v.renderBufferDirect(z,N,V,D,w,ne),D.side=Hn):v.renderBufferDirect(z,N,V,D,w,ne),w.onAfterRender(v,N,z,V,D,ne)}function Na(w,N,z){N.isScene!==!0&&(N=Et);let V=Ie.get(w),D=f.state.lights,ne=f.state.shadowsArray,fe=D.state.version,Se=Te.getParameters(w,D.state,ne,N,z),Me=Te.getProgramCacheKey(Se),Ue=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?B:y).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ue===void 0&&(w.addEventListener("dispose",Ve),Ue=new Map,V.programs=Ue);let He=Ue.get(Me);if(He!==void 0){if(V.currentProgram===He&&V.lightsStateVersion===fe)return sd(w,Se),He}else Se.uniforms=Te.getUniforms(w),w.onBeforeCompile(Se,v),He=Te.acquireProgram(Se,Me),Ue.set(Me,He),V.uniforms=Se.uniforms;let Ae=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ae.clippingPlanes=te.uniform),sd(w,Se),V.needsLights=Bm(w),V.lightsStateVersion=fe,V.needsLights&&(Ae.ambientLightColor.value=D.state.ambient,Ae.lightProbe.value=D.state.probe,Ae.directionalLights.value=D.state.directional,Ae.directionalLightShadows.value=D.state.directionalShadow,Ae.spotLights.value=D.state.spot,Ae.spotLightShadows.value=D.state.spotShadow,Ae.rectAreaLights.value=D.state.rectArea,Ae.ltc_1.value=D.state.rectAreaLTC1,Ae.ltc_2.value=D.state.rectAreaLTC2,Ae.pointLights.value=D.state.point,Ae.pointLightShadows.value=D.state.pointShadow,Ae.hemisphereLights.value=D.state.hemi,Ae.directionalShadowMap.value=D.state.directionalShadowMap,Ae.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ae.spotShadowMap.value=D.state.spotShadowMap,Ae.spotLightMatrix.value=D.state.spotLightMatrix,Ae.spotLightMap.value=D.state.spotLightMap,Ae.pointShadowMap.value=D.state.pointShadowMap,Ae.pointShadowMatrix.value=D.state.pointShadowMatrix),V.currentProgram=He,V.uniformsList=null,He}function id(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=rr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function sd(w,N){let z=Ie.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Om(w,N,z,V,D){N.isScene!==!0&&(N=Et),E.resetTextureUnits();let ne=N.fog,fe=V.isMeshStandardMaterial?N.environment:null,Se=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Yt,Me=(V.isMeshStandardMaterial?B:y).get(V.envMap||fe),Ue=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,He=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!z.morphAttributes.position,lt=!!z.morphAttributes.normal,yt=!!z.morphAttributes.color,wt=ji;V.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(wt=v.toneMapping);let nn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ut=nn!==void 0?nn.length:0,Ce=Ie.get(V),li=f.state.lights;if(re===!0&&(Ee===!0||w!==S)){let Mn=w===S&&V.id===A;te.setState(V,w,Mn)}let dt=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==li.state.version||Ce.outputColorSpace!==Se||D.isBatchedMesh&&Ce.batching===!1||!D.isBatchedMesh&&Ce.batching===!0||D.isBatchedMesh&&Ce.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Ce.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Ce.instancing===!1||!D.isInstancedMesh&&Ce.instancing===!0||D.isSkinnedMesh&&Ce.skinning===!1||!D.isSkinnedMesh&&Ce.skinning===!0||D.isInstancedMesh&&Ce.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ce.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ce.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ce.instancingMorph===!1&&D.morphTexture!==null||Ce.envMap!==Me||V.fog===!0&&Ce.fog!==ne||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==te.numPlanes||Ce.numIntersection!==te.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==He||Ce.morphTargets!==Ae||Ce.morphNormals!==lt||Ce.morphColors!==yt||Ce.toneMapping!==wt||Ce.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,Ce.__version=V.version);let On=Ce.currentProgram;dt===!0&&(On=Na(V,N,D));let Fs=!1,dn=!1,Fr=!1,St=On.getUniforms(),Yn=Ce.uniforms;if(Pe.useProgram(On.program)&&(Fs=!0,dn=!0,Fr=!0),V.id!==A&&(A=V.id,dn=!0),Fs||S!==w){Pe.buffers.depth.getReversed()?(he.copy(w.projectionMatrix),qg(he),Xg(he),St.setValue(F,"projectionMatrix",he)):St.setValue(F,"projectionMatrix",w.projectionMatrix),St.setValue(F,"viewMatrix",w.matrixWorldInverse);let Fi=St.map.cameraPosition;Fi!==void 0&&Fi.setValue(F,Be.setFromMatrixPosition(w.matrixWorld)),nt.logarithmicDepthBuffer&&St.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,dn=!0,Fr=!0)}if(D.isSkinnedMesh){St.setOptional(F,D,"bindMatrix"),St.setOptional(F,D,"bindMatrixInverse");let Mn=D.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),St.setValue(F,"boneTexture",Mn.boneTexture,E))}D.isBatchedMesh&&(St.setOptional(F,D,"batchingTexture"),St.setValue(F,"batchingTexture",D._matricesTexture,E),St.setOptional(F,D,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",D._indirectTexture,E),St.setOptional(F,D,"batchingColorTexture"),D._colorsTexture!==null&&St.setValue(F,"batchingColorTexture",D._colorsTexture,E));let Or=z.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0)&&Oe.update(D,z,On),(dn||Ce.receiveShadow!==D.receiveShadow)&&(Ce.receiveShadow=D.receiveShadow,St.setValue(F,"receiveShadow",D.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Yn.envMap.value=Me,Yn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Yn.envMapIntensity.value=N.environmentIntensity),dn&&(St.setValue(F,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&Um(Yn,Fr),ne&&V.fog===!0&&ue.refreshFogUniforms(Yn,ne),ue.refreshMaterialUniforms(Yn,V,W,se,f.state.transmissionRenderTarget[w.id]),rr.upload(F,id(Ce),Yn,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(rr.upload(F,id(Ce),Yn,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(F,"center",D.center),St.setValue(F,"modelViewMatrix",D.modelViewMatrix),St.setValue(F,"normalMatrix",D.normalMatrix),St.setValue(F,"modelMatrix",D.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Mn=V.uniformsGroups;for(let Fi=0,Oi=Mn.length;Fi<Oi;Fi++){let rd=Mn[Fi];P.update(rd,On),P.bind(rd,On)}}return On}function Um(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Bm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,N,z){Ie.get(w.texture).__webglTexture=N,Ie.get(w.depthTexture).__webglTexture=z;let V=Ie.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){let z=Ie.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,z=0){O=w,T=N,C=z;let V=!0,D=null,ne=!1,fe=!1;if(w){let Me=Ie.get(w);if(Me.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Me.__hasExternalTextures)E.rebindTextures(w,Ie.get(w.texture).__webglTexture,Ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ae=w.depthTexture;if(Me.__boundDepthTexture!==Ae){if(Ae!==null&&Ie.has(Ae)&&(w.width!==Ae.image.width||w.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(fe=!0);let He=Ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[N])?D=He[N][z]:D=He[N],ne=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?D=Ie.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?D=He[z]:D=He,k.copy(w.viewport),q.copy(w.scissor),H=w.scissorTest}else k.copy(Re).multiplyScalar(W).floor(),q.copy(je).multiplyScalar(W).floor(),H=bt;if(Pe.bindFramebuffer(F.FRAMEBUFFER,D)&&V&&Pe.drawBuffers(w,D),Pe.viewport(k),Pe.scissor(q),Pe.setScissorTest(H),ne){let Me=Ie.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,z)}else if(fe){let Me=Ie.get(w.texture),Ue=N||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,z||0,Ue)}A=-1},this.readRenderTargetPixels=function(w,N,z,V,D,ne,fe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){Pe.bindFramebuffer(F.FRAMEBUFFER,Se);try{let Me=w.texture,Ue=Me.format,He=Me.type;if(!nt.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&z>=0&&z<=w.height-D&&F.readPixels(N,z,V,D,We.convert(Ue),We.convert(He),ne)}finally{let Me=O!==null?Ie.get(O).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,V,D,ne,fe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){let Me=w.texture,Ue=Me.format,He=Me.type;if(!nt.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-V&&z>=0&&z<=w.height-D){Pe.bindFramebuffer(F.FRAMEBUFFER,Se);let Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,ne.byteLength,F.STREAM_READ),F.readPixels(N,z,V,D,We.convert(Ue),We.convert(He),0);let lt=O!==null?Ie.get(O).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,lt);let yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Wg(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ne),F.deleteBuffer(Ae),F.deleteSync(yt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,z=0){w.isTexture!==!0&&(Xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-z),D=Math.floor(w.image.width*V),ne=Math.floor(w.image.height*V),fe=N!==null?N.x:0,Se=N!==null?N.y:0;E.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,fe,Se,D,ne),Pe.unbindTexture()},this.copyTextureToTexture=function(w,N,z=null,V=null,D=0){w.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],N=arguments[2],D=arguments[3]||0,z=null);let ne,fe,Se,Me,Ue,He,Ae,lt,yt,wt=w.isCompressedTexture?w.mipmaps[D]:w.image;z!==null?(ne=z.max.x-z.min.x,fe=z.max.y-z.min.y,Se=z.isBox3?z.max.z-z.min.z:1,Me=z.min.x,Ue=z.min.y,He=z.isBox3?z.min.z:0):(ne=wt.width,fe=wt.height,Se=wt.depth||1,Me=0,Ue=0,He=0),V!==null?(Ae=V.x,lt=V.y,yt=V.z):(Ae=0,lt=0,yt=0);let nn=We.convert(N.format),ut=We.convert(N.type),Ce;N.isData3DTexture?(E.setTexture3D(N,0),Ce=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Ce=F.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Ce=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let li=F.getParameter(F.UNPACK_ROW_LENGTH),dt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),On=F.getParameter(F.UNPACK_SKIP_PIXELS),Fs=F.getParameter(F.UNPACK_SKIP_ROWS),dn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),F.pixelStorei(F.UNPACK_SKIP_IMAGES,He);let Fr=w.isDataArrayTexture||w.isData3DTexture,St=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Yn=Ie.get(w),Or=Ie.get(N),Mn=Ie.get(Yn.__renderTarget),Fi=Ie.get(Or.__renderTarget);Pe.bindFramebuffer(F.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<Se;Oi++)Fr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(w).__webglTexture,D,He+Oi),w.isDepthTexture?(St&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,D,yt+Oi),F.blitFramebuffer(Me,Ue,ne,fe,Ae,lt,ne,fe,F.DEPTH_BUFFER_BIT,F.NEAREST)):St?F.copyTexSubImage3D(Ce,D,Ae,lt,yt+Oi,Me,Ue,ne,fe):F.copyTexSubImage2D(Ce,D,Ae,lt,yt+Oi,Me,Ue,ne,fe);Pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else St?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ce,D,Ae,lt,yt,ne,fe,Se,nn,ut,wt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,D,Ae,lt,yt,ne,fe,Se,nn,wt.data):F.texSubImage3D(Ce,D,Ae,lt,yt,ne,fe,Se,nn,ut,wt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,D,Ae,lt,ne,fe,nn,ut,wt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,D,Ae,lt,wt.width,wt.height,nn,wt.data):F.texSubImage2D(F.TEXTURE_2D,D,Ae,lt,ne,fe,nn,ut,wt);F.pixelStorei(F.UNPACK_ROW_LENGTH,li),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,On),F.pixelStorei(F.UNPACK_SKIP_ROWS,Fs),F.pixelStorei(F.UNPACK_SKIP_IMAGES,dn),D===0&&N.generateMipmaps&&F.generateMipmap(Ce),Pe.unbindTexture()},this.copyTextureToTexture3D=function(w,N,z=null,V=null,D=0){return w.isTexture!==!0&&(Xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,w=arguments[2],N=arguments[3],D=arguments[4]||0),Xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,z,V,D)},this.initRenderTarget=function(w){Ie.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){T=0,C=0,O=null,Pe.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Ao=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},br=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new I,ra=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var rf=new I,af=new ht,of=new ht,zy=new I,lf=new ze,to=new I,ec=new gn,cf=new ze,tc=new Ss,Eo=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hd,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new $t),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(s),e.ray.intersectsSphere(ec)!==!1&&(cf.copy(s).invert(),tc.copy(e.ray).applyMatrix4(cf),!(this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;af.fromBufferAttribute(s.attributes.skinIndex,e),of.fromBufferAttribute(s.attributes.skinWeight,e),rf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=of.getComponent(r);if(a!==0){let o=af.getComponent(r);lf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(zy.copy(rf).applyMatrix4(lf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},aa=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},To=class extends Gt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Vt,u=Vt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hf=new ze,Vy=new ze,Co=class n{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Vy;hf.multiplyMatrices(o,t[r]),hf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new To(t,e,e,En,Wn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new aa),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ms=class extends Dt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new ze,uf=new ze,no=[],df=new $t,Hy=new ze,Hr=new zt,Gr=new gn,Ro=class extends zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $t),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),df.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(df)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Gr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),uf.multiplyMatrices(i,Js),Hr.matrixWorld=uf,Hr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let l=no[a];l.instanceId=r,l.object=this,t.push(l)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,Mh,Wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oa=class extends bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ko=new I,Io=new I,ff=new ze,Wr=new Ss,io=new gn,nc=new I,pf=new I,xr=class extends Tt{constructor(e=new xn,t=new oa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ko.fromBufferAttribute(t,s-1),Io.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ko.distanceTo(Io);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(s),io.radius+=r,e.ray.intersectsSphere(io)===!1)return;ff.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=c){let f=u.getX(b),_=u.getX(b+1),M=so(this,e,Wr,l,f,_);M&&t.push(M)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(p),f=so(this,e,Wr,l,b,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=c){let f=so(this,e,Wr,l,b,b+1);f&&t.push(f)}if(this.isLineLoop){let b=so(this,e,Wr,l,g-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function so(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(ko.fromBufferAttribute(a,s),Io.fromBufferAttribute(a,r),t.distanceSqToSegment(ko,Io,nc,pf)>i)return;nc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(nc);if(!(l<e.near||l>e.far))return{distance:l,point:pf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var mf=new I,gf=new I,Po=class extends xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)mf.fromBufferAttribute(t,s),gf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mf.distanceTo(gf);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},la=class extends bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new ze,rh=new Ss,ro=new gn,ao=new I,No=class extends Tt{constructor(e=new xn,t=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;bf.copy(s).invert(),rh.copy(e.ray).applyMatrix4(bf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,b=p;g<b;g++){let m=c.getX(g);ao.fromBufferAttribute(h,m),xf(ao,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,b=p;g<b;g++)ao.fromBufferAttribute(h,g),xf(ao,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xf(n,e,t,i,s,r,a){let o=rh.distanceSqToPoint(n);if(o<t){let l=new I;rh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Do=class n extends xn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,u=new Xe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=i+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new en(a,3)),this.setAttribute("normal",new en(o,3)),this.setAttribute("uv",new en(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var on=class extends bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bf,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends on{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function oo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wy(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function vf(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function Yf(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var $i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ah=class extends $i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qs,endingEnd:Qs}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case er:r=e,o=2*t-i;break;case po:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case er:a=e,l=2*i-t;break;case po:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),b=g*g,m=b*g,f=-d*m+2*d*b-d*g,_=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,M=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let L=0;L!==o;++L)r[L]=f*a[u+L]+_*a[c+L]+M*a[l+L]+v*a[h+L];return r}},Fo=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},oh=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ah(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case Tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Gy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=dr;var Yi=class extends Tn{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ur;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Tn{};Oo.prototype.ValueTypeName="color";var wi=class extends Tn{};wi.prototype.ValueTypeName="number";var lh=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Si=class extends Tn{InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Tn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=ur;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Tn{};Mi.prototype.ValueTypeName="vector";var vr=class{constructor(e="",t=-1,i=[],s=kh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Xy(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(Tn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Wy(l);l=vf(l,1,u),c=vf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new wi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,p,g,b){if(p.length!==0){let m=[],f=[];Yf(p,m,f,g),m.length!==0&&b.push(new h(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)p[d[g].morphTargets[b]]=-1;for(let b in p){let m=[],f=[];for(let _=0;_!==d[g].morphTargets.length;++_){let M=d[g];m.push(M.time),f.push(M.morphTarget===b?1:0)}s.push(new wi(".morphTargetInfluence["+b+"]",m,f))}l=p.length*a}else{let p=".bones["+t[h].name+"]";i(Mi,p+".position",d,"pos",s),i(Si,p+".quaternion",d,"rot",s),i(Mi,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function qy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return Oo;case"quaternion":return Si;case"bool":case"boolean":return Yi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Xy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=qy(n.type);if(n.times===void 0){let t=[],i=[];Yf(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var qi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ch=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},jy=new ch,Ai=class{constructor(e){this.manager=e!==void 0?e:jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},hh=class extends Error{constructor(e,t){super(e),this.response=t}},ca=class extends Ai{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:i,onError:s});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=pi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,b=0,m=new ReadableStream({start(f){_();function _(){h.read().then(({done:M,value:v})=>{if(M)f.close();else{b+=v.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let T=0,C=u.length;T<C;T++){let O=u[T];O.onProgress&&O.onProgress(L)}f.enqueue(v),_()}},M=>{f.error(M)})}}});return new Response(m)}else throw new hh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{qi.add(e,c);let u=pi[e];delete pi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=pi[e];if(u===void 0)throw this.manager.itemError(e),c;delete pi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var uh=class extends Ai{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=ea("img");function l(){u(),qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var yr=class extends Ai{constructor(e){super(e)}load(e,t,i,s){let r=new Gt,a=new uh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},_r=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wr=class extends _r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ic=new ze,yf=new I,_f=new I,ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dh=class extends ha{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Uo=class extends _r{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wf=new ze,qr=new I,sc=new I,fh=class extends ha{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),i.position.copy(qr),sc.copy(i.position),sc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(sc),i.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),wf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf)}},Bo=class extends _r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ph=class extends ha{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zo=class extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(e,l),r.manager.itemStart(e)}};var Vo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Sf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Sf(){return performance.now()}var mh=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){an.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;an.multiplyQuaternionsFlat(e,a,e,t,e,i),an.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Lh="\\[\\]\\.:\\/",$y=new RegExp("["+Lh+"]","g"),Nh="[^"+Lh+"]",Yy="[^"+Lh.replace("\\.","")+"]",Ky=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Jy=/(WCOD+)?/.source.replace("WCOD",Yy),Zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Qy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),e_=new RegExp("^"+Ky+Jy+Zy+Qy+"$"),t_=["material","materials","bones","map"],gh=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($y,"")}static parseTrackName(e){let t=e_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);t_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=gh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bh=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Qs,endingEnd:Qs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Rh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case gg:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case kh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===mg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Ch){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=er,s.endingEnd=er):(e?s.endingStart=this.zeroSlopeAtStart?er:Qs:s.endingStart=po,t?s.endingEnd=this.zeroSlopeAtEnd?er:Qs:s.endingEnd=po)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},n_=new Float32Array(1),ua=class extends yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=s[h],p=d.name,g=u[p];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new mh(xt.create(i,p,b),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Fo(new Float32Array(2),new Float32Array(2),1,n_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?vr.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=kh),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new bh(this,a,t,i);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?vr.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Mf=new ze,Ho=class{constructor(e,t,i=0,s=1/0){this.ray=new Ss(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mf),this}intersectObject(e,t=!0,i=[]){return xh(e,this,i,t),i.sort(Af),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,i,t);return i.sort(Af),i}};function Af(n,e){return n.distance-e.distance}function xh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)xh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Dh(n,e){if(e===Uf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===pa||e===Wo){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===pa)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var $o=class extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Zi.extractUrlBase(e);a=Zi.resolveURL(c,this.path)}else a=Zi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ca(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ep){try{a[Ye.KHR_BINARY_GLTF]=new iu(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ye.KHR_MATERIALS_UNLIT:a[h]=new zh;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[h]=new su(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[h]=new ru;break;case Ye.KHR_MESH_QUANTIZATION:a[h]=new au;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function i_(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bh=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ke(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Yt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ji(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bo(u),c.distance=h;break;case"spot":c=new Uo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ei(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},zh=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return ei}extendParams(e,t,i){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(o,o)}return Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Mt)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(o[0],o[1],o[2],Yt),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Yh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(o[0],o[1],o[2],Yt),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Mt)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Qh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},eu=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},tu=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}},nu=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Cn.TRIANGLES&&c.mode!==Cn.TRIANGLE_STRIP&&c.mode!==Cn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let g of h){let b=new ze,m=new I,f=new an,_=new I(1,1,1),M=new Ro(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,b.compose(m,f,_));for(let v in l)if(v==="_COLOR_0"){let L=l[v];M.instanceColor=new Ms(L.array,L.itemSize,L.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Tt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),p.push(M)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},ep="glTF",ma=12,Kf={JSON:1313821514,BIN:5130562},iu=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ma,r=new DataView(e,ma),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Kf.JSON){let c=new Uint8Array(e,ma+a,o);this.content=i.decode(c)}else if(l===Kf.BIN){let c=ma+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=lu[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=lu[u]||u.toLowerCase();if(a[u]!==void 0){let d=i.accessors[e.attributes[u]],p=Mr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let b=p.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}h(p)},o,c,Yt,d)})})}},ru=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},au=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Yo=class extends $i{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(i-t)/u,d=h*h,p=d*h,g=e*c,b=g-c,m=-2*p+3*d,f=p-d,_=1-m,M=f-d+h;for(let v=0;v!==o;v++){let L=a[b+v+o],T=a[b+v+l]*u,C=a[g+v+o],O=a[g+v]*u;r[v]=_*L+M*T+m*C+f*O}return r}},s_=new an,ou=class extends Yo{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return s_.fromArray(r).normalize().toArray(r),r}},Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jf={9728:Vt,9729:sn,9984:yh,9985:$r,9986:Zs,9987:Jn},Zf={33071:gi,33648:Zr,10497:_s},Fh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r_={CUBICSPLINE:void 0,LINEAR:dr,STEP:ur},Oh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a_(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new on({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),n.DefaultMaterial}function As(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ei(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o_(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function l_(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c_(n){let e,t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uh(t.attributes):e=n.indices+":"+Uh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Uh(n.targets[i]);return e}function Uh(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function cu(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h_(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var u_=new ze,hu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new yr(this.options.manager):this.textureLoader=new zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ca(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return As(r,o,s),Ei(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Zi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Fh[s.type],o=Mr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Dt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Fh[s.type],c=Mr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==h){let f=Math.floor(d/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,M=t.cache.get(_);M||(b=new c(o,f*p,s.count*p/u),M=new sa(b,p/u),t.cache.add(_,M)),m=new ra(M,l,d%p/u,g)}else o===null?b=new c(s.count*l):b=new c(o,d,s.count*l),m=new Dt(b,l,g);if(s.sparse!==void 0){let f=Fh.SCALAR,_=Mr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,L=new _(a[1],M,s.sparse.count*f),T=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,O=L.length;C<O;C++){let A=L[C];if(m.setX(A,T[C*l]),l>=2&&m.setY(A,T[C*l+1]),l>=3&&m.setZ(A,T[C*l+2]),l>=4&&m.setW(A,T[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Jf[d.magFilter]||sn,u.minFilter=Jf[d.minFilter]||Jn,u.wrapS=Zf[d.wrapS]||_s,u.wrapT=Zf[d.wrapT]||_s,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Gt(b);m.needsUpdate=!0,d(m)}),t.load(Zi.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Ei(h,a),h.userData.mimeType=a.mimeType||h_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new la,bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new oa,bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return on}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let h=s[Ye.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yt),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Mt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Hn);let u=r.alphaMode||Oh.OPAQUE;if(u===Oh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Oh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ei&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ei&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ei){let h=r.emissiveFactor;o.emissive=new ke().setRGB(h[0],h[1],h[2],Yt)}return r.emissiveTexture!==void 0&&a!==ei&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ei(h,r),t.associations.set(h,{materials:e}),r.extensions&&As(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Qf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c_(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Qf(new xn,c,t),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?a_(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let b=u[p],m=a[p],f,_=c[p];if(m.mode===Cn.TRIANGLES||m.mode===Cn.TRIANGLE_STRIP||m.mode===Cn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Eo(b,_):new zt(b,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Cn.TRIANGLE_STRIP?f.geometry=Dh(f.geometry,Wo):m.mode===Cn.TRIANGLE_FAN&&(f.geometry=Dh(f.geometry,pa));else if(m.mode===Cn.LINES)f=new Po(b,_);else if(m.mode===Cn.LINE_STRIP)f=new xr(b,_);else if(m.mode===Cn.LINE_LOOP)f=new Lo(b,_);else if(m.mode===Cn.POINTS)f=new No(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&l_(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ei(f,r),m.extensions&&As(s,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&As(s,h[0],r),h[0];let d=new mn;r.extensions&&As(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pt(Qi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new mr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ei(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new ze;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Co(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],g=s.samplers[p.sampler],b=p.target,m=b.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",_)),c.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],g=h[2],b=h[3],m=h[4],f=[];for(let _=0,M=d.length;_<M;_++){let v=d[_],L=p[_],T=g[_],C=b[_],O=m[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let A=i._createAnimationTracks(v,L,T,C,O);if(A)for(let S=0;S<A.length;S++)f.push(A[S])}return new vr(r,void 0,f)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,u_)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new aa:c.length>1?u=new mn:c.length===1?u=c[0]:u=new Tt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ei(u,r),r.extensions&&As(i,u,r),r.matrix!==void 0){let h=new ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new mn;i.name&&(r.name=s.createUniqueName(i.name)),Ei(r,i),i.extensions&&As(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof bn||d instanceof Gt)&&h.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];es[r.path]===es.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(es[r.path]){case es.weights:c=wi;break;case es.rotation:c=Si;break;case es.position:case es.scale:c=Mi;break;default:i.itemSize===1?c=wi:c=Mi;break}let u=s.interpolation!==void 0?r_[s.interpolation]:dr,h=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+es[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=cu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Si?ou:Yo;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d_(n,e,t){let i=e.attributes,s=new $t;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let u=cu(Mr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let b=cu(Mr[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Qf(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=lu[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return Je.workingColorSpace!==Yt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Ei(n,e),d_(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o_(n,e.targets,t):n})}var tp=(function(){"use strict";var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:n,r,a=WebAssembly.instantiate(o(s),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var _=new Uint8Array(f.length),M=0;M<f.length;++M){var v=f.charCodeAt(M);_[M]=v>96?v-97:v>64?v-39:v+4}for(var L=0,M=0;M<f.length;++M)_[L++]=_[M]<60?i[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,L)}function l(f,_,M,v,L,T){var C=r.exports.sbrk,O=M+3&-4,A=C(O*v),S=C(L.length),k=new Uint8Array(r.exports.memory.buffer);k.set(L,S);var q=f(A,M,v,S,L.length);if(q==0&&T&&T(A,O,v),_.set(k.subarray(A,A+M*v)),C(A-C(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(f){var _={object:new Worker(f),pending:0,requests:{}};return _.object.onmessage=function(M){var v=M.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function g(f){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),M=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(M),L=0;L<f;++L)h[L]=p(v);URL.revokeObjectURL(v)}function b(f,_,M,v,L){for(var T=h[0],C=1;C<h.length;++C)h[C].pending<T.pending&&(T=h[C]);return new Promise(function(O,A){var S=new Uint8Array(M),k=d++;T.pending+=f,T.requests[k]={resolve:O,reject:A},T.object.postMessage({id:k,count:f,size:_,source:S,mode:v,filter:L},[S.buffer])})}function m(f){a.then(function(){var _=f.data;try{var M=new Uint8Array(_.count*_.size);l(r.exports[_.mode],M,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:M},[M.buffer])}catch(v){self.postMessage({id:_.id,count:_.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,_,M,v,L){l(r.exports.meshopt_decodeVertexBuffer,f,_,M,v,r.exports[c[L]])},decodeIndexBuffer:function(f,_,M,v){l(r.exports.meshopt_decodeIndexBuffer,f,_,M,v)},decodeIndexSequence:function(f,_,M,v){l(r.exports.meshopt_decodeIndexSequence,f,_,M,v)},decodeGltfBuffer:function(f,_,M,v,L,T){l(r.exports[u[L]],f,_,M,v,r.exports[c[T]])},decodeGltfBufferAsync:function(f,_,M,v,L){return h.length>0?b(f,_,M,u[v],c[L]):a.then(function(){var T=new Uint8Array(f*_);return l(r.exports[u[v]],T,f,_,M,r.exports[c[L]]),T})}}})();function uu(n){let e=new Map,t=new Map,i=n.clone();return np(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function np(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)np(n.children[i],e.children[i],t)}var sp=new $o;sp.setMeshoptDecoder(tp);var rp=new Map,ap={},ba={},op=(n,e=4)=>new Promise((t,i)=>sp.load(n,t,void 0,s=>e>1?setTimeout(()=>op(n,e-1).then(t,i),900):i(s))),du={hero:["adventurer",1,"h"],rogue:["rogue",1,"h"],ranger:["hooded_adventurer",1,"h"],king:["monarch",1.05,"h"],pirate:["pirate",1,"h"],worker:["worker",.95,"h"],soldier:["soldier",1,"h"],slime:["slime_spiky",.55,"h"],imp:["mushroom_imp",.6,"h"],blob:["blob_wizard",.65,"h"],crab:["crab",.5,"h"],bee:["armored_bee",.6,"h"],dragon:["dragon_whelp",.9,"h"],yeti:["yeti",1.5,"h"],orc:["orc_brute",1.4,"h"],dino:["dino",1.3,"h"],deer:["deer",1,"h"],stag:["stag",1.25,"h"],zombie:["zombie",1,"h"],grunt:["zombie_grunt",.8,"h"],skeleton:["skeleton",1,"h"],ghost:["ghost",.9,"h"],crystal:["crystal",.55,"h"],gem:["gem_pink",.4,"h"],coin:["coin",.4,"h"],meteor:["meteor",.45,"w"],pebble:["rock_small",.35,"w"],boulder:["rock_large",1.1,"w"],spire:["rock_tall",1.3,"w"],ore:["crystal_rock",.8,"h"],stump:["stump",.45,"h"],chest:["chest",.6,"w"],target:["target",.9,"h"],campfire:["campfire",.6,"w"],fence:["fence",.9,"w"],blaster:["blaster_a",.5,"w"],bigblaster:["blaster_h",.7,"w"],blasterC:["blaster_c",.6,"w"],blasterE:["blaster_e",.6,"w"],blasterK:["blaster_k",.7,"w"],oak:["tree_oak",2.2,"h"],pine:["tree_pine",2.4,"h"],tree:["@Tree1",2.4,"h"],tree2:["@Tree2",2.6,"h"],tree3:["@Tree3",2.2,"h"],tree4:["@Tree4",2.4,"h"],bush:["@Bush1",.7,"h"],bush2:["@Bush2",.6,"h"],grass:["@Grass1",.3,"h"],grass2:["@Grass2",.3,"h"],rock:["@Rock1",.7,"h"],rock2:["@Rock2",.6,"h"],rock3:["@Rock3",.8,"h"],crate:["@Crate",.75,"h"],barrel:["@Barrel",.8,"h"],column:["@Column",1.8,"h"],pedestal:["@Pedestal",.6,"h"],torch:["@Torch",1,"h"],spikes:["@Trap_spikes",.92,"f"],trapdoor:["@Trapdoor_open",.95,"f"],coins:["@Coin_Pile",.5,"w"],woodfire:["@Woodfire",.7,"w"],skull:["@Skull",.3,"w"],floor:["@Floor_Modular",1,"f"],stonefloor:["@Floor_SquareLarge",1,"f"],diamondfloor:["@Floor_Diamond",1,"f"],wall:["@Wall_Modular",1,"w"],arch:["@Arch_Round",1.8,"h"],archdoor:["@Arch_Door",1.8,"h"],statue:["@Statue_Stag",1.3,"h"],ruinwall:["@Wall_Broken",1,"w"],cart:["@Cart",1,"w"],log:["@WoodLog",1,"w"],heart:["@Heart",.4,"h"],scroll:["@Scroll",.4,"w"],sword:["@Sword_big",.8,"w"],armor:["@Armor_Metal",.5,"h"],tower:["@Tower",3.2,"h"],windmill:["@Windmill",3.4,"h"],barn:["@SmallBarn",2.4,"h"],silo:["@Silo",3,"h"],dummy:["@Dummy",1.1,"h"],watchtower:["@WatchTowerWRoof",3.4,"h"],coop:["@ChickenCoop",1.4,"h"],cactus:["@Cactus",1.4,"h"],palm:["@BigPalmTree",3,"h"],deadtree:["@DeadTree",2.2,"h"]},Ko=["tree","pine","oak","bush","rock","boulder","crystal","gem","coin","chest","deer","stag","slime","imp","blob","crab","bee","dragon","yeti","orc","dino","zombie","skeleton","ghost","hero","king","worker","crate","barrel","tower","windmill","barn","statue","campfire","cactus","palm","mushroom","stump","target","torch","column","fence"],p_={mushroom:"imp"},xa=n=>p_[n]||n,ip={idle:[/\|Idle$/,/^Idle$/,/Flying_Idle$/,/Skeleton_Idle$/,/Man_Idle$/,/Idle/],walk:[/\|Walk$/,/^Walk$/,/Fast_Flying$/,/Skeleton_Running$/,/Man_Walk$/],run:[/\|Run$/,/^Run$/,/\|Gallop$/,/^Gallop$/,/Fast_Flying$/,/Skeleton_Running$/,/Man_Run$/,/Walk$/],attack:[/Sword_Slash$/,/Man_SwordSlash$/,/Dagger_Attack$/,/\|Attack$/,/\|Punch_Right$/,/\|Punch$/,/^Punch$/,/Bite_Front$/,/Headbutt$/,/Skeleton_Attack$/,/\|Weapon$/],shoot:[/Idle_Shoot$/,/Idle_Gun_Shoot$/,/Gun_Shoot$/,/Run_Gun$/,/Punch/],hit:[/HitRecieve$/,/HitReact$/,/RecieveHit$/,/Idle_HitReact_Left$/,/HitRecieve/],die:[/\|Death$/,/^Death$/,/Skeleton_Death$/,/Man_Death$/,/Death/,/Dea$/],jump:[/Gallop_Jump$/,/Man_RunningJump$/,/\|Jump$/,/^Jump$/,/\|Roll$/,/Man_Jump$/],cheer:[/\|Wave$/,/Man_Clapping$/,/\|Yes$/,/^Yes$/,/\|Dance$/,/Interact$/,/Eating$/],dance:[/\|Dance$/,/\|Yes$/,/Man_Clapping$/,/\|Wave$/],no:[/\|No$/,/HitRe/],spawn:[/Skeleton_Spawn$/,/\|Jump$/]};function m_(n){let e={};for(let t in ip)for(let i of ip[t]){let s=n.find(r=>i.test(r.name));if(s){e[t]=s;break}}return e}var ga={leaf:new on({color:6266938,roughness:.9,flatShading:!0}),bark:new on({color:8016434,roughness:1,flatShading:!0}),rock:new on({color:9277332,roughness:1,flatShading:!0}),grass:new on({color:7124292,roughness:1,flatShading:!0})};async function lp(n,e=null,t=null){let i=e?Object.fromEntries(Object.entries(du).filter(([h])=>e.includes(h))):du,s=new Set(Object.values(i).map(h=>h[0]).filter(h=>h[0]!=="@")),r=t||["dungeon_kit","nature_kit","ruins_kit","items_kit","medieval_kit","desert_kit"],a=[...s,...r],o=0,l=()=>n&&n(++o/(a.length+1)),[c]=await Promise.all([r.includes("desert_kit")?new Promise(h=>new yr().load("assets/models/Desert_Palette.png",h,void 0,()=>h(null))):null]);l(),c&&(c.colorSpace=Mt,c.magFilter=c.minFilter=Vt,c.generateMipmaps=!1);let u=[];await Promise.all(a.map(h=>op(`assets/models/${h}.glb`).then(d=>{if(r.includes(h)){let p=d.scene.children.length===1?d.scene.children[0]:d.scene;for(let g of[...p.children]){if(h==="nature_kit"){let b=[];g.traverse(f=>f.isMesh&&b.push(f));for(let f of b)f.geometry.computeBoundingBox();let m=b.length>1?b.reduce((f,_)=>f.geometry.boundingBox.min.y<=_.geometry.boundingBox.min.y?f:_):null;for(let f of b)f.material=/^Rock/.test(g.name)?ga.rock:/^Grass/.test(g.name)?ga.grass:/^Tree/.test(g.name)&&f===m?ga.bark:ga.leaf}if(h==="desert_kit"&&c){let b=new on({map:c,roughness:.9,flatShading:!0});g.traverse(m=>{m.isMesh&&(m.material=b)})}g.traverse(b=>{b.isMesh&&b.material&&b.material.name==="Texture_Leaves"&&!b.material.map&&(b.material=ga.leaf)}),ap[g.name]=g}}else rp.set(h,d);l()}).catch(d=>{console.warn("model failed",h,d),u.push(h),l()})));for(let h in i)g_(h);return u}function g_(n){let[e,t,i]=du[n],s,r={},a=!1;if(e[0]==="@"){let p=ap[e.slice(1)];if(!p)return;s=p.clone(!0),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1)}else{let p=rp.get(e);if(!p)return;s=uu(p.scene),r=m_(p.animations),p.scene.traverse(g=>{g.isSkinnedMesh&&(a=!0)})}if(s.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0,a&&(p.frustumCulled=!1))}),r.idle){let p=new ua(s);p.clipAction(r.idle).play(),p.update(.01),s.updateMatrixWorld(!0)}let o=new $t().setFromObject(s,!0),l=o.getSize(new I),c=o.getCenter(new I),u=i==="h"?t/(l.y||1):i==="w"?t/(Math.max(l.x,l.z,l.y)||1):t/(Math.max(l.x,l.z)||1),h=new mn;h.add(s),s.position.set(-c.x,-o.min.y,-c.z),h.scale.setScalar(u);let d=new mn;d.add(h),ba[n]={obj:d,clips:r,skinned:a,h:l.y*u,w:Math.max(l.x,l.z)*u}}var cp=n=>ba[xa(n)]||{h:1,w:1},Ar=class{constructor(e){e=xa(e);let t=ba[e]||ba.crate||Object.values(ba)[0];this.kind=e,this.root=t.skinned?uu(t.obj):t.obj.clone(!0),this.h=t.h,this.w=t.w,this.root.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0,t.skinned&&(i.frustumCulled=!1))}),this.clips=t.clips,this.mixer=Object.keys(t.clips).length?new ua(this.root):null,this.cur=null,this.once=0,this.mixer&&this.play("idle")}play(e,t={}){if(!this.mixer)return 0;let i=this.clips[e]||e==="run"&&this.clips.walk||this.clips.idle;if(!i)return 0;let s=this.mixer.clipAction(i);return this.cur===s&&!t.once?i.duration:(s.reset(),s.timeScale=t.speed||1,s.setLoop(t.once?Ch:Rh,1/0),s.clampWhenFinished=!!t.once,s.enabled=!0,s.setEffectiveWeight(1),s.play(),this.cur&&this.cur!==s&&this.cur.crossFadeTo(s,t.fade??.15,!1),this.cur=s,this.curName=e,t.once&&t.then?this.once={t:i.duration/(t.speed||1),then:t.then}:this.once=0,i.duration/(t.speed||1))}update(e){if(this.mixer&&(this.mixer.update(e),this.once&&(this.once.t-=e,this.once.t<=0))){let t=this.once.then;this.once=0,this.play(t)}}glow(e=6737151,t=.6){return this.root.traverse(i=>{i.isMesh&&(i.material=i.material.clone(),i.material.emissive=new ke(e),i.material.emissiveIntensity=t)}),this}tint(e,t=.5){let i=new ke(e);return this.root.traverse(s=>{s.isMesh&&(s.material=s.material.clone(),s.material.color.lerp(i,t))}),this}dispose(){this.mixer&&(this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root)),this.root.removeFromParent()}};var Jo=class{constructor(e){this.host=e,this.renderer=new gr({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Mt,this.renderer.toneMapping=da,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vh,this.canvas=this.renderer.domElement,this.canvas.className="stage",e.appendChild(this.canvas),this.camera=new Pt(45,1,.1,400),this.cam={target:new I,dist:12,yaw:.6,pitch:.9,minD:4,maxD:40,mode:"orbit"},this.camGoal=null,this.things=[],this.updaters=new Set,this.quality={dpr:Math.min(window.devicePixelRatio||1,3),auto:!0,slow:0},this.newScene("meadow"),this.clock=new Vo,this.running=!0,this.visible=!0,this.raycaster=new Ho,this.groundPlane=new Vn(new I(0,1,0),0),this.input=null,this.bindTouch(),new ResizeObserver(()=>this.resize()).observe(e),this.resize();let t=()=>{requestAnimationFrame(t),this.frame()};requestAnimationFrame(t)}newScene(e="meadow"){if(this.scene)for(let l of this.things)l.dispose();this.things=[],this.updaters.clear();let t=fu[e]||fu.meadow;this.theme=e;let i=new br;i.background=new ke(t.sky),i.fog=new Ao(t.sky,t.fog[0],t.fog[1]);let s=new wr(t.skyLight,t.groundLight,t.hemi);i.add(s);let r=new Ji(t.sun,t.sunI);r.position.set(8,14,6),r.castShadow=!0;let a=r.shadow.camera;a.left=a.bottom=-14,a.right=a.top=14,a.near=1,a.far=50,r.shadow.mapSize.set(1536,1536),r.shadow.bias=-4e-4,r.shadow.normalBias=.02,i.add(r),i.add(r.target),this.sun=r;let o=new zt(new Do(160,48),new on({color:t.ground,roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=-.02,o.receiveShadow=!0,i.add(o),this.ground=o,this.scene=i,i}setSky(e){let t=fu[e];return t?(this.scene.background.set(t.sky),this.scene.fog.color.set(t.sky),this.ground.material.color.set(t.ground),this.sun.color.set(t.sun),this.sun.intensity=t.sunI,!0):!1}add(e,t=0,i=0,s={}){let r=new Ar(e);return r.root.position.set(t,s.y||0,i),s.rot!=null&&(r.root.rotation.y=s.rot),s.scale&&r.root.scale.setScalar(s.scale),this.scene.add(r.root),s.static?r.static=!0:this.things.push(r),r}remove(e){let t=this.things.indexOf(e);t>=0&&this.things.splice(t,1),e.dispose()}decorate(e,t,i,s,r,a,o=7,l=0){let c=o,u=()=>(c=c*16807%2147483647)/2147483647;for(let h=0;h<r;h++){let d=u()*Math.PI*2,p=i+u()*(s-i),g=a[u()*a.length|0];this.add(g,e+Math.cos(d)*p,t+Math.sin(d)*p,{y:l,rot:u()*6.28,scale:.8+u()*.5,static:!0})}}frameOn(e,t,i,s={}){this.resize();let r=this.camera.fov*Math.PI/180,a=this.w/this.h,o=i/2/Math.tan(r/2),l=Math.max(o,o/Math.min(1,a))*.9;this.camGoal={target:new I(e,s.y||0,t),dist:Qi.clamp(s.dist||l+1.5,this.cam.minD,this.cam.maxD),yaw:s.yaw??.55,pitch:s.pitch??.92},s.instant&&(Object.assign(this.cam,{dist:this.camGoal.dist,yaw:this.camGoal.yaw,pitch:this.camGoal.pitch}),this.cam.target.copy(this.camGoal.target),this.camGoal=null),this.sun.position.set(e+8,14,t+6),this.sun.target.position.set(e,0,t)}resize(){let e=this.host.getBoundingClientRect();this.w=Math.max(1,e.width),this.h=Math.max(1,e.height),this.renderer.setPixelRatio(this.quality.dpr),this.renderer.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix()}frame(){let e=Math.min(.05,this.clock.getDelta());if(!this.visible||this.w<2)return;if(this.quality.auto){e>.034?this.quality.slow++:this.quality.slow=Math.max(0,this.quality.slow-.5);let s=Math.min(window.devicePixelRatio||1,3),r=Math.min(s,2);this.quality.slow>90&&this.quality.dpr>r&&(this.quality.dpr=Math.max(r,this.quality.dpr-.25),this.quality.slow=0,this.resize())}for(let s of[...this.updaters])try{s(e)}catch(r){console.error(r),this.updaters.delete(s),this.onError&&this.onError(r)}for(let s of this.things)s.update(e);let t=this.cam;if(this.camGoal){let s=this.camGoal,r=1-Math.exp(-e*5);t.target.lerp(s.target,r),t.dist+=(s.dist-t.dist)*r,t.yaw+=(s.yaw-t.yaw)*r,t.pitch+=(s.pitch-t.pitch)*r,Math.abs(s.dist-t.dist)<.01&&t.target.distanceTo(s.target)<.01&&(this.camGoal=null)}let i=Math.cos(t.pitch);this.camera.position.set(t.target.x+Math.sin(t.yaw)*i*t.dist,t.target.y+Math.sin(t.pitch)*t.dist,t.target.z+Math.cos(t.yaw)*i*t.dist),this.camera.lookAt(t.target),this.renderer.render(this.scene,this.camera)}toWorld(e,t){let i=this.canvas.getBoundingClientRect(),s=new Xe((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);this.raycaster.setFromCamera(s,this.camera);let r=new I;return this.raycaster.ray.intersectPlane(this.groundPlane,r)?r:null}pickThing(e,t,i){let s=this.canvas.getBoundingClientRect(),r=new Xe((e-s.left)/s.width*2-1,-((t-s.top)/s.height)*2+1);this.raycaster.setFromCamera(r,this.camera);let a=this.raycaster.intersectObjects(i.map(l=>l.root),!0);if(!a.length)return null;let o=a[0].object;for(;o;){let l=i.find(c=>c.root===o);if(l)return l;o=o.parent}return null}bindTouch(){let e=this.canvas,t=new Map,i=null,s=null,r=o=>({x:o.clientX,y:o.clientY,world:this.toWorld(o.clientX,o.clientY),id:o.pointerId});e.addEventListener("pointerdown",o=>{if(e.setPointerCapture(o.pointerId),t.set(o.pointerId,{x:o.clientX,y:o.clientY}),t.size===2){s=null,this.input&&this.input.cancel&&this.input.cancel();let[l,c]=[...t.values()];i={d:Math.hypot(l.x-c.x,l.y-c.y),ang:Math.atan2(c.y-l.y,c.x-l.x),dist:this.cam.dist,yaw:this.cam.yaw};return}if(this.input){this.input.down&&this.input.down(r(o));return}this.cam.mode==="orbit"&&(s={x:o.clientX,y:o.clientY,t:this.cam.target.clone(),right:o.button===2})}),e.addEventListener("pointermove",o=>{if(!t.has(o.pointerId)){this.input&&this.input.hover&&this.input.hover(r(o));return}if(t.set(o.pointerId,{x:o.clientX,y:o.clientY}),i&&t.size>=2){let[l,c]=[...t.values()],u=Math.hypot(l.x-c.x,l.y-c.y),h=Math.atan2(c.y-l.y,c.x-l.x);if(this.camGoal=null,this.cam.dist=Qi.clamp(i.dist*i.d/Math.max(20,u),this.cam.minD,this.cam.maxD),this.cam.mode==="orbit"){let d=h-i.ang;d=Math.atan2(Math.sin(d),Math.cos(d)),Math.abs(d)>.06&&(this.cam.yaw=i.yaw-(d-Math.sign(d)*.06))}return}if(this.input){this.input.move&&this.input.move(r(o));return}if(s){if(this.camGoal=null,s.right){this.cam.yaw-=o.movementX*.01,this.cam.pitch=Qi.clamp(this.cam.pitch+o.movementY*.01,.35,1.45);return}let l=this.cam.dist/this.h*1.1,c=(o.clientX-s.x)*l,u=(o.clientY-s.y)*l,h=Math.sin(this.cam.yaw),d=Math.cos(this.cam.yaw);this.cam.target.set(s.t.x-c*d-u*h,s.t.y,s.t.z+c*h-u*d)}});let a=o=>{let l=t.has(o.pointerId);if(t.delete(o.pointerId),t.size<2&&(i=null),t.size===0&&(s=null),t.size===1&&l&&!this.input&&this.cam.mode==="orbit"){let[c]=[...t.values()];s={x:c.x,y:c.y,t:this.cam.target.clone()}}l&&this.input&&this.input.up&&t.size===0&&this.input.up(r(o))};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("wheel",o=>{o.preventDefault(),this.camGoal=null,this.cam.dist=Qi.clamp(this.cam.dist*(1+Math.sign(o.deltaY)*.1),this.cam.minD,this.cam.maxD)},{passive:!1})}zoom(e){this.camGoal=null,this.cam.dist=Qi.clamp(this.cam.dist*e,this.cam.minD,this.cam.maxD)}},fu={meadow:{sky:10474741,fog:[30,90],skyLight:14676735,groundLight:4876842,hemi:1.15,sun:16773590,sunI:2.2,ground:6989898},dungeon:{sky:2300979,fog:[18,55],skyLight:11575520,groundLight:4864554,hemi:1.35,sun:16765600,sunI:2.5,ground:2893344},desert:{sky:15914658,fog:[30,95],skyLight:16774109,groundLight:9071162,hemi:1.1,sun:16769712,sunI:2.4,ground:14203e3},night:{sky:1582151,fog:[26,80],skyLight:10137840,groundLight:2767402,hemi:1.2,sun:13293311,sunI:2,ground:3428410},sunset:{sky:15964779,fog:[28,90],skyLight:16765104,groundLight:5913130,hemi:1,sun:16756858,sunI:2.1,ground:8030794},snow:{sky:13624306,fog:[26,85],skyLight:16777215,groundLight:9085112,hemi:1.2,sun:16774890,sunI:2,ground:15266038},arcade:{sky:2234426,fog:[30,90],skyLight:11575551,groundLight:3153984,hemi:1,sun:16773344,sunI:2,ground:3814226}};var b_=[509,0,227,0,150,4,294,9,1368,2,2,1,6,3,41,2,5,0,166,1,574,3,9,9,7,9,32,4,318,1,31,4,33,15,71,10,50,3,123,2,54,14,32,10,3,1,11,3,46,10,8,0,46,9,7,2,37,13,2,9,6,1,45,0,13,2,49,13,9,3,2,11,83,11,7,0,3,0,158,11,6,9,7,3,56,1,2,6,3,1,3,2,10,0,11,1,3,6,4,4,68,8,2,0,3,0,2,3,2,4,2,0,15,1,83,17,10,9,5,0,82,19,13,9,214,6,3,8,28,1,83,16,16,9,82,12,9,9,7,19,58,14,5,9,243,14,166,9,71,5,2,1,3,3,2,0,2,1,13,9,120,6,3,6,4,0,29,9,41,6,2,3,9,0,10,10,47,15,199,7,137,9,54,7,2,7,17,9,57,21,2,13,123,5,4,0,2,1,2,6,2,0,9,9,49,4,2,1,2,4,9,9,55,9,7,0,259,3,10,1,2,0,49,6,4,4,14,10,5350,0,7,14,11465,27,2343,9,87,9,39,4,60,6,26,9,535,9,470,0,2,54,8,3,82,0,12,1,19628,1,4178,9,519,45,3,22,481,1,61,4,4,5,9,7,3,6,31,3,149,2,12,2,9,1,3,0,33,1,1357,49,513,54,5,49,9,0,15,0,23,4,2,14,1361,6,2,16,3,6,2,1,2,4,101,0,161,6,10,9,357,0,62,13,499,13,245,1,2,9,233,0,3,0,8,1,6,0,475,6,110,6,6,9,4759,9,787719,239],gp=[0,11,2,25,2,18,2,1,2,14,3,13,35,122,70,52,268,28,4,48,48,31,14,29,6,37,11,29,3,35,5,7,2,4,43,157,19,35,5,35,5,39,9,51,13,10,2,14,2,6,2,1,2,10,2,14,2,6,2,1,4,51,13,310,10,21,11,7,25,5,2,41,2,13,65,5,3,0,2,43,2,1,4,0,3,22,11,22,10,30,66,18,2,1,11,21,11,25,7,25,39,55,7,1,65,0,16,3,2,2,2,28,43,28,4,28,36,7,2,27,28,53,11,21,11,18,14,17,111,72,56,50,14,50,14,35,39,27,10,22,251,41,7,1,17,5,18,21,18,28,11,0,9,21,43,17,47,20,28,22,13,52,58,1,3,0,14,44,33,24,27,35,30,0,3,0,9,34,4,0,13,47,15,3,22,0,2,0,36,17,2,24,20,1,64,6,2,0,2,3,2,14,2,9,8,46,39,7,3,1,3,21,2,6,2,1,2,4,4,0,19,0,13,4,31,9,2,0,3,0,2,37,2,0,26,0,2,0,45,52,19,3,21,2,31,47,21,1,2,0,185,46,42,3,37,47,21,0,60,42,14,0,72,26,38,6,186,43,117,63,32,7,3,0,3,7,2,1,2,23,16,0,2,0,95,7,3,38,17,0,2,0,29,0,11,39,8,0,22,0,12,45,20,0,19,72,18,0,182,32,32,8,2,36,18,0,50,29,113,6,2,1,2,37,22,0,26,5,2,1,2,31,15,0,24,43,22,0,239,18,16,0,2,12,2,33,125,0,80,921,103,111,6,206,13,310,2314,96,16,1071,18,5,26,3994,6,582,6842,29,1763,568,8,30,18,78,18,29,19,47,17,3,32,20,6,18,433,44,212,63,33,24,3,24,45,74,6,0,67,12,65,1,2,0,15,4,10,7386,37,33,96,114,14,913,15,50,7710,3,2,6,2,1,2,296,10,0,30,2,3,0,15,4,8,395,2309,106,6,12,4,8,8,9,5991,84,2,70,2,1,3,0,3,1,3,3,2,11,2,0,2,6,2,64,2,3,3,7,2,6,2,27,2,3,2,4,2,0,4,6,2,340,2,24,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,7,1845,129,15,6,55,50,49,61,147,44,11,6,17,0,322,29,19,43,485,27,229,29,3,0,208,30,2,2,2,1,2,6,3,4,10,1,225,6,2,3,2,1,2,14,2,196,60,67,8,0,1205,3,2,26,2,1,2,0,3,0,2,9,2,3,2,0,2,0,7,0,5,0,2,0,2,0,2,2,2,1,2,0,3,0,2,0,2,0,2,0,2,0,2,1,2,0,3,3,2,6,2,3,2,3,2,0,2,9,2,16,6,2,2,4,2,16,4421,42719,33,4382,2,5773,3,7472,16,621,2467,541,1507,4938,6,8489,39815,11327],x_="\u200C\u200D\xB7\u0300-\u036F\u0387\u0483-\u0487\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u0610-\u061A\u064B-\u0669\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07C0-\u07C9\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0966-\u096F\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09E6-\u09EF\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A66-\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AE6-\u0AEF\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B62\u0B63\u0B66-\u0B6F\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0BE6-\u0BEF\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CE6-\u0CEF\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D66-\u0D6F\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0E50-\u0E59\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0ED0-\u0ED9\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1040-\u1049\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109D\u135D-\u135F\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u18A9\u1920-\u192B\u1930-\u193B\u1946-\u194F\u19D0-\u19DA\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B04\u1B34-\u1B44\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BF3\u1C24-\u1C37\u1C40-\u1C49\u1C50-\u1C59\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u203F\u2040\u2054\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\u30FB\uA620-\uA629\uA66F\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F1\uA8FF-\uA909\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9D0-\uA9D9\uA9E5\uA9F0-\uA9F9\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA50-\uAA59\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uABF0-\uABF9\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFF10-\uFF19\uFF3F\uFF65",bp="\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC",pu={3:"abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",5:"class enum extends super const export import",6:"enum",strict:"implements interface let package private protected public static yield",strictBind:"eval arguments"},mu="break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this",v_={5:mu,"5module":mu+" export import",6:mu+" const class extends export import super"},xp=/^in(stanceof)?$/,y_=new RegExp("["+bp+"]"),__=new RegExp("["+bp+x_+"]");function bu(n,e){for(var t=65536,i=0;i<e.length;i+=2){if(t+=e[i],t>n)return!1;if(t+=e[i+1],t>=n)return!0}return!1}function ni(n,e){return n<65?n===36:n<91?!0:n<97?n===95:n<123?!0:n<=65535?n>=170&&y_.test(String.fromCharCode(n)):e===!1?!1:bu(n,gp)}function Ti(n,e){return n<48?n===36:n<58?!0:n<65?!1:n<91?!0:n<97?n===95:n<123?!0:n<=65535?n>=170&&__.test(String.fromCharCode(n)):e===!1?!1:bu(n,gp)||bu(n,b_)}var at=function(e,t){t===void 0&&(t={}),this.label=e,this.keyword=t.keyword,this.beforeExpr=!!t.beforeExpr,this.startsExpr=!!t.startsExpr,this.isLoop=!!t.isLoop,this.isAssign=!!t.isAssign,this.prefix=!!t.prefix,this.postfix=!!t.postfix,this.binop=t.binop||null,this.updateContext=null};function Rn(n,e){return new at(n,{beforeExpr:!0,binop:e})}var kn={beforeExpr:!0},ln={startsExpr:!0},nl={};function Qe(n,e){return e===void 0&&(e={}),e.keyword=n,nl[n]=new at(n,e)}var x={num:new at("num",ln),regexp:new at("regexp",ln),string:new at("string",ln),name:new at("name",ln),privateId:new at("privateId",ln),eof:new at("eof"),bracketL:new at("[",{beforeExpr:!0,startsExpr:!0}),bracketR:new at("]"),braceL:new at("{",{beforeExpr:!0,startsExpr:!0}),braceR:new at("}"),parenL:new at("(",{beforeExpr:!0,startsExpr:!0}),parenR:new at(")"),comma:new at(",",kn),semi:new at(";",kn),colon:new at(":",kn),dot:new at("."),question:new at("?",kn),questionDot:new at("?."),arrow:new at("=>",kn),template:new at("template"),invalidTemplate:new at("invalidTemplate"),ellipsis:new at("...",kn),backQuote:new at("`",ln),dollarBraceL:new at("${",{beforeExpr:!0,startsExpr:!0}),eq:new at("=",{beforeExpr:!0,isAssign:!0}),assign:new at("_=",{beforeExpr:!0,isAssign:!0}),incDec:new at("++/--",{prefix:!0,postfix:!0,startsExpr:!0}),prefix:new at("!/~",{beforeExpr:!0,prefix:!0,startsExpr:!0}),logicalOR:Rn("||",1),logicalAND:Rn("&&",2),bitwiseOR:Rn("|",3),bitwiseXOR:Rn("^",4),bitwiseAND:Rn("&",5),equality:Rn("==/!=/===/!==",6),relational:Rn("</>/<=/>=",7),bitShift:Rn("<</>>/>>>",8),plusMin:new at("+/-",{beforeExpr:!0,binop:9,prefix:!0,startsExpr:!0}),modulo:Rn("%",10),star:Rn("*",10),slash:Rn("/",10),starstar:new at("**",{beforeExpr:!0}),coalesce:Rn("??",1),_break:Qe("break"),_case:Qe("case",kn),_catch:Qe("catch"),_continue:Qe("continue"),_debugger:Qe("debugger"),_default:Qe("default",kn),_do:Qe("do",{isLoop:!0,beforeExpr:!0}),_else:Qe("else",kn),_finally:Qe("finally"),_for:Qe("for",{isLoop:!0}),_function:Qe("function",ln),_if:Qe("if"),_return:Qe("return",kn),_switch:Qe("switch"),_throw:Qe("throw",kn),_try:Qe("try"),_var:Qe("var"),_const:Qe("const"),_while:Qe("while",{isLoop:!0}),_with:Qe("with"),_new:Qe("new",{beforeExpr:!0,startsExpr:!0}),_this:Qe("this",ln),_super:Qe("super",ln),_class:Qe("class",ln),_extends:Qe("extends",kn),_export:Qe("export"),_import:Qe("import",ln),_null:Qe("null",ln),_true:Qe("true",ln),_false:Qe("false",ln),_in:Qe("in",{beforeExpr:!0,binop:7}),_instanceof:Qe("instanceof",{beforeExpr:!0,binop:7}),_typeof:Qe("typeof",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_void:Qe("void",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_delete:Qe("delete",{beforeExpr:!0,prefix:!0,startsExpr:!0})},hp=typeof Map=="function"?new Map(Object.entries(nl)):null,w_=hp?function(n){return hp.get(n)}:function(n){return nl[n]},cn=/\r\n?|\n|\u2028|\u2029/,S_=new RegExp(cn.source,"g");function Er(n){return n===10||n===13||n===8232||n===8233}function vp(n,e,t){t===void 0&&(t=n.length);for(var i=e;i<t;i++){var s=n.charCodeAt(i);if(Er(s))return i<t-1&&s===13&&n.charCodeAt(i+1)===10?i+2:i+1}return-1}var yp=/[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/,M_=/(?:[\n\r\u2028\u2029]\s*(:?-->.*)?|\s|\/\/.*|<!--.*|\/\*[^]*?\*\/)*/g,A_=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;function _a(n){return n?A_:M_}var _p=Object.prototype,E_=_p.hasOwnProperty,T_=_p.toString,Tr=Object.hasOwn||(function(n,e){return E_.call(n,e)}),up=Array.isArray||(function(n){return T_.call(n)==="[object Array]"}),dp=Object.create(null);function ts(n){return dp[n]||(dp[n]=new RegExp("^(?:"+n.replace(/ /g,"|")+")$"))}function Ci(n){return n<=65535?String.fromCharCode(n):(n-=65536,String.fromCharCode((n>>10)+55296,(n&1023)+56320))}var C_=/(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/,ya=function(e,t){this.line=e,this.column=t};ya.prototype.offset=function(e){return new ya(this.line,this.column+e)};var il=function(e,t,i){this.start=t,this.end=i,e.sourceFile!==null&&(this.source=e.sourceFile)};function wp(n,e){for(var t=1,i=0;;){var s=vp(n,i,e);if(s<0)return new ya(t,e-i);++t,i=s}}var xu={ecmaVersion:null,sourceType:"script",strict:!1,onInsertedSemicolon:null,onTrailingComma:null,allowReserved:null,allowReturnOutsideFunction:!1,allowImportExportEverywhere:!1,allowAwaitOutsideFunction:null,allowSuperOutsideMethod:null,allowHashBang:!1,checkPrivateFields:!0,locations:!1,startLocation:null,onToken:null,onComment:null,ranges:!1,program:null,sourceFile:null,directSourceFile:null,preserveParens:!1},fp=!1;function R_(n){var e={};for(var t in xu)e[t]=n&&Tr(n,t)?n[t]:xu[t];if(e.ecmaVersion==="latest"?e.ecmaVersion=1e8:e.ecmaVersion==null?(!fp&&typeof console=="object"&&console.warn&&(fp=!0,console.warn(`Since Acorn 8.0.0, options.ecmaVersion is required.
Defaulting to 2020, but this will stop working in the future.`)),e.ecmaVersion=11):e.ecmaVersion>=2015&&(e.ecmaVersion-=2009),e.allowReserved==null&&(e.allowReserved=e.ecmaVersion<5),(!n||n.allowHashBang==null)&&(e.allowHashBang=e.ecmaVersion>=14),up(e.onToken)){var i=e.onToken;e.onToken=function(s){return i.push(s)}}if(up(e.onComment)&&(e.onComment=k_(e,e.onComment)),e.sourceType==="commonjs"&&e.allowAwaitOutsideFunction)throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs");return e}function k_(n,e){return function(t,i,s,r,a,o){var l={type:t?"Block":"Line",value:i,start:s,end:r};n.locations&&(l.loc=new il(this,a,o)),n.ranges&&(l.range=[s,r]),e.push(l)}}var Es=1,Ts=2,wu=4,Sp=8,Su=16,Mp=32,sl=64,Ap=128,Cs=256,wa=512,Ep=1024,rl=Es|Ts|Cs;function Mu(n,e){return Ts|(n?wu:0)|(e?Sp:0)}var Qo=0,Au=1,ki=2,Tp=3,Cp=4,Rp=5,Ut=function(e,t,i){this.options=e=R_(e),this.sourceFile=e.sourceFile,this.keywords=ts(v_[e.ecmaVersion>=6?6:e.sourceType==="module"?"5module":5]);var s="";e.allowReserved!==!0&&(s=pu[e.ecmaVersion>=6?6:e.ecmaVersion===5?5:3],e.sourceType==="module"&&(s+=" await")),this.reservedWords=ts(s);var r=(s?s+" ":"")+pu.strict;this.reservedWordsStrict=ts(r),this.reservedWordsStrictBind=ts(r+" "+pu.strictBind),this.input=String(t),this.containsEsc=!1,this.pos=i||0,this.curLine=1,e.startLocation?(this.lineStart=this.pos-e.startLocation.column,this.curLine=e.startLocation.line):i?(this.lineStart=this.input.lastIndexOf(`
`,i-1)+1,this.options.locations&&(this.curLine=this.input.slice(0,this.lineStart).split(cn).length)):this.lineStart=0,this.type=x.eof,this.value=null,this.start=this.end=this.pos,this.startLoc=this.endLoc=this.curPosition(),this.lastTokEndLoc=this.lastTokStartLoc=null,this.lastTokStart=this.lastTokEnd=this.pos,this.context=this.initialContext(),this.exprAllowed=!0,this.inModule=e.sourceType==="module",this.strict=this.inModule||e.strict===!0||this.strictDirective(this.pos),this.potentialArrowAt=-1,this.potentialArrowInForAwait=!1,this.statementStart=-1,this.yieldPos=this.awaitPos=this.awaitIdentPos=0,this.labels=[],this.undefinedExports=Object.create(null),this.pos===0&&e.allowHashBang&&this.input.slice(0,2)==="#!"&&this.skipLineComment(2),this.scopeStack=[],this.enterScope(this.options.sourceType==="commonjs"?Ts:Es),this.regexpState=null,this.privateNameStack=[]},Pn={inFunction:{configurable:!0},inGenerator:{configurable:!0},inAsync:{configurable:!0},canAwait:{configurable:!0},allowReturn:{configurable:!0},allowSuper:{configurable:!0},allowDirectSuper:{configurable:!0},treatFunctionsAsVar:{configurable:!0},allowNewDotTarget:{configurable:!0},allowUsing:{configurable:!0},inClassStaticBlock:{configurable:!0}};Ut.prototype.parse=function(){var e=this,t=this.options.program||this.startNode();return this.nextToken(),this.catchStackOverflow(function(){return e.parseTopLevel(t)})};Pn.inFunction.get=function(){return(this.currentVarScope().flags&Ts)>0};Pn.inGenerator.get=function(){return(this.currentVarScope().flags&Sp)>0};Pn.inAsync.get=function(){return(this.currentVarScope().flags&wu)>0};Pn.canAwait.get=function(){for(var n=this.scopeStack.length-1;n>=0;n--){var e=this.scopeStack[n],t=e.flags;if(t&(Cs|wa))return!1;if(t&Ts)return(t&wu)>0}return this.inModule&&this.options.ecmaVersion>=13||this.options.allowAwaitOutsideFunction};Pn.allowReturn.get=function(){return!!(this.inFunction||this.options.allowReturnOutsideFunction&&this.currentVarScope().flags&Es)};Pn.allowSuper.get=function(){var n=this.currentThisScope(),e=n.flags;return(e&sl)>0||this.options.allowSuperOutsideMethod};Pn.allowDirectSuper.get=function(){return(this.currentThisScope().flags&Ap)>0};Pn.treatFunctionsAsVar.get=function(){return this.treatFunctionsAsVarInScope(this.currentScope())};Pn.allowNewDotTarget.get=function(){for(var n=this.scopeStack.length-1;n>=0;n--){var e=this.scopeStack[n],t=e.flags;if(t&(Cs|wa)||t&Ts&&!(t&Su))return!0}return!1};Pn.allowUsing.get=function(){var n=this.currentScope(),e=n.flags;return!(e&Ep||!this.inModule&&e&Es)};Pn.inClassStaticBlock.get=function(){return(this.currentVarScope().flags&Cs)>0};Ut.extend=function(){for(var e=[],t=arguments.length;t--;)e[t]=arguments[t];for(var i=this,s=0;s<e.length;s++)i=e[s](i);return i};Ut.parse=function(e,t){return new this(t,e).parse()};Ut.parseExpressionAt=function(e,t,i){var s=new this(i,e,t);return s.nextToken(),s.parseExpression()};Ut.tokenizer=function(e,t){return new this(t,e)};Object.defineProperties(Ut.prototype,Pn);var Kt=Ut.prototype,I_=/^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;Kt.strictDirective=function(n){if(this.options.ecmaVersion<5)return!1;for(var e=_a(this.inModule);;){e.lastIndex=n,n+=e.exec(this.input)[0].length;var t=I_.exec(this.input.slice(n));if(!t)return!1;if((t[1]||t[2])==="use strict"){e.lastIndex=n+t[0].length;var i=e.exec(this.input),s=i.index+i[0].length,r=this.input.charAt(s);return s===this.input.length||r===";"||r==="}"||cn.test(i[0])&&!(/[(`.[/*%<>=,?^&]/.test(r)||(r==="+"||r==="-")&&this.input.charAt(s+1)!==r||r==="!"&&this.input.charAt(s+1)==="="||r==="i"&&P_(this,s))}n+=t[0].length,e.lastIndex=n,n+=e.exec(this.input)[0].length,this.input[n]===";"&&n++}};function P_(n,e){for(var t=e+1,i=Math.min(n.input.length,e+11);t<i;){var s=n.fullCharCodeAt(t);if(!Ti(s,!0))break;t+=s<=65535?1:2}return n.input.charCodeAt(t)===92?!1:t===e+2&&n.input.slice(e,t)==="in"||t===e+10&&n.input.slice(e,t)==="instanceof"}Kt.eat=function(n){return this.type===n?(this.next(),!0):!1};Kt.isContextual=function(n){return this.type===x.name&&this.value===n&&!this.containsEsc};Kt.eatContextual=function(n){return this.isContextual(n)?(this.next(),!0):!1};Kt.catchStackOverflow=function(n){try{return n()}catch(e){if(e instanceof Error&&(/\bstack\b.*\b(exceeded|overflow)\b/i.test(e.message)||/\btoo much recursion\b/i.test(e.message)))this.raise(this.start,"Not enough stack space to parse input");else throw e}};Kt.expectContextual=function(n){this.eatContextual(n)||this.unexpected()};Kt.canInsertSemicolon=function(){return this.type===x.eof||this.type===x.braceR||cn.test(this.input.slice(this.lastTokEnd,this.start))};Kt.insertSemicolon=function(){if(this.canInsertSemicolon())return this.options.onInsertedSemicolon&&this.options.onInsertedSemicolon(this.lastTokEnd,this.lastTokEndLoc),!0};Kt.semicolon=function(){!this.eat(x.semi)&&!this.insertSemicolon()&&this.unexpected()};Kt.afterTrailingComma=function(n,e){if(this.type===n)return this.options.onTrailingComma&&this.options.onTrailingComma(this.lastTokStart,this.lastTokStartLoc),e||this.next(),!0};Kt.expect=function(n){this.eat(n)||this.unexpected()};Kt.unexpected=function(n){this.raise(n??this.start,"Unexpected token")};var al=function(){this.shorthandAssign=this.trailingComma=this.parenthesizedAssign=this.parenthesizedBind=this.doubleProto=-1};Kt.checkPatternErrors=function(n,e){if(n){n.trailingComma>-1&&this.raiseRecoverable(n.trailingComma,"Comma is not permitted after the rest element");var t=e?n.parenthesizedAssign:n.parenthesizedBind;t>-1&&this.raiseRecoverable(t,e?"Assigning to rvalue":"Parenthesized pattern")}};Kt.checkExpressionErrors=function(n,e){if(!n)return!1;var t=n.shorthandAssign,i=n.doubleProto;if(!e)return t>=0||i>=0;t>=0&&this.raise(t,"Shorthand property assignments are valid only in destructuring patterns"),i>=0&&this.raiseRecoverable(i,"Redefinition of __proto__ property")};Kt.checkYieldAwaitInDefaultParams=function(){this.yieldPos&&(!this.awaitPos||this.yieldPos<this.awaitPos)&&this.raise(this.yieldPos,"Yield expression cannot be a default value"),this.awaitPos&&this.raise(this.awaitPos,"Await expression cannot be a default value")};Kt.isSimpleAssignTarget=function(n){return n.type==="ParenthesizedExpression"?this.isSimpleAssignTarget(n.expression):n.type==="Identifier"||n.type==="MemberExpression"};var we=Ut.prototype;we.parseTopLevel=function(n){var e=Object.create(null);for(n.body||(n.body=[]);this.type!==x.eof;){var t=this.parseStatement(null,!0,e);n.body.push(t)}if(this.inModule)for(var i=0,s=Object.keys(this.undefinedExports);i<s.length;i+=1){var r=s[i];this.raiseRecoverable(this.undefinedExports[r].start,"Export '"+r+"' is not defined")}return this.adaptDirectivePrologue(n.body),this.next(),n.sourceType=this.options.sourceType==="commonjs"?"script":this.options.sourceType,this.finishNode(n,"Program")};var Eu={kind:"loop"},L_={kind:"switch"};we.isLet=function(n){if(this.options.ecmaVersion<6||!this.isContextual("let"))return!1;var e=_a(this.inModule);e.lastIndex=this.pos;var t=e.exec(this.input),i=this.pos+t[0].length,s=this.fullCharCodeAt(i);if(s===91||s===92)return!0;if(n)return!1;if(s===123)return!0;if(ni(s)){var r=i;do i+=s<=65535?1:2;while(Ti(s=this.fullCharCodeAt(i)));if(s===92)return!0;var a=this.input.slice(r,i);if(!xp.test(a))return!0}return!1};we.isAsyncFunction=function(){if(this.options.ecmaVersion<8||!this.isContextual("async"))return!1;var n=_a(this.inModule);n.lastIndex=this.pos;var e=n.exec(this.input),t=this.pos+e[0].length,i;return!cn.test(this.input.slice(this.pos,t))&&this.input.slice(t,t+8)==="function"&&(t+8===this.input.length||!(Ti(i=this.fullCharCodeAt(t+8))||i===92))};we.isUsingKeyword=function(n,e){if(this.options.ecmaVersion<17||!this.isContextual(n?"await":"using"))return!1;var t=_a(this.inModule);t.lastIndex=this.pos;var i=t.exec(this.input),s=this.pos+i[0].length;if(cn.test(this.input.slice(this.pos,s)))return!1;if(n){var r=s+5,a;if(this.input.slice(s,r)!=="using"||r===this.input.length||Ti(a=this.fullCharCodeAt(r))||a===92)return!1;t.lastIndex=r;var o=t.exec(this.input);if(s=r+o[0].length,o&&cn.test(this.input.slice(r,s)))return!1}var l=this.fullCharCodeAt(s);if(!ni(l)&&l!==92)return!1;var c=s;do s+=l<=65535?1:2;while(Ti(l=this.fullCharCodeAt(s)));if(l===92)return!0;var u=this.input.slice(c,s);if(xp.test(u))return!1;if(e&&!n&&u==="of"){t.lastIndex=s;var h=t.exec(this.input);if(s=s+h[0].length,this.input.charCodeAt(s)!==61||(l=this.input.charCodeAt(s+1))===61||l===62)return!1}return!0};we.isAwaitUsing=function(n){return this.isUsingKeyword(!0,n)};we.isUsing=function(n){return this.isUsingKeyword(!1,n)};we.parseStatement=function(n,e,t){var i=this.type,s=this.startNode(),r;switch(this.statementStart=this.start,this.isLet(n)&&(i=x._var,r="let"),i){case x._break:case x._continue:return this.parseBreakContinueStatement(s,i.keyword);case x._debugger:return this.parseDebuggerStatement(s);case x._do:return this.parseDoStatement(s);case x._for:return this.parseForStatement(s);case x._function:return n&&(this.strict||n!=="if"&&n!=="label")&&this.options.ecmaVersion>=6&&this.unexpected(),this.parseFunctionStatement(s,!1,!n);case x._class:return n&&this.unexpected(),this.parseClass(s,!0);case x._if:return this.parseIfStatement(s);case x._return:return this.parseReturnStatement(s);case x._switch:return this.parseSwitchStatement(s);case x._throw:return this.parseThrowStatement(s);case x._try:return this.parseTryStatement(s);case x._const:case x._var:return r=r||this.value,n&&r!=="var"&&this.unexpected(),this.parseVarStatement(s,r);case x._while:return this.parseWhileStatement(s);case x._with:return this.parseWithStatement(s);case x.braceL:return this.parseBlock(!0,s);case x.semi:return this.parseEmptyStatement(s);case x._export:case x._import:if(this.options.ecmaVersion>10&&i===x._import){var a=_a(this.inModule);a.lastIndex=this.pos;var o=a.exec(this.input),l=this.pos+o[0].length,c=this.input.charCodeAt(l);if(c===40||c===46)return this.parseExpressionStatement(s,this.parseExpression())}return this.options.allowImportExportEverywhere||(e||this.raise(this.start,"'import' and 'export' may only appear at the top level"),this.inModule||this.raise(this.start,"'import' and 'export' may appear only with 'sourceType: module'")),i===x._import?this.parseImport(s):this.parseExport(s,t);default:if(this.isAsyncFunction())return n&&this.unexpected(),this.next(),this.parseFunctionStatement(s,!0,!n);var u=this.isAwaitUsing(!1)?"await using":this.isUsing(!1)?"using":null;if(u)return this.allowUsing||this.raise(this.start,"Using declaration cannot appear in the top level when source type is `script` or in the bare case statement"),n&&this.raise(this.start,"Using declaration is not allowed in single-statement positions"),u==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.next(),this.parseVar(s,!1,u),this.semicolon(),this.finishNode(s,"VariableDeclaration");var h=this.value,d=this.parseExpression();return i===x.name&&d.type==="Identifier"&&this.eat(x.colon)?this.parseLabeledStatement(s,h,d,n):this.parseExpressionStatement(s,d)}};we.parseBreakContinueStatement=function(n,e){var t=e==="break";this.next(),this.eat(x.semi)||this.insertSemicolon()?n.label=null:this.type!==x.name?this.unexpected():(n.label=this.parseIdent(!0),this.semicolon());for(var i=0;i<this.labels.length;++i){var s=this.labels[i];if((n.label==null||s.name===n.label.name)&&(s.kind!=null&&(t||s.kind==="loop")||n.label&&t))break}return i===this.labels.length&&this.raise(n.start,"Unsyntactic "+e),this.finishNode(n,t?"BreakStatement":"ContinueStatement")};we.parseDebuggerStatement=function(n){return this.next(),this.semicolon(),this.finishNode(n,"DebuggerStatement")};we.parseDoStatement=function(n){return this.next(),this.labels.push(Eu),n.body=this.parseStatement("do"),this.labels.pop(),this.expect(x._while),n.test=this.parseParenExpression(),this.options.ecmaVersion>=6?this.eat(x.semi):this.semicolon(),this.finishNode(n,"DoWhileStatement")};we.parseForStatement=function(n){this.next();var e=this.options.ecmaVersion>=9&&this.canAwait&&this.eatContextual("await")?this.lastTokStart:-1;if(this.labels.push(Eu),this.enterScope(0),this.expect(x.parenL),this.type===x.semi)return e>-1&&this.unexpected(e),this.parseFor(n,null);var t=this.isLet();if(this.type===x._var||this.type===x._const||t){var i=this.startNode(),s=t?"let":this.value;return this.next(),this.parseVar(i,!0,s),this.finishNode(i,"VariableDeclaration"),this.parseForAfterInit(n,i,e)}var r=this.isContextual("let"),a=!1,o=this.isUsing(!0)?"using":this.isAwaitUsing(!0)?"await using":null;if(o){var l=this.startNode();return this.next(),o==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.parseVar(l,!0,o),this.finishNode(l,"VariableDeclaration"),this.parseForAfterInit(n,l,e)}var c=this.containsEsc,u=new al,h=this.start,d=e>-1?this.parseExprSubscripts(u,"await"):this.parseExpression(!0,u);return this.type===x._in||(a=this.options.ecmaVersion>=6&&this.isContextual("of"))?(e>-1?(this.type===x._in&&this.unexpected(e),n.await=!0):a&&this.options.ecmaVersion>=8&&(d.start===h&&!c&&d.type==="Identifier"&&d.name==="async"?this.unexpected():this.options.ecmaVersion>=9&&(n.await=!1)),r&&a&&this.raise(d.start,"The left-hand side of a for-of loop may not start with 'let'."),this.toAssignable(d,!1,u),this.checkLValPattern(d),this.parseForIn(n,d)):(this.checkExpressionErrors(u,!0),e>-1&&this.unexpected(e),this.parseFor(n,d))};we.parseForAfterInit=function(n,e,t){return(this.type===x._in||this.options.ecmaVersion>=6&&this.isContextual("of"))&&e.declarations.length===1?(this.type===x._in?((e.kind==="using"||e.kind==="await using")&&!e.declarations[0].init&&this.raise(this.start,"Using declaration is not allowed in for-in loops"),this.options.ecmaVersion>=9&&t>-1&&this.unexpected(t)):this.options.ecmaVersion>=9&&(n.await=t>-1),this.parseForIn(n,e)):(t>-1&&this.unexpected(t),this.parseFor(n,e))};we.parseFunctionStatement=function(n,e,t){return this.next(),this.parseFunction(n,va|(t?0:vu),!1,e)};we.parseIfStatement=function(n){return this.next(),n.test=this.parseParenExpression(),n.consequent=this.parseStatement("if"),n.alternate=this.eat(x._else)?this.parseStatement("if"):null,this.finishNode(n,"IfStatement")};we.parseReturnStatement=function(n){return this.allowReturn||this.raise(this.start,"'return' outside of function"),this.next(),this.eat(x.semi)||this.insertSemicolon()?n.argument=null:(n.argument=this.parseExpression(),this.semicolon()),this.finishNode(n,"ReturnStatement")};we.parseSwitchStatement=function(n){this.next(),n.discriminant=this.parseParenExpression(),n.cases=[],this.expect(x.braceL),this.labels.push(L_),this.enterScope(Ep);for(var e,t=!1;this.type!==x.braceR;)if(this.type===x._case||this.type===x._default){var i=this.type===x._case;e&&this.finishNode(e,"SwitchCase"),n.cases.push(e=this.startNode()),e.consequent=[],this.next(),i?e.test=this.parseExpression():(t&&this.raiseRecoverable(this.lastTokStart,"Multiple default clauses"),t=!0,e.test=null),this.expect(x.colon)}else e||this.unexpected(),e.consequent.push(this.parseStatement(null));return this.exitScope(),e&&this.finishNode(e,"SwitchCase"),this.next(),this.labels.pop(),this.finishNode(n,"SwitchStatement")};we.parseThrowStatement=function(n){return this.next(),cn.test(this.input.slice(this.lastTokEnd,this.start))&&this.raise(this.lastTokEnd,"Illegal newline after throw"),n.argument=this.parseExpression(),this.semicolon(),this.finishNode(n,"ThrowStatement")};var N_=[];we.parseCatchClauseParam=function(){var n=this.parseBindingAtom(),e=n.type==="Identifier";return this.enterScope(e?Mp:0),this.checkLValPattern(n,e?Cp:ki),this.expect(x.parenR),n};we.parseTryStatement=function(n){if(this.next(),n.block=this.parseBlock(),n.handler=null,this.type===x._catch){var e=this.startNode();this.next(),this.eat(x.parenL)?e.param=this.parseCatchClauseParam():(this.options.ecmaVersion<10&&this.unexpected(),e.param=null,this.enterScope(0)),e.body=this.parseBlock(!1),this.exitScope(),n.handler=this.finishNode(e,"CatchClause")}return n.finalizer=this.eat(x._finally)?this.parseBlock():null,!n.handler&&!n.finalizer&&this.raise(n.start,"Missing catch or finally clause"),this.finishNode(n,"TryStatement")};we.parseVarStatement=function(n,e,t){return this.next(),this.parseVar(n,!1,e,t),this.semicolon(),this.finishNode(n,"VariableDeclaration")};we.parseWhileStatement=function(n){return this.next(),n.test=this.parseParenExpression(),this.labels.push(Eu),n.body=this.parseStatement("while"),this.labels.pop(),this.finishNode(n,"WhileStatement")};we.parseWithStatement=function(n){return this.strict&&this.raise(this.start,"'with' in strict mode"),this.next(),n.object=this.parseParenExpression(),n.body=this.parseStatement("with"),this.finishNode(n,"WithStatement")};we.parseEmptyStatement=function(n){return this.next(),this.finishNode(n,"EmptyStatement")};we.parseLabeledStatement=function(n,e,t,i){for(var s=0,r=this.labels;s<r.length;s+=1){var a=r[s];a.name===e&&this.raise(t.start,"Label '"+e+"' is already declared")}for(var o=this.type.isLoop?"loop":this.type===x._switch?"switch":null,l=this.labels.length-1;l>=0;l--){var c=this.labels[l];if(c.statementStart===n.start)c.statementStart=this.start,c.kind=o;else break}return this.labels.push({name:e,kind:o,statementStart:this.start}),n.body=this.parseStatement(i?i.indexOf("label")===-1?i+"label":i:"label"),this.labels.pop(),n.label=t,this.finishNode(n,"LabeledStatement")};we.parseExpressionStatement=function(n,e){return n.expression=e,this.semicolon(),this.finishNode(n,"ExpressionStatement")};we.parseBlock=function(n,e,t){for(n===void 0&&(n=!0),e===void 0&&(e=this.startNode()),e.body=[],this.expect(x.braceL),n&&this.enterScope(0);this.type!==x.braceR;){var i=this.parseStatement(null);e.body.push(i)}return t&&(this.strict=!1),this.next(),n&&this.exitScope(),this.finishNode(e,"BlockStatement")};we.parseFor=function(n,e){return n.init=e,this.expect(x.semi),n.test=this.type===x.semi?null:this.parseExpression(),this.expect(x.semi),n.update=this.type===x.parenR?null:this.parseExpression(),this.expect(x.parenR),n.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(n,"ForStatement")};we.parseForIn=function(n,e){var t=this.type===x._in;return this.next(),e.type==="VariableDeclaration"&&e.declarations[0].init!=null&&(!t||this.options.ecmaVersion<8||this.strict||e.kind!=="var"||e.declarations[0].id.type!=="Identifier")&&this.raise(e.start,(t?"for-in":"for-of")+" loop variable declaration may not have an initializer"),n.left=e,n.right=t?this.parseExpression():this.parseMaybeAssign(),this.expect(x.parenR),n.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(n,t?"ForInStatement":"ForOfStatement")};we.parseVar=function(n,e,t,i){for(n.declarations=[],n.kind=t;;){var s=this.startNode();if(this.parseVarId(s,t),this.eat(x.eq)?s.init=this.parseMaybeAssign(e):!i&&(t==="const"||t==="using"||t==="await using"||s.id.type!=="Identifier")&&!(e&&(this.type===x._in||this.options.ecmaVersion>=6&&this.isContextual("of")))?this.raise(this.lastTokEnd,s.id.type!=="Identifier"?"Complex binding patterns require an initialization value":"Missing initializer in "+t+" declaration"):s.init=null,n.declarations.push(this.finishNode(s,"VariableDeclarator")),!this.eat(x.comma))break}return n};we.parseVarId=function(n,e){n.id=e==="using"||e==="await using"?this.parseIdent():this.parseBindingAtom(),this.checkLValPattern(n.id,e==="var"?Au:ki,!1)};var va=1,vu=2,kp=4;we.parseFunction=function(n,e,t,i,s){this.initFunction(n),(this.options.ecmaVersion>=9||this.options.ecmaVersion>=6&&!i)&&(this.type===x.star&&e&vu&&this.unexpected(),n.generator=this.eat(x.star)),this.options.ecmaVersion>=8&&(n.async=!!i),e&va&&(n.id=e&kp&&this.type!==x.name?null:this.parseIdent(),n.id&&!(e&vu)&&this.checkLValSimple(n.id,this.strict||n.generator||n.async?this.treatFunctionsAsVar?Au:ki:Tp));var r=this.yieldPos,a=this.awaitPos,o=this.awaitIdentPos;return this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(Mu(n.async,n.generator)),e&va||(n.id=this.type===x.name?this.parseIdent():null),this.parseFunctionParams(n),this.parseFunctionBody(n,t,!1,s),this.yieldPos=r,this.awaitPos=a,this.awaitIdentPos=o,this.finishNode(n,e&va?"FunctionDeclaration":"FunctionExpression")};we.parseFunctionParams=function(n){this.expect(x.parenL),n.params=this.parseBindingList(x.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams()};we.parseClass=function(n,e){this.next();var t=this.strict;this.strict=!0,this.parseClassId(n,e),this.parseClassSuper(n);var i=this.enterClassBody(),s=this.startNode(),r=!1;for(s.body=[],this.expect(x.braceL);this.type!==x.braceR;){var a=this.parseClassElement(n.superClass!==null);a&&(s.body.push(a),a.type==="MethodDefinition"&&a.kind==="constructor"?(r&&this.raiseRecoverable(a.start,"Duplicate constructor in the same class"),r=!0):a.key&&a.key.type==="PrivateIdentifier"&&D_(i,a)&&this.raiseRecoverable(a.key.start,"Identifier '#"+a.key.name+"' has already been declared"))}return this.strict=t,this.next(),n.body=this.finishNode(s,"ClassBody"),this.exitClassBody(),this.finishNode(n,e?"ClassDeclaration":"ClassExpression")};we.parseClassElement=function(n){if(this.eat(x.semi))return null;var e=this.options.ecmaVersion,t=this.startNode(),i="",s=!1,r=!1,a="method",o=!1;if(this.eatContextual("static")){if(e>=13&&this.eat(x.braceL))return this.parseClassStaticBlock(t),t;this.isClassElementNameStart()||this.type===x.star?o=!0:i="static"}if(t.static=o,!i&&e>=8&&this.eatContextual("async")&&((this.isClassElementNameStart()||this.type===x.star)&&!this.canInsertSemicolon()?r=!0:i="async"),!i&&(e>=9||!r)&&this.eat(x.star)&&(s=!0),!i&&!r&&!s){var l=this.value;(this.eatContextual("get")||this.eatContextual("set"))&&(this.isClassElementNameStart()?a=l:i=l)}if(i?(t.computed=!1,t.key=this.startNodeAt(this.lastTokStart,this.lastTokStartLoc),t.key.name=i,this.finishNode(t.key,"Identifier")):this.parseClassElementName(t),e<13||this.type===x.parenL||a!=="method"||s||r){var c=!t.static&&el(t,"constructor"),u=c&&n;c&&a!=="method"&&this.raise(t.key.start,"Constructor can't have get/set modifier"),t.kind=c?"constructor":a,this.parseClassMethod(t,s,r,u)}else this.parseClassField(t);return t};we.isClassElementNameStart=function(){return this.type===x.name||this.type===x.privateId||this.type===x.num||this.type===x.string||this.type===x.bracketL||this.type.keyword};we.parseClassElementName=function(n){this.type===x.privateId?(this.value==="constructor"&&this.raise(this.start,"Classes can't have an element named '#constructor'"),n.computed=!1,n.key=this.parsePrivateIdent()):this.parsePropertyName(n)};we.parseClassMethod=function(n,e,t,i){var s=n.key;n.kind==="constructor"?(e&&this.raise(s.start,"Constructor can't be a generator"),t&&this.raise(s.start,"Constructor can't be an async method")):n.static&&el(n,"prototype")&&this.raise(s.start,"Classes may not have a static property named prototype");var r=n.value=this.parseMethod(e,t,i);return n.kind==="get"&&r.params.length!==0&&this.raiseRecoverable(r.start,"getter should have no params"),n.kind==="set"&&r.params.length!==1&&this.raiseRecoverable(r.start,"setter should have exactly one param"),n.kind==="set"&&r.params[0].type==="RestElement"&&this.raiseRecoverable(r.params[0].start,"Setter cannot use rest params"),this.finishNode(n,"MethodDefinition")};we.parseClassField=function(n){return el(n,"constructor")?this.raise(n.key.start,"Classes can't have a field named 'constructor'"):n.static&&el(n,"prototype")&&this.raise(n.key.start,"Classes can't have a static field named 'prototype'"),this.eat(x.eq)?(this.enterScope(wa|sl),n.value=this.parseMaybeAssign(),this.exitScope()):n.value=null,this.semicolon(),this.finishNode(n,"PropertyDefinition")};we.parseClassStaticBlock=function(n){n.body=[];var e=this.labels;for(this.labels=[],this.enterScope(Cs|sl);this.type!==x.braceR;){var t=this.parseStatement(null);n.body.push(t)}return this.next(),this.exitScope(),this.labels=e,this.finishNode(n,"StaticBlock")};we.parseClassId=function(n,e){this.type===x.name?(n.id=this.parseIdent(),e?this.checkLValSimple(n.id,ki,!1):this.strict&&this.reservedWordsStrictBind.test(n.id.name)&&this.raiseRecoverable(n.id.start,"Binding "+n.id.name+" in strict mode")):(e===!0&&this.unexpected(),n.id=null)};we.parseClassSuper=function(n){n.superClass=this.eat(x._extends)?this.parseExprSubscripts(null,!1):null};we.enterClassBody=function(){var n={declared:Object.create(null),used:[]};return this.privateNameStack.push(n),n.declared};we.exitClassBody=function(){var n=this.privateNameStack.pop(),e=n.declared,t=n.used;if(this.options.checkPrivateFields)for(var i=this.privateNameStack.length,s=i===0?null:this.privateNameStack[i-1],r=0;r<t.length;++r){var a=t[r];Tr(e,a.name)||(s?s.used.push(a):this.raiseRecoverable(a.start,"Private field '#"+a.name+"' must be declared in an enclosing class"))}};function D_(n,e){var t=e.key.name,i=n[t],s="true";return e.type==="MethodDefinition"&&(e.kind==="get"||e.kind==="set")&&(s=(e.static?"s":"i")+e.kind),i==="iget"&&s==="iset"||i==="iset"&&s==="iget"||i==="sget"&&s==="sset"||i==="sset"&&s==="sget"?(n[t]="true",!1):i?!0:(n[t]=s,!1)}function el(n,e){var t=n.computed,i=n.key;return!t&&(i.type==="Identifier"&&i.name===e||i.type==="Literal"&&i.value===e)}we.parseExportAllDeclaration=function(n,e){return this.options.ecmaVersion>=11&&(this.eatContextual("as")?(n.exported=this.parseModuleExportName(),this.checkExport(e,n.exported,this.lastTokStart)):n.exported=null),this.expectContextual("from"),this.type!==x.string&&this.unexpected(),n.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(n.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(n,"ExportAllDeclaration")};we.parseExport=function(n,e){if(this.next(),this.eat(x.star))return this.parseExportAllDeclaration(n,e);if(this.eat(x._default))return this.checkExport(e,"default",this.lastTokStart),n.declaration=this.parseExportDefaultDeclaration(),this.finishNode(n,"ExportDefaultDeclaration");if(this.shouldParseExportStatement())n.declaration=this.parseExportDeclaration(n),n.declaration.type==="VariableDeclaration"?this.checkVariableExport(e,n.declaration.declarations):this.checkExport(e,n.declaration.id,n.declaration.id.start),n.specifiers=[],n.source=null,this.options.ecmaVersion>=16&&(n.attributes=[]);else{if(n.declaration=null,n.specifiers=this.parseExportSpecifiers(e),this.eatContextual("from"))this.type!==x.string&&this.unexpected(),n.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(n.attributes=this.parseWithClause());else{for(var t=0,i=n.specifiers;t<i.length;t+=1){var s=i[t];this.checkUnreserved(s.local),this.checkLocalExport(s.local),s.local.type==="Literal"&&this.raise(s.local.start,"A string literal cannot be used as an exported binding without `from`.")}n.source=null,this.options.ecmaVersion>=16&&(n.attributes=[])}this.semicolon()}return this.finishNode(n,"ExportNamedDeclaration")};we.parseExportDeclaration=function(n){return this.parseStatement(null)};we.parseExportDefaultDeclaration=function(){var n;if(this.type===x._function||(n=this.isAsyncFunction())){var e=this.startNode();return this.next(),n&&this.next(),this.parseFunction(e,va|kp,!1,n)}else if(this.type===x._class){var t=this.startNode();return this.parseClass(t,"nullableID")}else{var i=this.parseMaybeAssign();return this.semicolon(),i}};we.checkExport=function(n,e,t){n&&(typeof e!="string"&&(e=e.type==="Identifier"?e.name:e.value),Tr(n,e)&&this.raiseRecoverable(t,"Duplicate export '"+e+"'"),n[e]=!0)};we.checkPatternExport=function(n,e){var t=e.type;if(t==="Identifier")this.checkExport(n,e,e.start);else if(t==="ObjectPattern")for(var i=0,s=e.properties;i<s.length;i+=1){var r=s[i];this.checkPatternExport(n,r)}else if(t==="ArrayPattern")for(var a=0,o=e.elements;a<o.length;a+=1){var l=o[a];l&&this.checkPatternExport(n,l)}else t==="Property"?this.checkPatternExport(n,e.value):t==="AssignmentPattern"?this.checkPatternExport(n,e.left):t==="RestElement"&&this.checkPatternExport(n,e.argument)};we.checkVariableExport=function(n,e){if(n)for(var t=0,i=e;t<i.length;t+=1){var s=i[t];this.checkPatternExport(n,s.id)}};we.shouldParseExportStatement=function(){return this.type.keyword==="var"||this.type.keyword==="const"||this.type.keyword==="class"||this.type.keyword==="function"||this.isLet()||this.isAsyncFunction()};we.parseExportSpecifier=function(n){var e=this.startNode();return e.local=this.parseModuleExportName(),e.exported=this.eatContextual("as")?this.parseModuleExportName():e.local,this.checkExport(n,e.exported,e.exported.start),this.finishNode(e,"ExportSpecifier")};we.parseExportSpecifiers=function(n){var e=[],t=!0;for(this.expect(x.braceL);!this.eat(x.braceR);){if(t)t=!1;else if(this.expect(x.comma),this.afterTrailingComma(x.braceR))break;e.push(this.parseExportSpecifier(n))}return e};we.parseImport=function(n){return this.next(),this.type===x.string?(n.specifiers=N_,n.source=this.parseExprAtom()):(n.specifiers=this.parseImportSpecifiers(),this.expectContextual("from"),n.source=this.type===x.string?this.parseExprAtom():this.unexpected()),this.options.ecmaVersion>=16&&(n.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(n,"ImportDeclaration")};we.parseImportSpecifier=function(){var n=this.startNode();return n.imported=this.parseModuleExportName(),this.eatContextual("as")?n.local=this.parseIdent():(this.checkUnreserved(n.imported),n.local=n.imported),this.checkLValSimple(n.local,ki),this.finishNode(n,"ImportSpecifier")};we.parseImportDefaultSpecifier=function(){var n=this.startNode();return n.local=this.parseIdent(),this.checkLValSimple(n.local,ki),this.finishNode(n,"ImportDefaultSpecifier")};we.parseImportNamespaceSpecifier=function(){var n=this.startNode();return this.next(),this.expectContextual("as"),n.local=this.parseIdent(),this.checkLValSimple(n.local,ki),this.finishNode(n,"ImportNamespaceSpecifier")};we.parseImportSpecifiers=function(){var n=[],e=!0;if(this.type===x.name&&(n.push(this.parseImportDefaultSpecifier()),!this.eat(x.comma)))return n;if(this.type===x.star)return n.push(this.parseImportNamespaceSpecifier()),n;for(this.expect(x.braceL);!this.eat(x.braceR);){if(e)e=!1;else if(this.expect(x.comma),this.afterTrailingComma(x.braceR))break;n.push(this.parseImportSpecifier())}return n};we.parseWithClause=function(){var n=[];if(!this.eat(x._with))return n;this.expect(x.braceL);for(var e={},t=!0;!this.eat(x.braceR);){if(t)t=!1;else if(this.expect(x.comma),this.afterTrailingComma(x.braceR))break;var i=this.parseImportAttribute(),s=i.key.type==="Identifier"?i.key.name:i.key.value;Tr(e,s)&&this.raiseRecoverable(i.key.start,"Duplicate attribute key '"+s+"'"),e[s]=!0,n.push(i)}return n};we.parseImportAttribute=function(){var n=this.startNode();return n.key=this.type===x.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never"),this.expect(x.colon),this.type!==x.string&&this.unexpected(),n.value=this.parseExprAtom(),this.finishNode(n,"ImportAttribute")};we.parseModuleExportName=function(){if(this.options.ecmaVersion>=13&&this.type===x.string){var n=this.parseLiteral(this.value);return C_.test(n.value)&&this.raise(n.start,"An export name cannot include a lone surrogate."),n}return this.parseIdent(!0)};we.adaptDirectivePrologue=function(n){for(var e=0;e<n.length&&this.isDirectiveCandidate(n[e]);++e)n[e].directive=n[e].expression.raw.slice(1,-1)};we.isDirectiveCandidate=function(n){return this.options.ecmaVersion>=5&&n.type==="ExpressionStatement"&&n.expression.type==="Literal"&&typeof n.expression.value=="string"&&(this.input[n.start]==='"'||this.input[n.start]==="'")};var Ln=Ut.prototype;Ln.toAssignable=function(n,e,t){if(this.options.ecmaVersion>=6&&n)switch(n.type){case"Identifier":this.inAsync&&n.name==="await"&&this.raise(n.start,"Cannot use 'await' as identifier inside an async function");break;case"ObjectPattern":case"ArrayPattern":case"AssignmentPattern":case"RestElement":break;case"ObjectExpression":n.type="ObjectPattern",t&&this.checkPatternErrors(t,!0);for(var i=0,s=n.properties;i<s.length;i+=1){var r=s[i];this.toAssignable(r,e),r.type==="RestElement"&&(r.argument.type==="ArrayPattern"||r.argument.type==="ObjectPattern")&&this.raise(r.argument.start,"Unexpected token")}break;case"Property":n.kind!=="init"&&this.raise(n.key.start,"Object pattern can't contain getter or setter"),this.toAssignable(n.value,e);break;case"ArrayExpression":n.type="ArrayPattern",t&&this.checkPatternErrors(t,!0),this.toAssignableList(n.elements,e);break;case"SpreadElement":n.type="RestElement",this.toAssignable(n.argument,e),n.argument.type==="AssignmentPattern"&&this.raise(n.argument.start,"Rest elements cannot have a default value");break;case"AssignmentExpression":n.operator!=="="&&this.raise(n.left.end,"Only '=' operator can be used for specifying default value."),n.type="AssignmentPattern",delete n.operator,this.toAssignable(n.left,e);break;case"ParenthesizedExpression":this.toAssignable(n.expression,e,t);break;case"ChainExpression":this.raiseRecoverable(n.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":if(!e)break;default:this.raise(n.start,"Assigning to rvalue")}else t&&this.checkPatternErrors(t,!0);return n};Ln.toAssignableList=function(n,e){for(var t=n.length,i=0;i<t;i++){var s=n[i];s&&this.toAssignable(s,e)}if(t){var r=n[t-1];this.options.ecmaVersion===6&&e&&r&&r.type==="RestElement"&&r.argument.type!=="Identifier"&&this.unexpected(r.argument.start)}return n};Ln.parseSpread=function(n){var e=this.startNode();return this.next(),e.argument=this.parseMaybeAssign(!1,n),this.finishNode(e,"SpreadElement")};Ln.parseRestBinding=function(){var n=this.startNode();return this.next(),this.options.ecmaVersion===6&&this.type!==x.name&&this.unexpected(),n.argument=this.parseBindingAtom(),this.finishNode(n,"RestElement")};Ln.parseBindingAtom=function(){if(this.options.ecmaVersion>=6)switch(this.type){case x.bracketL:var n=this.startNode();return this.next(),n.elements=this.parseBindingList(x.bracketR,!0,!0),this.finishNode(n,"ArrayPattern");case x.braceL:return this.parseObj(!0)}return this.parseIdent()};Ln.parseBindingList=function(n,e,t,i){for(var s=[],r=!0;!this.eat(n);)if(r?r=!1:this.expect(x.comma),e&&this.type===x.comma)s.push(null);else{if(t&&this.afterTrailingComma(n))break;if(this.type===x.ellipsis){var a=this.parseRestBinding();this.parseBindingListItem(a),s.push(a),this.type===x.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.expect(n);break}else s.push(this.parseAssignableListItem(i))}return s};Ln.parseAssignableListItem=function(n){var e=this.parseMaybeDefault(this.start,this.startLoc);return this.parseBindingListItem(e),e};Ln.parseBindingListItem=function(n){return n};Ln.parseMaybeDefault=function(n,e,t){if(t=t||this.parseBindingAtom(),this.options.ecmaVersion<6||!this.eat(x.eq))return t;var i=this.startNodeAt(n,e);return i.left=t,i.right=this.parseMaybeAssign(),this.finishNode(i,"AssignmentPattern")};Ln.checkLValSimple=function(n,e,t){e===void 0&&(e=Qo);var i=e!==Qo;switch(n.type){case"Identifier":this.strict&&this.reservedWordsStrictBind.test(n.name)&&this.raiseRecoverable(n.start,(i?"Binding ":"Assigning to ")+n.name+" in strict mode"),i&&(e===ki&&n.name==="let"&&this.raiseRecoverable(n.start,"let is disallowed as a lexically bound name"),t&&(Tr(t,n.name)&&this.raiseRecoverable(n.start,"Argument name clash"),t[n.name]=!0),e!==Rp&&this.declareName(n.name,e,n.start));break;case"ChainExpression":this.raiseRecoverable(n.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":i&&this.raiseRecoverable(n.start,"Binding member expression");break;case"ParenthesizedExpression":return i&&this.raiseRecoverable(n.start,"Binding parenthesized expression"),this.checkLValSimple(n.expression,e,t);default:this.raise(n.start,(i?"Binding":"Assigning to")+" rvalue")}};Ln.checkLValPattern=function(n,e,t){switch(e===void 0&&(e=Qo),n.type){case"ObjectPattern":for(var i=0,s=n.properties;i<s.length;i+=1){var r=s[i];this.checkLValInnerPattern(r,e,t)}break;case"ArrayPattern":for(var a=0,o=n.elements;a<o.length;a+=1){var l=o[a];l&&this.checkLValInnerPattern(l,e,t)}break;default:this.checkLValSimple(n,e,t)}};Ln.checkLValInnerPattern=function(n,e,t){switch(e===void 0&&(e=Qo),n.type){case"Property":this.checkLValInnerPattern(n.value,e,t);break;case"AssignmentPattern":this.checkLValPattern(n.left,e,t);break;case"RestElement":this.checkLValPattern(n.argument,e,t);break;default:this.checkLValPattern(n,e,t)}};var Xn=function(e,t,i,s,r){this.token=e,this.isExpr=!!t,this.preserveSpace=!!i,this.override=s,this.generator=!!r},At={b_stat:new Xn("{",!1),b_expr:new Xn("{",!0),b_tmpl:new Xn("${",!1),p_stat:new Xn("(",!1),p_expr:new Xn("(",!0),q_tmpl:new Xn("`",!0,!0,function(n){return n.tryReadTemplateToken()}),f_stat:new Xn("function",!1),f_expr:new Xn("function",!0),f_expr_gen:new Xn("function",!0,!1,null,!0),f_gen:new Xn("function",!1,!1,null,!0)},Cr=Ut.prototype;Cr.initialContext=function(){return[At.b_stat]};Cr.curContext=function(){return this.context[this.context.length-1]};Cr.braceIsBlock=function(n){var e=this.curContext();return e===At.f_expr||e===At.f_stat?!0:n===x.colon&&(e===At.b_stat||e===At.b_expr)?!e.isExpr:n===x._return||n===x.name&&this.exprAllowed?cn.test(this.input.slice(this.lastTokEnd,this.start)):n===x._else||n===x.semi||n===x.eof||n===x.parenR||n===x.arrow?!0:n===x.braceL?e===At.b_stat:n===x._var||n===x._const||n===x.name?!1:!this.exprAllowed};Cr.inGeneratorContext=function(){for(var n=this.context.length-1;n>=1;n--){var e=this.context[n];if(e.token==="function")return e.generator}return!1};Cr.updateContext=function(n){var e,t=this.type;t.keyword&&(n===x.dot||n===x.questionDot)?this.exprAllowed=!1:(e=t.updateContext)?e.call(this,n):this.exprAllowed=t.beforeExpr};Cr.overrideContext=function(n){this.curContext()!==n&&(this.context[this.context.length-1]=n)};x.parenR.updateContext=x.braceR.updateContext=function(){if(this.context.length===1){this.exprAllowed=!0;return}var n=this.context.pop();n===At.b_stat&&this.curContext().token==="function"&&(n=this.context.pop()),this.exprAllowed=!n.isExpr};x.braceL.updateContext=function(n){this.context.push(this.braceIsBlock(n)?At.b_stat:At.b_expr),this.exprAllowed=!0};x.dollarBraceL.updateContext=function(){this.context.push(At.b_tmpl),this.exprAllowed=!0};x.parenL.updateContext=function(n){var e=n===x._if||n===x._for||n===x._with||n===x._while;this.context.push(e?At.p_stat:At.p_expr),this.exprAllowed=!0};x.incDec.updateContext=function(){};x._function.updateContext=x._class.updateContext=function(n){n.beforeExpr&&n!==x._else&&!(n===x.semi&&this.curContext()!==At.p_stat)&&!(n===x._return&&cn.test(this.input.slice(this.lastTokEnd,this.start)))&&!((n===x.colon||n===x.braceL)&&this.curContext()===At.b_stat)?this.context.push(At.f_expr):this.context.push(At.f_stat),this.exprAllowed=!1};x.colon.updateContext=function(){this.curContext().token==="function"&&this.context.pop(),this.exprAllowed=!0};x.backQuote.updateContext=function(){this.curContext()===At.q_tmpl?this.context.pop():this.context.push(At.q_tmpl),this.exprAllowed=!1};x.star.updateContext=function(n){if(n===x._function){var e=this.context.length-1;this.context[e]===At.f_expr?this.context[e]=At.f_expr_gen:this.context[e]=At.f_gen}this.exprAllowed=!0};x.name.updateContext=function(n){var e=!1;this.options.ecmaVersion>=6&&n!==x.dot&&n!==x.questionDot&&(this.value==="of"&&!this.exprAllowed||this.value==="yield"&&this.inGeneratorContext())&&(e=!0),this.exprAllowed=e};var Fe=Ut.prototype;Fe.checkPropClash=function(n,e,t){if(!(this.options.ecmaVersion>=9&&n.type==="SpreadElement")&&!(this.options.ecmaVersion>=6&&(n.computed||n.method||n.shorthand))){var i=n.key,s;switch(i.type){case"Identifier":s=i.name;break;case"Literal":s=String(i.value);break;default:return}var r=n.kind;if(this.options.ecmaVersion>=6){s==="__proto__"&&r==="init"&&(e.proto&&(t?t.doubleProto<0&&(t.doubleProto=i.start):this.raiseRecoverable(i.start,"Redefinition of __proto__ property")),e.proto=!0);return}s="$"+s;var a=e[s];if(a){var o;r==="init"?o=this.strict&&a.init||a.get||a.set:o=a.init||a[r],o&&this.raiseRecoverable(i.start,"Redefinition of property")}else a=e[s]={init:!1,get:!1,set:!1};a[r]=!0}};Fe.parseExpression=function(n,e){var t=this;return this.catchStackOverflow(function(){var i=t.start,s=t.startLoc,r=t.parseMaybeAssign(n,e);if(t.type===x.comma){var a=t.startNodeAt(i,s);for(a.expressions=[r];t.eat(x.comma);)a.expressions.push(t.parseMaybeAssign(n,e));return t.finishNode(a,"SequenceExpression")}return r})};Fe.parseMaybeAssign=function(n,e,t){if(this.isContextual("yield")){if(this.inGenerator)return this.parseYield(n);this.exprAllowed=!1}var i=!1,s=-1,r=-1,a=-1;e?(s=e.parenthesizedAssign,r=e.trailingComma,a=e.doubleProto,e.parenthesizedAssign=e.trailingComma=-1):(e=new al,i=!0);var o=this.start,l=this.startLoc;(this.type===x.parenL||this.type===x.name)&&(this.potentialArrowAt=this.start,this.potentialArrowInForAwait=n==="await");var c=this.parseMaybeConditional(n,e);if(t&&(c=t.call(this,c,o,l)),this.type.isAssign){var u=this.startNodeAt(o,l);return u.operator=this.value,this.type===x.eq&&(c=this.toAssignable(c,!1,e)),i||(e.parenthesizedAssign=e.trailingComma=-1,e.shorthandAssign>=c.start&&(e.shorthandAssign=-1),e.doubleProto>=c.start&&(e.doubleProto=-1)),this.type===x.eq?this.checkLValPattern(c):this.checkLValSimple(c),u.left=c,this.next(),u.right=this.parseMaybeAssign(n),a>-1&&(e.doubleProto=a),r>-1&&(e.trailingComma=r),s>-1&&(e.parenthesizedAssign=s),this.finishNode(u,"AssignmentExpression")}else i&&this.checkExpressionErrors(e,!0);return s>-1&&(e.parenthesizedAssign=s),r>-1&&(e.trailingComma=r),c};Fe.parseMaybeConditional=function(n,e){var t=this.start,i=this.startLoc,s=this.parseExprOps(n,e);if(this.checkExpressionErrors(e))return s;if(!(s.type==="ArrowFunctionExpression"&&s.start===t)&&this.eat(x.question)){var r=this.startNodeAt(t,i);return r.test=s,r.consequent=this.parseMaybeAssign(),this.expect(x.colon),r.alternate=this.parseMaybeAssign(n),this.finishNode(r,"ConditionalExpression")}return s};Fe.parseExprOps=function(n,e){var t=this.start,i=this.startLoc,s=this.parseMaybeUnary(e,!1,!1,n);return this.checkExpressionErrors(e)||s.start===t&&s.type==="ArrowFunctionExpression"?s:this.parseExprOp(s,t,i,-1,n)};Fe.parseExprOp=function(n,e,t,i,s){var r=this.type.binop;if(r!=null&&(!s||this.type!==x._in)&&r>i){var a=this.type===x.logicalOR||this.type===x.logicalAND,o=this.type===x.coalesce;o&&(r=x.logicalAND.binop);var l=this.value;this.next();var c=this.start,u=this.startLoc,h=this.parseExprOp(this.parseMaybeUnary(null,!1,!1,s),c,u,r,s),d=this.buildBinary(e,t,n,h,l,a||o);return(a&&this.type===x.coalesce||o&&(this.type===x.logicalOR||this.type===x.logicalAND))&&this.raiseRecoverable(this.start,"Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"),this.parseExprOp(d,e,t,i,s)}return n};Fe.buildBinary=function(n,e,t,i,s,r){i.type==="PrivateIdentifier"&&this.raise(i.start,"Private identifier can only be left side of binary expression");var a=this.startNodeAt(n,e);return a.left=t,a.operator=s,a.right=i,this.finishNode(a,r?"LogicalExpression":"BinaryExpression")};Fe.parseMaybeUnary=function(n,e,t,i){var s=this.start,r=this.startLoc,a;if(this.isContextual("await")&&this.canAwait)a=this.parseAwait(i),e=!0;else if(this.type.prefix){var o=this.startNode(),l=this.type===x.incDec;o.operator=this.value,o.prefix=!0,this.next(),o.argument=this.parseMaybeUnary(null,!0,l,i),this.checkExpressionErrors(n,!0),l?this.checkLValSimple(o.argument):this.strict&&o.operator==="delete"&&Ip(o.argument)?this.raiseRecoverable(o.start,"Deleting local variable in strict mode"):o.operator==="delete"&&yu(o.argument)?this.raiseRecoverable(o.start,"Private fields can not be deleted"):e=!0,a=this.finishNode(o,l?"UpdateExpression":"UnaryExpression")}else if(!e&&this.type===x.privateId)(i||this.privateNameStack.length===0)&&this.options.checkPrivateFields&&this.unexpected(),a=this.parsePrivateIdent(),this.type!==x._in&&this.unexpected();else{if(a=this.parseExprSubscripts(n,i),this.checkExpressionErrors(n))return a;for(;this.type.postfix&&!this.canInsertSemicolon();){var c=this.startNodeAt(s,r);c.operator=this.value,c.prefix=!1,c.argument=a,this.checkLValSimple(a),this.next(),a=this.finishNode(c,"UpdateExpression")}}if(!t&&!(a.type==="ArrowFunctionExpression"&&a.start===s)&&this.eat(x.starstar))if(e)this.unexpected(this.lastTokStart);else return this.buildBinary(s,r,a,this.parseMaybeUnary(null,!1,!1,i),"**",!1);else return a};function Ip(n){return n.type==="Identifier"||n.type==="ParenthesizedExpression"&&Ip(n.expression)}function yu(n){return n.type==="MemberExpression"&&n.property.type==="PrivateIdentifier"||n.type==="ChainExpression"&&yu(n.expression)||n.type==="ParenthesizedExpression"&&yu(n.expression)}Fe.parseExprSubscripts=function(n,e){var t=this.start,i=this.startLoc,s=-1,r=-1;n&&(s=n.doubleProto,r=n.shorthandAssign,n.doubleProto=n.shorthandAssign=-1);var a=this.parseExprAtom(n,e);if(a.type==="ArrowFunctionExpression"&&this.input.slice(this.lastTokStart,this.lastTokEnd)!==")")return a;var o=this.parseSubscripts(a,t,i,!1,e);return n&&(o.end>a.end&&(this.checkExpressionErrors(n,!0),n.parenthesizedAssign>=o.start&&(n.parenthesizedAssign=-1),n.parenthesizedBind>=o.start&&(n.parenthesizedBind=-1),n.trailingComma>=o.start&&(n.trailingComma=-1)),s>-1&&(n.doubleProto=s),r>-1&&(n.shorthandAssign=r)),o};Fe.parseSubscripts=function(n,e,t,i,s){for(var r=this.options.ecmaVersion>=8&&n.type==="Identifier"&&n.name==="async"&&this.lastTokEnd===n.end&&!this.canInsertSemicolon()&&n.end-n.start===5&&this.potentialArrowAt===n.start,a=!1;;){var o=this.parseSubscript(n,e,t,i,r,a,s);if(o.optional&&(a=!0),o.end===n.end||o.type==="ArrowFunctionExpression"){if(a){var l=this.startNodeAt(e,t);l.expression=o,o=this.finishNode(l,"ChainExpression")}return o}n=o,r=!1}};Fe.shouldParseAsyncArrow=function(){return!this.canInsertSemicolon()&&this.eat(x.arrow)};Fe.parseSubscriptAsyncArrow=function(n,e,t,i){return this.parseArrowExpression(this.startNodeAt(n,e),t,!0,i)};Fe.parseSubscript=function(n,e,t,i,s,r,a){var o=this.options.ecmaVersion>=11,l=o&&this.eat(x.questionDot);i&&l&&this.raise(this.lastTokStart,"Optional chaining cannot appear in the callee of new expressions");var c=this.eat(x.bracketL);if(c||l&&this.type!==x.parenL&&this.type!==x.backQuote||this.eat(x.dot)){var u=this.startNodeAt(e,t);u.object=n,c?(u.property=this.parseExpression(),this.expect(x.bracketR)):this.type===x.privateId&&n.type!=="Super"?u.property=this.parsePrivateIdent():u.property=this.parseIdent(this.options.allowReserved!=="never"),u.computed=!!c,o&&(u.optional=l),n=this.finishNode(u,"MemberExpression")}else if(!i&&this.eat(x.parenL)){var h=new al,d=this.yieldPos,p=this.awaitPos,g=this.awaitIdentPos;this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0;var b=this.parseExprList(x.parenR,this.options.ecmaVersion>=8,!1,h);if(s&&!l&&this.shouldParseAsyncArrow())return this.checkPatternErrors(h,!1),this.checkYieldAwaitInDefaultParams(),this.awaitIdentPos>0&&this.raise(this.awaitIdentPos,"Cannot use 'await' as identifier inside an async function"),this.yieldPos=d,this.awaitPos=p,this.awaitIdentPos=g,this.parseSubscriptAsyncArrow(e,t,b,a);this.checkExpressionErrors(h,!0),this.yieldPos=d||this.yieldPos,this.awaitPos=p||this.awaitPos,this.awaitIdentPos=g||this.awaitIdentPos;var m=this.startNodeAt(e,t);m.callee=n,m.arguments=b,o&&(m.optional=l),n=this.finishNode(m,"CallExpression")}else if(this.type===x.backQuote){(l||r)&&this.raise(this.start,"Optional chaining cannot appear in the tag of tagged template expressions");var f=this.startNodeAt(e,t);f.tag=n,f.quasi=this.parseTemplate({isTagged:!0}),n=this.finishNode(f,"TaggedTemplateExpression")}return n};Fe.parseExprAtom=function(n,e,t){this.type===x.slash&&this.readRegexp();var i,s=this.potentialArrowAt===this.start;switch(this.type){case x._super:return this.allowSuper||this.raise(this.start,"'super' keyword outside a method"),i=this.startNode(),this.next(),this.type===x.parenL&&!this.allowDirectSuper&&this.raise(i.start,"super() call outside constructor of a subclass"),this.type!==x.dot&&this.type!==x.bracketL&&this.type!==x.parenL&&this.unexpected(),this.finishNode(i,"Super");case x._this:return i=this.startNode(),this.next(),this.finishNode(i,"ThisExpression");case x.name:var r=this.start,a=this.startLoc,o=this.containsEsc,l=this.parseIdent(!1);if(this.options.ecmaVersion>=8&&!o&&l.name==="async"&&!this.canInsertSemicolon()&&this.type===x._function)return this.overrideContext(At.f_expr),this.next(),this.parseFunction(this.startNodeAt(r,a),0,!1,!0,e);if(s&&!this.canInsertSemicolon()){if(this.eat(x.arrow))return this.parseArrowExpression(this.startNodeAt(r,a),[l],!1,e);if(this.options.ecmaVersion>=8&&l.name==="async"&&this.type===x.name&&!o&&(!this.potentialArrowInForAwait||this.value!=="of"||this.containsEsc))return l=this.parseIdent(!1),(this.canInsertSemicolon()||!this.eat(x.arrow))&&this.unexpected(),this.parseArrowExpression(this.startNodeAt(r,a),[l],!0,e)}return l;case x.regexp:var c=this.value;return i=this.parseLiteral(c.value),i.regex={pattern:c.pattern,flags:c.flags},i;case x.num:case x.string:return this.parseLiteral(this.value);case x._null:case x._true:case x._false:return i=this.startNode(),i.value=this.type===x._null?null:this.type===x._true,i.raw=this.type.keyword,this.next(),this.finishNode(i,"Literal");case x.parenL:var u=this.start,h=this.parseParenAndDistinguishExpression(s,e);return n&&(n.parenthesizedAssign<0&&!this.isSimpleAssignTarget(h)&&(n.parenthesizedAssign=u),n.parenthesizedBind<0&&(n.parenthesizedBind=u)),h;case x.bracketL:return i=this.startNode(),this.next(),i.elements=this.parseExprList(x.bracketR,!0,!0,n),this.finishNode(i,"ArrayExpression");case x.braceL:return this.overrideContext(At.b_expr),this.parseObj(!1,n);case x._function:return i=this.startNode(),this.next(),this.parseFunction(i,0);case x._class:return this.parseClass(this.startNode(),!1);case x._new:return this.parseNew();case x.backQuote:return this.parseTemplate();case x._import:return this.options.ecmaVersion>=11?this.parseExprImport(t):this.unexpected();default:return this.parseExprAtomDefault()}};Fe.parseExprAtomDefault=function(){this.unexpected()};Fe.parseExprImport=function(n){var e=this.startNode();if(this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword import"),this.next(),this.type===x.parenL&&!n)return this.parseDynamicImport(e);if(this.type===x.dot){var t=this.startNodeAt(e.start,e.loc&&e.loc.start);return t.name="import",e.meta=this.finishNode(t,"Identifier"),this.parseImportMeta(e)}else this.unexpected()};Fe.parseDynamicImport=function(n){if(this.next(),n.source=this.parseMaybeAssign(),this.options.ecmaVersion>=16)this.eat(x.parenR)?n.options=null:(this.expect(x.comma),this.afterTrailingComma(x.parenR)?n.options=null:(n.options=this.parseMaybeAssign(),this.eat(x.parenR)||(this.expect(x.comma),this.afterTrailingComma(x.parenR)||this.unexpected())));else if(!this.eat(x.parenR)){var e=this.start;this.eat(x.comma)&&this.eat(x.parenR)?this.raiseRecoverable(e,"Trailing comma is not allowed in import()"):this.unexpected(e)}return this.finishNode(n,"ImportExpression")};Fe.parseImportMeta=function(n){this.next();var e=this.containsEsc;return n.property=this.parseIdent(!0),n.property.name!=="meta"&&this.raiseRecoverable(n.property.start,"The only valid meta property for import is 'import.meta'"),e&&this.raiseRecoverable(n.start,"'import.meta' must not contain escaped characters"),this.options.sourceType!=="module"&&!this.options.allowImportExportEverywhere&&this.raiseRecoverable(n.start,"Cannot use 'import.meta' outside a module"),this.finishNode(n,"MetaProperty")};Fe.parseLiteral=function(n){var e=this.startNode();return e.value=n,e.raw=this.input.slice(this.start,this.end),e.raw.charCodeAt(e.raw.length-1)===110&&(e.bigint=e.value!=null?e.value.toString():e.raw.slice(0,-1).replace(/_/g,"")),this.next(),this.finishNode(e,"Literal")};Fe.parseParenExpression=function(){this.expect(x.parenL);var n=this.parseExpression();return this.expect(x.parenR),n};Fe.shouldParseArrow=function(n){return!this.canInsertSemicolon()};Fe.parseParenAndDistinguishExpression=function(n,e){var t=this.start,i=this.startLoc,s,r=this.options.ecmaVersion>=8;if(this.options.ecmaVersion>=6){this.next();var a=this.start,o=this.startLoc,l=[],c=!0,u=!1,h=new al,d=this.yieldPos,p=this.awaitPos,g;for(this.yieldPos=0,this.awaitPos=0;this.type!==x.parenR;)if(c?c=!1:this.expect(x.comma),r&&this.afterTrailingComma(x.parenR,!0)){u=!0;break}else if(this.type===x.ellipsis){g=this.start,l.push(this.parseParenItem(this.parseRestBinding())),this.type===x.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element");break}else l.push(this.parseMaybeAssign(!1,h,this.parseParenItem));var b=this.lastTokEnd,m=this.lastTokEndLoc;if(this.expect(x.parenR),n&&this.shouldParseArrow(l)&&this.eat(x.arrow))return this.checkPatternErrors(h,!1),this.checkYieldAwaitInDefaultParams(),this.yieldPos=d,this.awaitPos=p,this.parseParenArrowList(t,i,l,e);(!l.length||u)&&this.unexpected(this.lastTokStart),g&&this.unexpected(g),this.checkExpressionErrors(h,!0),this.yieldPos=d||this.yieldPos,this.awaitPos=p||this.awaitPos,l.length>1?(s=this.startNodeAt(a,o),s.expressions=l,this.finishNodeAt(s,"SequenceExpression",b,m)):s=l[0]}else s=this.parseParenExpression();if(this.options.preserveParens){var f=this.startNodeAt(t,i);return f.expression=s,this.finishNode(f,"ParenthesizedExpression")}else return s};Fe.parseParenItem=function(n){return n};Fe.parseParenArrowList=function(n,e,t,i){return this.parseArrowExpression(this.startNodeAt(n,e),t,!1,i)};var F_=[];Fe.parseNew=function(){this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword new");var n=this.startNode();if(this.next(),this.options.ecmaVersion>=6&&this.type===x.dot){var e=this.startNodeAt(n.start,n.loc&&n.loc.start);e.name="new",n.meta=this.finishNode(e,"Identifier"),this.next();var t=this.containsEsc;return n.property=this.parseIdent(!0),n.property.name!=="target"&&this.raiseRecoverable(n.property.start,"The only valid meta property for new is 'new.target'"),t&&this.raiseRecoverable(n.start,"'new.target' must not contain escaped characters"),this.allowNewDotTarget||this.raiseRecoverable(n.start,"'new.target' can only be used in functions and class static block"),this.finishNode(n,"MetaProperty")}var i=this.start,s=this.startLoc;return n.callee=this.parseSubscripts(this.parseExprAtom(null,!1,!0),i,s,!0,!1),n.callee.type==="Super"&&this.raiseRecoverable(i,"Invalid use of 'super'"),this.eat(x.parenL)?n.arguments=this.parseExprList(x.parenR,this.options.ecmaVersion>=8,!1):n.arguments=F_,this.finishNode(n,"NewExpression")};Fe.parseTemplateElement=function(n){var e=n.isTagged,t=this.startNode();return this.type===x.invalidTemplate?(e||this.raiseRecoverable(this.start,"Bad escape sequence in untagged template literal"),t.value={raw:this.value.replace(/\r\n?/g,`
`),cooked:null}):t.value={raw:this.input.slice(this.start,this.end).replace(/\r\n?/g,`
`),cooked:this.value},this.next(),t.tail=this.type===x.backQuote,this.finishNode(t,"TemplateElement")};Fe.parseTemplate=function(n){n===void 0&&(n={});var e=n.isTagged;e===void 0&&(e=!1);var t=this.startNode();this.next(),t.expressions=[];var i=this.parseTemplateElement({isTagged:e});for(t.quasis=[i];!i.tail;)this.type===x.eof&&this.raise(this.pos,"Unterminated template literal"),this.expect(x.dollarBraceL),t.expressions.push(this.parseExpression()),this.expect(x.braceR),t.quasis.push(i=this.parseTemplateElement({isTagged:e}));return this.next(),this.finishNode(t,"TemplateLiteral")};Fe.isAsyncProp=function(n){return!n.computed&&n.key.type==="Identifier"&&n.key.name==="async"&&(this.type===x.name||this.type===x.num||this.type===x.string||this.type===x.bracketL||this.type.keyword||this.options.ecmaVersion>=9&&this.type===x.star)&&!cn.test(this.input.slice(this.lastTokEnd,this.start))};Fe.parseObj=function(n,e){var t=this.startNode(),i=!0,s={};for(t.properties=[],this.next();!this.eat(x.braceR);){if(i)i=!1;else if(this.expect(x.comma),this.options.ecmaVersion>=5&&this.afterTrailingComma(x.braceR))break;var r=this.parseProperty(n,e);n||this.checkPropClash(r,s,e),t.properties.push(r)}return this.finishNode(t,n?"ObjectPattern":"ObjectExpression")};Fe.parseProperty=function(n,e){var t=this.startNode(),i,s,r,a;if(this.options.ecmaVersion>=9&&this.eat(x.ellipsis))return n?(t.argument=this.parseIdent(!1),this.type===x.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.finishNode(t,"RestElement")):(t.argument=this.parseMaybeAssign(!1,e),this.type===x.comma&&e&&e.trailingComma<0&&(e.trailingComma=this.start),this.finishNode(t,"SpreadElement"));this.options.ecmaVersion>=6&&(t.method=!1,t.shorthand=!1,(n||e)&&(r=this.start,a=this.startLoc),n||(i=this.eat(x.star)));var o=this.containsEsc;return this.parsePropertyName(t),!n&&!o&&this.options.ecmaVersion>=8&&!i&&this.isAsyncProp(t)?(s=!0,i=this.options.ecmaVersion>=9&&this.eat(x.star),this.parsePropertyName(t)):s=!1,this.parsePropertyValue(t,n,i,s,r,a,e,o),this.finishNode(t,"Property")};Fe.parseGetterSetter=function(n){var e=n.key.name;this.parsePropertyName(n),n.value=this.parseMethod(!1),n.kind=e;var t=n.kind==="get"?0:1;if(n.value.params.length!==t){var i=n.value.start;n.kind==="get"?this.raiseRecoverable(i,"getter should have no params"):this.raiseRecoverable(i,"setter should have exactly one param")}else n.kind==="set"&&n.value.params[0].type==="RestElement"&&this.raiseRecoverable(n.value.params[0].start,"Setter cannot use rest params")};Fe.parsePropertyValue=function(n,e,t,i,s,r,a,o){(t||i)&&this.type===x.colon&&this.unexpected(),this.eat(x.colon)?(n.value=e?this.parseMaybeDefault(this.start,this.startLoc):this.parseMaybeAssign(!1,a),n.kind="init"):this.options.ecmaVersion>=6&&this.type===x.parenL?(e&&this.unexpected(),n.method=!0,n.value=this.parseMethod(t,i),n.kind="init"):!e&&!o&&this.options.ecmaVersion>=5&&!n.computed&&n.key.type==="Identifier"&&(n.key.name==="get"||n.key.name==="set")&&this.type!==x.comma&&this.type!==x.braceR&&this.type!==x.eq?((t||i)&&this.unexpected(),this.parseGetterSetter(n)):this.options.ecmaVersion>=6&&!n.computed&&n.key.type==="Identifier"?((t||i)&&this.unexpected(),this.checkUnreserved(n.key),n.key.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=s),e?n.value=this.parseMaybeDefault(s,r,this.copyNode(n.key)):this.type===x.eq&&a?(a.shorthandAssign<0&&(a.shorthandAssign=this.start),n.value=this.parseMaybeDefault(s,r,this.copyNode(n.key))):n.value=this.copyNode(n.key),n.kind="init",n.shorthand=!0):this.unexpected()};Fe.parsePropertyName=function(n){if(this.options.ecmaVersion>=6){if(this.eat(x.bracketL))return n.computed=!0,n.key=this.parseMaybeAssign(),this.expect(x.bracketR),n.key;n.computed=!1}return n.key=this.type===x.num||this.type===x.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never")};Fe.initFunction=function(n){n.id=null,this.options.ecmaVersion>=6&&(n.generator=n.expression=!1),this.options.ecmaVersion>=8&&(n.async=!1)};Fe.parseMethod=function(n,e,t){var i=this.startNode(),s=this.yieldPos,r=this.awaitPos,a=this.awaitIdentPos;return this.initFunction(i),this.options.ecmaVersion>=6&&(i.generator=n),this.options.ecmaVersion>=8&&(i.async=!!e),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(Mu(e,i.generator)|sl|(t?Ap:0)),this.expect(x.parenL),i.params=this.parseBindingList(x.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams(),this.parseFunctionBody(i,!1,!0,!1),this.yieldPos=s,this.awaitPos=r,this.awaitIdentPos=a,this.finishNode(i,"FunctionExpression")};Fe.parseArrowExpression=function(n,e,t,i){var s=this.yieldPos,r=this.awaitPos,a=this.awaitIdentPos;return this.enterScope(Mu(t,!1)|Su),this.initFunction(n),this.options.ecmaVersion>=8&&(n.async=!!t),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,n.params=this.toAssignableList(e,!0),this.parseFunctionBody(n,!0,!1,i),this.yieldPos=s,this.awaitPos=r,this.awaitIdentPos=a,this.finishNode(n,"ArrowFunctionExpression")};Fe.parseFunctionBody=function(n,e,t,i){var s=e&&this.type!==x.braceL,r=this.strict,a=!1;if(s)n.body=this.parseMaybeAssign(i),n.expression=!0,this.checkParams(n,!1);else{var o=this.options.ecmaVersion>=7&&!this.isSimpleParamList(n.params);(!r||o)&&(a=this.strictDirective(this.end),a&&o&&this.raiseRecoverable(n.start,"Illegal 'use strict' directive in function with non-simple parameter list"));var l=this.labels;this.labels=[],a&&(this.strict=!0),this.checkParams(n,!r&&!a&&!e&&!t&&this.isSimpleParamList(n.params)),this.strict&&n.id&&this.checkLValSimple(n.id,Rp),n.body=this.parseBlock(!1,void 0,a&&!r),n.expression=!1,this.adaptDirectivePrologue(n.body.body),this.labels=l}this.exitScope()};Fe.isSimpleParamList=function(n){for(var e=0,t=n;e<t.length;e+=1){var i=t[e];if(i.type!=="Identifier")return!1}return!0};Fe.checkParams=function(n,e){for(var t=Object.create(null),i=0,s=n.params;i<s.length;i+=1){var r=s[i];this.checkLValInnerPattern(r,Au,e?null:t)}};Fe.parseExprList=function(n,e,t,i){for(var s=[],r=!0;!this.eat(n);){if(r)r=!1;else if(this.expect(x.comma),e&&this.afterTrailingComma(n))break;var a=void 0;t&&this.type===x.comma?a=null:this.type===x.ellipsis?(a=this.parseSpread(i),i&&this.type===x.comma&&i.trailingComma<0&&(i.trailingComma=this.start)):a=this.parseMaybeAssign(!1,i),s.push(a)}return s};Fe.checkUnreserved=function(n){var e=n.start,t=n.end,i=n.name;this.inGenerator&&i==="yield"&&this.raiseRecoverable(e,"Cannot use 'yield' as identifier inside a generator"),this.inAsync&&i==="await"&&this.raiseRecoverable(e,"Cannot use 'await' as identifier inside an async function");var s=i==="arguments"&&!(e===this.statementStart&&this.type===x.colon);if(!(this.currentThisScope().flags&rl)&&s&&this.raiseRecoverable(e,"Cannot use 'arguments' in class field initializer"),this.inClassStaticBlock&&(s||i==="await")&&this.raise(e,"Cannot use "+i+" in class static initialization block"),this.keywords.test(i)&&this.raise(e,"Unexpected keyword '"+i+"'"),!(this.options.ecmaVersion<6&&this.input.slice(e,t).indexOf("\\")!==-1)){var r=this.strict?this.reservedWordsStrict:this.reservedWords;r.test(i)&&(!this.inAsync&&i==="await"&&this.raiseRecoverable(e,"Cannot use keyword 'await' outside an async function"),this.raiseRecoverable(e,"The keyword '"+i+"' is reserved"))}};Fe.parseIdent=function(n){var e=this.parseIdentNode();return this.next(!!n),this.finishNode(e,"Identifier"),n||(this.checkUnreserved(e),e.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=e.start)),e};Fe.parseIdentNode=function(){var n=this.startNode();return this.type===x.name?n.name=this.value:this.type.keyword?(n.name=this.type.keyword,(n.name==="class"||n.name==="function")&&!(this.lastTokEnd===this.lastTokStart+1&&this.input.charCodeAt(this.lastTokStart)===46||this.lastTokEnd===this.lastTokStart+2&&this.input.slice(this.lastTokStart,this.lastTokEnd)==="?.")&&this.context.pop(),this.type=x.name):this.unexpected(),n};Fe.parsePrivateIdent=function(){var n=this.startNode();return this.type===x.privateId?n.name=this.value:this.unexpected(),this.next(),this.finishNode(n,"PrivateIdentifier"),this.options.checkPrivateFields&&(this.privateNameStack.length===0?this.raise(n.start,"Private field '#"+n.name+"' must be declared in an enclosing class"):this.privateNameStack[this.privateNameStack.length-1].used.push(n)),n};Fe.parseYield=function(n){this.yieldPos||(this.yieldPos=this.start);var e=this.startNode();return this.next(),this.type===x.semi||this.canInsertSemicolon()||this.type!==x.star&&!this.type.startsExpr?(e.delegate=!1,e.argument=null):(e.delegate=this.eat(x.star),e.argument=this.parseMaybeAssign(n)),this.finishNode(e,"YieldExpression")};Fe.parseAwait=function(n){this.awaitPos||(this.awaitPos=this.start);var e=this.startNode();return this.next(),e.argument=this.parseMaybeUnary(null,!0,!1,n),this.finishNode(e,"AwaitExpression")};var tl=Ut.prototype;tl.raise=function(n,e){var t=wp(this.input,n);e+=" ("+t.line+":"+t.column+")",this.sourceFile&&(e+=" in "+this.sourceFile);var i=new SyntaxError(e);throw i.pos=n,i.loc=t,i.raisedAt=this.pos,i};tl.raiseRecoverable=tl.raise;tl.curPosition=function(){if(this.options.locations)return new ya(this.curLine,this.pos-this.lineStart)};var ns=Ut.prototype,O_=function(e){this.flags=e,this.var=[],this.lexical=[],this.functions=[]};ns.enterScope=function(n){this.scopeStack.push(new O_(n))};ns.exitScope=function(){this.scopeStack.pop()};ns.treatFunctionsAsVarInScope=function(n){return n.flags&Ts||!this.inModule&&n.flags&Es};ns.declareName=function(n,e,t){var i=!1;if(e===ki){var s=this.currentScope();i=s.lexical.indexOf(n)>-1||s.functions.indexOf(n)>-1||s.var.indexOf(n)>-1,s.lexical.push(n),this.inModule&&s.flags&Es&&delete this.undefinedExports[n]}else if(e===Cp){var r=this.currentScope();r.lexical.push(n)}else if(e===Tp){var a=this.currentScope();this.treatFunctionsAsVar?i=a.lexical.indexOf(n)>-1:i=a.lexical.indexOf(n)>-1||a.var.indexOf(n)>-1,a.functions.push(n)}else for(var o=this.scopeStack.length-1;o>=0;--o){var l=this.scopeStack[o];if(l.lexical.indexOf(n)>-1&&!(l.flags&Mp&&l.lexical[0]===n)||!this.treatFunctionsAsVarInScope(l)&&l.functions.indexOf(n)>-1){i=!0;break}if(l.var.push(n),this.inModule&&l.flags&Es&&delete this.undefinedExports[n],l.flags&rl)break}i&&this.raiseRecoverable(t,"Identifier '"+n+"' has already been declared")};ns.checkLocalExport=function(n){this.scopeStack[0].lexical.indexOf(n.name)===-1&&this.scopeStack[0].var.indexOf(n.name)===-1&&(this.undefinedExports[n.name]=n)};ns.currentScope=function(){return this.scopeStack[this.scopeStack.length-1]};ns.currentVarScope=function(){for(var n=this.scopeStack.length-1;;n--){var e=this.scopeStack[n];if(e.flags&(rl|wa|Cs))return e}};ns.currentThisScope=function(){for(var n=this.scopeStack.length-1;;n--){var e=this.scopeStack[n];if(e.flags&(rl|wa|Cs)&&!(e.flags&Su))return e}};var ol=function(e,t,i){this.type="",this.start=t,this.end=0,e.options.locations&&(this.loc=new il(e,i)),e.options.directSourceFile&&(this.sourceFile=e.options.directSourceFile),e.options.ranges&&(this.range=[t,0])},Sa=Ut.prototype;Sa.startNode=function(){return new ol(this,this.start,this.startLoc)};Sa.startNodeAt=function(n,e){return new ol(this,n,e)};function Pp(n,e,t,i){return n.type=e,n.end=t,this.options.locations&&(n.loc.end=i),this.options.ranges&&(n.range[1]=t),n}Sa.finishNode=function(n,e){return Pp.call(this,n,e,this.lastTokEnd,this.lastTokEndLoc)};Sa.finishNodeAt=function(n,e,t,i){return Pp.call(this,n,e,t,i)};Sa.copyNode=function(n){var e=new ol(this,n.start,this.startLoc);for(var t in n)e[t]=n[t];return e};var U_="Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz",Lp="ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS",Np=Lp+" Extended_Pictographic",Dp=Np,Fp=Dp+" EBase EComp EMod EPres ExtPict",Op=Fp,B_=Op,z_={9:Lp,10:Np,11:Dp,12:Fp,13:Op,14:B_},V_="Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji",H_={9:"",10:"",11:"",12:"",13:"",14:V_},pp="Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu",Up="Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb",Bp=Up+" Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd",zp=Bp+" Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho",Vp=zp+" Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi",Hp=Vp+" Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith",G_=Hp+" "+U_,W_={9:Up,10:Bp,11:zp,12:Vp,13:Hp,14:G_},Gp={};function q_(n){var e=Gp[n]={binary:ts(z_[n]+" "+pp),binaryOfStrings:ts(H_[n]),nonBinary:{General_Category:ts(pp),Script:ts(W_[n])}};e.nonBinary.Script_Extensions=e.nonBinary.Script,e.nonBinary.gc=e.nonBinary.General_Category,e.nonBinary.sc=e.nonBinary.Script,e.nonBinary.scx=e.nonBinary.Script_Extensions}for(Zo=0,gu=[9,10,11,12,13,14];Zo<gu.length;Zo+=1)mp=gu[Zo],q_(mp);var mp,Zo,gu,xe=Ut.prototype,_u=function(e,t){this.parent=e,this.mark=null};_u.prototype.separatedFrom=function(e){for(var t=this;t;t=t.parent)t.mark=this;for(var i=e;i;i=i.parent)if(i.mark===this)return i!==e&&i!==this;return e!==this};var ii=function(e){this.parser=e,this.validFlags="gim"+(e.options.ecmaVersion>=6?"uy":"")+(e.options.ecmaVersion>=9?"s":"")+(e.options.ecmaVersion>=13?"d":"")+(e.options.ecmaVersion>=15?"v":""),this.unicodeProperties=Gp[e.options.ecmaVersion>=14?14:e.options.ecmaVersion],this.source="",this.flags="",this.start=0,this.switchU=!1,this.switchV=!1,this.switchN=!1,this.pos=0,this.lastIntValue=0,this.lastStringValue="",this.lastAssertionIsQuantifiable=!1,this.numCapturingParens=0,this.maxBackReference=0,this.groupNames=Object.create(null),this.backReferenceNames=[],this.branchID=null};ii.prototype.reset=function(e,t,i){var s=i.indexOf("v")!==-1,r=i.indexOf("u")!==-1;this.start=e|0,this.source=t+"",this.flags=i,s&&this.parser.options.ecmaVersion>=15?(this.switchU=!0,this.switchV=!0,this.switchN=!0):(this.switchU=r&&this.parser.options.ecmaVersion>=6,this.switchV=!1,this.switchN=r&&this.parser.options.ecmaVersion>=9)};ii.prototype.raise=function(e){this.parser.raiseRecoverable(this.start,"Invalid regular expression: /"+this.source+"/: "+e)};ii.prototype.at=function(e,t){t===void 0&&(t=!1);var i=this.source,s=i.length;if(e>=s)return-1;var r=i.charCodeAt(e);if(!(t||this.switchU)||r<=55295||r>=57344||e+1>=s)return r;var a=i.charCodeAt(e+1);return a>=56320&&a<=57343?(r<<10)+a-56613888:r};ii.prototype.nextIndex=function(e,t){t===void 0&&(t=!1);var i=this.source,s=i.length;if(e>=s)return s;var r=i.charCodeAt(e),a;return!(t||this.switchU)||r<=55295||r>=57344||e+1>=s||(a=i.charCodeAt(e+1))<56320||a>57343?e+1:e+2};ii.prototype.current=function(e){return e===void 0&&(e=!1),this.at(this.pos,e)};ii.prototype.lookahead=function(e){return e===void 0&&(e=!1),this.at(this.nextIndex(this.pos,e),e)};ii.prototype.advance=function(e){e===void 0&&(e=!1),this.pos=this.nextIndex(this.pos,e)};ii.prototype.eat=function(e,t){return t===void 0&&(t=!1),this.current(t)===e?(this.advance(t),!0):!1};ii.prototype.eatChars=function(e,t){t===void 0&&(t=!1);for(var i=this.pos,s=0,r=e;s<r.length;s+=1){var a=r[s],o=this.at(i,t);if(o===-1||o!==a)return!1;i=this.nextIndex(i,t)}return this.pos=i,!0};xe.validateRegExpFlags=function(n){for(var e=n.validFlags,t=n.flags,i=!1,s=!1,r=0;r<t.length;r++){var a=t.charAt(r);e.indexOf(a)===-1&&this.raise(n.start,"Invalid regular expression flag"),t.indexOf(a,r+1)>-1&&this.raise(n.start,"Duplicate regular expression flag"),a==="u"&&(i=!0),a==="v"&&(s=!0)}this.options.ecmaVersion>=15&&i&&s&&this.raise(n.start,"Invalid regular expression flag")};function X_(n){for(var e in n)return!0;return!1}xe.validateRegExpPattern=function(n){this.regexp_pattern(n),!n.switchN&&this.options.ecmaVersion>=9&&X_(n.groupNames)&&(n.switchN=!0,this.regexp_pattern(n))};xe.regexp_pattern=function(n){n.pos=0,n.lastIntValue=0,n.lastStringValue="",n.lastAssertionIsQuantifiable=!1,n.numCapturingParens=0,n.maxBackReference=0,n.groupNames=Object.create(null),n.backReferenceNames.length=0,n.branchID=null,this.regexp_disjunction(n),n.pos!==n.source.length&&(n.eat(41)&&n.raise("Unmatched ')'"),(n.eat(93)||n.eat(125))&&n.raise("Lone quantifier brackets")),n.maxBackReference>n.numCapturingParens&&n.raise("Invalid escape");for(var e=0,t=n.backReferenceNames;e<t.length;e+=1){var i=t[e];n.groupNames[i]||n.raise("Invalid named capture referenced")}};xe.regexp_disjunction=function(n){var e=this.options.ecmaVersion>=16;for(e&&(n.branchID=new _u(n.branchID)),this.regexp_alternative(n);n.eat(124);)e&&(n.branchID=new _u(n.branchID.parent)),this.regexp_alternative(n);e&&(n.branchID=n.branchID.parent),this.regexp_eatQuantifier(n,!0)&&n.raise("Nothing to repeat"),n.eat(123)&&n.raise("Lone quantifier brackets")};xe.regexp_alternative=function(n){for(;n.pos<n.source.length&&this.regexp_eatTerm(n););};xe.regexp_eatTerm=function(n){return this.regexp_eatAssertion(n)?(n.lastAssertionIsQuantifiable&&this.regexp_eatQuantifier(n)&&n.switchU&&n.raise("Invalid quantifier"),!0):(n.switchU?this.regexp_eatAtom(n):this.regexp_eatExtendedAtom(n))?(this.regexp_eatQuantifier(n),!0):!1};xe.regexp_eatAssertion=function(n){var e=n.pos;if(n.lastAssertionIsQuantifiable=!1,n.eat(94)||n.eat(36))return!0;if(n.eat(92)){if(n.eat(66)||n.eat(98))return!0;n.pos=e}if(n.eat(40)&&n.eat(63)){var t=!1;if(this.options.ecmaVersion>=9&&(t=n.eat(60)),n.eat(61)||n.eat(33))return this.regexp_disjunction(n),n.eat(41)||n.raise("Unterminated group"),n.lastAssertionIsQuantifiable=!t,!0}return n.pos=e,!1};xe.regexp_eatQuantifier=function(n,e){return e===void 0&&(e=!1),this.regexp_eatQuantifierPrefix(n,e)?(n.eat(63),!0):!1};xe.regexp_eatQuantifierPrefix=function(n,e){return n.eat(42)||n.eat(43)||n.eat(63)||this.regexp_eatBracedQuantifier(n,e)};xe.regexp_eatBracedQuantifier=function(n,e){var t=n.pos;if(n.eat(123)){var i=0,s=-1;if(this.regexp_eatDecimalDigits(n)&&(i=n.lastIntValue,n.eat(44)&&this.regexp_eatDecimalDigits(n)&&(s=n.lastIntValue),n.eat(125)))return s!==-1&&s<i&&!e&&n.raise("numbers out of order in {} quantifier"),!0;n.switchU&&!e&&n.raise("Incomplete quantifier"),n.pos=t}return!1};xe.regexp_eatAtom=function(n){return this.regexp_eatPatternCharacters(n)||n.eat(46)||this.regexp_eatReverseSolidusAtomEscape(n)||this.regexp_eatCharacterClass(n)||this.regexp_eatUncapturingGroup(n)||this.regexp_eatCapturingGroup(n)};xe.regexp_eatReverseSolidusAtomEscape=function(n){var e=n.pos;if(n.eat(92)){if(this.regexp_eatAtomEscape(n))return!0;n.pos=e}return!1};xe.regexp_eatUncapturingGroup=function(n){var e=n.pos;if(n.eat(40)){if(n.eat(63)){if(this.options.ecmaVersion>=16){var t=this.regexp_eatModifiers(n),i=n.eat(45);if(t||i){for(var s=0;s<t.length;s++){var r=t.charAt(s);t.indexOf(r,s+1)>-1&&n.raise("Duplicate regular expression modifiers")}if(i){var a=this.regexp_eatModifiers(n);!t&&!a&&n.current()===58&&n.raise("Invalid regular expression modifiers");for(var o=0;o<a.length;o++){var l=a.charAt(o);(a.indexOf(l,o+1)>-1||t.indexOf(l)>-1)&&n.raise("Duplicate regular expression modifiers")}}}}if(n.eat(58)){if(this.regexp_disjunction(n),n.eat(41))return!0;n.raise("Unterminated group")}}n.pos=e}return!1};xe.regexp_eatCapturingGroup=function(n){if(n.eat(40)){if(this.options.ecmaVersion>=9?this.regexp_groupSpecifier(n):n.current()===63&&n.raise("Invalid group"),this.regexp_disjunction(n),n.eat(41))return n.numCapturingParens+=1,!0;n.raise("Unterminated group")}return!1};xe.regexp_eatModifiers=function(n){for(var e="",t=0;(t=n.current())!==-1&&j_(t);)e+=Ci(t),n.advance();return e};function j_(n){return n===105||n===109||n===115}xe.regexp_eatExtendedAtom=function(n){return n.eat(46)||this.regexp_eatReverseSolidusAtomEscape(n)||this.regexp_eatCharacterClass(n)||this.regexp_eatUncapturingGroup(n)||this.regexp_eatCapturingGroup(n)||this.regexp_eatInvalidBracedQuantifier(n)||this.regexp_eatExtendedPatternCharacter(n)};xe.regexp_eatInvalidBracedQuantifier=function(n){return this.regexp_eatBracedQuantifier(n,!0)&&n.raise("Nothing to repeat"),!1};xe.regexp_eatSyntaxCharacter=function(n){var e=n.current();return Wp(e)?(n.lastIntValue=e,n.advance(),!0):!1};function Wp(n){return n===36||n>=40&&n<=43||n===46||n===63||n>=91&&n<=94||n>=123&&n<=125}xe.regexp_eatPatternCharacters=function(n){for(var e=n.pos,t=0;(t=n.current())!==-1&&!Wp(t);)n.advance();return n.pos!==e};xe.regexp_eatExtendedPatternCharacter=function(n){var e=n.current();return e!==-1&&e!==36&&!(e>=40&&e<=43)&&e!==46&&e!==63&&e!==91&&e!==94&&e!==124?(n.advance(),!0):!1};xe.regexp_groupSpecifier=function(n){if(n.eat(63)){this.regexp_eatGroupName(n)||n.raise("Invalid group");var e=this.options.ecmaVersion>=16,t=n.groupNames[n.lastStringValue];if(t)if(e)for(var i=0,s=t;i<s.length;i+=1){var r=s[i];r.separatedFrom(n.branchID)||n.raise("Duplicate capture group name")}else n.raise("Duplicate capture group name");e?(t||(n.groupNames[n.lastStringValue]=[])).push(n.branchID):n.groupNames[n.lastStringValue]=!0}};xe.regexp_eatGroupName=function(n){if(n.lastStringValue="",n.eat(60)){if(this.regexp_eatRegExpIdentifierName(n)&&n.eat(62))return!0;n.raise("Invalid capture group name")}return!1};xe.regexp_eatRegExpIdentifierName=function(n){if(n.lastStringValue="",this.regexp_eatRegExpIdentifierStart(n)){for(n.lastStringValue+=Ci(n.lastIntValue);this.regexp_eatRegExpIdentifierPart(n);)n.lastStringValue+=Ci(n.lastIntValue);return!0}return!1};xe.regexp_eatRegExpIdentifierStart=function(n){var e=n.pos,t=this.options.ecmaVersion>=11,i=n.current(t);return n.advance(t),i===92&&this.regexp_eatRegExpUnicodeEscapeSequence(n,t)&&(i=n.lastIntValue),$_(i)?(n.lastIntValue=i,!0):(n.pos=e,!1)};function $_(n){return ni(n,!0)||n===36||n===95}xe.regexp_eatRegExpIdentifierPart=function(n){var e=n.pos,t=this.options.ecmaVersion>=11,i=n.current(t);return n.advance(t),i===92&&this.regexp_eatRegExpUnicodeEscapeSequence(n,t)&&(i=n.lastIntValue),Y_(i)?(n.lastIntValue=i,!0):(n.pos=e,!1)};function Y_(n){return Ti(n,!0)||n===36||n===95||n===8204||n===8205}xe.regexp_eatAtomEscape=function(n){return this.regexp_eatBackReference(n)||this.regexp_eatCharacterClassEscape(n)||this.regexp_eatCharacterEscape(n)||n.switchN&&this.regexp_eatKGroupName(n)?!0:(n.switchU&&(n.current()===99&&n.raise("Invalid unicode escape"),n.raise("Invalid escape")),!1)};xe.regexp_eatBackReference=function(n){var e=n.pos;if(this.regexp_eatDecimalEscape(n)){var t=n.lastIntValue;if(n.switchU)return t>n.maxBackReference&&(n.maxBackReference=t),!0;if(t<=n.numCapturingParens)return!0;n.pos=e}return!1};xe.regexp_eatKGroupName=function(n){if(n.eat(107)){if(this.regexp_eatGroupName(n))return n.backReferenceNames.push(n.lastStringValue),!0;n.raise("Invalid named reference")}return!1};xe.regexp_eatCharacterEscape=function(n){return this.regexp_eatControlEscape(n)||this.regexp_eatCControlLetter(n)||this.regexp_eatZero(n)||this.regexp_eatHexEscapeSequence(n)||this.regexp_eatRegExpUnicodeEscapeSequence(n,!1)||!n.switchU&&this.regexp_eatLegacyOctalEscapeSequence(n)||this.regexp_eatIdentityEscape(n)};xe.regexp_eatCControlLetter=function(n){var e=n.pos;if(n.eat(99)){if(this.regexp_eatControlLetter(n))return!0;n.pos=e}return!1};xe.regexp_eatZero=function(n){return n.current()===48&&!ll(n.lookahead())?(n.lastIntValue=0,n.advance(),!0):!1};xe.regexp_eatControlEscape=function(n){var e=n.current();return e===116?(n.lastIntValue=9,n.advance(),!0):e===110?(n.lastIntValue=10,n.advance(),!0):e===118?(n.lastIntValue=11,n.advance(),!0):e===102?(n.lastIntValue=12,n.advance(),!0):e===114?(n.lastIntValue=13,n.advance(),!0):!1};xe.regexp_eatControlLetter=function(n){var e=n.current();return qp(e)?(n.lastIntValue=e%32,n.advance(),!0):!1};function qp(n){return n>=65&&n<=90||n>=97&&n<=122}xe.regexp_eatRegExpUnicodeEscapeSequence=function(n,e){e===void 0&&(e=!1);var t=n.pos,i=e||n.switchU;if(n.eat(117)){if(this.regexp_eatFixedHexDigits(n,4)){var s=n.lastIntValue;if(i&&s>=55296&&s<=56319){var r=n.pos;if(n.eat(92)&&n.eat(117)&&this.regexp_eatFixedHexDigits(n,4)){var a=n.lastIntValue;if(a>=56320&&a<=57343)return n.lastIntValue=(s-55296)*1024+(a-56320)+65536,!0}n.pos=r,n.lastIntValue=s}return!0}if(i&&n.eat(123)&&this.regexp_eatHexDigits(n)&&n.eat(125)&&K_(n.lastIntValue))return!0;i&&n.raise("Invalid unicode escape"),n.pos=t}return!1};function K_(n){return n>=0&&n<=1114111}xe.regexp_eatIdentityEscape=function(n){if(n.switchU)return this.regexp_eatSyntaxCharacter(n)?!0:n.eat(47)?(n.lastIntValue=47,!0):!1;var e=n.current();return e!==99&&(!n.switchN||e!==107)?(n.lastIntValue=e,n.advance(),!0):!1};xe.regexp_eatDecimalEscape=function(n){n.lastIntValue=0;var e=n.current();if(e>=49&&e<=57){do n.lastIntValue=10*n.lastIntValue+(e-48),n.advance();while((e=n.current())>=48&&e<=57);return!0}return!1};var Xp=0,Ri=1,In=2;xe.regexp_eatCharacterClassEscape=function(n){var e=n.current();if(J_(e))return n.lastIntValue=-1,n.advance(),Ri;var t=!1;if(n.switchU&&this.options.ecmaVersion>=9&&((t=e===80)||e===112)){n.lastIntValue=-1,n.advance();var i;if(n.eat(123)&&(i=this.regexp_eatUnicodePropertyValueExpression(n))&&n.eat(125))return t&&i===In&&n.raise("Invalid property name"),i;n.raise("Invalid property name")}return Xp};function J_(n){return n===100||n===68||n===115||n===83||n===119||n===87}xe.regexp_eatUnicodePropertyValueExpression=function(n){var e=n.pos;if(this.regexp_eatUnicodePropertyName(n)&&n.eat(61)){var t=n.lastStringValue;if(this.regexp_eatUnicodePropertyValue(n)){var i=n.lastStringValue;return this.regexp_validateUnicodePropertyNameAndValue(n,t,i),Ri}}if(n.pos=e,this.regexp_eatLoneUnicodePropertyNameOrValue(n)){var s=n.lastStringValue;return this.regexp_validateUnicodePropertyNameOrValue(n,s)}return Xp};xe.regexp_validateUnicodePropertyNameAndValue=function(n,e,t){Tr(n.unicodeProperties.nonBinary,e)||n.raise("Invalid property name"),n.unicodeProperties.nonBinary[e].test(t)||n.raise("Invalid property value")};xe.regexp_validateUnicodePropertyNameOrValue=function(n,e){if(n.unicodeProperties.binary.test(e))return Ri;if(n.switchV&&n.unicodeProperties.binaryOfStrings.test(e))return In;n.raise("Invalid property name")};xe.regexp_eatUnicodePropertyName=function(n){var e=0;for(n.lastStringValue="";jp(e=n.current());)n.lastStringValue+=Ci(e),n.advance();return n.lastStringValue!==""};function jp(n){return qp(n)||n===95}xe.regexp_eatUnicodePropertyValue=function(n){var e=0;for(n.lastStringValue="";Z_(e=n.current());)n.lastStringValue+=Ci(e),n.advance();return n.lastStringValue!==""};function Z_(n){return jp(n)||ll(n)}xe.regexp_eatLoneUnicodePropertyNameOrValue=function(n){return this.regexp_eatUnicodePropertyValue(n)};xe.regexp_eatCharacterClass=function(n){if(n.eat(91)){var e=n.eat(94),t=this.regexp_classContents(n);return n.eat(93)||n.raise("Unterminated character class"),e&&t===In&&n.raise("Negated character class may contain strings"),!0}return!1};xe.regexp_classContents=function(n){return n.current()===93?Ri:n.switchV?this.regexp_classSetExpression(n):(this.regexp_nonEmptyClassRanges(n),Ri)};xe.regexp_nonEmptyClassRanges=function(n){for(;this.regexp_eatClassAtom(n);){var e=n.lastIntValue;if(n.eat(45)&&this.regexp_eatClassAtom(n)){var t=n.lastIntValue;n.switchU&&(e===-1||t===-1)&&n.raise("Invalid character class"),e!==-1&&t!==-1&&e>t&&n.raise("Range out of order in character class")}}};xe.regexp_eatClassAtom=function(n){var e=n.pos;if(n.eat(92)){if(this.regexp_eatClassEscape(n))return!0;if(n.switchU){var t=n.current();(t===99||Kp(t))&&n.raise("Invalid class escape"),n.raise("Invalid escape")}n.pos=e}var i=n.current();return i!==93?(n.lastIntValue=i,n.advance(),!0):!1};xe.regexp_eatClassEscape=function(n){var e=n.pos;if(n.eat(98))return n.lastIntValue=8,!0;if(n.switchU&&n.eat(45))return n.lastIntValue=45,!0;if(!n.switchU&&n.eat(99)){if(this.regexp_eatClassControlLetter(n))return!0;n.pos=e}return this.regexp_eatCharacterClassEscape(n)||this.regexp_eatCharacterEscape(n)};xe.regexp_classSetExpression=function(n){var e=Ri,t;if(!this.regexp_eatClassSetRange(n))if(t=this.regexp_eatClassSetOperand(n)){t===In&&(e=In);for(var i=n.pos;n.eatChars([38,38]);){if(n.current()!==38&&(t=this.regexp_eatClassSetOperand(n))){t!==In&&(e=Ri);continue}n.raise("Invalid character in character class")}if(i!==n.pos)return e;for(;n.eatChars([45,45]);)this.regexp_eatClassSetOperand(n)||n.raise("Invalid character in character class");if(i!==n.pos)return e}else n.raise("Invalid character in character class");for(;;)if(!this.regexp_eatClassSetRange(n)){if(t=this.regexp_eatClassSetOperand(n),!t)return e;t===In&&(e=In)}};xe.regexp_eatClassSetRange=function(n){var e=n.pos;if(this.regexp_eatClassSetCharacter(n)){var t=n.lastIntValue;if(n.eat(45)&&this.regexp_eatClassSetCharacter(n)){var i=n.lastIntValue;return t!==-1&&i!==-1&&t>i&&n.raise("Range out of order in character class"),!0}n.pos=e}return!1};xe.regexp_eatClassSetOperand=function(n){return this.regexp_eatClassSetCharacter(n)?Ri:this.regexp_eatClassStringDisjunction(n)||this.regexp_eatNestedClass(n)};xe.regexp_eatNestedClass=function(n){var e=n.pos;if(n.eat(91)){var t=n.eat(94),i=this.regexp_classContents(n);if(n.eat(93))return t&&i===In&&n.raise("Negated character class may contain strings"),i;n.pos=e}if(n.eat(92)){var s=this.regexp_eatCharacterClassEscape(n);if(s)return s;n.pos=e}return null};xe.regexp_eatClassStringDisjunction=function(n){var e=n.pos;if(n.eatChars([92,113])){if(n.eat(123)){var t=this.regexp_classStringDisjunctionContents(n);if(n.eat(125))return t}else n.raise("Invalid escape");n.pos=e}return null};xe.regexp_classStringDisjunctionContents=function(n){for(var e=this.regexp_classString(n);n.eat(124);)this.regexp_classString(n)===In&&(e=In);return e};xe.regexp_classString=function(n){for(var e=0;this.regexp_eatClassSetCharacter(n);)e++;return e===1?Ri:In};xe.regexp_eatClassSetCharacter=function(n){var e=n.pos;if(n.eat(92))return this.regexp_eatCharacterEscape(n)||this.regexp_eatClassSetReservedPunctuator(n)?!0:n.eat(98)?(n.lastIntValue=8,!0):(n.pos=e,!1);var t=n.current();return t<0||t===n.lookahead()&&Q_(t)||ew(t)?!1:(n.advance(),n.lastIntValue=t,!0)};function Q_(n){return n===33||n>=35&&n<=38||n>=42&&n<=44||n===46||n>=58&&n<=64||n===94||n===96||n===126}function ew(n){return n===40||n===41||n===45||n===47||n>=91&&n<=93||n>=123&&n<=125}xe.regexp_eatClassSetReservedPunctuator=function(n){var e=n.current();return tw(e)?(n.lastIntValue=e,n.advance(),!0):!1};function tw(n){return n===33||n===35||n===37||n===38||n===44||n===45||n>=58&&n<=62||n===64||n===96||n===126}xe.regexp_eatClassControlLetter=function(n){var e=n.current();return ll(e)||e===95?(n.lastIntValue=e%32,n.advance(),!0):!1};xe.regexp_eatHexEscapeSequence=function(n){var e=n.pos;if(n.eat(120)){if(this.regexp_eatFixedHexDigits(n,2))return!0;n.switchU&&n.raise("Invalid escape"),n.pos=e}return!1};xe.regexp_eatDecimalDigits=function(n){var e=n.pos,t=0;for(n.lastIntValue=0;ll(t=n.current());)n.lastIntValue=10*n.lastIntValue+(t-48),n.advance();return n.pos!==e};function ll(n){return n>=48&&n<=57}xe.regexp_eatHexDigits=function(n){var e=n.pos,t=0;for(n.lastIntValue=0;$p(t=n.current());)n.lastIntValue=16*n.lastIntValue+Yp(t),n.advance();return n.pos!==e};function $p(n){return n>=48&&n<=57||n>=65&&n<=70||n>=97&&n<=102}function Yp(n){return n>=65&&n<=70?10+(n-65):n>=97&&n<=102?10+(n-97):n-48}xe.regexp_eatLegacyOctalEscapeSequence=function(n){if(this.regexp_eatOctalDigit(n)){var e=n.lastIntValue;if(this.regexp_eatOctalDigit(n)){var t=n.lastIntValue;e<=3&&this.regexp_eatOctalDigit(n)?n.lastIntValue=e*64+t*8+n.lastIntValue:n.lastIntValue=e*8+t}else n.lastIntValue=e;return!0}return!1};xe.regexp_eatOctalDigit=function(n){var e=n.current();return Kp(e)?(n.lastIntValue=e-48,n.advance(),!0):(n.lastIntValue=0,!1)};function Kp(n){return n>=48&&n<=55}xe.regexp_eatFixedHexDigits=function(n,e){var t=n.pos;n.lastIntValue=0;for(var i=0;i<e;++i){var s=n.current();if(!$p(s))return n.pos=t,!1;n.lastIntValue=16*n.lastIntValue+Yp(s),n.advance()}return!0};var Tu=function(e){this.type=e.type,this.value=e.value,this.start=e.start,this.end=e.end,e.options.locations&&(this.loc=new il(e,e.startLoc,e.endLoc)),e.options.ranges&&(this.range=[e.start,e.end])},Ke=Ut.prototype;Ke.next=function(n){!n&&this.type.keyword&&this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword "+this.type.keyword),this.options.onToken&&this.options.onToken(new Tu(this)),this.lastTokEnd=this.end,this.lastTokStart=this.start,this.lastTokEndLoc=this.endLoc,this.lastTokStartLoc=this.startLoc,this.nextToken()};Ke.getToken=function(){return this.next(),new Tu(this)};typeof Symbol<"u"&&(Ke[Symbol.iterator]=function(){var n=this;return{next:function(){var e=n.getToken();return{done:e.type===x.eof,value:e}}}});Ke.nextToken=function(){var n=this.curContext();if((!n||!n.preserveSpace)&&this.skipSpace(),this.start=this.pos,this.options.locations&&(this.startLoc=this.curPosition()),this.pos>=this.input.length)return this.finishToken(x.eof);if(n.override)return n.override(this);this.readToken(this.fullCharCodeAtPos())};Ke.readToken=function(n){return ni(n,this.options.ecmaVersion>=6)||n===92?this.readWord():this.getTokenFromCode(n)};Ke.fullCharCodeAt=function(n){var e=this.input.charCodeAt(n);if(e<=55295||e>=56320)return e;var t=this.input.charCodeAt(n+1);return t<=56319||t>=57344?e:(e<<10)+t-56613888};Ke.fullCharCodeAtPos=function(){return this.fullCharCodeAt(this.pos)};Ke.skipBlockComment=function(){var n=this.options.onComment&&this.curPosition(),e=this.pos,t=this.input.indexOf("*/",this.pos+=2);if(t===-1&&this.raise(this.pos-2,"Unterminated comment"),this.pos=t+2,this.options.locations)for(var i=void 0,s=e;(i=vp(this.input,s,this.pos))>-1;)++this.curLine,s=this.lineStart=i;this.options.onComment&&this.options.onComment(!0,this.input.slice(e+2,t),e,this.pos,n,this.curPosition())};Ke.skipLineComment=function(n){for(var e=this.pos,t=this.options.onComment&&this.curPosition(),i=this.input.charCodeAt(this.pos+=n);this.pos<this.input.length&&!Er(i);)i=this.input.charCodeAt(++this.pos);this.options.onComment&&this.options.onComment(!1,this.input.slice(e+n,this.pos),e,this.pos,t,this.curPosition())};Ke.skipSpace=function(){e:for(;this.pos<this.input.length;){var n=this.input.charCodeAt(this.pos);switch(n){case 32:case 160:++this.pos;break;case 13:this.input.charCodeAt(this.pos+1)===10&&++this.pos;case 10:case 8232:case 8233:++this.pos,this.options.locations&&(++this.curLine,this.lineStart=this.pos);break;case 47:switch(this.input.charCodeAt(this.pos+1)){case 42:this.skipBlockComment();break;case 47:this.skipLineComment(2);break;default:break e}break;default:if(n>8&&n<14||n>=5760&&yp.test(String.fromCharCode(n)))++this.pos;else break e}}};Ke.finishToken=function(n,e){this.end=this.pos,this.options.locations&&(this.endLoc=this.curPosition());var t=this.type;this.type=n,this.value=e,this.updateContext(t)};Ke.readToken_dot=function(){var n=this.input.charCodeAt(this.pos+1);if(n>=48&&n<=57)return this.readNumber(!0);var e=this.input.charCodeAt(this.pos+2);return this.options.ecmaVersion>=6&&n===46&&e===46?(this.pos+=3,this.finishToken(x.ellipsis)):(++this.pos,this.finishToken(x.dot))};Ke.readToken_slash=function(){var n=this.input.charCodeAt(this.pos+1);return this.exprAllowed?(++this.pos,this.readRegexp()):n===61?this.finishOp(x.assign,2):this.finishOp(x.slash,1)};Ke.readToken_mult_modulo_exp=function(n){var e=this.input.charCodeAt(this.pos+1),t=1,i=n===42?x.star:x.modulo;return this.options.ecmaVersion>=7&&n===42&&e===42&&(++t,i=x.starstar,e=this.input.charCodeAt(this.pos+2)),e===61?this.finishOp(x.assign,t+1):this.finishOp(i,t)};Ke.readToken_pipe_amp=function(n){var e=this.input.charCodeAt(this.pos+1);if(e===n){if(this.options.ecmaVersion>=12){var t=this.input.charCodeAt(this.pos+2);if(t===61)return this.finishOp(x.assign,3)}return this.finishOp(n===124?x.logicalOR:x.logicalAND,2)}return e===61?this.finishOp(x.assign,2):this.finishOp(n===124?x.bitwiseOR:x.bitwiseAND,1)};Ke.readToken_caret=function(){var n=this.input.charCodeAt(this.pos+1);return n===61?this.finishOp(x.assign,2):this.finishOp(x.bitwiseXOR,1)};Ke.readToken_plus_min=function(n){var e=this.input.charCodeAt(this.pos+1);return e===n?e===45&&!this.inModule&&this.input.charCodeAt(this.pos+2)===62&&(this.lastTokEnd===0||cn.test(this.input.slice(this.lastTokEnd,this.pos)))?(this.skipLineComment(3),this.skipSpace(),this.nextToken()):this.finishOp(x.incDec,2):e===61?this.finishOp(x.assign,2):this.finishOp(x.plusMin,1)};Ke.readToken_lt_gt=function(n){var e=this.input.charCodeAt(this.pos+1),t=1;return e===n?(t=n===62&&this.input.charCodeAt(this.pos+2)===62?3:2,this.input.charCodeAt(this.pos+t)===61?this.finishOp(x.assign,t+1):this.finishOp(x.bitShift,t)):e===33&&n===60&&!this.inModule&&this.input.charCodeAt(this.pos+2)===45&&this.input.charCodeAt(this.pos+3)===45?(this.skipLineComment(4),this.skipSpace(),this.nextToken()):(e===61&&(t=2),this.finishOp(x.relational,t))};Ke.readToken_eq_excl=function(n){var e=this.input.charCodeAt(this.pos+1);return e===61?this.finishOp(x.equality,this.input.charCodeAt(this.pos+2)===61?3:2):n===61&&e===62&&this.options.ecmaVersion>=6?(this.pos+=2,this.finishToken(x.arrow)):this.finishOp(n===61?x.eq:x.prefix,1)};Ke.readToken_question=function(){var n=this.options.ecmaVersion;if(n>=11){var e=this.input.charCodeAt(this.pos+1);if(e===46){var t=this.input.charCodeAt(this.pos+2);if(t<48||t>57)return this.finishOp(x.questionDot,2)}if(e===63){if(n>=12){var i=this.input.charCodeAt(this.pos+2);if(i===61)return this.finishOp(x.assign,3)}return this.finishOp(x.coalesce,2)}}return this.finishOp(x.question,1)};Ke.readToken_numberSign=function(){var n=this.options.ecmaVersion,e=35;if(n>=13&&this.pos<this.input.length-1&&(++this.pos,e=this.fullCharCodeAtPos(),ni(e,!0)||e===92))return this.finishToken(x.privateId,this.readWord1());this.raise(this.pos,"Unexpected character '"+Ci(e)+"'")};Ke.getTokenFromCode=function(n){switch(n){case 46:return this.readToken_dot();case 40:return++this.pos,this.finishToken(x.parenL);case 41:return++this.pos,this.finishToken(x.parenR);case 59:return++this.pos,this.finishToken(x.semi);case 44:return++this.pos,this.finishToken(x.comma);case 91:return++this.pos,this.finishToken(x.bracketL);case 93:return++this.pos,this.finishToken(x.bracketR);case 123:return++this.pos,this.finishToken(x.braceL);case 125:return++this.pos,this.finishToken(x.braceR);case 58:return++this.pos,this.finishToken(x.colon);case 96:if(this.options.ecmaVersion<6)break;return++this.pos,this.finishToken(x.backQuote);case 48:var e=this.input.charCodeAt(this.pos+1);if(e===120||e===88)return this.readRadixNumber(16);if(this.options.ecmaVersion>=6){if(e===111||e===79)return this.readRadixNumber(8);if(e===98||e===66)return this.readRadixNumber(2)}case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return this.readNumber(!1);case 34:case 39:return this.readString(n);case 47:return this.readToken_slash();case 37:case 42:return this.readToken_mult_modulo_exp(n);case 124:case 38:return this.readToken_pipe_amp(n);case 94:return this.readToken_caret();case 43:case 45:return this.readToken_plus_min(n);case 60:case 62:return this.readToken_lt_gt(n);case 61:case 33:return this.readToken_eq_excl(n);case 63:return this.readToken_question();case 126:return this.finishOp(x.prefix,1);case 35:return this.readToken_numberSign()}this.raise(this.pos,"Unexpected character '"+Ci(n)+"'")};Ke.finishOp=function(n,e){var t=this.input.slice(this.pos,this.pos+e);return this.pos+=e,this.finishToken(n,t)};Ke.readRegexp=function(){for(var n,e,t=this.pos;;){this.pos>=this.input.length&&this.raise(t,"Unterminated regular expression");var i=this.input.charAt(this.pos);if(cn.test(i)&&this.raise(t,"Unterminated regular expression"),n)n=!1;else{if(i==="[")e=!0;else if(i==="]"&&e)e=!1;else if(i==="/"&&!e)break;n=i==="\\"}++this.pos}var s=this.input.slice(t,this.pos);++this.pos;var r=this.pos,a=this.readWord1();this.containsEsc&&this.unexpected(r);var o=this.regexpState||(this.regexpState=new ii(this));o.reset(t,s,a),this.validateRegExpFlags(o),this.validateRegExpPattern(o);var l=null;try{l=new RegExp(s,a)}catch{}return this.finishToken(x.regexp,{pattern:s,flags:a,value:l})};Ke.readInt=function(n,e,t){for(var i=this.options.ecmaVersion>=12&&e===void 0,s=t&&this.input.charCodeAt(this.pos)===48,r=this.pos,a=0,o=0,l=0,c=e??1/0;l<c;++l,++this.pos){var u=this.input.charCodeAt(this.pos),h=void 0;if(i&&u===95){s&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed in legacy octal numeric literals"),o===95&&this.raiseRecoverable(this.pos,"Numeric separator must be exactly one underscore"),l===0&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed at the first of digits"),o=u;continue}if(u>=97?h=u-97+10:u>=65?h=u-65+10:u>=48&&u<=57?h=u-48:h=1/0,h>=n)break;o=u,a=a*n+h}return i&&o===95&&this.raiseRecoverable(this.pos-1,"Numeric separator is not allowed at the last of digits"),this.pos===r||e!=null&&this.pos-r!==e?null:a};function nw(n,e){return e?parseInt(n,8):parseFloat(n.replace(/_/g,""))}function Jp(n){return typeof BigInt!="function"?null:BigInt(n.replace(/_/g,""))}Ke.readRadixNumber=function(n){var e=this.pos;this.pos+=2;var t=this.readInt(n);return t==null&&this.raise(this.start+2,"Expected number in radix "+n),this.options.ecmaVersion>=11&&this.input.charCodeAt(this.pos)===110?(t=Jp(this.input.slice(e,this.pos)),++this.pos):ni(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(x.num,t)};Ke.readNumber=function(n){var e=this.pos;!n&&this.readInt(10,void 0,!0)===null&&this.raise(e,"Invalid number");var t=this.pos-e>=2&&this.input.charCodeAt(e)===48;t&&this.strict&&this.raise(e,"Invalid number");var i=this.input.charCodeAt(this.pos);if(!t&&!n&&this.options.ecmaVersion>=11&&i===110){var s=Jp(this.input.slice(e,this.pos));return++this.pos,ni(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(x.num,s)}t&&/[89]/.test(this.input.slice(e,this.pos))&&(t=!1),i===46&&!t&&(++this.pos,this.readInt(10),i=this.input.charCodeAt(this.pos)),(i===69||i===101)&&!t&&(i=this.input.charCodeAt(++this.pos),(i===43||i===45)&&++this.pos,this.readInt(10)===null&&this.raise(e,"Invalid number")),ni(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number");var r=nw(this.input.slice(e,this.pos),t);return this.finishToken(x.num,r)};Ke.readCodePoint=function(){var n=this.input.charCodeAt(this.pos),e;if(n===123){this.options.ecmaVersion<6&&this.unexpected();var t=++this.pos;e=this.readHexChar(this.input.indexOf("}",this.pos)-this.pos),++this.pos,e>1114111&&this.invalidStringToken(t,"Code point out of bounds")}else e=this.readHexChar(4);return e};Ke.readString=function(n){for(var e="",t=++this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated string constant");var i=this.input.charCodeAt(this.pos);if(i===n)break;i===92?(e+=this.input.slice(t,this.pos),e+=this.readEscapedChar(!1),t=this.pos):i===8232||i===8233?(this.options.ecmaVersion<10&&this.raise(this.start,"Unterminated string constant"),++this.pos,this.options.locations&&(this.curLine++,this.lineStart=this.pos)):(Er(i)&&this.raise(this.start,"Unterminated string constant"),++this.pos)}return e+=this.input.slice(t,this.pos++),this.finishToken(x.string,e)};var Zp={};Ke.tryReadTemplateToken=function(){this.inTemplateElement=!0;try{this.readTmplToken()}catch(n){if(n===Zp)this.readInvalidTemplateToken();else throw n}this.inTemplateElement=!1};Ke.invalidStringToken=function(n,e){if(this.inTemplateElement&&this.options.ecmaVersion>=9)throw Zp;this.raise(n,e)};Ke.readTmplToken=function(){for(var n="",e=this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated template");var t=this.input.charCodeAt(this.pos);if(t===96||t===36&&this.input.charCodeAt(this.pos+1)===123)return this.pos===this.start&&(this.type===x.template||this.type===x.invalidTemplate)?t===36?(this.pos+=2,this.finishToken(x.dollarBraceL)):(++this.pos,this.finishToken(x.backQuote)):(n+=this.input.slice(e,this.pos),this.finishToken(x.template,n));if(t===92)n+=this.input.slice(e,this.pos),n+=this.readEscapedChar(!0),e=this.pos;else if(Er(t)){switch(n+=this.input.slice(e,this.pos),++this.pos,t){case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:n+=`
`;break;default:n+=String.fromCharCode(t);break}this.options.locations&&(++this.curLine,this.lineStart=this.pos),e=this.pos}else++this.pos}};Ke.readInvalidTemplateToken=function(){for(;this.pos<this.input.length;this.pos++)switch(this.input[this.pos]){case"\\":++this.pos;break;case"$":if(this.input[this.pos+1]!=="{")break;case"`":return this.finishToken(x.invalidTemplate,this.input.slice(this.start,this.pos));case"\r":this.input[this.pos+1]===`
`&&++this.pos;case`
`:case"\u2028":case"\u2029":++this.curLine,this.lineStart=this.pos+1;break}this.raise(this.start,"Unterminated template")};Ke.readEscapedChar=function(n){var e=this.input.charCodeAt(++this.pos);switch(++this.pos,e){case 110:return`
`;case 114:return"\r";case 120:return String.fromCharCode(this.readHexChar(2));case 117:return Ci(this.readCodePoint());case 116:return"	";case 98:return"\b";case 118:return"\v";case 102:return"\f";case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:return this.options.locations&&(this.lineStart=this.pos,++this.curLine),"";case 56:case 57:if(this.strict&&this.invalidStringToken(this.pos-1,"Invalid escape sequence"),n){var t=this.pos-1;this.invalidStringToken(t,"Invalid escape sequence in template string")}default:if(e>=48&&e<=55){var i=this.input.substr(this.pos-1,3).match(/^[0-7]+/)[0],s=parseInt(i,8);return s>255&&(i=i.slice(0,-1),s=parseInt(i,8)),this.pos+=i.length-1,e=this.input.charCodeAt(this.pos),(i!=="0"||e===56||e===57)&&(this.strict||n)&&this.invalidStringToken(this.pos-1-i.length,n?"Octal literal in template string":"Octal literal in strict mode"),String.fromCharCode(s)}return Er(e)?(this.options.locations&&(this.lineStart=this.pos,++this.curLine),""):String.fromCharCode(e)}};Ke.readHexChar=function(n){var e=this.pos,t=this.readInt(16,n);return t===null&&this.invalidStringToken(e,"Bad character escape sequence"),t};Ke.readWord1=function(){this.containsEsc=!1;for(var n="",e=!0,t=this.pos,i=this.options.ecmaVersion>=6;this.pos<this.input.length;){var s=this.fullCharCodeAtPos();if(Ti(s,i))this.pos+=s<=65535?1:2;else if(s===92){this.containsEsc=!0,n+=this.input.slice(t,this.pos);var r=this.pos;this.input.charCodeAt(++this.pos)!==117&&this.invalidStringToken(this.pos,"Expecting Unicode escape sequence \\uXXXX"),++this.pos;var a=this.readCodePoint();(e?ni:Ti)(a,i)||this.invalidStringToken(r,"Invalid Unicode escape"),n+=Ci(a),t=this.pos}else break;e=!1}return n+this.input.slice(t,this.pos)};Ke.readWord=function(){var n=this.readWord1(),e=x.name;if(this.keywords.test(n)){var t=w_(n);(!this.containsEsc||t!==x._in&&t!==x._instanceof)&&(e=t)}return this.finishToken(e,n)};var iw="8.19.2";Ut.acorn={Parser:Ut,version:iw,defaultOptions:xu,Position:ya,SourceLocation:il,getLineInfo:wp,Node:ol,TokenType:at,tokTypes:x,keywordTypes:nl,TokContext:Xn,tokContexts:At,isIdentifierChar:Ti,isIdentifierStart:ni,Token:Tu,isNewLine:Er,lineBreak:cn,lineBreakG:S_,nonASCIIwhitespace:yp};function Qp(n,e){return Ut.parse(n,e)}var ct=class extends Error{constructor(e,t,i="error"){super(e),this.line=t,this.kind=i}},Rr=class extends Error{constructor(){super("halt"),this.halt=!0}};function rw(n){try{return{ast:Qp(n,{ecmaVersion:2022,locations:!0,sourceType:"script",allowReturnOutsideFunction:!0})}}catch(e){return{error:new ct(em(e,n),e.loc?e.loc.line:null,"syntax")}}}function em(n,e){let t=n.message.replace(/\s*\(\d+:\d+\)$/,""),i=n.loc&&e.split(`
`)[n.loc.line-1]||"";return/Unterminated string/.test(t)?'This text is missing its closing quote. Every " needs a partner ".':/Unterminated template/.test(t)?"This template text is missing its closing backtick `.":/Unexpected token \)/.test(t)||/Unexpected token/.test(t)&&/\)/.test(i)?"Something is out of place near here. Count your ( and ) brackets: each ( needs a ).":/Unexpected token \}/.test(t)?"A } is out of place here. Each { needs exactly one }.":/Unexpected end of input/.test(t)?"The code ends too early. A { or ( was opened but never closed.":/Unexpected token/.test(t)&&/\bfor\s*\(/.test(i)?"A for loop needs three parts split by ; like for (let i = 0; i < 5; i++)":/Unexpected token/.test(t)?"Something is out of place on this line. Check for a missing ( ) { } , or ;":/Assigning to rvalue|Invalid left-hand/.test(t)?"You can only put a value into a variable. Did you mean === to compare?":/has already been declared/.test(t)?t.replace(/Identifier '(.+)' has already been declared/,"The name '$1' is already used. Use a new name, or drop let/const to change it."):/Unexpected keyword/.test(t)?"A keyword is in the wrong place here.":/Unexpected character/.test(t)?'There is a character JavaScript does not understand on this line. Use straight quotes " and plain symbols.':t}function si(n){let e=String(n&&n.message||n),t;return(t=/^(\w+) is not defined/.exec(e))?`JavaScript doesn't know the word '${t[1]}'. Check the spelling: capital letters matter, and variables need let or const first.`:(t=/(\S+) is not a function/.exec(e))?`'${t[1]}' isn't a command you can call with (). Check the spelling.`:(t=/Cannot read propert(?:y|ies) of (undefined|null)(?: \(reading '(.+)'\))?/.exec(e))?`You tried to use .${t[2]||"something"} on ${t[1]}. That value is empty here.`:/Cannot access '(.+)' before initialization/.test(e)?e.replace(/Cannot access '(.+)' before initialization/,"'$1' is used before the line that creates it. Move the let/const line up."):/Assignment to constant/.test(e)?"A const can't change. Use let if the value needs to change.":/Maximum call stack/.test(e)?"A function kept calling itself forever. Add a stop condition.":e}function Ma(n,e,t){if(!(!n||typeof n.type!="string")){e(n,t);for(let i in n){if(i==="loc")continue;let s=n[i];Array.isArray(s)?s.forEach(r=>r&&typeof r.type=="string"&&Ma(r,e,n)):s&&typeof s.type=="string"&&Ma(s,e,n)}}}var aw=new Set(["ForStatement","WhileStatement","DoWhileStatement","ForOfStatement","ForInStatement"]),Cu=new Set(["ExpressionStatement","VariableDeclaration","IfStatement","ReturnStatement","ForStatement","WhileStatement","DoWhileStatement","ForOfStatement","ForInStatement","BreakStatement","ContinueStatement","ThrowStatement","SwitchStatement"]);function ow(n,e){let t=[],i=o=>`__G.l=${o.loc.start.line};`,s="if(++__G.n>__G.max)__G.tooLong();",r=(o,l="")=>{o&&(o.type==="BlockStatement"?t.push({pos:o.start+1,text:l}):(t.push({pos:o.start,text:"{"+l+(Cu.has(o.type)?i(o):"")}),t.push({pos:o.end,text:"}",after:!0})))};Ma(e,(o,l)=>{if((o.type==="Program"||o.type==="BlockStatement"||o.type==="StaticBlock")&&o.body)for(let c of o.body)Cu.has(c.type)&&t.push({pos:c.start,text:i(c)});if(o.type==="SwitchCase")for(let c of o.consequent)Cu.has(c.type)&&t.push({pos:c.start,text:i(c)});aw.has(o.type)&&r(o.body,s),o.type==="IfStatement"&&(o.consequent.type!=="BlockStatement"&&r(o.consequent),o.alternate&&o.alternate.type!=="BlockStatement"&&o.alternate.type!=="IfStatement"&&r(o.alternate)),(o.type==="FunctionDeclaration"||o.type==="FunctionExpression"||o.type==="ArrowFunctionExpression")&&o.body.type==="BlockStatement"&&t.push({pos:o.body.start+1,text:"if(++__G.d>__G.maxD)__G.tooDeep();try{",fn:!0})&&t.push({pos:o.body.end-1,text:"}finally{__G.d--}",after:!0})}),t.sort((o,l)=>l.pos-o.pos||(o.after?1:0)-(l.after?1:0));let a=n;for(let o of t)a=a.slice(0,o.pos)+o.text+a.slice(o.pos);return a}function is(n,e){let t=rw(n);if(t.error)return{error:t.error};let i={l:0,n:0,max:25e4,d:0,maxD:400,tooLong(){throw new ct("A loop ran too many times, so I stopped it. Does your loop have a way to end?",i.l,"loop")},tooDeep(){throw new ct("A function kept calling itself too deep. Add a stop condition.",i.l,"loop")}},s;try{s=new Function("__G",...e,`"use strict";
`+ow(n,t.ast))}catch(r){return{error:new ct(em(r,n),null,"syntax")}}return{ast:t.ast,G:i,run(r){return i.n=0,i.d=0,s(i,...r)}}}function Rs(n,e,t){n.n=0,n.d=0;try{return e(...t)}catch(i){throw i instanceof ct||i.halt?i:new ct(si(i),n.l)}}function kr(n){let e=new Set,t=0;return Ma(n,i=>{e.add(i.type),/Statement$|Declaration$/.test(i.type)&&i.type!=="BlockStatement"&&i.type!=="EmptyStatement"&&t++,i.type==="CallExpression"&&i.callee.type==="MemberExpression"&&i.callee.property.name&&e.add("call:"+i.callee.property.name),i.type==="CallExpression"&&i.callee.type==="Identifier"&&e.add("call:"+i.callee.name),(i.type==="BinaryExpression"||i.type==="LogicalExpression")&&e.add("op:"+i.operator),i.type==="UpdateExpression"&&e.add("op:"+i.operator),i.type==="TemplateLiteral"&&i.expressions.length&&e.add("template"),i.type==="MemberExpression"&&i.computed&&e.add("index")}),{used:e,statements:t}}var cl=n=>n.split(`
`).filter(e=>e.trim()&&!/^\s*\/\//.test(e)&&!/^\s*[{}]\s*$/.test(e)).length;function Ir(n){let e=null;return Ma(n,t=>{e||(t.type==="ExpressionStatement"&&t.expression.type==="MemberExpression"&&(e=new ct("This line names a command but never runs it. Add () at the end, like hero.move();",t.loc.start.line)),t.type==="ExpressionStatement"&&t.expression.type==="Identifier"&&(e=new ct(`'${t.expression.name}' on its own does nothing. Did you mean to call it with ()?`,t.loc.start.line)))}),e}var hl=[[0,-1],[1,0],[0,1],[-1,0]],tm={"^":0,">":1,v:2,"<":3};function ku(n){let e=n.map(r=>r.replace(/\s+$/,"")),t=e.length,i=Math.max(...e.map(r=>r.length)),s={w:i,h:t,tiles:[],gems:new Set,foes:new Map,spikes:new Set,goal:null,hero:null};for(let r=0;r<t;r++)for(let a=0;a<i;a++){let o=e[r][a]||" ",l=a+","+r,c=o===" "?0:o==="#"?2:1;o==="g"&&s.gems.add(l),o==="s"&&s.foes.set(l,{kind:"slime",hp:1}),o==="m"&&s.foes.set(l,{kind:"imp",hp:2}),o==="x"&&s.spikes.add(l),o==="F"&&(s.goal=l),o in tm&&(s.hero={x:a,y:r,dir:tm[o]}),s.tiles.push(c)}return s}var Ru=class{constructor(e,t={}){let i=ku(e);Object.assign(this,i),this.rows=e,this.rules=t,this.start={...i.hero},this.got=0,this.totalGems=i.gems.size,this.totalFoes=i.foes.size,this.log=[],this.said=[],this.result=null,this.G=null,this.maxActions=t.maxActions||400}tile(e,t){return e<0||t<0||e>=this.w||t>=this.h?0:this.tiles[e+t*this.w]}front(e=1){let[t,i]=hl[this.hero.dir];return{x:this.hero.x+t*e,y:this.hero.y+i*e}}key(e){return e.x+","+e.y}rec(e){e.line=this.G?this.G.l:0,this.log.push(e),this.log.length>this.maxActions&&this.fail("Your hero is worn out after "+this.maxActions+" moves. Is a loop running forever?","tired")}fail(e,t){throw this.result={ok:!1,msg:e,kind:t,line:this.G?this.G.l:null},this.log.push({t:"fail",kind:t,msg:e,line:this.G?this.G.l:0}),new Rr}done(){return this.goal&&this.key(this.hero)===this.goal&&this.reqsMet()}reqsMet(){return(!this.rules.allGems||this.gems.size===0)&&(!this.rules.allFoes||this.foes.size===0)}api(){let e=this,t=r=>e.tile(r.x,r.y)===1&&!e.foes.has(e.key(r)),i={move(){let r=e.front(),a=e.key(r),o=e.tile(r.x,r.y);if(o===0&&(e.rec({t:"fall",x:r.x,y:r.y}),e.fail("Your hero walked off the edge! Check your turns and step counts.","fall")),o===2&&(e.rec({t:"bonk"}),e.fail("Bonk! Your hero walked into something solid.","bonk")),e.foes.has(a)&&(e.rec({t:"bonk",foe:!0}),e.fail("A monster blocks the way. Use hero.attack() on it first.","foe")),e.hero.x=r.x,e.hero.y=r.y,e.rec({t:"move",x:r.x,y:r.y}),e.spikes.has(a)&&(e.rec({t:"ouch"}),e.fail("Ouch, spikes! Use hero.jump() to leap over them.","spikes")),e.gems.has(a)&&(e.gems.delete(a),e.got++,e.rec({t:"gem",k:a})),!e.rules.stay&&e.done())throw e.rec({t:"win"}),e.result={ok:!0},new Rr},turnLeft(){e.hero.dir=(e.hero.dir+3)%4,e.rec({t:"turn",dir:e.hero.dir,side:-1})},turnRight(){e.hero.dir=(e.hero.dir+1)%4,e.rec({t:"turn",dir:e.hero.dir,side:1})},jump(){let r=e.front(1),a=e.front(2),o=e.key(a);(e.tile(r.x,r.y)===2||e.foes.has(e.key(r)))&&(e.rec({t:"bonk"}),e.fail("You can only jump over spikes, gaps and gems, not over rocks or monsters.","bonk"));let l=e.tile(a.x,a.y);if(l===0&&(e.rec({t:"jump",x:a.x,y:a.y,fall:!0}),e.fail("Your hero jumped right off the edge!","fall")),(l===2||e.foes.has(o))&&(e.rec({t:"bonk"}),e.fail("Something is in the way where you would land.","bonk")),e.hero.x=a.x,e.hero.y=a.y,e.rec({t:"jump",x:a.x,y:a.y}),e.spikes.has(o)&&(e.rec({t:"ouch"}),e.fail("You landed on spikes! Jump from right before them.","spikes")),e.gems.has(o)&&(e.gems.delete(o),e.got++,e.rec({t:"gem",k:o})),!e.rules.stay&&e.done())throw e.rec({t:"win"}),e.result={ok:!0},new Rr},attack(){let r=e.front(),a=e.key(r),o=e.foes.get(a);o?(o.hp--,e.rec({t:"attack",k:a,hp:o.hp}),o.hp<=0&&e.foes.delete(a)):e.rec({t:"attack",miss:!0})},say(r){let a=typeof r=="string"?r:JSON.stringify(r);e.said.push(r),e.rec({t:"say",text:String(a).slice(0,40)})},isPathClear(){let r=e.front();return t(r)&&!e.spikes.has(e.key(r))},isEnemyAhead(){return e.foes.has(e.key(e.front()))},isSpikesAhead(){return e.spikes.has(e.key(e.front()))},isGemAhead(){return e.gems.has(e.key(e.front()))},isGapAhead(){return e.tile(e.front().x,e.front().y)===0},isAtGoal(){return e.key(e.hero)===e.goal},get gems(){return e.got},get x(){return e.hero.x},get y(){return e.hero.y}};i.isHazardAhead=i.isSpikesAhead,i.isBlocked=()=>!i.isPathClear();let s=(...r)=>{e.said.push(r.length===1?r[0]:r.join(" ")),e.rec({t:"log",text:r.map(a=>typeof a=="string"?a:JSON.stringify(a)).join(" ")})};return{hero:i,console:{log:s,info:s,warn:s,error:s},print:s}}};function lw(n,e,t){let i=new Ru(e,t),s=i.api(),r=Object.keys(s),a=is(n,r);if(a.error)return i.result={ok:!1,msg:a.error.message,line:a.error.line,kind:"syntax"},i;let o=Ir(a.ast);if(o)return i.result={ok:!1,msg:o.message,line:o.line,kind:"syntax"},i;i.G=a.G,i.ast=a.ast;try{a.run(r.map(l=>s[l]))}catch(l){if(!l.halt){let c=l instanceof ct?l.message:si(l);i.result={ok:!1,msg:c,line:l.line||a.G.l,kind:"runtime"},i.log.push({t:"fail",msg:c,line:a.G.l})}}return i.result||(!i.goal&&t.goalSay?i.result=null:i.key(i.hero)!==i.goal?i.result={ok:!1,msg:"Your code finished, but your hero isn't at the portal yet.",kind:"short"}:i.reqsMet()?i.result={ok:!0}:i.result={ok:!1,msg:t.allGems&&i.gems.size?`You reached the portal, but ${i.gems.size} gem${i.gems.size>1?"s are":" is"} still left. The portal opens when all gems are collected.`:"Defeat every monster first, then the portal opens.",kind:"reqs"}),i}function nm(n,e){let i=(n.maps?n.maps():[n.map]).map(o=>lw(e,o,n.rules||{})),s=i[0],r=i.find(o=>o.result&&!o.result.ok),a={sims:i,show:r||s,ok:!r,passed:i.filter(o=>o.result&&o.result.ok).length,total:i.length};if(n.check)for(let o of i){if(!a.ok)break;let l=n.check(o,e);l!==!0&&(a.ok=!1,a.show=o,o.result={ok:!1,msg:l,kind:"goal"})}if(a.ok&&n.needs&&s.ast){let o=kr(s.ast);for(let[l,c]of n.needs)if(!(Array.isArray(l)?l.some(u=>o.used.has(u)):o.used.has(l))){a.ok=!1,a.show=s,s.result={ok:!0,msg:c},a.soft=c;break}}return a.lines=cl(e),a}var cw=["click","confirm","coin","coins","level","hurt","cheer","lose","hit","step","swing","spell","holy","build","shoot","die","impact","boom","dash","land","bigkill","revive","bell"],Ii=null,Iu={},im=!0,sm=cw;function Pu(n){im=n}function rm(n){n&&(sm=n);let e=()=>{if(!Ii)try{Ii=new(window.AudioContext||window.webkitAudioContext),hw()}catch{return}Ii.state==="suspended"&&Ii.resume()};window.addEventListener("pointerdown",e,{capture:!0}),window.addEventListener("keydown",e,{capture:!0})}function hw(){for(let n of sm)fetch(`assets/sfx/${n}.mp3`).then(e=>e.arrayBuffer()).then(e=>Ii.decodeAudioData(e,t=>{Iu[n]=t})).catch(()=>{})}function me(n,e=.7,t=1){if(!(!im||!Ii||!Iu[n]))try{let i=Ii.createBufferSource();i.buffer=Iu[n],i.playbackRate.value=t;let s=Ii.createGain();s.gain.value=e,i.connect(s).connect(Ii.destination),i.start()}catch{}}var hn=1.25,ul=n=>[Math.PI,Math.PI/2,0,-Math.PI/2][n],dl=class{constructor(e){this.stage=e,this.speed=1,this.queue=[],this.cur=null}build(e,t={}){let i=this.stage;i.newScene(t.theme||"meadow"),i.cam.mode="orbit",i.input=null,i.cam.minD=4,i.cam.maxD=34,i.ground.position.y=-3.2;let s=ku(e);this.m=s,this.rows=e,this.rules=t.rules||{};let r=t.theme==="dungeon",a=r?"floor":"stonefloor";this.top=cp(a).h*.98;let o=e.join("").length*31+7,l=()=>(o=o*16807%2147483647)/2147483647,c=r?["crate","barrel","column","rock3","barrel"]:["bush","bush2","rock","rock3","rock2","bush"],u=(g,b)=>g===0||b===0||g===s.w-1||b===s.h-1,h=(g,b)=>{for(let m=-1;m<=1;m++)for(let f=-1;f<=1;f++){let _=g+f,M=b+m;if(_>=0&&M>=0&&_<s.w&&M<s.h&&s.tiles[_+M*s.w]===1)return!0}return!1};this.cx=(s.w-1)/2*hn,this.cz=(s.h-1)/2*hn,this.objs={gems:new Map,foes:new Map,spikes:new Map};for(let g=0;g<s.h;g++)for(let b=0;b<s.w;b++){let m=s.tiles[b+g*s.w];if(!m)continue;let f=this.pos(b,g);if(!(m===2&&!h(b,g)))if(i.add(a,f.x,f.z,{scale:hn,static:!0,rot:r?0:(b+g)%2*Math.PI/2}),m===2){let _=!r&&u(b,g)&&l()<.45?["tree","tree2","tree4","pine"][l()*4|0]:c[l()*c.length|0];i.add(_,f.x,f.z,{y:this.top,rot:l()*6.28,scale:/tree|pine/.test(_)?.42+l()*.12:1.05,static:!0})}else!r&&l()<.18&&i.add("grass",f.x+(l()-.5)*.8,f.z+(l()-.5)*.8,{y:this.top,static:!0,scale:.8})}for(let g of s.spikes){let[b,m]=g.split(",").map(Number),f=this.pos(b,m);this.objs.spikes.set(g,i.add("spikes",f.x,f.z,{y:this.top-.02,scale:hn*.95,static:!0}))}for(let g of s.gems){let[b,m]=g.split(",").map(Number),f=this.pos(b,m),_=i.add("crystal",f.x,f.z,{y:this.top+.25});_.glow(5953791,.7),_.base=this.top+.25,_.spin=l()*6,this.objs.gems.set(g,_)}for(let[g,b]of s.foes){let[m,f]=g.split(",").map(Number),_=this.pos(m,f),M=i.add(b.kind,_.x,_.z,{y:this.top});M.root.rotation.y=Math.atan2(s.hero?s.hero.x-m:0,s.hero?s.hero.y-f:1),M.hp=b.hp,this.objs.foes.set(g,M)}if(s.goal){let[g,b]=s.goal.split(",").map(Number),m=this.pos(g,b),f=i.add("arch",m.x,m.z,{y:this.top,static:!0,scale:.85});f.root.rotation.y=this.archYaw(g,b),this.goalObj=f;let _=i.add("crystal",m.x,m.z,{y:this.top+.45,scale:.9});_.glow(16757818,.6),_.base=this.top+.45,_.spin=0,this.portal=_,this.updatePortal(s.gems.size===0&&(!this.rules.allFoes||s.foes.size===0)||!this.rules.allGems)}let d=s.hero||{x:0,y:0,dir:2},p=this.pos(d.x,d.y);this.hero=i.add(t.skin||"hero",p.x,p.z,{y:this.top}),this.hero.root.rotation.y=ul(d.dir),this.heroDir=d.dir,i.decorate(this.cx,this.cz,Math.max(s.w,s.h)*hn*.7+2,26,70,r?["boulder","spire","ore","rock3"]:["tree","tree2","tree3","tree4","pine","bush","boulder"],s.w*13+s.h,-3.2),i.frameOn(this.cx,this.cz,Math.max(s.w,s.h)*hn,{instant:!t.keepCam,yaw:.35,pitch:.95}),this.bubble=t.bubble,this.queue=[],this.cur=null,this.t=0,this.tick&&i.updaters.delete(this.tick),this.tick=g=>this.update(g),i.updaters.add(this.tick)}isBoard(e){let t=e.root.position.x,i=e.root.position.z;return t>-hn&&i>-hn&&t<this.m.w*hn&&i<this.m.h*hn}archYaw(e,t){let i=s=>{let[r,a]=hl[s],o=e+r,l=t+a;return o>=0&&l>=0&&o<this.m.w&&l<this.m.h&&this.m.tiles[o+l*this.m.w]===1};return i(1)||i(3)?Math.PI/2:0}pos(e,t){return{x:e*hn,z:t*hn}}updatePortal(e){this.portal&&(this.portalOpen=e,this.portal.root.visible=!0,this.portal.root.traverse(t=>{t.isMesh&&(t.material.emissiveIntensity=e?.75:.08)}))}play(e,t,i){this.queue=e.slice(),this.onLine=t,this.onDone=i,this.cur=null,this.gemsLeft=this.m.gems.size,this.foesLeft=this.m.foes.size}skip(){this.speed=50}update(e){let t=performance.now()/1e3;for(let r of this.objs.gems.values())r.root.visible&&!r.taken&&(r.root.rotation.y+=e*1.5,r.root.position.y=r.base+Math.sin(t*2+r.spin)*.08);this.portal&&(this.portal.root.rotation.y+=e*(this.portalOpen?2.5:.4),this.portal.root.position.y=this.portal.base+Math.sin(t*1.6)*.06);for(let r of this.objs.gems.values())if(r.taken){r.tk+=e,r.root.position.y+=e*3,r.root.rotation.y+=e*10;let a=Math.max(0,1-r.tk*1.6);r.root.scale.setScalar(a),a<=0&&(r.root.visible=!1)}if(!this.cur&&this.queue.length&&this.start(this.queue.shift()),!this.cur)return;let i=this.cur;i.t+=e*this.speed;let s=Math.min(1,i.t/i.d);if(i.step&&i.step(s,e*this.speed),s>=1&&(i.end&&i.end(),this.cur=null,!this.queue.length&&this.onDone)){let r=this.onDone;this.onDone=null,r()}}start(e){let t=this.hero,i=t.root;e.line&&this.onLine&&this.onLine(e.line);let s=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2,r=Math.min(3,this.speed),a=(o,l,c)=>{this.cur={t:0,d:o,step:l,end:c}};if(e.t==="move"){let o=this.pos(e.x,e.y),l=i.position.clone();t.play("walk",{speed:1.4*r}),this.speed<8&&me("step",.25),a(.42,c=>{i.position.x=l.x+(o.x-l.x)*c,i.position.z=l.z+(o.z-l.z)*c},()=>{(!this.queue.length||this.queue[0].t!=="move")&&t.play("idle")})}else if(e.t==="turn"){let o=i.rotation.y,c=ul(e.dir)-o;c=Math.atan2(Math.sin(c),Math.cos(c)),a(.22,u=>{i.rotation.y=o+c*s(u)})}else if(e.t==="jump"){let o=this.pos(e.x,e.y),l=i.position.clone();t.play("jump",{once:!0,speed:1.2*r,then:"idle"}),me("dash",.5),a(.6,c=>{i.position.x=l.x+(o.x-l.x)*c,i.position.z=l.z+(o.z-l.z)*c,i.position.y=this.top+Math.sin(c*Math.PI)*.9-(e.fall&&c>.5?(c-.5)*8:0)})}else if(e.t==="attack"){t.play("attack",{once:!0,speed:1.3*r,then:"idle"}),me("swing",.6);let o=e.k&&this.objs.foes.get(e.k);a(.55,null,()=>{if(o)if(me("hit",.7),e.hp<=0){o.play("die",{once:!0}),me("die",.6);let l=o;setTimeout(()=>{l.root.visible=!1},700/Math.min(this.speed,4)),this.objs.foes.delete(e.k),this.foesLeft--,this.checkPortal()}else o.play("hit",{once:!0,then:"idle"})})}else if(e.t==="gem"){let o=this.objs.gems.get(e.k);o&&(o.taken=!0,o.tk=0),me("coin",.6),this.gemsLeft--,this.checkPortal(),a(.05)}else if(e.t==="bonk"){t.play("hit",{once:!0,then:"idle"}),me("impact",.6);let o=i.position.clone(),[l,c]=hl[this.dirOf()];a(.4,u=>{let h=Math.sin(u*Math.PI)*.25;i.position.x=o.x+l*h,i.position.z=o.z+c*h})}else if(e.t==="fall"){let o=this.pos(e.x,e.y),l=i.position.clone();me("lose",.4),t.play("jump",{once:!0}),a(1,c=>{i.position.x=l.x+(o.x-l.x)*Math.min(1,c*2),i.position.z=l.z+(o.z-l.z)*Math.min(1,c*2),i.position.y=this.top-Math.max(0,c-.4)*9})}else e.t==="ouch"?(t.play("hit",{once:!0}),me("hurt",.7),a(.5)):e.t==="say"||e.t==="log"?(this.bubble&&this.bubble(e.text,e.t),e.t==="say"&&(t.play("cheer",{once:!0,then:"idle"}),me("click",.4)),a(e.t==="say"?.7:.25)):e.t==="win"?(t.play("cheer"),me("holy",.7),a(.9,o=>{i.rotation.y+=.02})):e.t==="fail"?(e.kind!=="fall"&&e.kind!=="tired"&&t.play("no",{once:!0,then:"idle"}),a(.4)):a(.01)}dirOf(){let e=this.hero.root.rotation.y,t=0,i=9;for(let s=0;s<4;s++){let r=Math.abs(Math.atan2(Math.sin(e-ul(s)),Math.cos(e-ul(s))));r<i&&(i=r,t=s)}return t}checkPortal(){if(!this.portal)return;let e=(!this.rules.allGems||this.gemsLeft<=0)&&(!this.rules.allFoes||this.foesLeft<=0);e&&!this.portalOpen&&me("bell",.5),this.updatePortal(e)}};var uw=n=>{let e=(n*9301+49297)%233280||1;return()=>(e=e*16807%2147483647)/2147483647},Rt=n=>{let e=Math.max(...n.map(i=>i.length)),t="#".repeat(e+2);return[t,...n.map(i=>"#"+i.padEnd(e,"#")+"#"),t]},dw={move:"hero.move();",left:"hero.turnLeft();",right:"hero.turnRight();",attack:"hero.attack();",jump:"hero.jump();",for:`for (let i = 0; i < 3; i++) {
  
}`,if:`if () {
  
}`,else:` else {
  
}`,elseif:` else if () {
  
}`,while:`while () {
  
}`,enemy:"hero.isEnemyAhead()",spikes:"hero.isSpikesAhead()",clear:"hero.isPathClear()",goal:"hero.isAtGoal()",not:"!",say:"hero.say();",fn:`function name() {
  
}`,let:"let "},ot=(...n)=>n.map(e=>dw[e]||e);function Pi(n,e,t){let i=[];for(let s=0;s<e;s++)i.push(t(n,s,i));return Rt([">"+i.join("")+"F"])}function Lu(n,e=22,t=11){for(let i=0;i<400;i++){let s=[[0,-1],[1,0],[0,1],[-1,0]],r=1+(n()*2|0),a=1+(n()*2|0),o=[[r,a]],l=new Set([r+","+a]),c=n()<.5?1:2,u=!0,h=0,d=(v,L)=>{if(v<1||L<1||v>t-2||L>t-2||l.has(v+","+L))return!1;let T=0;for(let[C,O]of s)l.has(v+C+","+(L+O))&&T++;return T<=1};for(;o.length<e;){let[v,L]=o[o.length-1],T=h>=2+(n()*3|0),C=n()<.5?1:3,A=(T?[(c+C)%4,(c+4-C)%4,c]:[c,(c+C)%4,(c+4-C)%4]).find(q=>(q===c||h>=1)&&d(v+s[q][0],L+s[q][1]));if(A===void 0){u=!1;break}A!==c&&(h=0),c=A;let S=v+s[c][0],k=L+s[c][1];o.push([S,k]),l.add(S+","+k),h++}if(!u)continue;let p=Array.from({length:t},()=>Array(t).fill("#"));for(let[v,L]of o)p[L][v]=".";let[g,b]=o[0],[m,f]=o[o.length-1],[_,M]=o[1];return p[b][g]=_>g?">":_<g?"<":M>b?"v":"^",p[f][m]="F",{rows:p.map(v=>v.join("")),path:o,grid:p}}throw new Error("no path")}function am(n,e,{gems:t=0,slimes:i=0,imps:s=0,spikes:r=0}){let a=n.path,o=n.grid,l=h=>o[a[h][1]][a[h][0]]===".",c=h=>h>1&&h<a.length-2&&(a[h-1][0]===a[h+1][0]||a[h-1][1]===a[h+1][1])&&a[h][0]-a[h-1][0]===a[h+1][0]-a[h][0]&&a[h][1]-a[h-1][1]===a[h+1][1]-a[h][1],u=(h,d,p)=>{for(let g=0,b=0;g<h&&b<200;b++){let m=2+(e()*(a.length-4)|0);!l(m)||p&&!p(m)||(o[a[m][1]][a[m][0]]=d,g++)}};return u(r,"x",h=>c(h)&&l(h-1)&&l(h+1)&&o[a[h+1][1]][a[h+1][0]]!=="x"&&o[a[h-1][1]][a[h-1][0]]!=="x"&&l(h+1)),u(i,"s",h=>o[a[h-1][1]][a[h-1][0]]!=="x"),u(s,"m",h=>o[a[h-1][1]][a[h-1][0]]!=="x"),u(t,"g"),o.map(h=>h.join(""))}var yn=(n,e=3)=>(t=0)=>Array.from({length:e},(i,s)=>uw(n*97+t*13+s*7+1)),ks=[{id:"p1",title:"First Spells",blurb:"Commands and order",theme:"meadow",lessons:[{id:"p1.1",title:"First Steps",concept:{title:"Code is a list of commands",text:'A program is a list of instructions the computer follows <b>from top to bottom</b>, one line at a time.<br><br><code>hero.move();</code> makes your hero step forward one tile. The <b>()</b> means "do it now", and the <b>;</b> ends the command.',example:`hero.move();
hero.move();`},goal:"Walk your hero into the glowing portal.",map:Rt([">...F"]),starter:`hero.move();
hero.move();
`,solution:`hero.move();
hero.move();
hero.move();
hero.move();`,par:4,hints:["Count the tiles between the hero and the portal.","Each hero.move(); is one step. You need 4 steps.","Write hero.move(); on four lines."],chips:ot("move")},{id:"p1.2",title:"Turning",concept:{title:"Turning",text:"<code>hero.turnRight();</code> and <code>hero.turnLeft();</code> spin your hero on the spot, without moving. Turns are from the <b>hero's</b> point of view, like turning your own body.",example:`hero.move();
hero.turnRight();
hero.move();`},goal:"Turn the corners to reach the portal.",map:Rt([">..##","##.##","##.F#"]),starter:`hero.move();
hero.move();
`,solution:`hero.move();
hero.move();
hero.turnRight();
hero.move();
hero.move();
hero.turnLeft();
hero.move();`,par:7,hints:["After two steps the hero has to face down the board.","Down is to the hero's right. At the bottom, the portal is to the hero's left.","move, move, turnRight, move, move, turnLeft, move"],chips:ot("move","left","right")},{id:"p1.3",title:"Gem Collector",concept:{title:"Gems",text:"Step on a gem to grab it. On some boards the portal only opens once <b>every gem</b> is collected. Plan the whole route before you write it.",example:`// gems are picked up just by walking over them
hero.move();`},goal:"Collect all 4 gems, then enter the portal.",rules:{allGems:!0},map:Rt([">g.g.","####g","F..g."]),starter:"",solution:`hero.move();
hero.move();
hero.move();
hero.move();
hero.turnRight();
hero.move();
hero.move();
hero.turnRight();
hero.move();
hero.move();
hero.move();
hero.move();`,par:12,hints:["Go right along the top row first.","At the end of the top row, turn right twice on the way down and back.","4 moves, turnRight, 2 moves, turnRight, 4 moves."],chips:ot("move","left","right")},{id:"p1.4",title:"Zig-Zag",concept:{title:"Patterns",text:"Programmers look for <b>patterns</b>. This board repeats the same few moves again and again. Notice the pattern: you will learn a shortcut for it in the next chapter.",example:`hero.turnRight();
hero.move();
hero.turnLeft();
hero.move();`},goal:"Zig-zag down the steps to the portal.",map:Rt([">.###","#..##","##..#","###.F"]),starter:`hero.move();
`,solution:`hero.move();
hero.turnRight();
hero.move();
hero.turnLeft();
hero.move();
hero.turnRight();
hero.move();
hero.turnLeft();
hero.move();
hero.turnRight();
hero.move();
hero.turnLeft();
hero.move();`,par:13,hints:["After the first step: turn right, step, turn left, step.","That 4-line pattern repeats three times.","move, then three times: turnRight, move, turnLeft, move."],chips:ot("move","left","right")},{id:"p1.5",title:"Slime Ahead",concept:{title:"Attacking",text:"Monsters block the way. <code>hero.attack();</code> swings at whatever is <b>right in front</b> of the hero. A slime falls in one hit.",example:`hero.attack();
hero.move();`},goal:"Defeat the slime and reach the portal.",map:Rt([">.s.F"]),starter:`hero.move();
`,solution:`hero.move();
hero.attack();
hero.move();
hero.move();
hero.move();`,par:5,hints:["Walk up until the slime is right in front of you.","Attack, then keep walking.","move, attack, move, move, move"],chips:ot("move","attack","left","right")},{id:"p1.6",title:"Spike Leap",concept:{title:"Jumping",text:"<code>hero.jump();</code> leaps <b>two tiles</b> forward, right over spikes or gaps. Jump from the tile just before the danger.",example:"hero.jump();"},goal:"Leap over the spikes and reach the portal.",map:Rt([">.x.x.F"]),starter:"",solution:`hero.move();
hero.jump();
hero.jump();
hero.move();`,par:4,hints:["Step once so the spikes are right ahead.","A jump lands two tiles away, ready for the next jump.","move, jump, jump, move"],chips:ot("move","jump","attack","left","right")},{id:"p1.7",title:"Trial: The Old Road",boss:!0,concept:{title:"Chapter trial",text:"Everything at once: walk, turn, attack, jump and collect. Read the board carefully, then write it step by step. Running it to see where it goes wrong is part of coding!",example:""},goal:"Get the gem, beat the slime, dodge the spikes, reach the portal.",rules:{allGems:!0},map:Rt([">.s.x.","#####.","F.g.x."]),starter:"",solution:`hero.move();
hero.attack();
hero.move();
hero.move();
hero.jump();
hero.turnRight();
hero.move();
hero.move();
hero.turnRight();
hero.jump();
hero.move();
hero.move();
hero.move();`,par:13,hints:["Top row: move, attack, move, move, then jump the spikes.","Turn right, go down two, turn right again.","Then jump the spikes, collect the gem and walk to the portal."],chips:ot("move","jump","attack","left","right")}]},{id:"p2",title:"Loop Spells",blurb:"Repeat with for loops",theme:"meadow",lessons:[{id:"p2.1",title:"The Long Hall",concept:{title:"The for loop",text:"A <b>loop</b> repeats code for you. This one runs its body 9 times:<br><br><code>for (let i = 0; i < 9; i++) { ... }</code><br><br>Read it as: start a counter <b>i</b> at 0; keep going while <b>i &lt; 9</b>; add 1 to i after each round. Everything between <b>{ }</b> repeats.",example:`for (let i = 0; i < 9; i++) {
  hero.move();
}`},goal:"Cross the long hall using a for loop (3 lines!).",map:Rt([">........F"]),starter:`for (let i = 0; i < 3; i++) {
  hero.move();
}
`,solution:`for (let i = 0; i < 9; i++) {
  hero.move();
}`,par:1,needs:[["ForStatement","You made it! Now try it with a for loop: that is the spell this lesson teaches."]],hints:["The loop already moves 3 times. How many steps is the hall?","Change the 3 to the number of steps.","for (let i = 0; i < 9; i++) { hero.move(); }"],chips:ot("for","move")},{id:"p2.2",title:"Stairway",concept:{title:"Loops with many lines",text:"A loop body can hold <b>several</b> commands. They run in order, then the loop starts the next round.",example:`for (let i = 0; i < 4; i++) {
  hero.turnRight();
  hero.move();
  hero.turnLeft();
  hero.move();
}`},goal:"Climb down the stairs with a loop.",map:Rt([">.#####","#..####","##..###","###..##","####..#","#####.F"]),starter:`hero.move();
`,solution:`hero.move();
for (let i = 0; i < 5; i++) {
  hero.turnRight();
  hero.move();
  hero.turnLeft();
  hero.move();
}`,par:6,needs:[["ForStatement","You made it! Now do it with a loop for the full win."]],hints:["Each stair is: turnRight, move, turnLeft, move.","Count the stairs: there are 5.","Put those 4 lines inside a loop that runs 5 times."],chips:ot("for","move","left","right")},{id:"p2.3",title:"Square Patrol",concept:{title:"Loop, then finish",text:"Code after a loop runs once the loop is done. Use a loop for the repeating part, and plain lines for the end.",example:`for (let i = 0; i < 3; i++) {
  // repeat this
}
// then this`},goal:"Patrol the square, grab the 3 corner gems, and come back to the portal.",rules:{allGems:!0},map:Rt([">...g","F###.",".###.",".###.","g...g"]),starter:"",solution:`for (let i = 0; i < 3; i++) {
  hero.move();
  hero.move();
  hero.move();
  hero.move();
  hero.turnRight();
}
hero.move();
hero.move();
hero.move();`,par:10,needs:[["ForStatement","Nice route! Now use a loop for the repeated sides."]],hints:["Each side is 4 moves and then a right turn.","That repeats 3 times. Then 3 more steps up to the portal.","Loop 3 times: 4 moves and turnRight. After the loop: 3 moves."],chips:ot("for","move","left","right")},{id:"p2.4",title:"Slime Parade",concept:{title:"Attack in a loop",text:"Loops are great for repeated work, like clearing a whole line of monsters.",example:`for (let i = 0; i < 5; i++) {
  hero.attack();
  hero.move();
}`},goal:"Clear the line of 5 slimes.",map:Rt([">sssssF"]),starter:"",solution:`for (let i = 0; i < 5; i++) {
  hero.attack();
  hero.move();
}
hero.move();`,par:4,needs:[["ForStatement","Cleared! Try it with a loop for full stars."]],hints:["For each slime: attack, then move.","There are 5 slimes. After them, one more step.","Loop 5 times: attack and move. Then hero.move();"],chips:ot("for","move","attack")},{id:"p2.5",title:"Counting Steps",concept:{title:"The loop counter",text:"The <b>i</b> in a for loop is a <b>variable</b>: a named box holding a number. It changes each round, and you can use it! <code>hero.say(i);</code> makes the hero shout its value.<br><br>Starting at 1 with <code>i &lt;= 5</code> counts 1, 2, 3, 4, 5.",example:`for (let i = 1; i <= 5; i++) {
  hero.say(i);
}`},goal:"Shout the step number (1, 2, 3, 4, 5) before each step.",map:Rt([">....F"]),starter:`for (let i = 1; i <= 5; i++) {
  
}
`,solution:`for (let i = 1; i <= 5; i++) {
  hero.say(i);
  hero.move();
}`,par:3,check:n=>JSON.stringify(n.said)==="[1,2,3,4,5]"?!0:`The hero shouted ${JSON.stringify(n.said)}. It should shout 1, 2, 3, 4, 5, one before each step.`,hints:["Inside the loop, say i and then move.","Say first, then move, or the last number is never shouted.","hero.say(i); then hero.move(); inside the loop."],chips:ot("say","move","i")},{id:"p2.6",title:"Nested Loops",concept:{title:"A loop inside a loop",text:"You can put a loop <b>inside</b> another loop. The inner loop runs completely, every round of the outer loop. Use a different counter name, like <b>j</b>, for the inner one.",example:`for (let i = 0; i < 4; i++) {
  for (let j = 0; j < 3; j++) {
    hero.move();
  }
  hero.turnRight();
}`},goal:"Spiral the tower ring: a loop inside a loop. Grab all gems.",rules:{allGems:!0},map:Rt([">..g","###.","g...",".###","...g","###F"]),starter:"",solution:`for (let i = 0; i < 2; i++) {
  for (let j = 0; j < 3; j++) {
    hero.move();
  }
  hero.turnRight();
  hero.move();
  hero.move();
  hero.turnRight();
  for (let j = 0; j < 3; j++) {
    hero.move();
  }
  hero.turnLeft();
  hero.move();
  hero.move();
  hero.turnLeft();
}`,par:16,needs:[["ForStatement","You made it! Try loops to make it shorter."]],hints:["Each row is 3 moves. Between rows you go down 2 tiles.","Going right you turn right twice; going left you turn left twice.","Outer loop 2 times. Inside: 3 moves, turnRight, 2 moves, turnRight, 3 moves, turnLeft, 2 moves, turnLeft."],chips:ot("for","move","left","right")},{id:"p2.7",title:"Trial: Danger Bridge",boss:!0,concept:{title:"Chapter trial",text:"Find the repeating chunk of this bridge, loop it, then finish with plain lines.",example:""},goal:"Cross the bridge of slimes and spikes using a loop.",map:Rt([">s.x.s.x.s.x.F"]),starter:"",solution:`for (let i = 0; i < 3; i++) {
  hero.attack();
  hero.move();
  hero.move();
  hero.jump();
}
hero.move();`,par:6,needs:[["ForStatement","Across! Now use a loop for the full win."]],hints:['The chunk "slime, floor, spikes, floor" repeats 3 times.',"For each chunk: attack, move, move, jump.","Loop 3 times, then one last move."],chips:ot("for","move","attack","jump")}]},{id:"p3",title:"Choice Spells",blurb:"Decide with if and else",theme:"meadow",lessons:[{id:"p3.1",title:"Sometimes Slimes",concept:{title:"if",text:"The board <b>changes every run</b> now, so you can't plan every step. Ask a question instead!<br><br><code>if (hero.isEnemyAhead()) { hero.attack(); }</code><br><br>The code in <b>{ }</b> only runs when the question in <b>( )</b> is <b>true</b>. Your code is tested on 3 different boards.",example:`if (hero.isEnemyAhead()) {
  hero.attack();
}
hero.move();`},goal:"Slimes appear at random. Attack only when one is ahead.",maps:n=>yn(31)(n).map(e=>Pi(e,7,(t,i)=>t()<.45?"s":".")),starter:`for (let i = 0; i < 8; i++) {
  
  hero.move();
}
`,solution:`for (let i = 0; i < 8; i++) {
  if (hero.isEnemyAhead()) {
    hero.attack();
  }
  hero.move();
}`,par:5,needs:[["IfStatement","Use an if, so your code works on every board."]],hints:["Before each move, check for a slime.","if (hero.isEnemyAhead()) { ... }","Inside the loop: if enemy ahead, attack. Then move."],chips:ot("if","enemy","attack","move","for")},{id:"p3.2",title:"Jump or Walk",concept:{title:"if ... else",text:'<b>else</b> is the "otherwise". Exactly one of the two blocks runs.<br><br>A loop that runs <b>more</b> times than needed is fine here: the level ends the moment you reach the portal.',example:`if (hero.isSpikesAhead()) {
  hero.jump();
} else {
  hero.move();
}`},goal:"Spikes appear at random. Jump them, walk otherwise.",maps:n=>yn(37)(n).map(e=>Pi(e,9,(t,i,s)=>i>0&&i<8&&s[i-1]!=="x"&&t()<.4?"x":".")),starter:`for (let i = 0; i < 10; i++) {
  
}
`,solution:`for (let i = 0; i < 10; i++) {
  if (hero.isSpikesAhead()) {
    hero.jump();
  } else {
    hero.move();
  }
}`,par:6,needs:[["IfStatement","Use if / else so it works on every board."]],hints:["Each round: spikes ahead? jump : move.","if (hero.isSpikesAhead()) { hero.jump(); } else { hero.move(); }","Put that if / else inside the loop."],chips:ot("if","else","spikes","jump","move","for")},{id:"p3.3",title:"Corner Sense",concept:{title:"Sensing walls",text:"<code>hero.isPathClear()</code> is <b>true</b> when the hero can step forward. Turn when it is not!",example:`if (hero.isPathClear()) {
  hero.move();
} else {
  hero.turnRight();
}`},goal:"The hallway turns right at random places. Find the portal.",maps:n=>yn(41)(n).map(e=>{let t=3+(e()*4|0),i=2+(e()*3|0),s=1+(e()*t|0),r=[];r.push(">"+".".repeat(t));for(let a=1;a<i;a++)r.push(" ".repeat(t)+".");return r.push(" ".repeat(t-s)+"F"+".".repeat(s)),Rt(r.map(a=>a.replace(/ /g,"#")))}),starter:`for (let i = 0; i < 25; i++) {
  
}
`,solution:`for (let i = 0; i < 25; i++) {
  if (hero.isPathClear()) {
    hero.move();
  } else {
    hero.turnRight();
  }
}`,par:6,needs:[["IfStatement","Use if / else so it works on every board."]],hints:["Move when the path is clear.","Otherwise, turn right.","Loop: if (hero.isPathClear()) move, else turnRight."],chips:ot("if","else","clear","move","right","for")},{id:"p3.4",title:"Three Ways",concept:{title:"else if",text:"Chain questions with <b>else if</b>. The computer checks them top to bottom and runs only the <b>first</b> block whose question is true.<br><br>Imps take <b>two</b> hits. Since each round of the loop checks again, a second round will attack again!",example:`if (hero.isEnemyAhead()) {
  hero.attack();
} else if (hero.isSpikesAhead()) {
  hero.jump();
} else {
  hero.move();
}`},goal:"Slimes, imps and spikes at random. Handle all three.",maps:n=>yn(43)(n).map(e=>Pi(e,10,(t,i,s)=>{let r=t();return i===0||i===9||s[i-1]==="x"?".":r<.2?"s":r<.32?"m":r<.52?"x":"."})),starter:`for (let i = 0; i < 20; i++) {
  
}
`,solution:`for (let i = 0; i < 20; i++) {
  if (hero.isEnemyAhead()) {
    hero.attack();
  } else if (hero.isSpikesAhead()) {
    hero.jump();
  } else {
    hero.move();
  }
}`,par:8,needs:[["IfStatement","Use if / else if / else."]],hints:["Three cases: monster, spikes, or clear.","if (enemy) attack; else if (spikes) jump; else move.","Use the example from the lesson card inside the loop."],chips:ot("if","elseif","else","enemy","spikes","attack","jump","move","for")},{id:"p3.5",title:"Trial: Wild Road",boss:!0,concept:{title:"Chapter trial",text:"A long random road with everything. Your if / else chain from the last lesson is a good start. Collect the gems on the way, they are just floor you walk over.",example:""},goal:"A long random road: monsters, spikes and gems. Get every gem.",rules:{allGems:!0},maps:n=>yn(47)(n).map(e=>Pi(e,16,(t,i,s)=>{let r=t();return i===0||i===15||s[i-1]==="x"?i===15?"g":".":r<.15?"s":r<.27?"m":r<.45?"x":r<.6&&s[i-1]!=="x"?"g":"."}).map(t=>t.replace(/xg/g,"x."))),starter:"",solution:`for (let i = 0; i < 40; i++) {
  if (hero.isEnemyAhead()) {
    hero.attack();
  } else if (hero.isSpikesAhead()) {
    hero.jump();
  } else {
    hero.move();
  }
}`,par:8,needs:[["IfStatement","Use if / else to handle every board."]],hints:["Gems need nothing special: walk onto them.","Never jump onto a gem: only jump when spikes are ahead.","The if / else if / else loop from Three Ways works here."],chips:ot("for","if","elseif","else","enemy","spikes","attack","jump","move")}]},{id:"p4",title:"Until Spells",blurb:"while loops",theme:"dungeon",lessons:[{id:"p4.1",title:"Unknown Hall",concept:{title:"The while loop",text:`A <b>while</b> loop repeats <b>as long as</b> its question is true. Use it when you don't know how many times to repeat.<br><br><b>!</b> means "not", so <code>!hero.isAtGoal()</code> reads "not at the goal".`,example:`while (!hero.isAtGoal()) {
  hero.move();
}`},goal:"The hall is a different length each time. Walk until you arrive.",maps:n=>yn(53)(n).map(e=>Pi(e,2+(e()*10|0),()=>".")),starter:`while () {
  
}
`,solution:`while (!hero.isAtGoal()) {
  hero.move();
}`,par:2,needs:[["WhileStatement","Made it! Now use a while loop for the win."]],hints:["Keep moving while you are not at the goal.","The question is !hero.isAtGoal()","while (!hero.isAtGoal()) { hero.move(); }"],chips:ot("while","not","goal","move")},{id:"p4.2",title:"Tough Crowd",concept:{title:"while inside while",text:"An imp takes 2 hits. A <b>while</b> loop can keep attacking <b>as long as</b> a monster is in front.",example:`while (hero.isEnemyAhead()) {
  hero.attack();
}`},goal:"Monsters of any toughness. Keep attacking while one blocks you.",maps:n=>yn(59)(n).map(e=>Pi(e,4+(e()*8|0),(t,i)=>i===0?".":t()<.25?"s":t()<.4?"m":".")),starter:`while (!hero.isAtGoal()) {
  
  hero.move();
}
`,solution:`while (!hero.isAtGoal()) {
  while (hero.isEnemyAhead()) {
    hero.attack();
  }
  hero.move();
}`,par:4,needs:[["WhileStatement","Use while loops to win."]],hints:["Before moving, clear what is ahead.","while (hero.isEnemyAhead()) { hero.attack(); }","Put that inner while above hero.move();"],chips:ot("while","not","goal","enemy","attack","move")},{id:"p4.3",title:"Maze Runner",concept:{title:"A maze rule",text:"Mazes need a <b>rule</b> the hero can follow. In this twisting hall: walk if you can. If not, turn left; if that is blocked too, turn around to face the other way.",example:`if (hero.isPathClear()) {
  hero.move();
} else {
  hero.turnLeft();
  if (!hero.isPathClear()) {
    hero.turnRight();
    hero.turnRight();
  }
}`},goal:"A new twisting hall every run. Find the way out.",maps:n=>yn(61)(n).map(e=>Lu(e,16+(e()*10|0),10).rows),starter:`while (!hero.isAtGoal()) {
  
}
`,solution:`while (!hero.isAtGoal()) {
  if (hero.isPathClear()) {
    hero.move();
  } else {
    hero.turnLeft();
    if (!hero.isPathClear()) {
      hero.turnRight();
      hero.turnRight();
    }
  }
}`,par:7,needs:[["WhileStatement","Use a while loop."]],hints:["Move when the path is clear.","When blocked, try turning left. Still blocked? The way must be to the right.","From the left, turning right twice faces right."],chips:ot("while","if","else","not","goal","clear","move","left","right")},{id:"p4.4",title:"Step Counter",concept:{title:"Variables that change",text:"Make your own variable with <b>let</b>, then change it. <code>steps++</code> adds 1 to steps.<br><br>On this board the level does <b>not</b> end at the portal, so your code can report after arriving.",example:`let steps = 0;
steps++;
hero.say(steps);`},goal:"Walk to the portal, counting steps. Then say the total.",rules:{stay:!0},maps:n=>yn(67)(n).map(e=>Pi(e,2+(e()*9|0),()=>".")),starter:`let steps = 0;
while (!hero.isAtGoal()) {
  hero.move();
}
`,solution:`let steps = 0;
while (!hero.isAtGoal()) {
  hero.move();
  steps++;
}
hero.say(steps);`,par:6,check:n=>{let e=n.log.filter(t=>t.t==="move").length;return n.said.length&&n.said[n.said.length-1]===e?!0:`The hero walked ${e} steps but said ${n.said.length?JSON.stringify(n.said[n.said.length-1]):"nothing"}.`},hints:["Add 1 to steps every time you move.","steps++; goes inside the loop, after hero.move();","After the loop: hero.say(steps);"],chips:ot("say","steps++;","steps","move")}]},{id:"p5",title:"Spellbooks",blurb:"Make your own functions",theme:"dungeon",lessons:[{id:"p5.1",title:"Turn Around",concept:{title:"Functions",text:"A <b>function</b> is your own new command. Give it a name, put code inside, then call it with <b>()</b> whenever you like.",example:`function turnAround() {
  hero.turnRight();
  hero.turnRight();
}

turnAround();`},goal:"Make turnAround(), grab the gem, then head back to the portal.",rules:{allGems:!0},map:Rt(["F...>..g"]),starter:`function turnAround() {
  
}

hero.move();
hero.move();
hero.move();
`,solution:`function turnAround() {
  hero.turnRight();
  hero.turnRight();
}
for (let i = 0; i < 3; i++) hero.move();
turnAround();
for (let i = 0; i < 7; i++) hero.move();`,par:7,needs:[["FunctionDeclaration","Write a function called turnAround for the win."],["call:turnAround","Call your turnAround() function."]],hints:["Fill the function with two right turns.","After the gem, call turnAround(); then walk back.","The portal is 7 steps from the gem."],chips:ot("right","move","turnAround();","for")},{id:"p5.2",title:"Walk N",concept:{title:"Parameters",text:"Functions can take <b>inputs</b> called parameters. Here <b>n</b> is whatever number you pass in: <code>walk(4)</code> sets n to 4.",example:`function walk(n) {
  for (let i = 0; i < n; i++) {
    hero.move();
  }
}

walk(4);`},goal:"Write walk(n) and use it to cross the board.",map:Rt([">....","####.","####.","####.","F...."]),starter:`function walk(n) {
  
}

`,solution:`function walk(n) {
  for (let i = 0; i < n; i++) {
    hero.move();
  }
}
walk(4);
hero.turnRight();
walk(4);
hero.turnRight();
walk(4);`,par:8,needs:[["FunctionDeclaration","Write a walk(n) function."],["call:walk","Use your walk() function."]],hints:["Inside walk, loop n times and move.","Each side is 4 steps.","walk(4); turnRight; walk(4); turnRight; walk(4);"],chips:ot("for","move","right","walk(4);")},{id:"p5.3",title:"Smart Step",concept:{title:"Functions keep code tidy",text:"Put your clever if / else chain in a function with a clear name. Then your main loop reads like a sentence.",example:`function smartStep() {
  // decide what to do
}

while (!hero.isAtGoal()) {
  smartStep();
}`},goal:"Write smartStep() and loop it over a random road.",maps:n=>yn(71)(n).map(e=>Pi(e,12,(t,i,s)=>{let r=t();return i===0||i===11||s[i-1]==="x"?".":r<.2?"s":r<.3?"m":r<.5?"x":"."})),starter:`function smartStep() {
  
}

while (!hero.isAtGoal()) {
  smartStep();
}
`,solution:`function smartStep() {
  if (hero.isEnemyAhead()) {
    hero.attack();
  } else if (hero.isSpikesAhead()) {
    hero.jump();
  } else {
    hero.move();
  }
}
while (!hero.isAtGoal()) {
  smartStep();
}`,par:10,needs:[["FunctionDeclaration","Put your logic in a function."]],hints:["smartStep does ONE thing each time it is called.","Monster? attack. Spikes? jump. Otherwise move.","Copy your if / else if / else chain into the function."],chips:ot("if","elseif","else","enemy","spikes","attack","jump","move")},{id:"p5.4",title:"Return Values",concept:{title:"return",text:'A function can <b>give back</b> a value with <b>return</b>. <code>||</code> means "or": true if either side is true.',example:`function danger() {
  return hero.isEnemyAhead() || hero.isSpikesAhead();
}

if (danger()) { ... }`},goal:"Write danger() that returns true for monsters OR spikes, and use it.",maps:n=>yn(73)(n).map(e=>Pi(e,12,(t,i,s)=>{let r=t();return i===0||i===11||s[i-1]==="x"?".":r<.25?"s":r<.5?"x":"."})),starter:`function danger() {
  return false;
}

while (!hero.isAtGoal()) {
  if (danger()) {
    if (hero.isEnemyAhead()) hero.attack();
    else hero.jump();
  } else {
    hero.move();
  }
}
`,solution:`function danger() {
  return hero.isEnemyAhead() || hero.isSpikesAhead();
}
while (!hero.isAtGoal()) {
  if (danger()) {
    if (hero.isEnemyAhead()) hero.attack();
    else hero.jump();
  } else {
    hero.move();
  }
}`,par:11,needs:[["ReturnStatement","Use return in danger()."],["op:||","Use || (or) in danger()."]],hints:["danger() returns false right now, so the hero walks into everything.","Return true when an enemy OR spikes are ahead.","return hero.isEnemyAhead() || hero.isSpikesAhead();"],chips:ot("return ","||","enemy","spikes")}]},{id:"p6",title:"Rune Memory",blurb:"Variables and arrays",theme:"meadow",lessons:[{id:"p6.1",title:"Named Numbers",concept:{title:"Variables",text:"A variable stores a value under a name. <b>let</b> makes one you can change; <b>const</b> makes one that stays the same. Use the name anywhere you would type the value.",example:`let steps = 6;
for (let i = 0; i < steps; i++) {
  hero.move();
}`},goal:"Store the hall length in a variable, then loop that many times.",map:Rt([">......F"]),starter:`let steps = 0;
for (let i = 0; i < steps; i++) {
  hero.move();
}
`,solution:`let steps = 7;
for (let i = 0; i < steps; i++) {
  hero.move();
}`,par:4,needs:[["VariableDeclaration","Use a variable."]],hints:["steps is 0, so the loop never runs.","Count the hall: 7 steps.","let steps = 7;"],chips:ot("let","move","for")},{id:"p6.2",title:"Growing Spiral",concept:{title:"Changing a variable",text:"Variables can grow as your code runs. <code>n++</code> adds one. Here each side of the spiral is one tile longer than the last pair.",example:`let n = 1;
for (let k = 0; k < 4; k++) {
  walk(n); hero.turnRight();
  walk(n); hero.turnRight();
  n++;
}`},goal:"Spiral out from the center through every gem.",rules:{allGems:!0},map:["#######","#F....#","#.g.g.#","#..>g.#","#g...g#","#.....#","#######"].map((n,e)=>n),starter:`function walk(n) {
  for (let i = 0; i < n; i++) hero.move();
}

let n = 1;
`,solution:`function walk(n) {
  for (let i = 0; i < n; i++) hero.move();
}
let n = 1;
for (let k = 0; k < 4; k++) {
  walk(n);
  hero.turnRight();
  walk(n);
  hero.turnRight();
  n++;
}`,par:9,needs:[["UpdateExpression","Make n grow with n++."]],hints:["Sides go 1, 1, 2, 2, 3, 3, 4, 4.","Each loop round: walk(n), turnRight, walk(n), turnRight, then n++.","Run 4 rounds."],chips:ot("walk(n);","right","n++;","for")},{id:"p6.3",title:"Treasure Map",concept:{title:"Arrays",text:"An <b>array</b> is a list of values in <b>[ ]</b>. <code>for (const n of list)</code> runs once for each value, in order.",example:`const sides = [3, 2, 4, 1];
for (const n of sides) {
  walk(n);
  hero.turnRight();
}`},goal:"Follow the treasure map: walk each number in the list, turning right after each.",rules:{allGems:!0},map:Rt(["#>..g","#...#","g...g"]).map(n=>n).concat([]),starter:`function walk(n) {
  for (let i = 0; i < n; i++) hero.move();
}

const sides = [3, 2, 4, 1];
`,solution:`function walk(n) {
  for (let i = 0; i < n; i++) hero.move();
}
const sides = [3, 2, 4, 1];
for (const n of sides) {
  walk(n);
  hero.turnRight();
}`,par:7,needs:[["ArrayExpression","Use the array."],[["ForOfStatement","ForStatement"],"Loop over the array."]],hints:["for (const n of sides) runs 4 times: n is 3, then 2, then 4, then 1.","Inside: walk(n); then hero.turnRight();","The portal appears at the end of the last side."],chips:ot(`for (const n of sides) {
  
}`,"walk(n);","right")},{id:"p6.4",title:"Turn List",concept:{title:"Comparing text",text:'Text values are called <b>strings</b>. Compare them with <b>===</b> ("is exactly equal to").',example:`const d = "R";
if (d === "R") {
  hero.turnRight();
} else {
  hero.turnLeft();
}`},goal:"The list says which way to turn after every 2 steps. Follow it.",map:null,starter:`const turns = ["R", "L", "L", "R", "R"];
for (const t of turns) {
  hero.move();
  hero.move();
  
}
`,solution:`const turns = ["R", "L", "L", "R", "R"];
for (const t of turns) {
  hero.move();
  hero.move();
  if (t === "R") hero.turnRight();
  else hero.turnLeft();
}
hero.move();
hero.move();`,par:9,needs:[["IfStatement","Use if to read each turn."]],hints:["After 2 moves, check t.",'if (t === "R") hero.turnRight(); else hero.turnLeft();',"After the loop, 2 more steps reach the portal."],chips:ot("if","else",'t === "R"',"right","left","move")}]},{id:"p7",title:"Final Trials",blurb:"Everything together",theme:"dungeon",lessons:[{id:"p7.1",title:"Gem Maze",boss:!0,concept:{title:"Trial",text:"A new maze every run, with gems on the way. Gems count as clear floor. Reuse your maze rule!",example:""},goal:"Collect every gem in a random twisting maze.",rules:{allGems:!0},maps:n=>yn(79)(n).map(e=>am(Lu(e,20+(e()*8|0),11),e,{gems:4})),starter:"",solution:`while (!hero.isAtGoal()) {
  if (hero.isPathClear()) {
    hero.move();
  } else {
    hero.turnLeft();
    if (!hero.isPathClear()) {
      hero.turnRight();
      hero.turnRight();
    }
  }
}`,par:9,hints:["The maze rule from Maze Runner still works.","Gems are on the path, so walking the whole path collects them.","while not at goal: move if clear, else turn left (and turn around if still blocked)."],chips:ot("while","if","else","not","goal","clear","move","left","right")},{id:"p7.2",title:"Monster Maze",boss:!0,concept:{title:"Final trial",text:`The last trial: a random maze with monsters, spikes and gems. Think about the order of your questions: a monster or spikes make "path clear" false, but you shouldn't turn away from them!`,example:""},goal:"Beat the maze: monsters, spikes, gems. Every run is different.",rules:{allGems:!0},maps:n=>yn(83)(n).map(e=>am(Lu(e,24+(e()*6|0),11),e,{gems:3,slimes:2,imps:1,spikes:2})),starter:"",solution:`function blocked() {
  return !hero.isPathClear() && !hero.isEnemyAhead() && !hero.isSpikesAhead();
}
while (!hero.isAtGoal()) {
  if (hero.isEnemyAhead()) {
    hero.attack();
  } else if (hero.isSpikesAhead()) {
    hero.jump();
  } else if (hero.isPathClear()) {
    hero.move();
  } else {
    hero.turnLeft();
    if (blocked()) {
      hero.turnRight();
      hero.turnRight();
    }
  }
}`,par:16,hints:["Check monsters first, then spikes, then clear path.","After turning left, the way is open if there is floor, a monster or spikes.","A helper function blocked() that returns true only for walls keeps it readable."],chips:ot("while","if","elseif","else","not","goal","clear","enemy","spikes","attack","jump","move","left","right","&&")}]}];(function(){let n=ks[5].lessons[3],e=["R","L","L","R","R"],t=[[0,-1],[1,0],[0,1],[-1,0]];t[2]=[0,1];let i=0,s=0,r=1,a=[[0,0]];for(let d of e){for(let p=0;p<2;p++)i+=t[r][0],s+=t[r][1],a.push([i,s]);r=(r+(d==="R"?1:3))%4}for(let d=0;d<2;d++)i+=t[r][0],s+=t[r][1],a.push([i,s]);let o=Math.min(...a.map(d=>d[0])),l=Math.min(...a.map(d=>d[1])),c=Math.max(...a.map(d=>d[0])),u=Math.max(...a.map(d=>d[1])),h=Array.from({length:u-l+1},()=>Array(c-o+1).fill("#"));a.forEach(([d,p],g)=>{h[p-l][d-o]=g===0?">":g===a.length-1?"F":"."}),n.map=Rt(h.map(d=>d.join("")))})();(function(){let n=ks[5].lessons[2],e=[3,2,4,1],t=[[0,-1],[1,0],[0,1],[-1,0]],i=1,s=0,r=1,a=[[i,s]],o=[];for(let p of e){for(let g=0;g<p;g++)i+=t[r][0],s+=t[r][1],a.push([i,s]);o.push([i,s]),r=(r+1)%4}let l=1+Math.max(...a.map(p=>p[0])),c=1+Math.max(...a.map(p=>p[1])),u=Array.from({length:c},()=>Array(l).fill("#"));a.forEach(([p,g],b)=>{u[g][p]=b===0?">":"."}),o.slice(0,3).forEach(([p,g])=>{u[g][p]="g"});let[h,d]=o[3];u[d][h]="F",n.map=Rt(u.map(p=>p.join("")))})();var R={out:(n,e)=>({kind:"out",lines:n,label:e||"Prints "+n.map(t=>JSON.stringify(t)).join(", ")}),v:(n,e,t)=>({kind:"var",name:n,value:e,label:t||`${n} is ${JSON.stringify(e)}`}),f:(n,e,t,i)=>({kind:"fn",name:n,args:e,value:t,label:i||`${n}(${e.map(s=>JSON.stringify(s)).join(", ")}) gives ${JSON.stringify(t)}`}),has:(n,e)=>({kind:"has",name:n,label:e||`${n} exists`})},De=(n,e,t)=>({title:n,text:e,example:t}),Aa=[{id:"b1",title:"Values & Variables",blurb:"console.log, numbers, text",lessons:[{id:"b1.1",title:"Hello, Console",concept:De("console.log",'<code>console.log()</code> prints a value to the console (the panel under your code). Text goes in quotes: <code>"like this"</code>. Text values are called <b>strings</b>.',`console.log("Hello!");
console.log(42);`),goal:"Print exactly: Hello, Runecode!",starter:`console.log("");
`,solution:'console.log("Hello, Runecode!");',tests:[R.out(["Hello, Runecode!"])],hints:["Put the words inside the quotes.","Capital letters and the comma matter.",'console.log("Hello, Runecode!");']},{id:"b1.2",title:"Number Magic",concept:De("Math","Numbers don't need quotes. JavaScript can do math: <b>+ - * /</b>. <code>*</code> means times and <code>/</code> means divided by.",`console.log(6 * 7);
console.log(10 / 4);`),goal:"Print three lines: 12 + 30, then 9 * 8, then 100 / 4 (as numbers, not text).",starter:`console.log(12 + 30);
`,solution:`console.log(12 + 30);
console.log(9 * 8);
console.log(100 / 4);`,tests:[R.out([42,72,25])],hints:["One console.log per line.","No quotes around math, or it prints the text.","console.log(9 * 8); console.log(100 / 4);"]},{id:"b1.3",title:"Storage Boxes",concept:De("let and const","A variable is a named box. <code>let</code> makes a box you can change later. <code>const</code> makes one that stays fixed.",`let gold = 10;
gold = gold + 5;
const name = "Ari";
console.log(gold);`),goal:"Make a variable gold set to 50, then add 25 to it so it ends at 75.",starter:`let gold = 0;
`,solution:`let gold = 50;
gold = gold + 25;`,tests:[R.v("gold",75)],hints:["Start gold at 50.","gold = gold + 25; adds to it.","You can also write gold += 25;"]},{id:"b1.4",title:"Joining Text",concept:De("Joining strings","<b>+</b> joins strings together. Mind the spaces: they are part of the text.",`const hero = "Ari";
console.log("Hi " + hero + "!");`),goal:'Set greeting to "Welcome, " joined with name, so it becomes "Welcome, Mira".',starter:`const name = "Mira";
let greeting = "";
`,solution:`const name = "Mira";
let greeting = "Welcome, " + name;`,tests:[R.v("greeting","Welcome, Mira")],hints:["Use + to join.",'"Welcome, " has a space at the end.','let greeting = "Welcome, " + name;']},{id:"b1.5",title:"Template Runes",concept:De("Template strings","Backticks <b>`</b> make a template string. Inside, <code>${ }</code> drops in any value.","const lvl = 3;\nconsole.log(`Level ${lvl}!`);"),goal:'Print "Ari has 7 gems" using a template string with the variables.',starter:`const hero = "Ari";
const gems = 7;
`,solution:'const hero = "Ari";\nconst gems = 7;\nconsole.log(`${hero} has ${gems} gems`);',tests:[R.out(["Ari has 7 gems"])],needs:[["template","Use a template string with ${ }."]],hints:["Use backticks, not quotes.","${hero} puts the name in.","console.log(`${hero} has ${gems} gems`);"]},{id:"b1.6",title:"Fix the Bug",concept:De("Debugging","Bugs are mistakes in code. Every coder makes them! Read the error, find the line, fix it. Common bugs: a missing quote, wrong capital letters, or a typo in a name.",""),goal:"This code has 3 bugs. Fix it so it prints 30.",starter:`let apples = 10
let Pears = 20;
console.log(apples + pears;
`,solution:`let apples = 10;
let pears = 20;
console.log(apples + pears);`,tests:[R.out([30])],hints:["Press Run and read the error.","Names are case sensitive: Pears is not pears.","Every ( needs a )."]}]},{id:"b2",title:"Decisions",blurb:"compare, if, else",lessons:[{id:"b2.1",title:"True or False",concept:De("Comparisons","Comparisons give <b>true</b> or <b>false</b> (called booleans):<br><code>===</code> equal, <code>!==</code> not equal, <code>&lt; &gt; &lt;= &gt;=</code>.",`console.log(5 > 3);   // true
console.log(2 === 9); // false`),goal:"Set isStrong to whether power is at least 50 (use >=).",starter:`const power = 64;
let isStrong = false;
`,solution:`const power = 64;
let isStrong = power >= 50;`,tests:[R.v("isStrong",!0)],needs:[["op:>=","Use >= to compare."]],hints:["A comparison is already true or false.","isStrong = power >= 50;","No if needed!"]},{id:"b2.2",title:"The Gatekeeper",concept:De("if / else","<b>if</b> runs code only when a condition is true. <b>else</b> runs when it is false.",`if (gold >= 10) {
  console.log("Enter");
} else {
  console.log("Too poor");
}`),goal:'Write canEnter(gold): return "Enter" if gold is 10 or more, otherwise "Too poor".',starter:`function canEnter(gold) {
  
}
`,solution:`function canEnter(gold) {
  if (gold >= 10) {
    return "Enter";
  } else {
    return "Too poor";
  }
}`,tests:[R.f("canEnter",[15],"Enter"),R.f("canEnter",[10],"Enter"),R.f("canEnter",[3],"Too poor")],hints:["Use return to give back the text.",'if (gold >= 10) return "Enter";','else return "Too poor";']},{id:"b2.3",title:"Grade Runes",concept:De("else if chains","Check many cases in order. Only the <b>first</b> true branch runs.",`if (n > 90) return "A";
else if (n > 80) return "B";
else return "C";`),goal:'rank(xp): 1000+ \u2192 "Gold", 500+ \u2192 "Silver", 100+ \u2192 "Bronze", else "Wood".',starter:`function rank(xp) {
  
}
`,solution:`function rank(xp) {
  if (xp >= 1000) return "Gold";
  else if (xp >= 500) return "Silver";
  else if (xp >= 100) return "Bronze";
  else return "Wood";
}`,tests:[R.f("rank",[1500],"Gold"),R.f("rank",[500],"Silver"),R.f("rank",[250],"Bronze"),R.f("rank",[7],"Wood")],hints:["Start with the biggest number.",'if (xp >= 1000) return "Gold";',"Then else if for 500 and 100."]},{id:"b2.4",title:"And / Or",concept:De("&& and ||","<code>&&</code> (and) is true only when <b>both</b> sides are true. <code>||</code> (or) is true when <b>either</b> is. <code>!</code> flips true and false.","if (hasKey && !locked) { ... }"),goal:"canCast(mana, hasWand): true when mana is over 20 AND hasWand is true.",starter:`function canCast(mana, hasWand) {
  
}
`,solution:`function canCast(mana, hasWand) {
  return mana > 20 && hasWand;
}`,tests:[R.f("canCast",[50,!0],!0),R.f("canCast",[50,!1],!1),R.f("canCast",[10,!0],!1),R.f("canCast",[21,!0],!0)],hints:["Both conditions must be true.","mana > 20 && hasWand","return mana > 20 && hasWand;"]},{id:"b2.5",title:"Even or Odd",concept:De("Remainder %","<code>%</code> gives the remainder after dividing. <code>7 % 2</code> is 1, <code>8 % 2</code> is 0. A number is even when <code>n % 2 === 0</code>.","console.log(10 % 3); // 1"),goal:"isEven(n): return true for even numbers, false for odd.",starter:`function isEven(n) {
  
}
`,solution:`function isEven(n) {
  return n % 2 === 0;
}`,tests:[R.f("isEven",[4],!0),R.f("isEven",[7],!1),R.f("isEven",[0],!0),R.f("isEven",[101],!1)],hints:["Use % 2.","Even numbers leave remainder 0.","return n % 2 === 0;"]}]},{id:"b3",title:"Functions",blurb:"inputs and return",lessons:[{id:"b3.1",title:"Double Spell",concept:De("Functions with return","A function takes <b>inputs</b> (parameters) and can <b>return</b> a result. Calling <code>double(4)</code> sets n to 4 and gives back what return says.",`function double(n) {
  return n * 2;
}
console.log(double(4)); // 8`),goal:"Write triple(n) that returns n times 3.",starter:`function triple(n) {
  
}
`,solution:`function triple(n) {
  return n * 3;
}`,tests:[R.f("triple",[2],6),R.f("triple",[10],30),R.f("triple",[-1],-3)],hints:["Use return.","n * 3","return n * 3;"]},{id:"b3.2",title:"Two Inputs",concept:De("Many parameters","Separate parameters with commas. They fill in order.",`function add(a, b) {
  return a + b;
}`),goal:"area(w, h) returns the area of a rectangle (w times h).",starter:`function area(w, h) {
  
}
`,solution:`function area(w, h) {
  return w * h;
}`,tests:[R.f("area",[3,4],12),R.f("area",[10,2],20),R.f("area",[7,7],49)],hints:["Multiply the two inputs.","return w * h;",""]},{id:"b3.3",title:"Greeter",concept:De("Returning text","Functions can return strings too.",`function shout(word) {
  return word + "!";
}`),goal:'greet(name) returns "Hail, NAME!" with the name filled in.',starter:`function greet(name) {
  
}
`,solution:"function greet(name) {\n  return `Hail, ${name}!`;\n}",tests:[R.f("greet",["Ari"],"Hail, Ari!"),R.f("greet",["Zed"],"Hail, Zed!")],hints:['Join "Hail, " + name + "!"',"Or use a template string.","return `Hail, ${name}!`;"]},{id:"b3.4",title:"Biggest of Three",concept:De("Logic in functions","Functions can use if, variables and more inside. <code>Math.max(a, b, c)</code> also exists, but try it with if first!",""),goal:"max3(a, b, c) returns the largest of the three numbers.",starter:`function max3(a, b, c) {
  
}
`,solution:`function max3(a, b, c) {
  let big = a;
  if (b > big) big = b;
  if (c > big) big = c;
  return big;
}`,tests:[R.f("max3",[1,2,3],3),R.f("max3",[9,2,3],9),R.f("max3",[4,8,1],8),R.f("max3",[-5,-2,-9],-2)],hints:["Keep the biggest so far in a variable.","Start with big = a, then compare b and c.","Return big at the end."]},{id:"b3.5",title:"Default Gear",concept:De("Default values","A parameter can have a <b>default</b>, used when nothing is passed.",`function hit(power = 1) {
  return power * 10;
}
hit();  // 10`),goal:"damage(base, crit = 1) returns base times crit.",starter:`function damage(base) {
  
}
`,solution:`function damage(base, crit = 1) {
  return base * crit;
}`,tests:[R.f("damage",[10],10),R.f("damage",[10,3],30),R.f("damage",[4,2],8)],hints:["Add a second parameter with = 1.","function damage(base, crit = 1)","return base * crit;"]},{id:"b3.6",title:"Arrow Spells",concept:De("Arrow functions","A shorter way to write a function: <code>(n) =&gt; n * 2</code>. With one expression, the result is returned automatically.",`const half = (n) => n / 2;
console.log(half(8)); // 4`),goal:"Make an arrow function square that returns n times n.",starter:`const square = ;
`,solution:"const square = (n) => n * n;",tests:[R.f("square",[3],9),R.f("square",[5],25)],needs:[["ArrowFunctionExpression","Use an arrow function =>."]],hints:["const square = (n) => ...","The result is n * n.","const square = (n) => n * n;"]}]},{id:"b4",title:"Loop Power",blurb:"for and while with numbers",lessons:[{id:"b4.1",title:"Countdown",concept:De("Counting down","Loops can count any way. <code>i--</code> subtracts 1.",`for (let i = 3; i > 0; i--) {
  console.log(i);
}`),goal:'Print 5, 4, 3, 2, 1, then "Go!"',starter:"",solution:`for (let i = 5; i > 0; i--) {
  console.log(i);
}
console.log("Go!");`,tests:[R.out([5,4,3,2,1,"Go!"])],needs:[[["ForStatement","WhileStatement"],"Use a loop."]],hints:["Start at 5, keep going while i > 0.","i-- counts down.",'After the loop, console.log("Go!");']},{id:"b4.2",title:"Treasure Sum",concept:De("Adding up in a loop","Keep a running total: start at 0, add each round.",`let total = 0;
for (let i = 1; i <= 3; i++) {
  total += i;
}`),goal:"sumTo(n) returns 1 + 2 + ... + n.",starter:`function sumTo(n) {
  let total = 0;
  
  return total;
}
`,solution:`function sumTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) total += i;
  return total;
}`,tests:[R.f("sumTo",[3],6),R.f("sumTo",[10],55),R.f("sumTo",[1],1),R.f("sumTo",[0],0)],hints:["Loop i from 1 to n.","total += i adds i to total.","for (let i = 1; i <= n; i++) total += i;"]},{id:"b4.3",title:"Fizz Runes",concept:De("Loops + if","Combine loops and decisions. The classic test: for each number, decide what to print.",""),goal:'For 1 to 15 print "Fizz" if divisible by 3, "Buzz" if by 5, "FizzBuzz" if by both, else the number.',starter:`for (let i = 1; i <= 15; i++) {
  
}
`,solution:`for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}`,tests:[R.out([1,2,"Fizz",4,"Buzz","Fizz",7,8,"Fizz","Buzz",11,"Fizz",13,14,"FizzBuzz"])],hints:["Check divisible by both (15) FIRST.","i % 3 === 0 means divisible by 3.","if 15, else if 3, else if 5, else number."]},{id:"b4.4",title:"Power Up",concept:De("Multiplying in a loop","A running product starts at 1 (not 0!).",""),goal:"factorial(n) returns 1 \xD7 2 \xD7 ... \xD7 n (and factorial(0) is 1).",starter:`function factorial(n) {
  
}
`,solution:`function factorial(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}`,tests:[R.f("factorial",[0],1),R.f("factorial",[3],6),R.f("factorial",[5],120),R.f("factorial",[10],3628800)],hints:["Start r at 1.","r *= i multiplies.","Loop from 2 to n."]},{id:"b4.5",title:"Doubling Dragon",concept:De("while with numbers","Use while when you stop on a condition, not a count.",`let n = 1;
while (n < 100) n *= 2;`),goal:"daysToGrow(size): a dragon doubles each day from 1. Return how many days until it is at least size.",starter:`function daysToGrow(size) {
  let dragon = 1;
  let days = 0;
  
  return days;
}
`,solution:`function daysToGrow(size) {
  let dragon = 1;
  let days = 0;
  while (dragon < size) {
    dragon *= 2;
    days++;
  }
  return days;
}`,tests:[R.f("daysToGrow",[1],0),R.f("daysToGrow",[2],1),R.f("daysToGrow",[100],7),R.f("daysToGrow",[1024],10)],needs:[["WhileStatement","Use a while loop."]],hints:["Loop while dragon < size.","Each round: double it and count a day.","dragon *= 2; days++;"]}]},{id:"b5",title:"Arrays",blurb:"lists of things",lessons:[{id:"b5.1",title:"Inventory",concept:De("Arrays","An array holds a list in <b>[ ]</b>. Items are numbered from <b>0</b>: <code>bag[0]</code> is the first. <code>bag.length</code> is how many.",`const bag = ["sword", "map", "apple"];
console.log(bag[0]);     // sword
console.log(bag.length); // 3`),goal:"Set first to the first item and count to the number of items.",starter:`const loot = ["gem", "bow", "coin", "key"];
let first;
let count;
`,solution:`const loot = ["gem", "bow", "coin", "key"];
let first = loot[0];
let count = loot.length;`,tests:[R.v("first","gem"),R.v("count",4)],hints:["The first item is at index 0.","loot.length counts items.","first = loot[0]; count = loot.length;"]},{id:"b5.2",title:"Pack It",concept:De("push and pop","<code>push(x)</code> adds to the end. <code>pop()</code> removes the last item and returns it.",`const a = [1, 2];
a.push(3);  // [1, 2, 3]
a.pop();    // [1, 2]`),goal:'Push "potion" and then "rope" onto bag, so it becomes ["map", "potion", "rope"].',starter:`const bag = ["map"];
`,solution:`const bag = ["map"];
bag.push("potion");
bag.push("rope");`,tests:[R.v("bag",["map","potion","rope"])],hints:["Use bag.push(...).","Push potion first, then rope.",'bag.push("potion"); bag.push("rope");']},{id:"b5.3",title:"Count the Coins",concept:De("Looping over arrays","<code>for (const x of list)</code> visits every item.",`for (const c of [5, 10]) {
  console.log(c);
}`),goal:"total(coins) returns the sum of all numbers in the array.",starter:`function total(coins) {
  
}
`,solution:`function total(coins) {
  let sum = 0;
  for (const c of coins) sum += c;
  return sum;
}`,tests:[R.f("total",[[1,2,3]],6),R.f("total",[[10,20,30,40]],100),R.f("total",[[]],0)],hints:["Start sum at 0.","for (const c of coins) sum += c;","return sum;"]},{id:"b5.4",title:"Strongest Monster",concept:De("Finding the biggest","Walk the list keeping the best so far.",""),goal:"biggest(list) returns the largest number in a list.",starter:`function biggest(list) {
  
}
`,solution:`function biggest(list) {
  let best = list[0];
  for (const n of list) if (n > best) best = n;
  return best;
}`,tests:[R.f("biggest",[[3,9,2]],9),R.f("biggest",[[-4,-1,-8]],-1),R.f("biggest",[[7]],7)],hints:["Start best at list[0].","Replace best when n is bigger.","Return best."]},{id:"b5.5",title:"Slime Filter",concept:De("Building new arrays","Start with an empty array and push the items you want to keep.",`const big = [];
for (const n of list) {
  if (n > 10) big.push(n);
}`),goal:"onlyEven(list) returns a new array with only the even numbers.",starter:`function onlyEven(list) {
  const out = [];
  
  return out;
}
`,solution:`function onlyEven(list) {
  const out = [];
  for (const n of list) if (n % 2 === 0) out.push(n);
  return out;
}`,tests:[R.f("onlyEven",[[1,2,3,4]],[2,4]),R.f("onlyEven",[[7,9]],[]),R.f("onlyEven",[[10,11,12]],[10,12])],hints:["Loop over list.","Push when n % 2 === 0.",""]},{id:"b5.6",title:"Has Item?",concept:De("includes and indexOf","<code>list.includes(x)</code> is true if x is in the list. <code>list.indexOf(x)</code> gives its position, or -1.",'["a", "b"].includes("b"); // true'),goal:'canOpen(bag) returns true if the bag includes "key".',starter:`function canOpen(bag) {
  
}
`,solution:`function canOpen(bag) {
  return bag.includes("key");
}`,tests:[R.f("canOpen",[["map","key"]],!0),R.f("canOpen",[["map"]],!1),R.f("canOpen",[[]],!1)],hints:["Use includes.",'return bag.includes("key");',""]}]},{id:"b6",title:"Objects",blurb:"things with properties",lessons:[{id:"b6.1",title:"Hero Card",concept:De("Objects","An object groups named values (properties) in <b>{ }</b>. Read them with a dot: <code>hero.hp</code>.",`const hero = { name: "Ari", hp: 30 };
console.log(hero.name);`),goal:'Make an object monster with name "Slime", hp 12 and attack 3.',starter:`const monster = {};
`,solution:'const monster = { name: "Slime", hp: 12, attack: 3 };',tests:[R.v("monster",{name:"Slime",hp:12,attack:3})],hints:["Properties look like name: value","Separate them with commas.",'{ name: "Slime", hp: 12, attack: 3 }']},{id:"b6.2",title:"Take a Hit",concept:De("Changing properties","Change a property with <code>obj.prop = value</code>, even on a const object.","hero.hp = hero.hp - 5;"),goal:"hit(monster, dmg) lowers monster.hp by dmg and returns the monster.",starter:`function hit(monster, dmg) {
  
  return monster;
}
`,solution:`function hit(monster, dmg) {
  monster.hp -= dmg;
  return monster;
}`,tests:[R.f("hit",[{hp:10},3],{hp:7}),R.f("hit",[{name:"Imp",hp:5},5],{name:"Imp",hp:0})],hints:["monster.hp -= dmg;","",""]},{id:"b6.3",title:"Party Gold",concept:De("Arrays of objects","A list of objects is super common: a party, a shop, a high-score table.",`for (const h of party) {
  console.log(h.name);
}`),goal:"partyGold(party) returns the total of every member's gold.",starter:`function partyGold(party) {
  
}
`,solution:`function partyGold(party) {
  let sum = 0;
  for (const h of party) sum += h.gold;
  return sum;
}`,tests:[R.f("partyGold",[[{name:"Ari",gold:5},{name:"Bo",gold:7}]],12),R.f("partyGold",[[]],0)],hints:["Loop over party.","Add h.gold each time.",""]},{id:"b6.4",title:"Spell Book",concept:De("Objects as lookup tables","Use <code>obj[key]</code> with a variable key to look things up.",`const cost = { fire: 5, ice: 3 };
const spell = "ice";
console.log(cost[spell]); // 3`),goal:"manaFor(spell) returns the cost from the costs table, or 0 if the spell is unknown.",starter:`const costs = { fire: 5, ice: 3, heal: 8 };
function manaFor(spell) {
  
}
`,solution:`const costs = { fire: 5, ice: 3, heal: 8 };
function manaFor(spell) {
  return costs[spell] || 0;
}`,tests:[R.f("manaFor",["fire"],5),R.f("manaFor",["heal"],8),R.f("manaFor",["dance"],0)],hints:["costs[spell] reads the table.","Unknown keys give undefined.","return costs[spell] || 0;"]},{id:"b6.5",title:"Methods",concept:De("Functions inside objects","A function stored in an object is a <b>method</b>. Inside it, <code>this</code> means the object itself.",`const pet = {
  name: "Rex",
  speak() { return this.name + " barks"; }
};`),goal:"Give knight a method heal() that adds 10 to this.hp and returns the new hp.",starter:`const knight = {
  hp: 20,
  
};
`,solution:`const knight = {
  hp: 20,
  heal() {
    this.hp += 10;
    return this.hp;
  }
};`,tests:[{kind:"custom",label:"knight.heal() gives 30, then 40",run:n=>{let e=n.vars.knight;if(!e||typeof e.heal!="function")return[!1,"knight.heal is missing"];let t=e.heal(),i=e.heal();return[t===30&&i===40,`${t}, ${i}`]}}],hints:["heal() { ... } inside the object.","this.hp += 10;","return this.hp;"]}]},{id:"b7",title:"Power Tools",blurb:"map, filter, reduce",lessons:[{id:"b7.1",title:"map",concept:De("map","<code>list.map(fn)</code> makes a new array by running fn on every item.","[1, 2, 3].map(n => n * 10); // [10, 20, 30]"),goal:"doubled(list) uses map to double every number.",starter:`function doubled(list) {
  
}
`,solution:`function doubled(list) {
  return list.map(n => n * 2);
}`,tests:[R.f("doubled",[[1,2,3]],[2,4,6]),R.f("doubled",[[]],[])],needs:[["call:map","Use .map()"]],hints:["return list.map(...)","The function is n => n * 2",""]},{id:"b7.2",title:"filter",concept:De("filter","<code>list.filter(fn)</code> keeps only items where fn returns true.","[5, 12, 8].filter(n => n > 6); // [12, 8]"),goal:"alive(monsters) returns only monsters with hp above 0.",starter:`function alive(monsters) {
  
}
`,solution:`function alive(monsters) {
  return monsters.filter(m => m.hp > 0);
}`,tests:[R.f("alive",[[{hp:0},{hp:4},{hp:-2},{hp:1}]],[{hp:4},{hp:1}])],needs:[["call:filter","Use .filter()"]],hints:["monsters.filter(m => ...)","Keep m.hp > 0",""]},{id:"b7.3",title:"reduce",concept:De("reduce","<code>reduce</code> boils a list down to one value. It takes a function (total, item) and a starting total.","[1, 2, 3].reduce((sum, n) => sum + n, 0); // 6"),goal:"loot(list) returns the total value of items using reduce.",starter:`function loot(items) {
  
}
`,solution:`function loot(items) {
  return items.reduce((sum, it) => sum + it.value, 0);
}`,tests:[R.f("loot",[[{value:5},{value:15}]],20),R.f("loot",[[]],0)],needs:[["call:reduce","Use .reduce()"]],hints:["items.reduce((sum, it) => ..., 0)","Add it.value to sum.",""]},{id:"b7.4",title:"find & sort",concept:De("find and sort","<code>find(fn)</code> gives the first match. <code>sort((a, b) =&gt; a - b)</code> sorts numbers small to big.","[3, 1, 2].sort((a, b) => a - b); // [1, 2, 3]"),goal:"topScores(list) returns the scores sorted from highest to lowest.",starter:`function topScores(list) {
  
}
`,solution:`function topScores(list) {
  return list.slice().sort((a, b) => b - a);
}`,tests:[R.f("topScores",[[30,90,50]],[90,50,30]),R.f("topScores",[[1]],[1])],needs:[["call:sort","Use .sort()"]],hints:["sort with (a, b) => b - a for high to low.","return list.sort(...)",""]},{id:"b7.5",title:"Chain Spell",concept:De("Chaining","Array tools return arrays, so you can chain them: filter, then map.","list.filter(n => n > 0).map(n => n * 2)"),goal:"names(heroes) returns the names of heroes with level 5 or more.",starter:`function names(heroes) {
  
}
`,solution:`function names(heroes) {
  return heroes.filter(h => h.level >= 5).map(h => h.name);
}`,tests:[R.f("names",[[{name:"Ari",level:7},{name:"Bo",level:2},{name:"Cy",level:5}]],["Ari","Cy"])],hints:["First filter by level.","Then map to the name.","heroes.filter(...).map(...)"]}]},{id:"b8",title:"String Craft",blurb:"work with text",lessons:[{id:"b8.1",title:"Shout",concept:De("String methods","Strings have tools: <code>toUpperCase()</code>, <code>toLowerCase()</code>, <code>length</code>, <code>slice(a, b)</code>.",`"hi".toUpperCase(); // "HI"
"hello".slice(0, 2); // "he"`),goal:'shout(word) returns the word in capitals with "!" added.',starter:`function shout(word) {
  
}
`,solution:`function shout(word) {
  return word.toUpperCase() + "!";
}`,tests:[R.f("shout",["run"],"RUN!"),R.f("shout",["Charge"],"CHARGE!")],hints:["word.toUpperCase()",'Add "!" with +',""]},{id:"b8.2",title:"Initials",concept:De("Characters",'Read one character with <code>str[0]</code>. <code>split(" ")</code> breaks text into an array of words.','"Ari Storm".split(" "); // ["Ari", "Storm"]'),goal:'initials(name) returns the first letters of each word, like "Ari Storm" \u2192 "AS".',starter:`function initials(name) {
  
}
`,solution:`function initials(name) {
  return name.split(" ").map(w => w[0]).join("");
}`,tests:[R.f("initials",["Ari Storm"],"AS"),R.f("initials",["Mira Bell Fox"],"MBF")],hints:['split(" ") gives the words.',"Take w[0] of each word.",'join("") glues them.']},{id:"b8.3",title:"Mirror Rune",concept:De("Reversing",'Turn a string into an array of letters with <code>split("")</code>, reverse it, then <code>join("")</code>.','"abc".split("").reverse().join(""); // "cba"'),goal:'isMirror(word) returns true if the word reads the same backwards (like "level").',starter:`function isMirror(word) {
  
}
`,solution:`function isMirror(word) {
  return word === word.split("").reverse().join("");
}`,tests:[R.f("isMirror",["level"],!0),R.f("isMirror",["racecar"],!0),R.f("isMirror",["rune"],!1)],hints:["Reverse the word.","Compare with ===",""]},{id:"b8.4",title:"Vowel Count",concept:De("Looping over letters","<code>for (const ch of word)</code> visits each letter.",""),goal:"vowels(word) counts the a, e, i, o, u letters.",starter:`function vowels(word) {
  
}
`,solution:`function vowels(word) {
  let n = 0;
  for (const ch of word.toLowerCase()) if ("aeiou".includes(ch)) n++;
  return n;
}`,tests:[R.f("vowels",["dragon"],2),R.f("vowels",["AEIOU"],5),R.f("vowels",["rhythm"],0)],hints:["Count with a variable.",'"aeiou".includes(ch) tells you if ch is a vowel.',"Lowercase first for capitals."]}]},{id:"b9",title:"Master Spells",blurb:"recursion, classes, more",lessons:[{id:"b9.1",title:"Recursion",concept:De("A function calling itself","A recursive function solves a big problem by calling itself on a smaller one, and stops at a <b>base case</b>.",`function countdown(n) {
  if (n === 0) return;
  console.log(n);
  countdown(n - 1);
}`),goal:"fib(n): fib(0)=0, fib(1)=1, and each next is the sum of the two before.",starter:`function fib(n) {
  
}
`,solution:`function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}`,tests:[R.f("fib",[0],0),R.f("fib",[1],1),R.f("fib",[7],13),R.f("fib",[12],144)],hints:["Base case: if n < 2, return n.","Otherwise return fib(n - 1) + fib(n - 2).",""]},{id:"b9.2",title:"Classes",concept:De("Blueprints","A <b>class</b> is a blueprint for objects. <code>constructor</code> sets them up; <code>new</code> makes one.",`class Slime {
  constructor(hp) { this.hp = hp; }
  hit() { this.hp--; }
}
const s = new Slime(3);`),goal:"Make a class Monster with constructor(name, hp) and a method isAlive() that returns hp > 0.",starter:`class Monster {
  
}
`,solution:`class Monster {
  constructor(name, hp) {
    this.name = name;
    this.hp = hp;
  }
  isAlive() {
    return this.hp > 0;
  }
}`,tests:[{kind:"custom",label:'new Monster("Imp", 3) is alive',run:n=>{let e=n.vars.Monster;if(typeof e!="function")return[!1,"no class Monster"];let t=new e("Imp",3);return[t.name==="Imp"&&t.hp===3&&t.isAlive()===!0,JSON.stringify(t)]}},{kind:"custom",label:"with 0 hp it is not alive",run:n=>{let e=n.vars.Monster;if(typeof e!="function")return[!1,"no class Monster"];let t=new e("Bat",0);return[t.isAlive&&t.isAlive()===!1,String(t.isAlive&&t.isAlive())]}}],hints:["constructor(name, hp) { this.name = name; this.hp = hp; }","isAlive() { return this.hp > 0; }",""]},{id:"b9.3",title:"Counting Words",concept:De("Counting with objects","Objects make great counters: <code>counts[word] = (counts[word] || 0) + 1</code>.",""),goal:'tally(list) returns an object counting each item, like ["a","b","a"] \u2192 { a: 2, b: 1 }.',starter:`function tally(list) {
  const counts = {};
  
  return counts;
}
`,solution:`function tally(list) {
  const counts = {};
  for (const x of list) counts[x] = (counts[x] || 0) + 1;
  return counts;
}`,tests:[R.f("tally",[["a","b","a"]],{a:2,b:1}),R.f("tally",[["slime","slime","slime"]],{slime:3}),R.f("tally",[[]],{})],hints:["Loop over the list.","counts[x] = (counts[x] || 0) + 1;",""]},{id:"b9.4",title:"Grid Thinking",concept:De("2D arrays","An array of arrays makes a grid: <code>grid[row][col]</code>. Games use them for boards!",`const g = [[0, 1], [1, 0]];
console.log(g[0][1]); // 1`),goal:'countWalls(grid) returns how many cells are "#".',starter:`function countWalls(grid) {
  
}
`,solution:`function countWalls(grid) {
  let n = 0;
  for (const row of grid) for (const c of row) if (c === "#") n++;
  return n;
}`,tests:[R.f("countWalls",[[["#","."],[".","#"]]],2),R.f("countWalls",[[[".",".","."]]],0),R.f("countWalls",[[["#","#"],["#","."],["#","#"]]],5)],hints:["A loop inside a loop.","for (const row of grid) for (const c of row) ...",'Count when c === "#".']},{id:"b9.5",title:"Safe Spells",concept:De("try / catch","Code can throw errors. <code>try</code> runs risky code; <code>catch</code> handles the error instead of crashing.",`try {
  JSON.parse("oops");
} catch (e) {
  console.log("bad data");
}`),goal:"safeParse(text) returns the parsed JSON value, or null if the text is not valid JSON.",starter:`function safeParse(text) {
  
}
`,solution:`function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
}`,tests:[R.f("safeParse",['{"hp":5}'],{hp:5}),R.f("safeParse",["[1,2]"],[1,2]),R.f("safeParse",["nope"],null)],hints:["try { return JSON.parse(text); }","catch (e) { return null; }",""]}]}],om=n=>JSON.stringify(n,(e,t)=>typeof t=="number"?Math.round(t*1e9)/1e9:t&&typeof t=="object"&&!Array.isArray(t)?Object.keys(t).sort().reduce((i,s)=>(i[s]=t[s],i),{}):t),Nu=(n,e)=>om(n)===om(e);function lm(n,e){let t=[],i=(...d)=>t.push(d.length===1?d[0]:d.map(p=>typeof p=="string"?p:JSON.stringify(p)).join(" ")),r=`
;return {${[...new Set(n.tests.map(d=>d.name).filter(Boolean).concat(n.tests.some(d=>d.kind==="custom")?(n.solution.match(/(?:const|let|class|function)\s+(\w+)/g)||[]).map(d=>d.split(/\s+/)[1]):[]))].map(d=>`${JSON.stringify(d)}: (typeof ${d} === "undefined" ? undefined : ${d})`).join(",")}};`,a=is(e+r,["console","print"]);if(a.error)return{error:a.error,out:t,results:[]};let o=Ir(a.ast);if(o)return{error:o,out:t,results:[]};let l;try{l=a.run([{log:i,info:i,warn:i,error:i},i])||{}}catch(d){return{error:d instanceof ct?d:new ct(si(d),a.G.l),out:t,results:[]}}let c=[],u={vars:l,out:t};for(let d of n.tests){let p=!1,g;try{if(d.kind==="out")g=t.slice(),p=Nu(t.map(String),d.lines.map(String)),g=t.length?t.join(" | "):"nothing printed";else if(d.kind==="var")g=l[d.name],p=Nu(g,d.value),g=g===void 0?`${d.name} is missing`:JSON.stringify(g);else if(d.kind==="fn"){let b=l[d.name];if(typeof b!="function")g=`there is no function ${d.name}`;else{let m=JSON.parse(JSON.stringify(d.args)),f=Rs(a.G,b,m);p=Nu(f,d.value),g=f===void 0?"undefined (did you return?)":JSON.stringify(f)}}else d.kind==="custom"&&([p,g]=d.run(u))}catch(b){p=!1,g=b instanceof ct?b.message:si(b)}c.push({ok:p,label:d.label,got:g})}let h=null;if(c.every(d=>d.ok)&&n.needs){let d=kr(a.ast);for(let[p,g]of n.needs)if(!(Array.isArray(p)?p.some(b=>d.used.has(b)):d.used.has(p))){h=g;break}}return{results:c,out:t,ok:c.every(d=>d.ok)&&!h,soft:h}}var Ea=class{constructor(){this.things=[],this.frameFns=[],this.tapFns=[],this.time=0,this.out=[],this.skyName=null,this.G=null,this.error=null}api(){let e=this,t=(s,r=0,a=0)=>{if(typeof s!="string"||!Ko.includes(s))throw new ct(`I don't know how to spawn ${JSON.stringify(s)}. Try one of: ${Ko.slice(0,14).join(", ")}...`,e.G&&e.G.l);if(typeof r!="number"||typeof a!="number"||!isFinite(r)||!isFinite(a))throw new ct('spawn needs numbers for x and z, like spawn("tree", 2, -3)',e.G&&e.G.l);if(e.things.length>=400)throw new ct("That's a lot of things! The world holds up to 400.",e.G&&e.G.l);let o={kind:s,x:r,y:0,z:a,turn:0,size:1,anim:"idle",speech:null,gone:!1,id:e.things.length,play(l){return o.anim=String(l),o},say(l){return o.speech=String(l).slice(0,40),o.speechT=2.5,o},remove(){o.gone=!0},forward(l){let c=o.turn*Math.PI/180;return o.x+=Math.sin(c)*l,o.z+=Math.cos(c)*l,o},distanceTo(l){return Math.hypot(l.x-o.x,l.z-o.z)},turnToward(l){return o.turn=Math.atan2(l.x-o.x,l.z-o.z)*180/Math.PI,o}};return e.things.push(o),o},i=(...s)=>e.out.push(s.map(r=>typeof r=="string"?r:typeof r=="number"?+r.toFixed(3):JSON.stringify(r)).join(" "));return{spawn:t,onFrame:s=>{if(typeof s!="function")throw new ct("onFrame needs a function, like onFrame((dt, time) => { ... })",e.G&&e.G.l);e.frameFns.push(s)},onTap:s=>{if(typeof s!="function")throw new ct("onTap needs a function, like onTap((x, z) => { ... })",e.G&&e.G.l);e.tapFns.push(s)},random:(s=0,r=1)=>s+Math.random()*(r-s),sky:s=>{e.skyName=String(s)},console:{log:i,info:i,warn:i,error:i},print:i,get things(){return e.things.filter(s=>!s.gone)}}}run(e){let t=this.api(),s=is(e,["spawn","onFrame","onTap","random","sky","console","print"]);if(s.error)return this.error=s.error,this;let r=Ir(s.ast);if(r)return this.error=r,this;this.G=s.G,this.ast=s.ast;try{s.run([t.spawn,t.onFrame,t.onTap,t.random,t.sky,t.console,t.print])}catch(a){this.error=a instanceof ct?a:new ct(si(a),s.G.l)}return this}step(e){if(!this.error){this.time+=e;for(let t of this.things)t.speechT>0&&(t.speechT-=e);for(let t of this.frameFns)try{Rs(this.G,t,[e,this.time])}catch(i){this.error=i instanceof ct?i:new ct(si(i),this.G.l);return}}}tap(e,t){if(!this.error)for(let i of this.tapFns)try{Rs(this.G,i,[e,t])}catch(s){this.error=s instanceof ct?s:new ct(si(s),this.G.l);return}}live(){return this.things.filter(e=>!e.gone)}of(e){return this.live().filter(t=>t.kind===e)}},_n=(n,e,t=.35)=>Math.abs(n-e)<=t,wn=(n,e,t)=>({title:n,text:e,example:t}),fw=(n,e)=>{let t=[];for(let i=1;i<=Math.round(e*60)&&(n.step(1/60),i%15===0&&t.push(n.live().map(s=>({kind:s.kind,x:s.x,y:s.y,z:s.z,turn:s.turn,anim:s.anim}))),!n.error);i++);return t},fl=[{id:"m1",title:"World Builder",blurb:"spawn, loops, positions",lessons:[{id:"m1.1",title:"Let There Be Trees",concept:wn("spawn","<code>spawn(kind, x, z)</code> puts a model into the world and gives it back. <b>x</b> moves it left/right, <b>z</b> moves it toward/away from you. The middle of the world is 0, 0.<br><br>Tap the ground to see the x and z of any spot.",`spawn("tree", 0, 0);
spawn("deer", 2, 1);`),goal:"Spawn a tree at 0, 0 and a deer at 3, 2.",starter:`spawn("tree", 0, 0);
`,solution:`spawn("tree", 0, 0);
spawn("deer", 3, 2);`,tests:[["A tree at 0, 0",n=>n.of("tree").some(e=>_n(e.x,0)&&_n(e.z,0))],["A deer at 3, 2",n=>n.of("deer").some(e=>_n(e.x,3)&&_n(e.z,2))]],hints:["Copy the first line and change it.",'spawn("deer", 3, 2);',""]},{id:"m1.2",title:"Tree Line",concept:wn("Loops place many things","Use the loop counter to change the position each time. <code>i * 2</code> spaces them 2 apart.",`for (let i = 0; i < 5; i++) {
  spawn("tree", i * 2, 0);
}`),goal:"Plant 8 trees in a row along z = 0, spaced 2 apart, starting at x = -7.",starter:`for (let i = 0; i < 8; i++) {
  
}
`,solution:`for (let i = 0; i < 8; i++) {
  spawn("tree", -7 + i * 2, 0);
}`,tests:[["8 trees",n=>n.of("tree").length===8],["All on z = 0",n=>n.of("tree").every(e=>_n(e.z,0))],["From x = -7 to 7, 2 apart",n=>{let e=n.of("tree").map(t=>t.x).sort((t,i)=>t-i);return e.length===8&&e.every((t,i)=>_n(t,-7+i*2,.05))}]],needs:[["ForStatement","Use a for loop."]],hints:["x should be -7, -5, -3 ... 7.","That is -7 + i * 2.",'spawn("tree", -7 + i * 2, 0);']},{id:"m1.3",title:"Crystal Garden",concept:wn("Nested loops make grids","A loop inside a loop covers rows AND columns.",`for (let row = 0; row < 3; row++) {
  for (let col = 0; col < 3; col++) {
    spawn("crystal", col * 2, row * 2);
  }
}`),goal:"Make a 4 by 4 grid of crystals, 2 apart, from -3 to 3 on both x and z.",starter:"",solution:`for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 4; c++) {
    spawn("crystal", -3 + c * 2, -3 + r * 2);
  }
}`,tests:[["16 crystals",n=>n.of("crystal").length===16],["A neat 4 x 4 grid from -3 to 3",n=>{let e=new Set(n.of("crystal").map(t=>Math.round(t.x)+","+Math.round(t.z)));for(let t of[-3,-1,1,3])for(let i of[-3,-1,1,3])if(!e.has(t+","+i))return!1;return!0}]],hints:["Two loops, both counting 0 to 3.","Position is -3 + counter * 2.",""]},{id:"m1.4",title:"Wild Forest",concept:wn("Random numbers","<code>random(a, b)</code> gives a random number between a and b. Every run is different!",'spawn("tree", random(-10, 10), random(-10, 10));'),goal:"Scatter 30 trees at random spots between -10 and 10.",starter:"",solution:`for (let i = 0; i < 30; i++) {
  spawn("tree", random(-10, 10), random(-10, 10));
}`,tests:[["30 trees",n=>n.of("tree").length===30],["Spread out between -10 and 10",n=>{let e=n.of("tree");return e.length>1&&e.every(t=>Math.abs(t.x)<=10.01&&Math.abs(t.z)<=10.01)&&Math.max(...e.map(t=>t.x))-Math.min(...e.map(t=>t.x))>8}]],needs:[["call:random","Use random()."]],hints:["Loop 30 times.","Use random(-10, 10) for both x and z.",""]},{id:"m1.5",title:"Growing Gems",concept:wn("Properties","spawn gives back the thing. Store it in a variable to change its <b>size</b>, <b>turn</b> (degrees) or <b>y</b> (height).",`const c = spawn("crystal", 0, 0);
c.size = 2;
c.turn = 45;`),goal:"Make a row of 6 crystals (x = 0, 2, 4...) that each get bigger: size 0.5, 1, 1.5, 2, 2.5, 3.",starter:`for (let i = 0; i < 6; i++) {
  const c = spawn("crystal", i * 2, 0);
  
}
`,solution:`for (let i = 0; i < 6; i++) {
  const c = spawn("crystal", i * 2, 0);
  c.size = 0.5 + i * 0.5;
}`,tests:[["6 crystals",n=>n.of("crystal").length===6],["Sizes 0.5, 1 ... 3",n=>{let e=n.of("crystal").sort((t,i)=>t.x-i.x);return e.length===6&&e.every((t,i)=>_n(t.size,.5+i*.5,.01))}]],hints:["Set c.size inside the loop.","size = 0.5 + i * 0.5",""]},{id:"m1.6",title:"Stone Circle",concept:wn("Circles with Math","Points on a circle use <code>Math.cos</code> and <code>Math.sin</code>. For angle a (in radians) and radius r: x = cos(a) \xD7 r, z = sin(a) \xD7 r. A full circle is <code>Math.PI * 2</code>.",`const a = Math.PI / 2;
spawn("rock", Math.cos(a) * 5, Math.sin(a) * 5);`),goal:"Place 12 boulders in a circle of radius 5 around the middle.",starter:`for (let i = 0; i < 12; i++) {
  const a = i / 12 * Math.PI * 2;
  
}
`,solution:`for (let i = 0; i < 12; i++) {
  const a = i / 12 * Math.PI * 2;
  spawn("boulder", Math.cos(a) * 5, Math.sin(a) * 5);
}`,tests:[["12 boulders",n=>n.of("boulder").length===12],["All 5 away from the middle",n=>n.of("boulder").every(e=>_n(Math.hypot(e.x,e.z),5,.2))],["Spread all the way round",n=>{let e=n.of("boulder");return new Set(e.map(i=>(i.x>=0?1:0)+(i.z>=0?2:0))).size===4}]],hints:["Use the angle a from the starter.","x = Math.cos(a) * 5, z = Math.sin(a) * 5",'spawn("boulder", Math.cos(a) * 5, Math.sin(a) * 5);']}]},{id:"m2",title:"Living World",blurb:"animation and taps",lessons:[{id:"m2.1",title:"Deer Walk",concept:wn("onFrame",'<code>onFrame</code> runs your function every frame (about 60 times a second). <b>dt</b> is the seconds since the last frame, so <code>x += 2 * dt</code> means "2 tiles per second".',`const d = spawn("deer", 0, -6);
d.play("walk");
onFrame((dt, time) => {
  d.z += 2 * dt;
});`),goal:'Make a deer walk forward (z goes up) at 2 tiles per second, playing its "walk" animation.',starter:`const deer = spawn("deer", 0, -6);

onFrame((dt, time) => {
  
});
`,solution:`const deer = spawn("deer", 0, -6);
deer.play("walk");
onFrame((dt, time) => {
  deer.z += 2 * dt;
});`,simSecs:3,tests:[["The deer moves about 6 tiles in 3 seconds",(n,e)=>{let t=e[e.length-1].find(i=>i.kind==="deer");return t&&_n(t.z,0,.6)}],['It plays "walk"',n=>n.of("deer").some(e=>e.anim==="walk")]],hints:["Inside onFrame: deer.z += 2 * dt;",'Call deer.play("walk"); once, outside onFrame.',""]},{id:"m2.2",title:"Spinning Crystal",concept:wn("Changing turn","<b>turn</b> is in degrees: 360 is all the way round.",`onFrame((dt) => {
  c.turn += 90 * dt;
});`),goal:"Spin a crystal at 180 degrees per second.",starter:`const c = spawn("crystal", 0, 0);
c.size = 3;
`,solution:`const c = spawn("crystal", 0, 0);
c.size = 3;
onFrame((dt) => {
  c.turn += 180 * dt;
});`,simSecs:2,tests:[["Turns about 360 degrees in 2 seconds",(n,e)=>{let t=e[e.length-1].find(i=>i.kind==="crystal");return t&&_n(t.turn,360,25)}]],needs:[["call:onFrame","Use onFrame."]],hints:["Add an onFrame.","c.turn += 180 * dt;",""]},{id:"m2.3",title:"Orbit",concept:wn("Time in a circle","Use <b>time</b> (seconds since start) as the angle: the thing goes round and round.",`onFrame((dt, time) => {
  gem.x = Math.cos(time) * 3;
  gem.z = Math.sin(time) * 3;
});`),goal:"Make a bee orbit the tower at radius 4.",starter:`spawn("tower", 0, 0);
const bee = spawn("bee", 4, 0);
`,solution:`spawn("tower", 0, 0);
const bee = spawn("bee", 4, 0);
onFrame((dt, time) => {
  bee.x = Math.cos(time) * 4;
  bee.z = Math.sin(time) * 4;
});`,simSecs:4,tests:[["Always 4 from the tower",(n,e)=>e.every(t=>{let i=t.find(s=>s.kind==="bee");return i&&_n(Math.hypot(i.x,i.z),4,.15)})],["Goes round",(n,e)=>new Set(e.map(i=>{let s=i.find(r=>r.kind==="bee");return(s.x>=0?1:0)+(s.z>=0?2:0)})).size>=3]],hints:["Set bee.x and bee.z each frame.","Use Math.cos(time) * 4 and Math.sin(time) * 4.",""]},{id:"m2.4",title:"Bouncy Slime",concept:wn("Up and down","<b>y</b> is height. <code>Math.abs(Math.sin(t))</code> goes 0 \u2192 1 \u2192 0 again and again, like a bounce.","slime.y = Math.abs(Math.sin(time * 3)) * 2;"),goal:"Make the slime bounce between the ground and height 2.",starter:`const slime = spawn("slime", 0, 0);
slime.size = 2;
`,solution:`const slime = spawn("slime", 0, 0);
slime.size = 2;
onFrame((dt, time) => {
  slime.y = Math.abs(Math.sin(time * 3)) * 2;
});`,simSecs:3,tests:[["Goes up near 2",(n,e)=>Math.max(...e.map(t=>t[0].y))>1.7],["Comes back down to the ground",(n,e)=>Math.min(...e.map(t=>t[0].y))<.3],["Never below the ground",(n,e)=>Math.min(...e.map(t=>t[0].y))>=-.01]],hints:["Change slime.y inside onFrame.","Math.abs(Math.sin(time * 3)) * 2",""]},{id:"m2.5",title:"Dragon Chase",concept:wn("Moving toward something","To chase, face the target and step forward. <code>a.turnToward(b)</code> turns a to face b, and <code>a.forward(d)</code> moves it d tiles the way it faces. <code>a.distanceTo(b)</code> measures the gap.",`dragon.turnToward(deer);
dragon.forward(3 * dt);`),goal:"The deer runs in a circle. Make the dragon chase it at 3 tiles per second.",starter:`const deer = spawn("deer", 6, 0);
deer.play("run");
const dragon = spawn("dragon", -8, -8);
onFrame((dt, time) => {
  deer.x = Math.cos(time * 0.5) * 6;
  deer.z = Math.sin(time * 0.5) * 6;
  deer.turn = -time * 0.5 * 57.3;
  
});
`,solution:`const deer = spawn("deer", 6, 0);
deer.play("run");
const dragon = spawn("dragon", -8, -8);
onFrame((dt, time) => {
  deer.x = Math.cos(time * 0.5) * 6;
  deer.z = Math.sin(time * 0.5) * 6;
  deer.turn = -time * 0.5 * 57.3;
  dragon.turnToward(deer);
  dragon.forward(3 * dt);
});`,simSecs:6,tests:[["The dragon gets close to the deer",(n,e)=>{let t=e[e.length-1],i=t.find(r=>r.kind==="dragon"),s=t.find(r=>r.kind==="deer");return Math.hypot(i.x-s.x,i.z-s.z)<5}],["The dragon keeps moving",(n,e)=>{let t=e[0].find(s=>s.kind==="dragon"),i=e[e.length-1].find(s=>s.kind==="dragon");return Math.hypot(t.x-i.x,t.z-i.z)>6}]],hints:["Inside onFrame, after the deer moves.","dragon.turnToward(deer);","dragon.forward(3 * dt);"]},{id:"m2.6",title:"Tap to Plant",concept:wn("Events","<code>onTap</code> runs your function whenever you tap the ground, with the x and z of the tap. Code that waits for something to happen is called an <b>event handler</b>.",`onTap((x, z) => {
  spawn("tree", x, z);
});`),goal:"Plant a pine wherever the ground is tapped. (The check taps 3 times.)",starter:`onTap((x, z) => {
  
});
`,solution:`onTap((x, z) => {
  spawn("pine", x, z);
});`,taps:[[1,2],[-3,0],[4,-4]],tests:[["A pine at each tap",n=>[[1,2],[-3,0],[4,-4]].every(([e,t])=>n.of("pine").some(i=>_n(i.x,e)&&_n(i.z,t)))]],hints:['spawn a "pine" inside the function.',"Use the x and z it gives you.",'spawn("pine", x, z);']},{id:"m2.7",title:"Playground",free:!0,concept:wn("Free play",'No rules here: build anything! Try <code>sky("night")</code>, <code>sky("sunset")</code>, <code>sky("snow")</code> or <code>sky("desert")</code>. Things you can spawn: '+Ko.join(", ")+". Animations to try with play(): walk, run, attack, jump, dance, cheer, die.",`sky("sunset");
for (let i = 0; i < 20; i++) {
  const d = spawn("deer", random(-8, 8), random(-8, 8));
  d.play("run");
}`),goal:"Build anything you like. Run it to finish.",starter:`sky("sunset");
`,solution:`sky("night");
spawn("campfire", 0, 0);`,tests:[],hints:["Try a loop of random monsters.","Use onFrame to animate them.","Use onTap to add things where you tap."]}]}];for(let n of fl)for(let e of n.lessons)e.kind="magic";function cm(n,e){let t=new Ea().run(e);if(t.error)return{error:t.error,world:t,results:[]};let i=[];if(n.simSecs&&(i=fw(t,n.simSecs)),n.taps)for(let[a,o]of n.taps)t.tap(a,o);if(t.error)return{error:t.error,world:t,results:[]};let s=n.tests.map(([a,o])=>{let l=!1;try{l=!!o(t,i)}catch{l=!1}return{ok:l,label:a}}),r=null;if(s.every(a=>a.ok)&&n.needs){let a=kr(t.ast);for(let[o,l]of n.needs)if(!(Array.isArray(o)?o.some(c=>a.used.has(c)):a.used.has(o))){r=l;break}}return{world:t,results:s,ok:s.every(a=>a.ok)&&!r,soft:r,out:t.out}}var ve=(n,e,t,i,s)=>({q:n,code:e,opts:t,a:i,why:s}),ss=[{id:"d1",title:"Slime of Syntax",foe:"slime",topic:"Values & variables",after:"b1",qs:[ve("What does this print?",`let x = 5;
x = x + 2;
console.log(x);`,["5","7","x + 2","52"],1,"x starts at 5, then becomes 5 + 2."),ve("What does this print?",'console.log("5" + 2);',["7","52","Error",'"7"'],1,'With a string, + joins text: "5" and 2 become "52".'),ve("Which keyword makes a variable that can never be reassigned?","",["let","var","const","fixed"],2,"const values can't be reassigned."),ve("Which line has a bug?",`let name = "Ari;
console.log(name);`,["Line 1","Line 2","Both","Neither"],0,"The string on line 1 has no closing quote."),ve("What is 10 % 3?","",["3","1","0","3.33"],1,"% is the remainder: 10 = 3 \xD7 3 + 1."),ve("What does this print?","const a = 3;\nconst b = 4;\nconsole.log(`${a * b} gems`);",["a * b gems","12 gems","${12} gems","34 gems"],1,"Template strings run the code inside ${ }."),ve("What happens here?",`const hp = 10;
hp = 5;`,["hp becomes 5","hp stays 10 quietly","An error","hp becomes 15"],2,"Assigning to a const throws an error."),ve("Names are case sensitive. What does this print?",`let gold = 1;
let Gold = 2;
console.log(gold);`,["1","2","3","Error"],0,"gold and Gold are different variables.")]},{id:"d2",title:"Imp of If",foe:"imp",topic:"Decisions",after:"b2",qs:[ve("What does this print?",`const n = 7;
if (n > 5) console.log("big");
else console.log("small");`,["big","small","big small","nothing"],0,"7 > 5 is true."),ve("What is the value?",'3 === "3"',["true","false","Error",'"3"'],1,"=== checks the type too: a number is not a string."),ve("What is the value?","true && false",["true","false","undefined","Error"],1,"&& needs both sides true."),ve("What is the value?","false || true",["true","false","undefined","Error"],0,"|| needs just one side true."),ve("What does this print?",`const xp = 50;
if (xp > 100) console.log("A");
else if (xp > 40) console.log("B");
else console.log("C");`,["A","B","C","B C"],1,"Only the first true branch runs: 50 > 40."),ve("What is the value?","!true",["true","false","!true","0"],1,"! flips true to false."),ve('Which checks "not equal"?',"",["=/=","<>","!==","!="],2,"Use !== in JavaScript (strict not-equal)."),ve("What does this print?",`const hp = 0;
if (hp) console.log("alive");
else console.log("down");`,["alive","down","0","Error"],1,"0 counts as false in an if.")]},{id:"d3",title:"Crab of Cycles",foe:"crab",topic:"Loops",after:"p2",qs:[ve("How many times does this loop run?","for (let i = 0; i < 4; i++) { }",["3","4","5","forever"],1,"i is 0, 1, 2, 3: four times."),ve("What does this print, last?",`for (let i = 1; i <= 3; i++) {
  console.log(i);
}`,["2","3","4","i"],1,"It prints 1, 2, 3."),ve("What is total at the end?",`let total = 0;
for (let i = 1; i <= 4; i++) total += i;`,["4","10","24","0"],1,"1 + 2 + 3 + 4 = 10."),ve("What goes wrong?",`let i = 0;
while (i < 3) {
  console.log(i);
}`,["Nothing","It prints 0, 1, 2","It never stops","Syntax error"],2,"i never changes, so i < 3 is always true."),ve("What does i++ do?","",["Doubles i","Adds 1 to i","Prints i","Resets i"],1,"i++ is short for i = i + 1."),ve("How many stars?",`for (let r = 0; r < 3; r++)
  for (let c = 0; c < 2; c++)
    console.log("*");`,["5","6","3","2"],1,"3 rows \xD7 2 columns = 6."),ve("What does break do?","",["Pauses for a second","Ends the loop right away","Skips one round","Crashes"],1,"break exits the loop."),ve("What prints?","for (let i = 5; i > 0; i -= 2) console.log(i);",["5 3 1","5 4 3 2 1","5 3","1 3 5"],0,"i goes 5, 3, 1, then -1 stops it.")]},{id:"d4",title:"Bee of Functions",foe:"bee",topic:"Functions",after:"b3",qs:[ve("What does this print?",`function f(n) { return n * 2; }
console.log(f(5));`,["5","10","n * 2","undefined"],1,"f(5) returns 10."),ve("What does this print?",`function f(n) { n * 2; }
console.log(f(5));`,["10","5","undefined","Error"],2,"Without return, a function gives back undefined."),ve("What are a and b called here?","function add(a, b) { return a + b; }",["arguments","parameters","returns","loops"],1,"The names in the definition are parameters."),ve("What does this print?",`const sq = x => x * x;
console.log(sq(4));`,["8","16","x * x","Error"],1,"An arrow with one expression returns it."),ve("What does this print?",`function hi(name = "friend") {
  return "Hi " + name;
}
console.log(hi());`,["Hi","Hi undefined","Hi friend","Error"],2,"The default value is used."),ve("What happens after return?",`function f() {
  return 1;
  console.log("x");
}`,["x is printed","Nothing after return runs","It returns x","Error"],1,"return ends the function."),ve("What does this print?",`let n = 1;
function grow() { n = n + 1; }
grow(); grow();
console.log(n);`,["1","2","3","undefined"],2,"grow runs twice: 1 \u2192 2 \u2192 3."),ve("How do you call a function named jump?","",["jump","call jump","jump()","function jump"],2,"Parentheses call it.")]},{id:"d5",title:"Blob of Arrays",foe:"blob",topic:"Arrays",after:"b5",qs:[ve("What is a[0]?",'const a = ["x", "y", "z"];',['"x"','"y"','"z"',"undefined"],0,"Arrays count from 0."),ve("What is a.length?","const a = [4, 8, 15, 16];",["3","4","16","5"],1,"Four items."),ve("What is the array after?",`const a = [1, 2];
a.push(3);`,["[3, 1, 2]","[1, 2, 3]","[1, 2]","[1, 3]"],1,"push adds to the end."),ve("What is the last item's index?","const a = [9, 9, 9, 9, 9];",["5","4","9","0"],1,"length 5, last index 4."),ve("What prints?",`const a = [2, 4, 6];
let s = 0;
for (const n of a) s += n;
console.log(s);`,["6","12","246","3"],1,"2 + 4 + 6."),ve("What is a[3]?","const a = [1, 2, 3];",["3","0","undefined","Error"],2,"No item there gives undefined."),ve("What is the value?",'["a", "b"].includes("c")',["true","false","-1","Error"],1,'"c" is not in the list.'),ve("What does pop give back?",`const a = [1, 2, 3];
const x = a.pop();`,["1","3","[1, 2]","undefined"],1,"pop removes and returns the last item.")]},{id:"d6",title:"Dragon of Objects",foe:"dragon",topic:"Objects",after:"b6",qs:[ve("What prints?",`const h = { name: "Ari", hp: 9 };
console.log(h.hp);`,["Ari","9","hp","undefined"],1,"Dot reads a property."),ve("What prints?",`const h = { hp: 9 };
h.hp -= 4;
console.log(h.hp);`,["9","4","5","13"],2,"9 - 4."),ve("What prints?",`const c = { fire: 5 };
const k = "fire";
console.log(c[k]);`,["fire","5","k","undefined"],1,"Brackets use the variable's value as the key."),ve("What prints?",`const h = { hp: 9 };
console.log(h.mana);`,["0","null","undefined","Error"],2,"Missing properties are undefined."),ve('What is "this" inside a method?',"",["The window","The object the method belongs to","The function","Nothing"],1,"this is the object the method was called on."),ve("Can you change a property of a const object?",`const h = { hp: 9 };
h.hp = 1;`,["No, error","Yes, it works","Only with let","It deletes h"],1,"const stops reassigning h, not changing what is inside."),ve("What prints?",`const p = [{ g: 2 }, { g: 3 }];
console.log(p[1].g);`,["2","3","{ g: 3 }","undefined"],1,"Second object, property g."),ve("Which creates an object?","",['[name: "Ari"]','{ name: "Ari" }','(name: "Ari")','<name: "Ari">'],1,"Objects use curly braces.")]},{id:"d7",title:"Skeleton of Strings",foe:"skeleton",topic:"Strings",after:"b8",qs:[ve('What is "rune".length?',"",["3","4","5","rune"],1,"4 letters."),ve("What is the value?",'"hi".toUpperCase()',['"hi"','"HI"','"Hi"',"Error"],1,"Capitals."),ve("What is the value?",'"magic"[0]',['"m"','"a"','"c"',"undefined"],0,"Index 0 is the first letter."),ve("What is the value?",'"a-b-c".split("-")',['"abc"','["a", "b", "c"]','["a-b-c"]',"3"],1,"split breaks at each -."),ve("What is the value?",'["x", "y"].join("+")',['"x+y"','"xy"','["x+y"]','"x y"'],0,"join glues with +."),ve("What is the value?",'"dragon".slice(0, 3)',['"dra"','"drag"','"gon"','"ra"'],0,"From index 0 up to (not including) 3."),ve("What is the value?",'"spell".includes("pel")',["true","false","1","Error"],0,'"pel" is inside "spell".'),ve("What prints?",`let s = "";
for (const ch of "abc") s = ch + s;
console.log(s);`,["abc","cba","aabbcc","a"],1,"Each letter goes to the front: reversed.")]},{id:"d8",title:"Orc of Power Tools",foe:"orc",topic:"map, filter, reduce",after:"b7",qs:[ve("What is the value?","[1, 2, 3].map(n => n * 10)",["[10, 20, 30]","[1, 2, 3]","60","[11, 12, 13]"],0,"map changes each item."),ve("What is the value?","[1, 2, 3, 4].filter(n => n > 2)",["[1, 2]","[3, 4]","[true, true]","2"],1,"filter keeps items that pass."),ve("What is the value?","[1, 2, 3].reduce((s, n) => s + n, 0)",["6","[1, 2, 3]","0","123"],0,"reduce adds them up."),ve("What is the value?","[5, 8, 2].find(n => n > 6)",["8","[8]","true","1"],0,"find gives the first match."),ve("What is the value?","[3, 1, 2].sort((a, b) => a - b)",["[1, 2, 3]","[3, 2, 1]","[3, 1, 2]","6"],0,"a - b sorts small to big."),ve("Does map change the original array?",`const a = [1, 2];
const b = a.map(n => n * 2);`,["Yes","No, it makes a new one","Only the first item","It empties a"],1,"map returns a new array."),ve("What is the value?",'["ab", "c"].map(s => s.length)',["[2, 1]","3",'["ab", "c"]',"[1, 1]"],0,"Length of each string."),ve("What is the value?","[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => n * n)",["[4, 16]","[1, 9]","[2, 4]","20"],0,"Keep 2 and 4, then square them.")]}],hm={id:"d9",title:"The Code Yeti",foe:"yeti",topic:"Everything",boss:!0,hp:9,after:"d8"};hm.qs=ss.flatMap(n=>n.qs);ss.push(hm);var et=(n,e,t="")=>({title:n,text:e,example:t}),um=(n,e)=>({kind:"custom",label:n,run:e}),Pr=[{id:"g1",title:"Slime Smack",engine:"smack",icon:"slime",genre:"whack-a-mole",blurb:"Tap slimes as they pop out of holes before time runs out.",steps:[{title:"Pick a hole",concept:et("Random whole numbers","<code>Math.random()</code> gives a number from 0 up to (not including) 1. Multiply and round down with <code>Math.floor</code> to get a whole number.","Math.floor(Math.random() * 6); // 0 to 5"),goal:"pickHole(count) returns a random whole number from 0 to count - 1.",code:`function pickHole(count) {
  return 0;
}
`,solution:`function pickHole(count) {
  return Math.floor(Math.random() * count);
}`,tests:[um("Always a whole number from 0 to 8 for 9 holes",n=>{let e=n.vars.pickHole;if(typeof e!="function")return[!1,"no pickHole"];let t=new Set;for(let i=0;i<400;i++){let s=e(9);if(!Number.isInteger(s)||s<0||s>8)return[!1,"got "+s];t.add(s)}return[t.size===9,"used "+t.size+" of 9 holes"]})],hints:["Math.random() * count gives 0 up to count.","Math.floor rounds down.","return Math.floor(Math.random() * count);"]},{title:"Score points",concept:et("Scoring","Golden slimes are rare and worth more."),goal:"addScore(score, slime) returns the new score: +5 if slime.gold is true, otherwise +1.",code:`function addScore(score, slime) {
  return score;
}
`,solution:`function addScore(score, slime) {
  if (slime.gold) return score + 5;
  return score + 1;
}`,tests:[R.f("addScore",[0,{gold:!1}],1),R.f("addScore",[10,{gold:!0}],15),R.f("addScore",[3,{gold:!1}],4)],hints:["Check slime.gold with if.","Return score + 5 or score + 1.",""]},{title:"Countdown clock",concept:et("Time left","Games measure time in seconds. Time left = length - time passed, but never below 0. <code>Math.max(a, b)</code> gives the bigger of two numbers.","Math.max(0, -3); // 0"),goal:"timeLeft(start, now, length) returns seconds left, never less than 0.",code:`function timeLeft(start, now, length) {
  return length;
}
`,solution:`function timeLeft(start, now, length) {
  return Math.max(0, length - (now - start));
}`,tests:[R.f("timeLeft",[0,10,30],20),R.f("timeLeft",[5,5,30],30),R.f("timeLeft",[0,45,30],0)],hints:["Time passed is now - start.","length minus time passed.","Wrap it in Math.max(0, ...)."]},{title:"Speed up",concept:et("Difficulty","Good games get harder as you get better. Here slimes pop faster as your score climbs, down to a limit."),goal:"popDelay(score) returns 1.2 - score \xD7 0.02, but never less than 0.4.",code:`function popDelay(score) {
  return 1.2;
}
`,solution:`function popDelay(score) {
  return Math.max(0.4, 1.2 - score * 0.02);
}`,tests:[R.f("popDelay",[0],1.2),R.f("popDelay",[10],1),R.f("popDelay",[100],.4)],hints:["1.2 - score * 0.02","Use Math.max(0.4, ...) as the floor.",""]},{title:"High score",concept:et("Remembering the best","Keep the best score so players have something to beat."),goal:"best(score, record) returns whichever is higher.",code:`function best(score, record) {
  return record;
}
`,solution:`function best(score, record) {
  return Math.max(score, record);
}`,tests:[R.f("best",[10,5],10),R.f("best",[3,8],8),R.f("best",[7,7],7)],hints:["Math.max does it.","",""]}]},{id:"g2",title:"Royal Parade",engine:"parade",icon:"king",genre:"snake",blurb:"Lead the king around the field. Every crystal recruits a villager to your parade. Don't crash!",steps:[{title:"Move the head",concept:et("Grid positions","The field is a grid. A position is an object <code>{ x, y }</code>. Up is y - 1, down is y + 1, left is x - 1, right is x + 1."),goal:'nextHead(head, dir) returns a NEW position one step in dir ("up", "down", "left" or "right").',code:`function nextHead(head, dir) {
  return { x: head.x, y: head.y };
}
`,solution:`function nextHead(head, dir) {
  if (dir === "up") return { x: head.x, y: head.y - 1 };
  if (dir === "down") return { x: head.x, y: head.y + 1 };
  if (dir === "left") return { x: head.x - 1, y: head.y };
  return { x: head.x + 1, y: head.y };
}`,tests:[R.f("nextHead",[{x:5,y:5},"up"],{x:5,y:4}),R.f("nextHead",[{x:5,y:5},"down"],{x:5,y:6}),R.f("nextHead",[{x:5,y:5},"left"],{x:4,y:5}),R.f("nextHead",[{x:5,y:5},"right"],{x:6,y:5})],hints:["One if per direction.",'if (dir === "up") return { x: head.x, y: head.y - 1 };',""]},{title:"March the parade",concept:et("Moving a list","The parade is an array of positions, head first. Each step, the new head goes on the front and the tail drops off, unless we just grew. <code>[a, ...list]</code> makes a new array with a in front.",`const b = [p, ...body];
b.pop(); // drop the last`),goal:"march(body, head, grow) returns a new array: head in front of body, dropping the last item unless grow is true.",code:`function march(body, head, grow) {
  return body;
}
`,solution:`function march(body, head, grow) {
  const next = [head, ...body];
  if (!grow) next.pop();
  return next;
}`,tests:[R.f("march",[[{x:2,y:0},{x:1,y:0}],{x:3,y:0},!1],[{x:3,y:0},{x:2,y:0}]),R.f("march",[[{x:2,y:0},{x:1,y:0}],{x:3,y:0},!0],[{x:3,y:0},{x:2,y:0},{x:1,y:0}])],hints:["const next = [head, ...body];","if (!grow) next.pop();","return next;"]},{title:"Walls hurt",concept:et("Out of bounds","The field goes from 0 to size - 1 on both x and y. Anything else is outside."),goal:"hitsWall(pos, size) returns true if pos is outside the field.",code:`function hitsWall(pos, size) {
  return false;
}
`,solution:`function hitsWall(pos, size) {
  return pos.x < 0 || pos.y < 0 || pos.x >= size || pos.y >= size;
}`,tests:[R.f("hitsWall",[{x:0,y:0},12],!1),R.f("hitsWall",[{x:-1,y:4},12],!0),R.f("hitsWall",[{x:4,y:12},12],!0),R.f("hitsWall",[{x:11,y:11},12],!1)],hints:["Four ways out: x < 0, y < 0, x >= size, y >= size.","Join them with ||",""]},{title:"Don't trip",concept:et("Checking a list","<code>list.some(fn)</code> is true if fn is true for any item.","body.some(p => p.x === 3)"),goal:"hitsSelf(pos, body) returns true if pos is on any part of the body.",code:`function hitsSelf(pos, body) {
  return false;
}
`,solution:`function hitsSelf(pos, body) {
  return body.some(p => p.x === pos.x && p.y === pos.y);
}`,tests:[R.f("hitsSelf",[{x:1,y:1},[{x:0,y:0},{x:1,y:1}]],!0),R.f("hitsSelf",[{x:2,y:1},[{x:0,y:0},{x:1,y:1}]],!1),R.f("hitsSelf",[{x:0,y:0},[]],!1)],hints:["Use body.some(...)","Match both x and y.",""]},{title:"No U-turns",concept:et("Opposites","The king can't turn straight back into the parade. Up and down are opposites, so are left and right."),goal:"canTurn(dir, next) returns false if next is the opposite of dir, true otherwise.",code:`function canTurn(dir, next) {
  return true;
}
`,solution:`function canTurn(dir, next) {
  const opposite = { up: "down", down: "up", left: "right", right: "left" };
  return opposite[dir] !== next;
}`,tests:[R.f("canTurn",["up","down"],!1),R.f("canTurn",["up","left"],!0),R.f("canTurn",["left","right"],!1),R.f("canTurn",["right","right"],!0)],hints:["A lookup object of opposites helps.","return opposite[dir] !== next;",""]},{title:"Faster and faster",concept:et("Tempo","A longer parade marches faster."),goal:"stepTime(length) returns 0.28 - length \xD7 0.01 seconds, but not below 0.09.",code:`function stepTime(length) {
  return 0.28;
}
`,solution:`function stepTime(length) {
  return Math.max(0.09, 0.28 - length * 0.01);
}`,tests:[R.f("stepTime",[0],.28),R.f("stepTime",[10],.18),R.f("stepTime",[40],.09)],hints:["Math.max(0.09, ...)","",""]}]},{id:"g3",title:"Rock Smash",engine:"smash",icon:"meteor",genre:"brick breaker",blurb:"Bounce a blazing meteor off your log paddle to smash every crystal rock.",steps:[{title:"Keep the paddle in",concept:et("Clamping","Clamping keeps a value between a min and a max.","Math.min(max, Math.max(min, v))"),goal:"clamp(v, min, max) returns v, but no lower than min and no higher than max.",code:`function clamp(v, min, max) {
  return v;
}
`,solution:`function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}`,tests:[R.f("clamp",[5,0,10],5),R.f("clamp",[-3,0,10],0),R.f("clamp",[12,0,10],10)],hints:["Math.max(min, v) handles the low side.","Then Math.min(max, ...) the high side.",""]},{title:"Move the meteor",concept:et("Velocity","Velocity is speed with a direction: vx (sideways) and vz (forward/back). Each frame, position += velocity \xD7 dt."),goal:"moveBall(ball, dt) changes ball.x by vx \xD7 dt and ball.z by vz \xD7 dt, and returns the ball.",code:`function moveBall(ball, dt) {
  return ball;
}
`,solution:`function moveBall(ball, dt) {
  ball.x += ball.vx * dt;
  ball.z += ball.vz * dt;
  return ball;
}`,tests:[R.f("moveBall",[{x:0,z:0,vx:2,vz:-4},.5],{x:1,z:-2,vx:2,vz:-4}),R.f("moveBall",[{x:1,z:1,vx:0,vz:10},.1],{x:1,z:2,vx:0,vz:10})],hints:["ball.x += ball.vx * dt;","Same for z with vz.","return ball;"]},{title:"Bounce off walls",concept:et("Reflecting","To bounce, flip the velocity: vx = -vx. Also push the ball back inside so it can't get stuck."),goal:"bounceWalls(ball, halfW, top): if |x| > halfW flip vx and set x back to \xB1halfW; if z < top flip vz and set z = top. Return ball.",code:`function bounceWalls(ball, halfW, top) {
  return ball;
}
`,solution:`function bounceWalls(ball, halfW, top) {
  if (ball.x > halfW) { ball.x = halfW; ball.vx = -Math.abs(ball.vx); }
  if (ball.x < -halfW) { ball.x = -halfW; ball.vx = Math.abs(ball.vx); }
  if (ball.z < top) { ball.z = top; ball.vz = Math.abs(ball.vz); }
  return ball;
}`,tests:[R.f("bounceWalls",[{x:6,z:0,vx:3,vz:1},5,-8],{x:5,z:0,vx:-3,vz:1}),R.f("bounceWalls",[{x:-6,z:0,vx:-3,vz:1},5,-8],{x:-5,z:0,vx:3,vz:1}),R.f("bounceWalls",[{x:0,z:-9,vx:1,vz:-4},5,-8],{x:0,z:-8,vx:1,vz:4}),R.f("bounceWalls",[{x:0,z:0,vx:1,vz:1},5,-8],{x:0,z:0,vx:1,vz:1})],hints:["Right wall: x > halfW. Left wall: x < -halfW.","Math.abs makes a number positive; -Math.abs negative.","Top: if (ball.z < top) { ball.z = top; ball.vz = Math.abs(ball.vz); }"]},{title:"Hit a rock?",concept:et("Collision boxes","A rock is a box: centre x, z with half-width hw and half-depth hd. The meteor (radius r) touches it when it is close on BOTH axes."),goal:"hits(ball, box) returns true when |ball.x - box.x| < box.hw + ball.r AND |ball.z - box.z| < box.hd + ball.r.",code:`function hits(ball, box) {
  return false;
}
`,solution:`function hits(ball, box) {
  return Math.abs(ball.x - box.x) < box.hw + ball.r && Math.abs(ball.z - box.z) < box.hd + ball.r;
}`,tests:[R.f("hits",[{x:0,z:0,r:.3},{x:.5,z:0,hw:.5,hd:.3}],!0),R.f("hits",[{x:3,z:0,r:.3},{x:0,z:0,hw:.5,hd:.3}],!1),R.f("hits",[{x:0,z:2,r:.3},{x:0,z:0,hw:.5,hd:.3}],!1)],hints:["Math.abs gives the distance on one axis.","Both axes must be close: use &&.",""]},{title:"Aim with the paddle",concept:et("Angles","Where the meteor lands on the paddle sets its angle: the edges send it sideways. That gives the player control!"),goal:"paddleBounce(ball, paddleX): set vz to -Math.abs(vz) (back up) and vx to (ball.x - paddleX) \xD7 6. Return ball.",code:`function paddleBounce(ball, paddleX) {
  return ball;
}
`,solution:`function paddleBounce(ball, paddleX) {
  ball.vz = -Math.abs(ball.vz);
  ball.vx = (ball.x - paddleX) * 6;
  return ball;
}`,tests:[R.f("paddleBounce",[{x:1,z:7,vx:0,vz:8},0],{x:1,z:7,vx:6,vz:-8}),R.f("paddleBounce",[{x:-.5,z:7,vx:2,vz:8},0],{x:-.5,z:7,vx:-3,vz:-8})],hints:["ball.vz = -Math.abs(ball.vz);","ball.vx = (ball.x - paddleX) * 6;",""]},{title:"Level cleared",concept:et("Checking every item","<code>list.every(fn)</code> is true only if fn is true for every item."),goal:"cleared(rocks) returns true when every rock has hp 0 or less.",code:`function cleared(rocks) {
  return false;
}
`,solution:`function cleared(rocks) {
  return rocks.every(r => r.hp <= 0);
}`,tests:[R.f("cleared",[[{hp:0},{hp:0}]],!0),R.f("cleared",[[{hp:0},{hp:2}]],!1),R.f("cleared",[[]],!0)],hints:["rocks.every(...)","r => r.hp <= 0",""]}]},{id:"g4",title:"Stag Dash",engine:"dash",icon:"stag",genre:"lane runner",blurb:"Gallop down three lanes, dodge stumps and boulders, leap and grab coins.",steps:[{title:"Lane positions",concept:et("Mapping numbers","Lanes 0, 1, 2 sit at x = -2, 0, 2."),goal:"laneX(lane) returns the x position of a lane: (lane - 1) \xD7 2.",code:`function laneX(lane) {
  return 0;
}
`,solution:`function laneX(lane) {
  return (lane - 1) * 2;
}`,tests:[R.f("laneX",[0],-2),R.f("laneX",[1],0),R.f("laneX",[2],2)],hints:["(lane - 1) * 2","",""]},{title:"Switch lanes",concept:et("Staying in range","Swipes move one lane left (-1) or right (+1), but never off the road."),goal:"changeLane(lane, dir) returns lane + dir, kept between 0 and 2.",code:`function changeLane(lane, dir) {
  return lane;
}
`,solution:`function changeLane(lane, dir) {
  return Math.min(2, Math.max(0, lane + dir));
}`,tests:[R.f("changeLane",[1,-1],0),R.f("changeLane",[0,-1],0),R.f("changeLane",[2,1],2),R.f("changeLane",[1,1],2)],hints:["lane + dir, then clamp.","Math.min(2, Math.max(0, ...))",""]},{title:"Gravity",concept:et("Jump physics","Gravity pulls velocity down every frame: vy -= 25 \xD7 dt. Then height changes: y += vy \xD7 dt. Landing: if y goes below 0, set y and vy to 0."),goal:"fall(s, dt) updates s.vy and s.y as above, lands on 0, and returns s.",code:`function fall(s, dt) {
  return s;
}
`,solution:`function fall(s, dt) {
  s.vy -= 25 * dt;
  s.y += s.vy * dt;
  if (s.y < 0) { s.y = 0; s.vy = 0; }
  return s;
}`,tests:[R.f("fall",[{y:0,vy:10},.1],{y:.75,vy:7.5}),R.f("fall",[{y:.1,vy:-5},.1],{y:0,vy:0}),R.f("fall",[{y:0,vy:0},.1],{y:0,vy:0})],hints:["s.vy -= 25 * dt; first.","Then s.y += s.vy * dt;","if (s.y < 0) { s.y = 0; s.vy = 0; }"]},{title:"Crash check",concept:et("Collisions","The stag hits an obstacle when it's in the same lane, close in z, and not jumping high enough."),goal:"crashes(stag, ob) returns true when stag.lane === ob.lane AND |stag.z - ob.z| < 0.8 AND stag.y < ob.h.",code:`function crashes(stag, ob) {
  return false;
}
`,solution:`function crashes(stag, ob) {
  return stag.lane === ob.lane && Math.abs(stag.z - ob.z) < 0.8 && stag.y < ob.h;
}`,tests:[R.f("crashes",[{lane:1,z:0,y:0},{lane:1,z:.3,h:.8}],!0),R.f("crashes",[{lane:1,z:0,y:0},{lane:2,z:0,h:.8}],!1),R.f("crashes",[{lane:1,z:0,y:1},{lane:1,z:0,h:.8}],!1),R.f("crashes",[{lane:0,z:0,y:0},{lane:0,z:3,h:.8}],!1)],hints:["Three conditions joined with &&.","Math.abs(stag.z - ob.z) < 0.8",""]},{title:"Speed ramp",concept:et("Ramping up","Endless runners get faster over time, up to a top speed."),goal:"runSpeed(t) returns 9 + t \xD7 0.25, but not more than 22.",code:`function runSpeed(t) {
  return 9;
}
`,solution:`function runSpeed(t) {
  return Math.min(22, 9 + t * 0.25);
}`,tests:[R.f("runSpeed",[0],9),R.f("runSpeed",[20],14),R.f("runSpeed",[200],22)],hints:["Math.min(22, ...)","",""]},{title:"Score",concept:et("Rounding","<code>Math.floor</code> drops the decimals."),goal:"score(distance, coins) returns Math.floor(distance) + coins \xD7 10.",code:`function score(distance, coins) {
  return 0;
}
`,solution:`function score(distance, coins) {
  return Math.floor(distance) + coins * 10;
}`,tests:[R.f("score",[12.7,0],12),R.f("score",[100.2,3],130)],hints:["Math.floor(distance)","plus coins * 10",""]}]},{id:"g5",title:"Graveyard Shift",engine:"shift",icon:"zombie",genre:"zombie wave survival",blurb:"An original top-down zombie shooter: survive 10 waves, level up, pick upgrades, beat the boss. Built in 5 sections.",steps:[{section:"Section 1: Movement",title:"Face the target",concept:et("Angles with atan2","<code>Math.atan2(dx, dz)</code> gives the angle that points from one spot to another. Games use it to aim and to turn characters.","Math.atan2(1, 0); // 1.57 (a quarter turn)"),goal:"angleTo(from, to) returns Math.atan2(to.x - from.x, to.z - from.z).",code:`function angleTo(from, to) {
  return 0;
}
`,solution:`function angleTo(from, to) {
  return Math.atan2(to.x - from.x, to.z - from.z);
}`,tests:[R.f("angleTo",[{x:0,z:0},{x:0,z:5}],0),R.f("angleTo",[{x:0,z:0},{x:3,z:0}],Math.atan2(3,0)),R.f("angleTo",[{x:1,z:1},{x:1,z:-2}],Math.atan2(0,-3))],hints:["dx is to.x - from.x","dz is to.z - from.z","return Math.atan2(dx, dz);"]},{section:"Section 1: Movement",title:"Shamble toward you",concept:et("Chasing","To move toward a target at a speed: find the gap (dx, dz), its length d, then step (dx / d) \xD7 speed \xD7 dt. Dividing by d makes the step the same size in every direction."),goal:"stepToward(pos, target, speed, dt) returns a NEW {x, z} moved toward target. If already there (d is 0), return pos as it is.",code:`function stepToward(pos, target, speed, dt) {
  return { x: pos.x, z: pos.z };
}
`,solution:`function stepToward(pos, target, speed, dt) {
  const dx = target.x - pos.x, dz = target.z - pos.z;
  const d = Math.hypot(dx, dz);
  if (d === 0) return { x: pos.x, z: pos.z };
  return { x: pos.x + dx / d * speed * dt, z: pos.z + dz / d * speed * dt };
}`,tests:[R.f("stepToward",[{x:0,z:0},{x:10,z:0},2,1],{x:2,z:0}),R.f("stepToward",[{x:0,z:0},{x:0,z:-4},1,.5],{x:0,z:-.5}),R.f("stepToward",[{x:3,z:3},{x:3,z:3},2,1],{x:3,z:3})],hints:["Math.hypot(dx, dz) is the distance.","If d is 0 return a copy of pos.","x: pos.x + dx / d * speed * dt"]},{section:"Section 2: Combat",title:"In range?",concept:et("Distance","Your blaster fires at the nearest zombie within range."),goal:"inRange(a, b, range) returns true if the distance between a and b is at most range.",code:`function inRange(a, b, range) {
  return false;
}
`,solution:`function inRange(a, b, range) {
  return Math.hypot(a.x - b.x, a.z - b.z) <= range;
}`,tests:[R.f("inRange",[{x:0,z:0},{x:3,z:4},5],!0),R.f("inRange",[{x:0,z:0},{x:3,z:4},4.9],!1),R.f("inRange",[{x:1,z:1},{x:1,z:1},0],!0)],hints:["Math.hypot(a.x - b.x, a.z - b.z)","Compare with <= range",""]},{section:"Section 2: Combat",title:"Nearest zombie",concept:et("Finding the closest","Loop through all zombies, keep the closest one so far."),goal:"nearest(pos, zombies) returns the zombie closest to pos, or null if the list is empty.",code:`function nearest(pos, zombies) {
  return null;
}
`,solution:`function nearest(pos, zombies) {
  let best = null, bestD = Infinity;
  for (const z of zombies) {
    const d = Math.hypot(z.x - pos.x, z.z - pos.z);
    if (d < bestD) { bestD = d; best = z; }
  }
  return best;
}`,tests:[R.f("nearest",[{x:0,z:0},[{id:1,x:5,z:0},{id:2,x:1,z:1},{id:3,x:-4,z:0}]],{id:2,x:1,z:1}),R.f("nearest",[{x:0,z:0},[]],null)],hints:["Start with best = null and bestD = Infinity.","Update both when a zombie is closer.",""]},{section:"Section 2: Combat",title:"Damage",concept:et("Armor","Big zombies have armor that soaks some damage, but every hit does at least 1."),goal:"damage(power, armor) returns power - armor, but at least 1.",code:`function damage(power, armor) {
  return power;
}
`,solution:`function damage(power, armor) {
  return Math.max(1, power - armor);
}`,tests:[R.f("damage",[10,2],8),R.f("damage",[3,5],1),R.f("damage",[7,0],7)],hints:["Math.max(1, power - armor)","",""]},{section:"Section 3: Waves",title:"Wave size",concept:et("Growing waves","Each wave brings more zombies."),goal:"waveSize(wave) returns 4 + wave \xD7 3.",code:`function waveSize(wave) {
  return 4;
}
`,solution:`function waveSize(wave) {
  return 4 + wave * 3;
}`,tests:[R.f("waveSize",[1],7),R.f("waveSize",[5],19)],hints:["4 + wave * 3","",""]},{section:"Section 3: Waves",title:"Spawn ring",concept:et("Placing around a circle","Zombies rise from graves in a ring around the yard. Spot i of count: angle = i / count \xD7 2\u03C0, then x = cos \xD7 radius, z = sin \xD7 radius."),goal:"spawnSpot(i, count, radius) returns { x, z } on the ring.",code:`function spawnSpot(i, count, radius) {
  return { x: 0, z: 0 };
}
`,solution:`function spawnSpot(i, count, radius) {
  const a = i / count * Math.PI * 2;
  return { x: Math.cos(a) * radius, z: Math.sin(a) * radius };
}`,tests:[R.f("spawnSpot",[0,4,10],{x:10,z:0}),um("spawnSpot(1, 4, 10) is at the top of the ring",n=>{let e=n.vars.spawnSpot;if(typeof e!="function")return[!1,"missing"];let t=e(1,4,10);return[Math.abs(t.x)<1e-6&&Math.abs(t.z-10)<1e-6,JSON.stringify(t)]})],hints:["const a = i / count * Math.PI * 2;","x: Math.cos(a) * radius","z: Math.sin(a) * radius"]},{section:"Section 3: Waves",title:"Boss waves",concept:et("Every Nth","<code>%</code> tells you if a number divides evenly: every 5th wave is a boss wave."),goal:"isBossWave(wave) returns true for waves 5, 10, 15...",code:`function isBossWave(wave) {
  return false;
}
`,solution:`function isBossWave(wave) {
  return wave % 5 === 0;
}`,tests:[R.f("isBossWave",[5],!0),R.f("isBossWave",[10],!0),R.f("isBossWave",[7],!1),R.f("isBossWave",[1],!1)],hints:["wave % 5 === 0","",""]},{section:"Section 4: Level ups",title:"XP curve",concept:et("Levelling","Each level needs more XP than the last."),goal:"xpNeeded(level) returns 20 + level \xD7 level \xD7 10.",code:`function xpNeeded(level) {
  return 20;
}
`,solution:`function xpNeeded(level) {
  return 20 + level * level * 10;
}`,tests:[R.f("xpNeeded",[1],30),R.f("xpNeeded",[3],110)],hints:["level * level * 10","plus 20",""]},{section:"Section 4: Level ups",title:"Upgrades",concept:et("Changing stats","On level up you pick an upgrade. Return a NEW stats object with one stat improved. <code>{ ...stats }</code> copies an object.","const s = { ...stats, power: stats.power + 1 };"),goal:'upgrade(stats, pick): "power" adds 3 to power, "speed" adds 1 to speed, "rate" multiplies fireDelay by 0.8, "heal" sets hp to maxHp. Return a new object.',code:`function upgrade(stats, pick) {
  return { ...stats };
}
`,solution:`function upgrade(stats, pick) {
  const s = { ...stats };
  if (pick === "power") s.power += 3;
  if (pick === "speed") s.speed += 1;
  if (pick === "rate") s.fireDelay *= 0.8;
  if (pick === "heal") s.hp = s.maxHp;
  return s;
}`,tests:[R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"power"],{power:8,speed:4,fireDelay:.5,hp:3,maxHp:10}),R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"rate"],{power:5,speed:4,fireDelay:.4,hp:3,maxHp:10}),R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"heal"],{power:5,speed:4,fireDelay:.5,hp:10,maxHp:10}),R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"speed"],{power:5,speed:5,fireDelay:.5,hp:3,maxHp:10})],hints:["const s = { ...stats };","One if per pick.","return s;"]},{section:"Section 5: Loot and restart",title:"Loot drops",concept:et("Chance","A random roll from 0 to 1 decides drops. Luck makes drops more likely."),goal:"drops(roll, luck) returns true when roll is less than 0.12 + luck.",code:`function drops(roll, luck) {
  return false;
}
`,solution:`function drops(roll, luck) {
  return roll < 0.12 + luck;
}`,tests:[R.f("drops",[.05,0],!0),R.f("drops",[.5,0],!1),R.f("drops",[.2,.1],!0)],hints:["roll < 0.12 + luck","",""]},{section:"Section 5: Loot and restart",title:"New run",concept:et("Resetting state","A restart puts everything back to the start. Returning a fresh object makes that easy and bug-free."),goal:"newRun() returns { wave: 1, level: 1, xp: 0, score: 0, hp: 10, maxHp: 10, power: 4, speed: 5, fireDelay: 0.45 }.",code:`function newRun() {
  return {};
}
`,solution:`function newRun() {
  return { wave: 1, level: 1, xp: 0, score: 0, hp: 10, maxHp: 10, power: 4, speed: 5, fireDelay: 0.45 };
}`,tests:[R.f("newRun",[],{wave:1,level:1,xp:0,score:0,hp:10,maxHp:10,power:4,speed:5,fireDelay:.45})],hints:["Return an object with all nine properties.","Order doesn't matter to the game, but the test compares in this order.",""]}]}];for(let n of Pr)n.steps.forEach((e,t)=>{e.id=`${n.id}.${t+1}`,e.fn=(e.code.match(/function (\w+)/)||[])[1]});var Nn=(n,e)=>n+Math.random()*(e-n),Ca=(n,e,t)=>n+(e-n)*t,pw=n=>typeof n=="number"?Math.round(n*10)/10:n,Is=class{constructor(e){this.ctx=e,this.st=e.stage,this.hud=e.hud,this.fns=e.fns||{},this.G=e.G,this.missing=new Set,this.over=!1,this.dead=!1,this.keys={}}call(e,t,...i){let s=this.fns[e];if(typeof s!="function")return this.missing.add(e),t(...i);try{return Rs(this.G,s,i)}catch(r){throw this.fail(r,e),r}}fail(e,t){if(this.dead)return;this.dead=!0,this.stop();let i=e instanceof ct?e.message:String(e&&e.message||e);this.ctx.onError&&this.ctx.onError(new ct(`In ${t}(): ${i}`,e.line))}bad(e,t){throw this.fail(new ct(t),e),new Error("stop")}begin(e){let t=this.st;t.newScene(e),t.ground.position.y=-.01,t.cam.mode="fixed",t.cam.minD=6,t.cam.maxD=40,this.tickFn=i=>{if(!this.dead)try{this.tick(i)}catch(s){this.dead||this.fail(s,"the game")}},t.updaters.add(this.tickFn),this.onKey=i=>{this.keys[i.key]=i.type==="keydown",i.type==="keydown"&&this.key&&this.key(i.key)},window.addEventListener("keydown",this.onKey),window.addEventListener("keyup",this.onKey)}stop(){this.tickFn&&this.st.updaters.delete(this.tickFn),window.removeEventListener("keydown",this.onKey),window.removeEventListener("keyup",this.onKey),this.st.input=null}swipe(e){let t=null;this.st.input={down:i=>{t=i},move:i=>{if(!t)return;let s=i.x-t.x,r=i.y-t.y;Math.hypot(s,r)>28&&(e(Math.abs(s)>Math.abs(r)?s>0?"right":"left":r>0?"down":"up"),t=null)},up:i=>{t&&this.tap&&this.tap(i),t=null},cancel:()=>{t=null}}}notBuilt(e){let t=[...this.missing].map(i=>e[i]).filter(Boolean);return t.length?`<div class="gnote">Not built yet: ${t.join(", ")}</div>`:""}panel(e){if(this.hud.querySelector(".gpanel")?.remove(),!e)return;let t=document.createElement("div");return t.className="gpanel",t.innerHTML=e,this.hud.appendChild(t),t}bar(e){let t=this.hud.querySelector(".gbar");t||(t=document.createElement("div"),t.className="gbar",this.hud.appendChild(t)),t._h!==e&&(t.innerHTML=e,t._h=e)}gameOver(e,t,i){this.over=!0;let s=this.panel(`<h2>${e}</h2>${t.map(r=>`<p>${r}</p>`).join("")}<button class="btn gold again">Play again</button>`);me("lose",.5),s.querySelector(".again").onclick=()=>{this.panel(""),i()}}},Du=class extends Is{start(){this.begin("meadow");let e=this.st;this.holes=[];for(let t=0;t<9;t++){let i=(t%3-1)*2.4,s=(Math.floor(t/3)-1)*2.4;e.add("stonefloor",i,s,{scale:2.1,static:!0}),e.add("trapdoor",i,s,{y:.06,scale:1.3,static:!0}),this.holes.push({x:i,z:s,slime:null})}e.decorate(0,0,6,18,40,["tree","tree2","bush","pine","boulder","bush2"]),e.frameOn(0,.6,8.4,{instant:!0,yaw:0,pitch:1.05}),this.record=this.ctx.save.record||0,this.tap=t=>this.hit(t),this.st.input={down:t=>this.hit(t)},this.reset()}reset(){for(let e of this.holes)e.slime&&(this.st.remove(e.slime.t),e.slime=null);this.score=0,this.t=0,this.next=.8,this.over=!1,this.dead=!1}tick(e){for(let i of this.holes){let s=i.slime;if(!s)continue;s.age+=e;let r=s.age<.2?s.age/.2:s.age>s.life-.25?Math.max(0,(s.life-s.age)/.25):1;s.t.root.position.y=Ca(-.7,.08,r),s.dying&&(s.dt+=e,s.t.root.scale.setScalar(Math.max(.01,1-s.dt*2.5))),(s.age>=s.life||s.dying&&s.dt>.4)&&(this.st.remove(s.t),i.slime=null)}if(this.over)return;this.t+=e;let t=this.call("timeLeft",()=>1/0,0,this.t,30);if((typeof t!="number"||isNaN(t))&&this.bad("timeLeft",`timeLeft should give a number, but gave ${JSON.stringify(t)}`),this.next-=e,this.next<=0){let i=this.call("popDelay",()=>1.2,this.score);(typeof i!="number"||!(i>0))&&this.bad("popDelay",`popDelay should give a number above 0, but gave ${JSON.stringify(i)}`),this.next=Math.max(.2,i);let s=this.call("pickHole",()=>4,9);(!Number.isInteger(s)||s<0||s>8)&&this.bad("pickHole",`pickHole(9) gave ${JSON.stringify(s)}; it must be a whole number from 0 to 8.`);let r=this.holes[s];if(!r.slime){let a=Math.random()<.12,o=this.st.add(a?"blob":"slime",r.x,r.z,{y:-.7,scale:1.6});a&&o.tint(16763955,.6).glow(16755200,.4),o.root.rotation.y=Nn(-.4,.4),r.slime={t:o,age:0,life:Math.max(.7,this.next*1.1+.4),gold:a},me("land",.3)}}if(t<=0){let i=this.call("best",(s,r)=>r,this.score,this.record);typeof i=="number"&&(this.record=i,this.ctx.save.record=i,this.ctx.persist()),this.gameOver("Time's up!",[`Score: <b>${this.score}</b>`,`Best: <b>${this.record}</b>`],()=>this.reset())}this.bar(`<span>\u2B50 ${this.score}</span><span>\u23F1 ${t===1/0?"\u221E":Math.ceil(t)}</span><span>\u{1F3C6} ${this.record}</span>`+this.notBuilt({addScore:"scoring",timeLeft:"the clock",popDelay:"speed-up",best:"high score"}))}hit(e){if(this.over)return;let t=this.holes.filter(o=>o.slime&&!o.slime.dying).map(o=>o.slime.t),i=this.st.pickThing(e.x,e.y,t);if(!i)return;let r=this.holes.find(o=>o.slime&&o.slime.t===i).slime;r.dying=!0,r.dt=0,r.life=r.age+.5,i.play("die",{once:!0}),me(r.gold?"coins":"hit",.7);let a=this.call("addScore",o=>o,this.score,{gold:r.gold});(typeof a!="number"||isNaN(a))&&this.bad("addScore",`addScore should give a number, but gave ${JSON.stringify(a)}`),this.score=a}},tn=12,ri=1.1,Fu=class extends Is{start(){this.begin("meadow");let e=this.st,t=(tn-1)/2*ri;for(let i=0;i<tn;i++)for(let s=0;s<tn;s++)e.add("stonefloor",s*ri-t,i*ri-t,{scale:ri,static:!0,rot:(s+i)%2*Math.PI/2});for(let i=-1;i<=tn;i++)for(let[s,r]of[[i,-1],[i,tn],[-1,i],[tn,i]])(i+7)%2===0&&e.add("fence",s*ri-t,r*ri-t,{scale:1.1,rot:r===-1||r===tn?0:Math.PI/2,static:!0});e.decorate(0,0,tn*.8+2,26,50,["tree","tree3","windmill","bush","pine","barn","tree4"]),e.frameOn(0,.6,tn*ri+.6,{instant:!0,yaw:0,pitch:1.15}),this.swipe(i=>this.turn(i)),this.reset()}key(e){let t={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"};t[e]&&this.turn(t[e])}turn(e){if(this.over)return;this.call("canTurn",()=>!0,this.dir,e)&&(this.want=e)}wp(e){let t=(tn-1)/2*ri;return{x:e.x*ri-t,z:e.y*ri-t}}reset(){for(let e of this.models||[])this.st.remove(e);this.foodT&&this.st.remove(this.foodT),this.body=[{x:5,y:6},{x:4,y:6},{x:3,y:6}],this.dir="right",this.want="right",this.models=[],this.prev=this.body.map(e=>({...e})),this.k=1,this.score=0,this.over=!1,this.dead=!1,this.acc=0,this.sync(),this.placeFood()}sync(){for(;this.models.length<this.body.length;){let e=this.st.add(this.models.length===0?"king":"worker",0,0,{scale:this.models.length===0?1.35:1.15});e.play("walk"),this.models.push(e)}for(;this.models.length>this.body.length;)this.st.remove(this.models.pop())}placeFood(){let e=[];for(let i=0;i<tn;i++)for(let s=0;s<tn;s++)this.body.some(r=>r.x===s&&r.y===i)||e.push({x:s,y:i});this.food=e[Math.random()*e.length|0],this.foodT&&this.st.remove(this.foodT);let t=this.wp(this.food);this.foodT=this.st.add("crystal",t.x,t.z,{y:.15}),this.foodT.glow(16763989,.9)}tick(e){let t=performance.now()/1e3;if(this.foodT&&(this.foodT.root.rotation.y+=e*2,this.foodT.root.position.y=.2+Math.sin(t*3)*.08),this.over)return;let i=this.call("stepTime",()=>.28,this.body.length);(typeof i!="number"||!(i>0))&&this.bad("stepTime",`stepTime should give a number above 0, got ${JSON.stringify(i)}`),this.acc+=e,this.k=Math.min(1,this.acc/i);for(let s=0;s<this.models.length;s++){let r=this.wp(this.prev[s]||this.body[s]),a=this.wp(this.body[s]),o=this.models[s].root;if(o.position.x=Ca(r.x,a.x,this.k),o.position.z=Ca(r.z,a.z,this.k),r.x!==a.x||r.z!==a.z){let c=Math.atan2(a.x-r.x,a.z-r.z)-o.rotation.y;c=Math.atan2(Math.sin(c),Math.cos(c)),o.rotation.y+=c*Math.min(1,e*14)}}this.acc>=i&&(this.acc=0,this.step()),this.bar(`<span>\u{1F451} Recruits: ${this.score}</span>`+this.notBuilt({march:"followers",hitsWall:"walls",hitsSelf:"tripping",canTurn:"no U-turns",stepTime:"speed-up"}))}step(){this.dir=this.want;let e=this.body[0],t=this.call("nextHead",a=>({x:a.x,y:a.y}),{...e},this.dir);(!t||typeof t.x!="number"||typeof t.y!="number")&&this.bad("nextHead",`nextHead should give an object like { x: 3, y: 4 }, but gave ${JSON.stringify(t)}`);let i=this.call("hitsWall",a=>!1,t,tn);if(this.fns.hitsWall||(t={x:Math.max(0,Math.min(tn-1,t.x)),y:Math.max(0,Math.min(tn-1,t.y))}),i)return this.crash("The king hit the fence!");if(this.call("hitsSelf",()=>!1,t,this.body.slice(0,-1)))return this.crash("The king tripped over the parade!");let s=t.x===this.food.x&&t.y===this.food.y;this.prev=this.body.map(a=>({...a})),this.prev.unshift({...this.body[0]});let r=this.call("march",(a,o)=>[o],this.body.map(a=>({...a})),t,s);(!Array.isArray(r)||!r.length||r.some(a=>!a||typeof a.x!="number"))&&this.bad("march",`march should give an array of positions, but gave ${JSON.stringify(r).slice(0,80)}`),this.body=r,this.prev=this.prev.slice(0,this.body.length),this.sync(),s&&(this.score++,me("coin",.7),this.placeFood())}crash(e){me("impact",.8),this.models[0].play("die",{once:!0});for(let t of this.models.slice(1))t.play("idle");this.gameOver("Parade over!",[e,`Recruits: <b>${this.score}</b>`],()=>this.reset())}},Ht=5,pl=-8,Ta=6.5,dm=[[".ooooooo.",".ooooooo.","..ooooo.."],["ccccccccc","o.o.o.o.o","ccccccccc",".ooooooo."],["oc.coc.co","ooooooooo","c.c.c.c.c","ooooooooo","cccc.cccc"]],Ou=class extends Is{start(){this.begin("dungeon");let e=this.st;for(let t=-9;t<=8;t+=1)e.add("floor",-Ht-.9,t,{static:!0}),e.add("floor",Ht+.9,t,{static:!0});for(let t=-Ht;t<=Ht;t++)for(let i=-9;i<=8;i++)e.add("floor",t,i,{static:!0,rot:(t+i&1)*Math.PI/2});for(let t=-9;t<=8;t+=2)e.add("column",-Ht-1.1,t,{static:!0,scale:.6}),e.add("column",Ht+1.1,t,{static:!0,scale:.6});for(let t=-Ht-1;t<=Ht+1;t+=2)e.add("column",t,pl-1.2,{static:!0,scale:.6});e.add("torch",-Ht-1.1,3,{static:!0}),e.add("torch",Ht+1.1,3,{static:!0}),e.frameOn(0,-.8,e.w>e.h?19:14.5,{instant:!0,yaw:0,pitch:e.w>e.h?1.15:1.3}),this.paddle=e.add("log",0,Ta,{y:.25,scale:2.3}),this.ball=e.add("meteor",0,Ta-.6,{y:.35,scale:1.3}),this.ball.glow(16742944,1.2),this.st.input={down:t=>{this.drag(t),!this.launched&&!this.over&&this.launch()},move:t=>this.drag(t),up:()=>{}},this.lives=3,this.level=0,this.score=0,this.newLevel()}drag(e){!e.world||this.over||(this.px=this.call("clamp",t=>t,e.world.x,-Ht+1,Ht-1))}key(e){e===" "&&!this.launched&&!this.over&&this.launch()}newLevel(){for(let t of this.bricks||[])t.t&&this.st.remove(t.t);this.bricks=[],dm[this.level%dm.length].forEach((t,i)=>[...t].forEach((s,r)=>{if(s===".")return;let a=(r-(t.length-1)/2)*1.12,o=pl+1.2+i*1,l=this.st.add(s==="o"?"ore":"crate",a,o,{scale:s==="o"?1.15:1.3,rot:Nn(-.2,.2)});this.bricks.push({x:a,z:o,hw:.52,hd:.42,hp:s==="c"?2:1,t:l})})),this.px=0,this.resetBall()}resetBall(){this.launched=!1,this.b={x:this.px||0,z:Ta-.6,vx:0,vz:0,r:.3}}launch(){this.launched=!0,this.b.vx=Nn(-3,3),this.b.vz=-9,me("dash",.5)}tick(e){let t=performance.now()/1e3;if(this.over)return;this.keys.ArrowLeft&&(this.px=this.call("clamp",s=>s,(this.px||0)-10*e,-Ht+1,Ht-1)),this.keys.ArrowRight&&(this.px=this.call("clamp",s=>s,(this.px||0)+10*e,-Ht+1,Ht-1)),(typeof this.px!="number"||isNaN(this.px))&&this.bad("clamp",`clamp should give a number, but gave ${JSON.stringify(this.px)}`),this.paddle.root.position.x=Ca(this.paddle.root.position.x,this.px,Math.min(1,e*20));let i=this.b;if(!this.launched)i.x=this.paddle.root.position.x;else{for(let r=0;r<3;r++){let a=this.call("moveBall",c=>c,i,e/3);(!a||typeof a.x!="number"||typeof a.z!="number")&&this.bad("moveBall",`moveBall should give back the ball, but gave ${JSON.stringify(a)}`),Object.assign(i,a);let o=this.call("bounceWalls",c=>c,i,Ht-.2,pl);o&&typeof o.x=="number"&&Object.assign(i,o);for(let c of this.bricks)if(!(c.hp<=0)&&this.call("hits",()=>!1,i,c)){c.hp--;let u=(Math.abs(i.x-c.x)-c.hw)/c.hw,h=(Math.abs(i.z-c.z)-c.hd)/c.hd;u>h?i.vx=Math.sign(i.x-c.x)*Math.abs(i.vx||1):i.vz=Math.sign(i.z-c.z)*Math.abs(i.vz),this.score+=10,me(c.hp<=0?"boom":"hit",.5),c.hp<=0?c.dying=0:c.t.tint(8947848,.3);break}let l={x:this.paddle.root.position.x,z:Ta,hw:1.15,hd:.25};if(i.vz>0&&this.call("hits",(c,u)=>Math.abs(c.x-u.x)<u.hw+c.r&&Math.abs(c.z-u.z)<u.hd+c.r,i,l)){let c=this.call("paddleBounce",d=>(d.vz=-Math.abs(d.vz),d),i,l.x);c&&typeof c.vz=="number"&&Object.assign(i,c);let u=Math.hypot(i.vx,i.vz)||1,h=9+this.level;i.vx=i.vx/u*h,i.vz=Math.min(-h*.45,i.vz/u*h),me("swing",.5)}}if(i.z>Ta+2.5||Math.abs(i.x)>Ht+3||i.z<pl-4){if(this.lives--,me("hurt",.7),this.lives<=0)return this.gameOver("Out of meteors!",[`Score: <b>${this.score}</b>`,`Level ${this.level+1}`],()=>{this.lives=3,this.level=0,this.score=0,this.over=!1,this.newLevel()});this.resetBall()}}this.ball.root.position.set(i.x,.35,i.z),this.ball.root.rotation.x+=e*6;for(let s of this.bricks)s.dying!==void 0&&s.t&&(s.dying+=e,s.t.root.position.y+=e*4,s.t.root.scale.multiplyScalar(.9),s.dying>.4&&(this.st.remove(s.t),s.t=null));this.call("cleared",()=>!1,this.bricks.map(s=>({hp:s.hp})))&&(this.level++,me("holy",.7),this.newLevel()),this.bar(`<span>\u{1F4A5} ${this.score}</span><span>\u2604\uFE0F ${"\u25CF".repeat(Math.max(0,this.lives))}</span><span>Lvl ${this.level+1}</span>`+(this.launched?"":'<div class="gnote">Tap to launch, drag to move</div>')+this.notBuilt({moveBall:"moving meteor",bounceWalls:"wall bounces",hits:"rock hits",paddleBounce:"aiming",cleared:"next level",clamp:"paddle limits"}))}},Uu=class extends Is{start(){this.begin("meadow");let e=this.st;this.road=[];for(let t=6;t>-70;t-=2)for(let i of[-2,0,2])this.road.push(e.add("stonefloor",i,t,{scale:2,static:!0}));this.side=[];for(let t=0;t<26;t++){let i=e.add(["tree","tree2","pine","tree3","bush","boulder"][t%6],(t%2?1:-1)*Nn(4.5,9),-t*3+6,{rot:Nn(0,6),scale:Nn(.8,1.2)});this.side.push(i)}this.stag=e.add("stag",0,0),this.stag.root.rotation.y=Math.PI,this.stag.play("run"),e.frameOn(0,-2.5,6,{instant:!0,yaw:0,pitch:.36,dist:8,y:.6}),this.swipe(t=>this.move(t)),this.tap=()=>this.move("up"),this.reset()}key(e){let t={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up"," ":"up",a:"left",d:"right",w:"up"};t[e]&&this.move(t[e])}move(e){if(!this.over){if(e==="left"||e==="right"){let t=this.call("changeLane",i=>i,this.s.lane,e==="left"?-1:1);Number.isInteger(t)||this.bad("changeLane",`changeLane should give a whole lane number, but gave ${JSON.stringify(t)}`),this.s.lane=t,me("dash",.3)}e==="up"&&this.s.y<=.01&&this.fns.fall&&(this.s.vy=9.5,this.stag.play("jump",{once:!0,then:"run"}),me("dash",.5))}}reset(){for(let e of this.obs||[])this.st.remove(e.t);this.obs=[],this.s={lane:1,y:0,vy:0,z:0},this.t=0,this.dist=0,this.coins=0,this.spawnZ=-20,this.over=!1,this.dead=!1,this.stag.play("run"),this.stag.root.position.set(0,0,0)}tick(e){if(this.over)return;this.t+=e;let t=this.call("runSpeed",()=>9,this.t);(typeof t!="number"||!(t>0))&&this.bad("runSpeed",`runSpeed should give a number above 0, got ${JSON.stringify(t)}`);let i=Math.min(t,40)*e;if(this.dist+=i,this.fns.fall){let o=this.call("fall",l=>l,{y:this.s.y,vy:this.s.vy},e);(!o||typeof o.y!="number")&&this.bad("fall",`fall should give back { y, vy }, got ${JSON.stringify(o)}`),this.s.y=o.y,this.s.vy=o.vy}let s=this.call("laneX",()=>0,this.s.lane);typeof s!="number"&&this.bad("laneX",`laneX should give a number, got ${JSON.stringify(s)}`);let r=this.stag.root;r.position.x=Ca(r.position.x,s,Math.min(1,e*12)),r.position.y=this.s.y,this.stag.mixer&&this.stag.cur&&(this.stag.cur.timeScale=t/10);for(let o of[...this.road,...this.side])o.root.position.z+=i,o.root.position.z>8&&(o.root.position.z-=this.road.includes(o)?76:78);for(;this.spawnZ>-64;){this.spawnZ-=Nn(5,10)*(1+this.t*.01);let o=Math.random()*3|0,l=Math.random()<.3?"coin":["stump","boulder","crate"][Math.random()*3|0],c={stump:.5,boulder:.9,crate:.75,coin:0}[l],u=this.st.add(l,(o-1)*2,this.spawnZ,{y:l==="coin"?.6:0,scale:l==="coin"?1.4:1});l==="coin"&&u.glow(16763955,.5),this.obs.push({t:u,lane:o,z:this.spawnZ,h:c,coin:l==="coin"})}this.spawnZ+=i;for(let o of this.obs)o.z+=i,o.t.root.position.z=o.z,this.fns.laneX&&(o.t.root.position.x=this.call("laneX",()=>0,o.lane)),o.coin&&(o.t.root.rotation.y+=e*4);for(let o of[...this.obs]){if(o.coin)o.lane===this.s.lane&&Math.abs(o.z)<.8&&this.s.y<1.4&&(this.coins++,me("coin",.6),this.st.remove(o.t),this.obs.splice(this.obs.indexOf(o),1));else if(this.call("crashes",()=>!1,{lane:this.s.lane,z:0,y:this.s.y},{lane:o.lane,z:o.z,h:o.h})){me("impact",.8),this.stag.play("die",{once:!0});let l=this.call("score",u=>Math.floor(u),this.dist,this.coins),c=Math.max(this.ctx.save.record||0,l);return this.ctx.save.record=c,this.ctx.persist(),this.gameOver("Crash!",[`Score: <b>${l}</b>`,`Best: <b>${c}</b>`],()=>this.reset())}o.z>6&&(this.st.remove(o.t),this.obs.splice(this.obs.indexOf(o),1))}let a=this.call("score",o=>Math.floor(o),this.dist,this.coins);this.bar(`<span>\u{1F3C1} ${a}</span><span>\u{1FA99} ${this.coins}</span><span>${pw(t)} m/s</span>`+(this.t<3?'<div class="gnote">Swipe to change lanes, swipe up to jump</div>':"")+this.notBuilt({laneX:"lanes",changeLane:"lane switching",fall:"jumping",crashes:"crashes",runSpeed:"speed-up",score:"scoring"}))}},Li=11.5,mw={zombie:{hp:8,speed:1.7,armor:0,xp:6},grunt:{hp:4,speed:2.6,armor:0,xp:4},skeleton:{hp:14,speed:1.4,armor:2,xp:9},boss:{kind:"orc",hp:120,speed:1.3,armor:3,xp:60,scale:1.7}},Bu=class extends Is{start(){this.begin("night");let e=this.st;for(let s=0;s<28;s++){let r=s/28*Math.PI*2;e.add("fence",Math.cos(r)*(Li+1),Math.sin(r)*(Li+1),{rot:-r+Math.PI/2,scale:1.3,static:!0})}for(let s=0;s<14;s++){let r=Nn(0,6.28),a=Nn(3,Li-1);e.add(s%3?"skull":"column",Math.cos(r)*a,Math.sin(r)*a,{static:!0,scale:s%3?1.4:.45,rot:Nn(0,6)})}e.add("campfire",0,0,{static:!0}),e.add("woodfire",0,0,{static:!0,scale:.8}),e.decorate(0,0,Li+3,30,40,["deadtree","pine","boulder","deadtree"]),e.frameOn(0,1.5,12,{instant:!0,yaw:0,pitch:1.1,dist:12.5}),this.me=e.add("soldier",0,2,{scale:1.35}),this.attachGun(),this.joy=null;let t=document.createElement("div");t.className="joy hidden",t.innerHTML="<i></i>",this.hud.appendChild(t),this.ring=t;let i=()=>{if(!this.joy){t.classList.add("hidden");return}let s=this.hud.getBoundingClientRect();t.classList.remove("hidden"),t.style.left=this.joy.x0-s.left+"px",t.style.top=this.joy.y0-s.top+"px";let r=this.joy.x-this.joy.x0,a=this.joy.y-this.joy.y0,o=Math.hypot(r,a);o>40&&(r*=40/o,a*=40/o),t.firstChild.style.transform=`translate(${r}px,${a}px)`};this.st.input={down:s=>{this.joy={x0:s.x,y0:s.y,x:s.x,y:s.y},i()},move:s=>{this.joy&&(this.joy.x=s.x,this.joy.y=s.y,i())},up:()=>{this.joy=null,i()},cancel:()=>{this.joy=null,i()}},this.newGame()}attachGun(){let e=null;if(this.me.root.traverse(r=>{!e&&r.isBone&&/(hand|wrist|palm).*(r|right)$|^(r|right).*(hand|wrist)|Fist\.?R|Hand\.R|HandR/i.test(r.name)&&(e=r)}),!e)return;let t=this.st.add("blaster",0,0);this.st.remove(t);let i=t.root;i.position.set(0,0,0),this.me.root.updateMatrixWorld(!0);let s=new I;e.getWorldScale(s),i.scale.setScalar(.36/s.x),i.rotation.set(0,Math.PI/2,0),e.add(i)}newGame(){for(let i of this.zs||[])this.st.remove(i.t);for(let i of this.shots||[])this.st.remove(i.t);for(let i of this.loot||[])this.st.remove(i.t);let e={wave:1,level:1,xp:0,score:0,hp:10,maxHp:10,power:4,speed:5,fireDelay:.45},t=this.call("newRun",()=>e);(!t||typeof t!="object")&&this.bad("newRun",`newRun should give an object, got ${JSON.stringify(t)}`),this.S={...e,...t},this.zs=[],this.shots=[],this.loot=[],this.pos={x:0,z:2},this.cool=0,this.hurtT=0,this.over=!1,this.dead=!1,this.paused=!1,this.me.play("idle"),this.startWave()}startWave(){let e=this.S,t=Math.max(1,Math.min(60,Math.floor(this.call("waveSize",()=>5,e.wave)))),i=this.call("isBossWave",()=>!1,e.wave);this.queue=[];for(let s=0;s<t;s++){let r=Math.random();this.queue.push(e.wave>=3&&r<.25?"skeleton":r<.55?"grunt":"zombie")}i&&this.queue.splice(Math.floor(t/2),0,"boss"),this.spawnI=0,this.spawnN=this.queue.length,this.spawnT=1.5,this.banner(i?`Wave ${e.wave}: a Grave Brute rises!`:`Wave ${e.wave}`),me(i?"bigkill":"bell",.6)}banner(e){let t=this.hud.querySelector(".gbanner");t||(t=document.createElement("div"),t.className="gbanner",this.hud.appendChild(t)),t.textContent=e,t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}spawn(e){let t=mw[e],i=this.call("spawnSpot",()=>({x:0,z:-Li}),this.spawnI,this.spawnN,Li-.5);(!i||typeof i.x!="number"||typeof i.z!="number")&&this.bad("spawnSpot",`spawnSpot should give { x, z }, got ${JSON.stringify(i)}`);let s=this.st.add(t.kind||e,i.x+Nn(-.3,.3),i.z+Nn(-.3,.3),{y:-1,scale:(t.scale||1)*1.3});e==="boss"&&s.tint(5933626,.55),s.play("walk"),this.zs.push({t:s,type:e,x:s.root.position.x,z:s.root.position.z,hp:t.hp+this.S.wave*(e==="boss"?10:1),max:t.hp,rise:0,hit:0,...t})}tick(e){if(this.over||this.paused||this.hold)return;let t=this.S,i=0,s=0;if(this.joy){let h=this.joy.x-this.joy.x0,d=this.joy.y-this.joy.y0,p=Math.hypot(h,d);p>8&&(i=h/Math.max(p,50),s=d/Math.max(p,50))}(this.keys.ArrowLeft||this.keys.a)&&(i-=1),(this.keys.ArrowRight||this.keys.d)&&(i+=1),(this.keys.ArrowUp||this.keys.w)&&(s-=1),(this.keys.ArrowDown||this.keys.s)&&(s+=1);let r=Math.hypot(i,s);if(r>1&&(i/=r,s/=r),r>.05){this.pos.x+=i*t.speed*e,this.pos.z+=s*t.speed*e;let h=Math.hypot(this.pos.x,this.pos.z);h>Li-.6&&(this.pos.x*=(Li-.6)/h,this.pos.z*=(Li-.6)/h),this.me.play("run")}else this.me.play(this.target?"shoot":"idle");this.me.root.position.set(this.pos.x,0,this.pos.z);{let h=this.st.cam.target,d=Math.min(1,e*4);h.x+=(this.pos.x*.8-h.x)*d,h.z+=(this.pos.z*.8+1.2-h.z)*d}this.spawnI<this.queue.length&&(this.spawnT-=e,this.spawnT<=0&&(this.spawn(this.queue[this.spawnI]),this.spawnI++,this.spawnT=Math.max(.25,1.1-t.wave*.06)));for(let h of this.zs){if(h.dying!==void 0){h.dying+=e,h.dying>1.4&&(h.t.root.position.y-=e*.8);continue}if(h.rise<1&&(h.rise=Math.min(1,h.rise+e*1.2),h.t.root.position.y=-1+h.rise,h.rise<1))continue;let d=this.call("stepToward",b=>({x:b.x,z:b.z}),{x:h.x,z:h.z},{...this.pos},h.speed,e);(!d||typeof d.x!="number"||typeof d.z!="number"||isNaN(d.x))&&this.bad("stepToward",`stepToward should give { x, z }, got ${JSON.stringify(d)}`);for(let b of this.zs)if(b!==h&&b.dying===void 0){let m=d.x-b.x,f=d.z-b.z,_=Math.hypot(m,f);_>0&&_<.7&&(d.x+=m/_*(.7-_)*.5,d.z+=f/_*(.7-_)*.5)}h.x=d.x,h.z=d.z,h.t.root.position.x=h.x,h.t.root.position.z=h.z;let p=this.call("angleTo",()=>null,{x:h.x,z:h.z},{...this.pos});if(typeof p=="number"&&!isNaN(p)&&(h.t.root.rotation.y=p),h.hit>0&&(h.hit-=e),Math.hypot(h.x-this.pos.x,h.z-this.pos.z)<(h.type==="boss"?1.4:.85)&&this.hurtT<=0&&(t.hp-=h.type==="boss"?3:1,this.hurtT=.9,me("hurt",.7),h.t.play("attack",{once:!0,then:"walk"}),this.me.play("hit",{once:!0}),t.hp<=0))return this.end(!1)}this.hurtT-=e;let a=this.zs.filter(h=>h.dying===void 0&&h.rise>=1),o=this.call("nearest",(h,d)=>d[0]||null,{...this.pos},a.map(h=>({x:h.x,z:h.z,id:this.zs.indexOf(h)}))),l=o&&typeof o.id=="number"?this.zs[o.id]:null;if(l&&!this.call("inRange",()=>!0,{...this.pos},{x:l.x,z:l.z},8)&&(l=null),this.target=l,this.cool-=e,l){let d=Math.atan2(l.x-this.pos.x,l.z-this.pos.z)-this.me.root.rotation.y;if(d=Math.atan2(Math.sin(d),Math.cos(d)),this.me.root.rotation.y+=d*Math.min(1,e*15),this.cool<=0){this.cool=Math.max(.08,t.fireDelay);let p=this.st.add("pebble",this.pos.x,this.pos.z,{y:.75,scale:.6});p.glow(16769126,1.5);let g=l.x-this.pos.x,b=l.z-this.pos.z,m=Math.hypot(g,b)||1;this.shots.push({t:p,x:this.pos.x,z:this.pos.z,vx:g/m*18,vz:b/m*18,life:.7}),me("shoot",.25)}}else r>.05&&(this.me.root.rotation.y=Math.atan2(i,s));for(let h of[...this.shots]){h.x+=h.vx*e,h.z+=h.vz*e,h.life-=e,h.t.root.position.set(h.x,.75,h.z);let d=null;for(let p of this.zs)if(p.dying===void 0&&p.rise>=1&&Math.hypot(p.x-h.x,p.z-h.z)<(p.type==="boss"?1.1:.55)){d=p;break}if(d){let p=this.call("damage",g=>g,t.power,d.armor);(typeof p!="number"||isNaN(p))&&this.bad("damage",`damage should give a number, got ${JSON.stringify(p)}`),d.hp-=p,me("hit",.4),d.hp<=0?this.kill(d):d.hit<=0&&(d.t.play("hit",{once:!0,then:"walk"}),d.hit=.4)}(d||h.life<=0)&&(this.st.remove(h.t),this.shots.splice(this.shots.indexOf(h),1))}for(let h of[...this.loot])h.t.root.rotation.y+=e*3,h.life-=e,Math.hypot(h.x-this.pos.x,h.z-this.pos.z)<.9?(h.kind==="heart"?(t.hp=Math.min(t.maxHp,t.hp+3),me("revive",.6)):(t.score+=25,me("coins",.6)),this.st.remove(h.t),this.loot.splice(this.loot.indexOf(h),1)):h.life<=0&&(this.st.remove(h.t),this.loot.splice(this.loot.indexOf(h),1));if(this.spawnI>=this.queue.length&&!this.zs.some(h=>h.dying===void 0)){for(let h of this.zs)this.st.remove(h.t);if(this.zs=[],t.wave>=10)return this.end(!0);t.wave++,t.score+=50,this.startWave()}for(let h of[...this.zs])h.dying>2.4&&(this.st.remove(h.t),this.zs.splice(this.zs.indexOf(h),1));let c=this.call("xpNeeded",()=>1/0,t.level);typeof c=="number"&&t.xp>=c&&(t.xp-=c,t.level++,this.levelUp());let u=Math.max(0,t.hp/t.maxHp*100);this.bar(`<span>\u{1F319} Wave ${t.wave}/10</span><span>\u2764\uFE0F <i class="hpb"><b style="width:${u}%"></b></i> ${Math.max(0,Math.ceil(t.hp))}</span><span>Lv ${t.level} <i class="xpb"><b style="width:${typeof c=="number"&&isFinite(c)?Math.min(100,t.xp/c*100):0}%"></b></i></span><span>\u2B50 ${t.score}</span>`+(t.wave===1&&this.spawnI<3?'<div class="gnote">Drag anywhere to move. Your blaster fires by itself.</div>':"")+this.notBuilt({angleTo:"zombies facing you",stepToward:"zombies chasing",inRange:"blaster range",nearest:"smart aim",damage:"armor",waveSize:"growing waves",spawnSpot:"grave ring",isBossWave:"boss waves",xpNeeded:"level ups",upgrade:"upgrades",drops:"loot",newRun:"restart stats"}))}kill(e){let t=this.S;if(e.dying=0,e.t.play("die",{once:!0}),t.xp+=e.xp,t.score+=e.type==="boss"?500:10,me(e.type==="boss"?"bigkill":"die",.5),this.call("drops",()=>!1,Math.random(),0)){let i=Math.random()<.4?"heart":"coin",s=this.st.add(i,e.x,e.z,{y:.4,scale:i==="coin"?1.4:1.2});s.glow(i==="coin"?16763955:16729190,.6),this.loot.push({t:s,x:e.x,z:e.z,kind:i,life:12})}}levelUp(){if(!this.fns.upgrade){me("level",.6),this.banner(`Level ${this.S.level}!`);return}this.paused=!0,me("level",.7);let t=[["power","\u{1F4A5} Power","+3 damage"],["rate","\u26A1 Fire rate","shoot 20% faster"],["speed","\u{1F45F} Speed","run faster"],["heal","\u2764\uFE0F Heal","full health"]].sort(()=>Math.random()-.5).slice(0,3);this.panel(`<h2>Level ${this.S.level}!</h2><p>Pick an upgrade</p><div class="ups">${t.map(([s,r,a])=>`<button class="btn up" data-id="${s}"><b>${r}</b><small>${a}</small></button>`).join("")}</div>`).querySelectorAll(".up").forEach(s=>s.onclick=()=>{let r=this.call("upgrade",a=>a,{...this.S},s.dataset.id);if(!r||typeof r!="object"){this.bad("upgrade",`upgrade should give back the stats object, got ${JSON.stringify(r)}`);return}this.S={...this.S,...r},this.panel(""),this.paused=!1,me("confirm",.6)})}end(e){this.over=!0,this.me.play(e?"cheer":"die",{once:!e});let t=this.S,i=Math.max(this.ctx.save.record||0,t.score);this.ctx.save.record=i,this.ctx.persist(),e&&me("holy",.8);let s=this.panel(`<h2>${e?"You survived the night!":"The horde got you"}</h2><p>${e?"All 10 waves cleared.":`You fell on wave ${t.wave}.`}</p><p>Score: <b>${t.score}</b> \xB7 Best: <b>${i}</b> \xB7 Level ${t.level}</p><button class="btn gold again">New run</button>`);s.querySelector(".again").onclick=()=>{this.panel(""),this.newGame()}}},fm={smack:Du,parade:Fu,smash:Ou,dash:Uu,shift:Bu};var zu=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function gl(n){let e=/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|\b(\d+(?:\.\d+)?)\b|\b(let|const|var|function|return|if|else|for|while|do|of|in|new|class|this|true|false|null|undefined|break|continue|try|catch|finally|throw|typeof|constructor)\b|\b(hero|console|Math|spawn|onFrame|onTap|random|sky|JSON)\b|(\w+)(?=\s*\()/g,t="",i=0,s;for(;s=e.exec(n);){t+=zu(n.slice(i,s.index));let r=zu(s[0]);t+=s[1]?`<i class="c">${r}</i>`:s[2]?`<i class="s">${r}</i>`:s[3]?`<i class="n">${r}</i>`:s[4]?`<i class="k">${r}</i>`:s[5]?`<i class="o">${r}</i>`:`<i class="f">${r}</i>`,i=s.index+s[0].length}return t+zu(n.slice(i))+`
`}var ml=class{constructor(e){e.innerHTML='<div class="ed"><div class="gut"></div><div class="edin"><pre class="hl" aria-hidden="true"></pre><div class="lineHi"></div><div class="errHi"></div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" inputmode="text"></textarea></div></div>',this.el=e.querySelector(".ed"),this.ta=e.querySelector("textarea"),this.hl=e.querySelector(".hl"),this.gut=e.querySelector(".gut"),this.lineHi=e.querySelector(".lineHi"),this.errHi=e.querySelector(".errHi"),this.history=[],this.onChange=null,this.ta.addEventListener("input",()=>{this.render(),this.clearMarks(),this.onChange&&this.onChange()}),this.ta.addEventListener("scroll",()=>this.sync()),this.ta.addEventListener("keydown",t=>this.key(t)),this.ta.addEventListener("beforeinput",()=>this.snap())}snap(){let e=this.ta.value;this.history[this.history.length-1]!==e&&(this.history.push(e),this.history.length>80&&this.history.shift())}undo(){if(!this.history.length)return;let e=this.history.pop();e===this.ta.value&&this.history.length&&(e=this.history.pop()),this.set(e,!0)}get value(){return this.ta.value}set(e,t){t||(this.history=[]),this.ta.value=e,this.render(),this.clearMarks()}render(){this.hl.innerHTML=gl(this.ta.value);let e=this.ta.value.split(`
`).length,t="";for(let i=1;i<=e;i++)t+=i+`
`;this.gut.textContent=t,this.sync()}sync(){this.hl.style.transform=`translate(${-this.ta.scrollLeft}px, ${-this.ta.scrollTop}px)`,this.gut.style.transform=`translateY(${-this.ta.scrollTop}px)`,this.lineHi.style.transform=this.errHi.style.transform=`translateY(${-this.ta.scrollTop}px)`}lh(){return parseFloat(getComputedStyle(this.ta).lineHeight)||24}showLine(e){if(!e){this.lineHi.style.display="none";return}this.lineHi.style.display="block",this.lineHi.style.top=8+(e-1)*this.lh()+"px",this.scrollTo(e)}showError(e){if(!e){this.errHi.style.display="none";return}this.errHi.style.display="block",this.errHi.style.top=8+(e-1)*this.lh()+"px",this.scrollTo(e)}scrollTo(e){let t=(e-1)*this.lh(),i=this.ta.clientHeight;(t<this.ta.scrollTop||t>this.ta.scrollTop+i-2*this.lh())&&(this.ta.scrollTop=Math.max(0,t-i/3),this.sync())}clearMarks(){this.showLine(0),this.showError(0)}insert(e){this.snap();let t=this.ta,i=t.selectionStart,s=t.selectionEnd,r=t.value,a=r.lastIndexOf(`
`,i-1)+1,o=(r.slice(a,i).match(/^\s*/)||[""])[0],l=e,c=l.includes(`
`);c&&(l=l.replace(/\n/g,`
`+o));let u=/^\s*$/.test(r.slice(a,i)),h=/;$|\}$/.test(e.trim())||c,d="";h&&!u&&(d=`
`+o);let p="";h&&r[s]!==`
`&&r.slice(s).trim()&&(p=`
`+o);let g=d+l+p;t.value=r.slice(0,i)+g+r.slice(s);let b=i+g.length-p.length,m=g.search(/\(\)(?=\s*\{)|\(\s*\)$|\(\);?$/);if(/^(if|while|else if| else if)/.test(e.trim())||/^\s*else if/.test(e)){let f=g.indexOf("()");f>=0&&(b=i+f+1)}else if(c){let f=g.indexOf(`
`+o+`  
`);f>=0&&(b=i+f+o.length+3)}else if(/\(\);?$/.test(e)&&/say|log|walk/.test(e)){let f=g.lastIndexOf("()");b=i+f+1}t.setSelectionRange(b,b),this.render(),this.clearMarks(),this.onChange&&this.onChange()}key(e){let t=this.ta,i=t.selectionStart,s=t.value;if(e.key==="Tab"){e.preventDefault(),this.insertRaw("  ");return}if(e.key==="Enter"){e.preventDefault();let r=s.lastIndexOf(`
`,i-1)+1,a=(s.slice(r,i).match(/^\s*/)||[""])[0];if(s[i-1]==="{"){if(s[t.selectionEnd]==="}"){this.insertRaw(`
`+a+`  
`+a,a.length+3);return}a+="  "}this.insertRaw(`
`+a);return}if(e.key==="}"){let r=s.lastIndexOf(`
`,i-1)+1;/^\s+$/.test(s.slice(r,i))&&s.slice(r,i).length>=2&&(e.preventDefault(),this.snap(),t.value=s.slice(0,i-2)+"}"+s.slice(t.selectionEnd),t.setSelectionRange(i-1,i-1),this.render(),this.onChange&&this.onChange())}}insertRaw(e,t){this.snap();let i=this.ta,s=i.selectionStart,r=i.selectionEnd;i.value=i.value.slice(0,s)+e+i.value.slice(r);let a=s+(t??e.length);i.setSelectionRange(a,a),this.render(),this.clearMarks(),this.onChange&&this.onChange()}nudge(){let e=this.ta;if(document.activeElement!==e)return;let t=e.selectionStart,i=e.selectionEnd,s=e.scrollTop,r=e.scrollLeft,a=e.selectionDirection;try{e.setSelectionRange(t===0?1:t-1,t===0?1:t-1),e.setSelectionRange(t,i,a)}catch{}e.scrollTop=s,e.scrollLeft=r,this.sync()}focus(){this.ta.focus()}};var pm="runecode.v1",Vu=()=>{let n=new Date;return`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`},bl=n=>{let[e,t,i]=n.split("-").map(Number);return Math.round(new Date(e,t-1,i).getTime()/864e5)},mm=["Apprentice","Rune Reader","Spell Scribe","Code Adept","Loop Weaver","Logic Mage","Function Sage","Array Warden","Object Seer","Archmage","Grand Archmage"],Ra=n=>150+(n-1)*120,vl=[{id:"hero",name:"Adventurer",cost:0},{id:"rogue",name:"Rogue",cost:60},{id:"ranger",name:"Ranger",cost:120},{id:"worker",name:"Builder",cost:180},{id:"pirate",name:"Pirate",cost:260},{id:"soldier",name:"Soldier",cost:340},{id:"king",name:"King",cost:500}],yl=[{id:"first",name:"First Spell",desc:"Finish your first lesson",test:n=>n.done>=1},{id:"ten",name:"Ten Down",desc:"Finish 10 lessons",test:n=>n.done>=10},{id:"fifty",name:"Half Century",desc:"Finish 50 lessons",test:n=>n.done>=50},{id:"perfect",name:"Flawless",desc:"Get 3 stars on a lesson",test:n=>Object.values(n.stars).some(e=>e>=3)},{id:"loops",name:"Loop Weaver",desc:"Finish the Loop Spells chapter",test:n=>n.chapters.includes("p2")},{id:"ifs",name:"Decider",desc:"Finish the Choice Spells chapter",test:n=>n.chapters.includes("p3")},{id:"funcs",name:"Spellbinder",desc:"Finish the Spellbooks chapter",test:n=>n.chapters.includes("p5")},{id:"path",name:"Pathfinder",desc:"Finish all of Hero Path",test:n=>n.chapters.includes("p7")},{id:"lab",name:"Lab Rat",desc:"Finish a Code Lab chapter",test:n=>n.chapters.some(e=>e[0]==="b")},{id:"artist",name:"World Painter",desc:"Finish a Scene Magic chapter",test:n=>n.chapters.some(e=>e[0]==="m")},{id:"duel",name:"Duelist",desc:"Win a Rune Duel",test:n=>Object.keys(n.duels).length>=1},{id:"duel5",name:"Champion",desc:"Win 5 different duels",test:n=>Object.keys(n.duels).length>=5},{id:"build",name:"Game Maker",desc:"Finish building a game",test:n=>n.builds.length>=1},{id:"build3",name:"Studio Boss",desc:"Finish building 3 games",test:n=>n.builds.length>=3},{id:"streak3",name:"On Fire",desc:"A 3 day streak",test:n=>n.best>=3},{id:"streak7",name:"Unstoppable",desc:"A 7 day streak",test:n=>n.best>=7},{id:"combo5",name:"Combo x5",desc:"Solve 5 lessons in a row on the first try",test:n=>n.bestCombo>=5},{id:"rich",name:"Gem Hoard",desc:"Hold 300 gems",test:n=>n.gems>=300}],gw=()=>({xp:0,lvl:1,gems:20,stars:{},done:0,chapters:[],duels:{},builds:[],code:{},skin:"hero",skins:["hero"],badges:[],streak:0,best:0,last:null,dayXp:0,day:Vu(),goal:300,combo:0,bestCombo:0,hints:{},sound:!0,speed:1,seenIntro:{}}),xl=class{constructor(){let e=null;try{e=JSON.parse(localStorage.getItem(pm))}catch{}this.d=Object.assign(gw(),e||{}),this.rollDay()}save(){try{localStorage.setItem(pm,JSON.stringify(this.d))}catch{}}rollDay(){let e=Vu();this.d.day!==e&&(this.d.day=e,this.d.dayXp=0),this.d.last&&bl(e)-bl(this.d.last)>1&&(this.d.streak=0)}get title(){return mm[Math.min(mm.length-1,Math.floor((this.d.lvl-1)/2))]}finish(e,t,{firstTry:i=!1,kind:s="lesson"}={}){let r=this.d;this.rollDay();let a=r.stars[e]||0,o=!a,l=Math.max(0,t-a);r.stars[e]=Math.max(a,t),o&&r.done++,r.combo=i?r.combo+1:0,r.bestCombo=Math.max(r.bestCombo,r.combo);let c=1+Math.min(r.combo,10)*.1,u=Math.round(((o?60:15)+l*20+(s==="boss"?40:0))*c),h=(o?5:0)+l*5+(i&&o?5:0),d=r.streak,p=Vu();r.last!==p&&(r.streak=r.last&&bl(p)-bl(r.last)===1?r.streak+1:1,r.last=p,r.best=Math.max(r.best,r.streak));let g=this.addXp(u);r.gems+=h,r.dayXp+=u;let b=this.checkBadges();return this.save(),{xp:u,gems:h,stars:t,prev:a,levelUps:g,combo:r.combo,comboMul:c,streak:r.streak,streakUp:r.streak>d,badges:b}}addXp(e){let t=this.d;t.xp+=e;let i=0;for(;t.xp>=Ra(t.lvl);)t.xp-=Ra(t.lvl),t.lvl++,i++,t.gems+=25;return i}chapterDone(e){return this.d.chapters.includes(e)?!1:(this.d.chapters.push(e),this.save(),!0)}checkBadges(){let e=[];for(let t of yl)!this.d.badges.includes(t.id)&&t.test(this.d)&&(this.d.badges.push(t.id),e.push(t),this.d.gems+=20);return e}spend(e){return this.d.gems<e?!1:(this.d.gems-=e,this.save(),!0)}};var oe=n=>document.querySelector(n),ee=new xl;Pu(ee.d.sound);var wm=new URLSearchParams(location.search),Pa=()=>ee.d.openAll||wm.has("all"),ft=n=>String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),qu=n=>"\u2605".repeat(n)+`<i>${"\u2605".repeat(3-n)}</i>`,Ia=[{id:"path",name:"Hero Path",desc:"The basics: commands, loops, if/else, while, functions, variables",icon:"hero",chapters:ks},{id:"lab",name:"Code Lab",desc:"Core JavaScript: values, functions, arrays, objects, map/filter",icon:"chest",chapters:Aa,needs:"p1",needsName:"First Spells"},{id:"magic",name:"Scene Magic",desc:"Code a 3D world: spawn models, use math, animate, react to taps",icon:"crystal",chapters:fl,needs:"p2",needsName:"Loop Spells"},{id:"duel",name:"Rune Duels",desc:"Quick-fire quiz battles. Answer right to strike the monster",icon:"yeti"},{id:"build",name:"Build a Classic",desc:"Make 5 complete games step by step, from a whack game to a zombie shooter",icon:"windmill",needs:"p1",needsName:"Hero Path: First Spells"}];for(let n of[ks,Aa,fl])for(let e of n)for(let t of e.lessons)t.kind=n===ks?"path":n===Aa?"lab":"magic";var ie,kt,Ze,Hu={},bw=oe("#stageHost");async function xw(){rm(),yw();try{ie=new Jo(bw)}catch{oe("#load small").textContent="This device could not start 3D graphics.";return}ie.onError=e=>console.warn(e);let n=await lp(e=>{oe("#load .bar b").style.width=Math.round(e*100)+"%"});n.length&&console.warn("missing models",n),kt=new dl(ie),kt.bubble=Sm,Ze=new ml(oe("#edHost")),Ze.onChange=()=>{U&&U.L&&(ee.d.code[U.codeKey]=Ze.value,vw())},Hu=_w(),oe("#load").classList.add("hidden"),kw(),Di(),wm.has("debug")&&(window.__rc={stage:ie,P:ee,grid:kt,editor:Ze,openLesson:_l,CATS:Ia,BUILDS:Pr,openStep:Ns,playBuild:Al,startDuel:Sl,DUELS:ss,get cur(){return U},get game(){return Lr},home:Di}),requestAnimationFrame(Mm)}var gm=0;function vw(){clearTimeout(gm),gm=setTimeout(()=>ee.save(),400)}function yw(){let n=window.visualViewport,e=()=>document.activeElement&&document.activeElement.tagName==="TEXTAREA",t=matchMedia("(pointer: coarse)").matches,i=()=>{let s=n?n.height:innerHeight;document.documentElement.style.setProperty("--vh",s+"px"),e()||document.documentElement.style.setProperty("--fullH",innerHeight+"px"),(window.scrollY||window.scrollX)&&window.scrollTo(0,0),e()&&Ze&&Ze.nudge()};n&&(n.addEventListener("resize",i),n.addEventListener("scroll",i)),addEventListener("resize",i),addEventListener("focusin",s=>{s.target.tagName==="TEXTAREA"&&t&&!document.body.classList.contains("kb")&&(document.body.classList.add("kb"),ie&&ie.resize(),Ze&&(Ze.nudge(),setTimeout(()=>Ze.nudge(),120),setTimeout(()=>Ze.nudge(),450))),setTimeout(i,60)}),addEventListener("focusout",()=>setTimeout(()=>{!e()&&document.body.classList.contains("kb")&&(document.body.classList.remove("kb"),ie&&ie.resize()),i()},80)),i()}function _w(){let n={},e=new gr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(192,192),e.outputColorSpace=Mt,e.toneMapping=da;let t=new br;t.add(new wr(16777215,5588070,1.6));let i=new Ji(16777215,2.2);i.position.set(2,4,3),t.add(i);let s=new Pt(30,1,.05,100),r=["hero","chest","crystal","yeti","windmill","slime","king","meteor","stag","zombie","imp","crab","bee","blob","dragon","skeleton","orc",...vl.map(a=>a.id)];for(let a of[...new Set(r)])try{let o=new Ar(a);o.update(.3),t.add(o.root),o.root.rotation.y=.5,o.root.updateMatrixWorld(!0);let l=new $t().setFromObject(o.root,!0),c=l.getCenter(new I),u=l.getSize(new I),h=Math.max(u.x,u.y,u.z)*2.1;s.position.set(c.x+h*.35,c.y+h*.25,c.z+h),s.lookAt(c),e.render(t,s),n[a]=e.domElement.toDataURL(),t.remove(o.root),o.dispose()}catch(o){console.warn("icon",a,o)}return e.dispose(),e.forceContextLoss&&e.forceContextLoss(),n}var os=n=>Hu[n]?`<img src="${Hu[n]}" alt="">`:"",Ps=[];function Sm(n){let e=document.createElement("div");e.className="bubble",e.textContent=n,oe("#labels").appendChild(e);let t=kt.hero&&kt.hero.root;Ps.push({el:e,obj:t,t:1.6,y:1.35}),un(n,"say")}function ww(n,e,t=1.4){let i=document.createElement("div");i.className="bubble",i.textContent=e,oe("#labels").appendChild(i),Ps.push({el:i,obj:n,t:2.5,y:t})}var bm=performance.now();function Mm(n){requestAnimationFrame(Mm);let e=(n-bm)/1e3;if(bm=n,!ie)return;let t=ie.canvas.getBoundingClientRect();for(let i of[...Ps]){if(i.t-=e,i.t<=0||!i.obj){i.el.remove(),Ps.splice(Ps.indexOf(i),1);continue}let s=new I;i.obj.getWorldPosition(s),s.y+=i.y*(i.obj.scale.y||1),s.project(ie.camera),i.el.style.left=t.left+(s.x+1)/2*t.width+"px",i.el.style.top=t.top+(1-s.y)/2*t.height+"px",i.el.style.display=s.z<1?"":"none"}}function Dr(){for(let n of Ps)n.el.remove();Ps.length=0}var Sw=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function Dn(n){n==="menu"&&Lt();let e=document.body.classList.contains("kb");document.body.className=n+(Sw?" ios":"")+(ee.d.plainCode?" plain":"")+(e&&n==="lesson"?" kb":""),ie&&ie.resize(),requestAnimationFrame(()=>ie&&ie.resize())}function jn(n,e=2200){let t=oe("#toast");t.innerHTML=n,t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),e)}function Ds(n){let e=oe("#modal");return e.innerHTML=`<div class="mbox">${n}</div>`,e.classList.add("on"),e.firstChild}function Lt(){oe("#modal").classList.remove("on"),oe("#modal").innerHTML=""}var Ni=n=>(ee.d.stars[n]||0)>0,Am=n=>n.lessons.every(e=>Ni(e.id)),Gu=n=>Pa()||!n.needs||ee.d.chapters.includes(n.needs);function Mw(n){if(n.id==="duel")return[Object.keys(ee.d.duels).length,ss.length];if(n.id==="build"){let i=0,s=0;for(let r of Pr)for(let a of r.steps)s++,Ni(a.id)&&i++;return[i,s]}let e=0,t=0;for(let i of n.chapters)for(let s of i.lessons)t++,Ni(s.id)&&e++;return[e,t]}function Xu(n,e){return Pa()?!0:Gu(n)?e===0||Am(n.chapters[e-1]):!1}function xm(n,e,t){if(Pa())return!0;if(!Xu(n,e))return!1;let i=n.chapters[e];return t===0||Ni(i.lessons[t-1].id)}var Aw=null;function Ml(){ai(),Dr(),ie.newScene(["meadow","sunset","night"][new Date().getHours()<7||new Date().getHours()>19?2:new Date().getHours()>16?1:0]),ie.input=null,ie.cam.mode="fixed",ie.ground.position.y=-.01;let n=ie.add(ee.d.skin,0,0);n.play("idle");let e=[["slime",-2.2,-1.2],["imp",2.3,-1.6],["dragon",1.4,-3.4],["deer",-3.2,-3.5]].map(([r,a,o])=>{let l=ie.add(r,a,o);return l.root.rotation.y=Math.atan2(-a,-o),r==="dragon"&&(l.root.position.y=1.2),l}),t=[0,1,2,3,4].map(r=>{let a=r/5*6.28,o=ie.add("crystal",Math.cos(a)*1.4,Math.sin(a)*1.4,{y:1.6});return o.glow(5953791,.8),o});ie.decorate(0,0,5,26,70,["tree","tree2","tree3","pine","bush","boulder","tree4","windmill","tower"],11),ie.add("arch",0,-5,{static:!0}),ie.add("statue",-4,-6,{static:!0}),ie.add("statue",4,-6,{static:!0,rot:Math.PI}),ie.frameOn(0,-1,6,{instant:!0,yaw:.2,pitch:.32,dist:9,y:1});let i=0,s=r=>{i+=r,ie.cam.yaw=.2+Math.sin(i*.12)*.5,t.forEach((a,o)=>{let l=i*.8+o/5*6.28;a.root.position.set(Math.cos(l)*1.3,1.7+Math.sin(i*2+o)*.12,Math.sin(l)*1.3),a.root.rotation.y+=r*2}),Math.random()<r*.3&&e[Math.random()*e.length|0].play("cheer",{once:!0,then:"idle"}),Math.random()<r*.25&&n.play("cheer",{once:!0,then:"idle"})};ie.updaters.add(s),Aw={hero:n}}function cs(){let n=ee.d;return`<div class="top"><div class="lvl"><div class="ring" style="--p:${Math.round(n.xp/Ra(n.lvl)*100)}"><b>${n.lvl}</b></div><div class="t"><b>${ee.title}</b><small>${n.xp} / ${Ra(n.lvl)} XP</small></div></div><span class="stat">\u{1F48E} ${n.gems}</span><span class="stat" title="Day streak">\u{1F525} ${n.streak}</span></div>`}function Di(){Dn("menu"),Ml(),U=null;let n=ee.d,e=Math.min(100,Math.round(n.dayXp/n.goal*100));oe("#screen").innerHTML=cs()+`<div class="logo">RUNECODE</div><div class="sub">Learn real JavaScript by casting spells that move a 3D world.</div>
  <div class="daily"><span>\u{1F3AF}</span><div style="flex:1"><div style="font-size:12.5px;font-weight:800;margin-bottom:4px">Daily goal: ${n.dayXp} / ${n.goal} XP ${e>=100?"\u2714":""}</div><div class="bar"><b style="width:${e}%"></b></div></div>${n.combo>1?`<span class="combo">Combo \xD7${n.combo}</span>`:""}</div>
  <div class="cats">${Ia.map(t=>{let[i,s]=Mw(t),r=Gu(t);return`<button class="cat ${r?"":"lock"}" data-cat="${t.id}">${os(t.icon)}<div style="flex:1;min-width:0"><b>${t.name}</b><small>${t.desc}</small>${r?`<div class="pbar"><i style="width:${s?i/s*100:0}%"></i></div><small style="margin:4px 0 0">${i} / ${s}</small>`:`<div class="lk">\u{1F512} Finish ${t.needsName} to open</div>`}</div></button>`}).join("")}</div>
  <div class="menuRow"><button class="btn" id="mHeroes">\u{1F9D9} Heroes</button><button class="btn" id="mBadges">\u{1F3C5} Badges</button><button class="btn" id="mSet">\u2699\uFE0F Settings</button></div>`,oe("#screen").scrollTop=0,document.querySelectorAll("[data-cat]").forEach(t=>t.onclick=()=>{me("click",.5);let i=Ia.find(s=>s.id===t.dataset.cat);if(!Gu(i))return jn(`\u{1F512} Finish <b>${i.needsName}</b> first`);Em(i)}),oe("#mHeroes").onclick=Tm,oe("#mBadges").onclick=Ew,oe("#mSet").onclick=ka}function Em(n){if(n.id==="duel")return wl();if(n.id==="build")return Ku();Dn("menu"),oe("#screen").innerHTML=cs()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${os(n.icon).replace("<img",'<img style="width:44px;height:44px"')}${n.name}</h2>`+n.chapters.map((t,i)=>{let s=Xu(n,i),r=t.lessons.filter(a=>Ni(a.id)).length;return`<div class="chap ${s?"":"lock"}"><h3>${i+1}. ${t.title} <small>${r}/${t.lessons.length} \xB7 ${t.blurb}</small></h3><div class="nodes">${t.lessons.map((a,o)=>{let l=xm(n,i,o),c=ee.d.stars[a.id]||0;return`<button class="node ${c?"done":""} ${l&&!c?"next":""} ${l?"":"lock"} ${a.boss?"boss":""}" data-l="${i},${o}"><span class="c">${c?"\u2713":l?a.boss?"\u2694":o+1:"\u{1F512}"}</span><span class="stars">${c?qu(c):""}</span><small>${a.title}</small></button>`}).join("")}</div></div>`}).join(""),oe("#back").onclick=()=>{me("click",.4),Di()},document.querySelectorAll("[data-l]").forEach(t=>t.onclick=()=>{let[i,s]=t.dataset.l.split(",").map(Number);if(!xm(n,i,s))return jn("\u{1F512} Finish the lesson before it first");me("confirm",.5),_l(n,i,s)});let e=oe(".node.next");e&&setTimeout(()=>e.scrollIntoView({block:"center",behavior:"smooth"}),50)}function Tm(){Dn("menu"),oe("#screen").innerHTML=cs()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>Heroes</h2><p class="sub">Spend gems to unlock heroes. Your hero walks the boards and stars on the home screen.</p><div class="grid2">${vl.map(n=>{let e=ee.d.skins.includes(n.id);return`<button class="card ${ee.d.skin===n.id?"on":""} ${e?"":"lock"}" data-s="${n.id}">${os(n.id)}<b>${n.name}</b><small>${ee.d.skin===n.id?"Chosen":e?"Tap to choose":"\u{1F48E} "+n.cost}</small></button>`}).join("")}</div>`,oe("#back").onclick=Di,document.querySelectorAll("[data-s]").forEach(n=>n.onclick=()=>{let e=vl.find(t=>t.id===n.dataset.s);if(!ee.d.skins.includes(e.id)){if(!ee.spend(e.cost))return jn(`You need \u{1F48E} ${e.cost}. Earn gems by finishing lessons.`);ee.d.skins.push(e.id),me("coins",.7),jn(`Unlocked ${e.name}!`)}ee.d.skin=e.id,ee.save(),Ml(),Tm()})}function Ew(){Dn("menu"),oe("#screen").innerHTML=cs()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>Badges ${ee.d.badges.length}/${yl.length}</h2><div class="grid2">${yl.map(n=>`<div class="card badge ${ee.d.badges.includes(n.id)?"got":""}"><span class="medal">${ee.d.badges.includes(n.id)?"\u{1F3C5}":"\u{1F512}"}</span><b>${n.name}</b><small>${n.desc}</small></div>`).join("")}</div><p class="sub" style="margin-top:14px">Best streak: ${ee.d.best} days \xB7 Best combo: \xD7${ee.d.bestCombo} \xB7 Lessons done: ${ee.d.done}</p>`,oe("#back").onclick=Di}function ka(){Dn("menu");let n=ee.d;oe("#screen").innerHTML=cs()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>Settings</h2><div class="chap"><div class="mrow" style="justify-content:flex-start;flex-direction:column;align-items:stretch;gap:10px">
  <button class="btn" id="sSound">Sound: ${n.sound?"On":"Off"}</button>
  <button class="btn" id="sGoal">Daily goal: ${n.goal} XP</button>
  <button class="btn" id="sOpen">Open every lesson: ${n.openAll?"On":"Off"}</button>
  <button class="btn" id="sPlain">Code colours: ${n.plainCode?"Off (plain text)":"On"}</button>
  <button class="btn ghost" id="sReset" style="border-color:#7a3040;color:#ffb0b0">Reset all progress</button></div>
  <p class="sub" style="margin-top:12px;text-align:left">Models: Quaternius and Kenney (CC0). Sounds: CC0 packs. The language you learn here is real JavaScript, the language of the web.</p></div>`,oe("#back").onclick=Di,oe("#sSound").onclick=()=>{n.sound=!n.sound,Pu(n.sound),ee.save(),ka()},oe("#sGoal").onclick=()=>{let e=[150,300,500,800];n.goal=e[(e.indexOf(n.goal)+1)%e.length],ee.save(),ka()},oe("#sOpen").onclick=()=>{n.openAll=!n.openAll,ee.save(),ka()},oe("#sPlain").onclick=()=>{n.plainCode=!n.plainCode,ee.save(),ka()},oe("#sReset").onclick=()=>{let e=Ds('<h2>Reset everything?</h2><p>This clears your XP, gems, stars, heroes and saved code on this device.</p><div class="mrow"><button class="btn" id="no">Keep it</button><button class="btn" id="yes" style="background:#7a2030">Reset</button></div>');e.querySelector("#no").onclick=Lt,e.querySelector("#yes").onclick=()=>{localStorage.removeItem("runecode.v1"),location.reload()}}}var U=null,Tw=["{","}","(",")",";",'"',"=","+","-","<",">","!","[","]",".",",","&&","||","===","=>","\u21E5"];function _l(n,e,t){let i=n.chapters[e].lessons[t];Lt(),Dr(),ai(),Nr(!1),U={c:n,ci:e,li:t,L:i,kind:i.kind,runs:0,fails:0,hints:ee.d.hints[i.id]||0,attempt:0,codeKey:i.id},Cm(i.title,i.goal,ee.d.code[i.id]??i.starter,i.chips,i.concept),U.kind==="path"?ju():U.kind==="lab"?Pm(i.tests.length):U.kind==="magic"&&Lm()}function Cm(n,e,t,i,s){Dn("lesson"),oe("#vTitle").textContent=n,oe("#goalBar .gt").innerHTML=`<b>Goal:</b> ${e}`,Ze.set(t||""),Cw(i),oe("#console").innerHTML='<span class="dim">Press \u25B6 Run to cast your code.</span>',oe("#vSpeed").textContent=(ee.d.speed||1)+"\xD7",oe("#playBtn").classList.toggle("hidden",!U.build),$n(!1),oe("#boardTag").classList.remove("on"),oe("#coord").style.display="none",oe("#hintBtn").classList.remove("pulse"),s&&(!ee.d.seenIntro[U.codeKey]||!s.text)&&s.text&&Rm(s)}function Cw(n){let e=(n&&n.length?n:U.kind==="magic"?['spawn("tree", 0, 0);',`for (let i = 0; i < 5; i++) {
  
}`,`onFrame((dt, time) => {
  
});`,"random(-5, 5)","Math.cos()","Math.sin()","console.log();"]:["console.log();",`function name() {
  
}`,"return ",`if () {
  
}`,` else {
  
}`,`for (let i = 0; i < 3; i++) {
  
}`,"let ","const "]).map(t=>`<button class="chip" data-t="${ft(t)}">${ft(t.split(`
`)[0].replace(/\s+$/,"")+(t.includes(`
`)?" \u2026 }":""))}</button>`).join("");oe("#chips").innerHTML=e+Tw.map(t=>`<button class="chip sym" data-t="${ft(t)}">${ft(t)}</button>`).join(""),oe("#chips").querySelectorAll(".chip").forEach(t=>{t.onpointerdown=i=>i.preventDefault(),t.onclick=()=>{let i=t.dataset.t;me("click",.25),i==="\u21E5"?Ze.insertRaw("  "):t.classList.contains("sym")?Ze.insertRaw(i):Ze.insert(i)}})}function Rm(n){ee.d.seenIntro[U.codeKey]=1,ee.save();let e=Ds(`<div class="kicker">${U.L&&U.L.boss?"Trial":"New spell"}</div><h2>${n.title}</h2><p>${n.text}</p>${n.example?`<pre>${gl(n.example)}</pre>`:""}<div class="mrow"><button class="btn gold" id="go">Let's go!</button></div>`);e.querySelector("#go").onclick=()=>{me("confirm",.5),Lt()}}function un(n,e=""){let t=oe("#console");t.querySelector(".dim")&&t.children.length===1&&(t.innerHTML="");let i=document.createElement("div");i.className=e,i.innerHTML=n,t.appendChild(i),t.scrollTop=1e6}function Rw(){oe("#console").innerHTML=""}function kw(){oe("#runBtn").onclick=()=>{if(U){if($u)return Nr(!0);me("spell",.4),Ze.ta.blur(),Pw()}},oe("#hintBtn").onclick=()=>U&&Im(),oe("#undoBtn").onclick=()=>Ze.undo(),oe("#resetBtn").onclick=()=>{if(!U)return;Nr(!1);let e=Ds('<h2>Start this code over?</h2><p>Your code goes back to how the lesson started.</p><div class="mrow"><button class="btn" id="no">Cancel</button><button class="btn gold" id="yes">Start over</button></div>');e.querySelector("#no").onclick=Lt,e.querySelector("#yes").onclick=()=>{Lt(),Ze.set(U.build?Ju(U.B,U.si,!0):U.L.starter||""),ee.d.code[U.codeKey]=Ze.value,ee.save(),U.kind==="path"&&ju(),U.kind==="magic"&&Lm()}},oe("#infoBtn").onclick=()=>U&&U.L&&U.L.concept&&Rm(U.L.concept),oe("#playBtn").onclick=()=>U&&U.build&&Al(),oe("#vBack").onclick=()=>{me("click",.4),km()},oe("#vSpeed").onclick=()=>{let e=[1,2,4];ee.d.speed=e[(e.indexOf(ee.d.speed||1)+1)%e.length],oe("#vSpeed").textContent=ee.d.speed+"\xD7",kt.speed=ee.d.speed,ee.save()},oe("#vCam").onclick=()=>{U&&U.kind==="path"&&kt.m?ie.frameOn(kt.cx,kt.cz,Math.max(kt.m.w,kt.m.h)*hn,{yaw:.35,pitch:.95}):U&&U.kind==="magic"&&ie.frameOn(0,0,18,{yaw:.5,pitch:.85})},oe("#vZin").onclick=()=>ie.zoom(.85),oe("#vZout").onclick=()=>ie.zoom(1.18);let n=null;ie.canvas.addEventListener("pointerdown",e=>{n={x:e.clientX,y:e.clientY,t:performance.now()}}),ie.canvas.addEventListener("pointerup",e=>{if(!(!n||!U||U.kind!=="magic")){if(Math.hypot(e.clientX-n.x,e.clientY-n.y)<8&&performance.now()-n.t<400){let t=ie.toWorld(e.clientX,e.clientY);if(t){let i=Math.round(t.x*10)/10,s=Math.round(t.z*10)/10,r=oe("#coord");r.style.display="block",r.textContent=`x: ${i}  z: ${s}`,U.world&&!U.world.error&&(U.world.tap(i,s),U.world.error&&rs(U.world.error))}}n=null}})}function km(){if(Nr(!1),document.body.classList.contains("game")){ai(),U&&U.build?(Dn("lesson"),Ns(U.B,U.si,!0)):Ku();return}if(U&&U.duel)return Wu(),wl();if(U&&U.build)return ai(),Fm(U.B);if(U&&U.c){let n=U.c;return ai(),Em(n)}Di()}function Im(){let n=U.L,e=U.hints,t=(n.hints||[]).filter(Boolean),i=e===0?0:e===1?5:10,s=U.fails>=3,r=t.slice(0,e).map((l,c)=>`<div class="hint"><b>Hint ${c+1}:</b> ${ft(l)}</div>`).join(""),a=e<t.length,o=Ds(`<h2>\u{1F4A1} Hints</h2>${r||"<p>Stuck? A hint costs a little and makes this lesson a 2-star max.</p>"}<div class="mrow">${a?`<button class="btn gold" id="next">Show hint ${e+1}${i?` \xB7 \u{1F48E} ${i}`:" (free)"}</button>`:""}<button class="btn" id="sol">Show a solution${s?" (free)":" \xB7 \u{1F48E} 15"}</button><button class="btn ghost" id="close">Close</button></div>`);o.querySelector("#close").onclick=Lt,a&&(o.querySelector("#next").onclick=()=>{if(!U)return Lt();if(i&&!ee.spend(i))return jn(`You need \u{1F48E} ${i}`);U.hints++,ee.d.hints[n.id]=U.hints,ee.save(),me("click",.5),Im()}),o.querySelector("#sol").onclick=()=>{if(!U)return Lt();if(!s&&!ee.spend(15))return jn("You need \u{1F48E} 15");U.hints=Math.max(U.hints,3),ee.d.hints[n.id]=U.hints,ee.save(),Ze.set(U.build?Bw():n.solution),ee.d.code[U.codeKey]=Ze.value,Lt(),jn("Here is one way to do it. Read it, then press Run!")}}function rs(n,e){un(`\u26A0\uFE0F ${ft(n.message)}${n.line?` <span class="dim">(line ${n.line})</span>`:""}`,"err"),n.line&&Ze.showError(n.line),me("impact",.4)}function Ls(){U.fails++,U.firstTry=!1,U.fails>=2&&oe("#hintBtn").classList.add("pulse"),$n(!1)}function Iw(n={}){let e=1,t=U.L;return U.kind==="path"?(!t.par||cl(Ze.value)<=t.par+1)&&e++:U.runs<=3&&e++,U.hints===0&&e++,Math.min(3,e)}function ju(n){let e=U.L,t=n||(e.maps?e.maps(U.attempt)[0]:e.map);kt.build(t,{theme:U.c.chapters[U.ci].theme,rules:e.rules,skin:ee.d.skin,keepCam:!!n}),kt.speed=ee.d.speed||1,kt.bubble=Sm;let i=oe("#boardTag");e.maps&&(i.textContent="Random boards: your code is tested on 3",i.classList.add("on"))}var ls=0,$u=!1;function $n(n){$u=n;let e=oe("#runBtn");e.disabled=!1,e.innerHTML=n?"\u25A0 Stop":"\u25B6 Run",e.classList.toggle("gold",!n),e.classList.toggle("stop",n)}function Nr(n){ls++;let e=$u;$n(!1),kt&&(kt.queue=[],kt.cur=null,kt.onDone=null,kt.hero&&kt.hero.play("idle")),U&&U.world&&(U.world.stopped=!0),Ze&&Ze.showLine(0),n&&e&&(un("\u23F9 Stopped. Change your code and press Run when you are ready.","dim"),me("click",.5))}function Pw(){Nr(!1);let n=ls;if(U.token=n,U.runs++,Ze.clearMarks(),Rw(),Dr(),U.kind==="path")return Lw();if(U.kind==="lab"||U.build)return Dw();if(U.kind==="magic")return Ow()}function Lw(){let n=U.L,e=n.maps?{...n,maps:()=>n.maps(U.attempt)}:n,t=nm(e,Ze.value);U.attempt++;let i=t.show;if(i.result&&i.result.kind==="syntax")return rs({message:i.result.msg,line:i.result.line}),Ls();$n(!0);let s=ls;if(ju(i.rows),kt.speed=ee.d.speed||1,n.maps){let r=t.sims.indexOf(i);oe("#boardTag").textContent=t.ok?`Board 1 of ${t.total}: your code passed all ${t.total}`:`Board ${r+1} of ${t.total}`}kt.play(i.log,r=>Ze.showLine(r),()=>{if(s!==ls)return;if(Ze.showLine(0),$n(!1),t.ok){Yu();return}let r=i.result||{msg:"Something went wrong."};if(t.soft){un(`\u{1F31F} ${ft(t.soft)}`,"ok"),me("bell",.4),Ls();return}un(`\u274C ${ft(r.msg)}`,"bad"),r.line&&Ze.showError(r.line),n.maps&&t.passed&&un(`<span class="dim">Passed ${t.passed} of ${t.total} boards.</span>`),me("lose",.35),Ls()})}var as=null;function Pm(n){ie.newScene("dungeon"),ie.input=null,ie.cam.mode="orbit",ie.ground.position.y=-.01,ie.cam.minD=4,ie.cam.maxD=24;for(let l=-4;l<=4;l++)for(let c=-3;c<=2;c++)ie.add("floor",l,c,{static:!0,rot:(l+c&1)*Math.PI/2});for(let l=-4;l<=4;l+=2)ie.add("column",l,-3.6,{static:!0,scale:.8});ie.add("torch",-4.5,-1,{static:!0}),ie.add("torch",4.5,-1,{static:!0});let e=ie.add(ee.d.skin,0,1.6);e.root.rotation.y=Math.PI;let t=ie.add("chest",0,-2.4,{scale:1.6}),i=null;t.root.traverse(l=>{/Top/i.test(l.name)&&(i=l)});let s=[],r=Math.min(7,n*1.3);for(let l=0;l<n;l++){let c=n===1?0:-r/2+l*(r/(n-1));ie.add("pedestal",c,-.6,{static:!0});let u=ie.add("crystal",c,-.6,{y:.62});u.glow(5921418,.2),s.push(u)}ie.frameOn(0,-.5,9,{instant:!0,yaw:0,pitch:.75,dist:9});let a=0,o=l=>{a+=l,s.forEach((c,u)=>{c.root.rotation.y+=l*(c.lit?3:.5),c.root.position.y=.62+(c.lit?Math.sin(a*3+u)*.06:0)}),as&&as.open&&i&&(i.rotation.x=Math.max(i.rotation.x-l*3,-1.9))};ie.updaters.add(o),as={hero:e,chest:t,lid:i,crystals:s,open:!1}}function Nw(n,e){let{crystals:t,hero:i}=as,s=0;t.forEach(o=>{o.lit=!1,o.root.traverse(l=>{l.isMesh&&(l.material.emissive.set(5921418),l.material.emissiveIntensity=.2)})});let r=ls,a=()=>{if(!U||!as||as.crystals!==t||r!==ls)return;if(s>=n.length)return e();let o=n[s],l=t[s];l&&(l.lit=o.ok,l.root.traverse(c=>{c.isMesh&&(c.material.emissive.set(o.ok?4915104:16726586),c.material.emissiveIntensity=o.ok?1.1:.8)})),me(o.ok?"coin":"impact",.45,1+s*.06),o.ok||i.play("hit",{once:!0,then:"idle"}),s++,setTimeout(a,280/Math.max(1,(ee.d.speed||1)*.7))};a()}function Dw(){let n=U.build?U.step:U.L,e=lm(n,Ze.value);if(e.error){rs(e.error);for(let t of e.out||[])un(ft(typeof t=="string"?t:JSON.stringify(t)));return Ls()}for(let t of e.out)un(ft(typeof t=="string"?t:JSON.stringify(t)),"say");$n(!0),Nw(e.results,()=>{$n(!1);for(let t of e.results)un(`${t.ok?"\u2705":"\u274C"} ${ft(t.label)}${t.ok?"":` <span class="dim">\u2192 got ${ft(String(t.got))}</span>`}`,t.ok?"ok":"bad");if(e.ok){as.open=!0,as.hero.play("cheer"),me("holy",.6),setTimeout(()=>Yu(),700);return}e.soft&&un(`\u{1F31F} ${ft(e.soft)}`,"ok"),me("lose",.3),Ls()})}function Lm(){ie.newScene("meadow"),ie.input=null,ie.cam.mode="orbit",ie.ground.position.y=-.01,ie.cam.minD=5,ie.cam.maxD=45,ie.decorate(0,0,16,40,60,["tree","tree2","pine","bush","boulder","tree4"],5),ie.add("pedestal",0,0,{static:!0,scale:.4}),ie.frameOn(0,0,18,{instant:!0,yaw:.5,pitch:.85}),U.world=null,U.models=new Map,U.magicTick&&ie.updaters.delete(U.magicTick),U.magicTick=n=>{let e=U&&U.world;e&&(!e.error&&!e.stopped&&(e.step(n),e.error&&(rs(e.error),$n(!1))),Fw(e))},ie.updaters.add(U.magicTick)}function Fw(n){n.skyName&&n._sky!==n.skyName&&(n._sky=n.skyName,ie.setSky(n.skyName)||un(`\u26A0\uFE0F sky("${ft(n.skyName)}") isn't a sky I know. Try meadow, sunset, night, snow or desert.`,"err"));for(let e of n.things){let t=U.models.get(e);if(e.gone){t&&(ie.remove(t),U.models.delete(e));continue}t||(t=ie.add(xa(e.kind),e.x,e.z),(e.kind==="crystal"||e.kind==="gem")&&t.glow(5953791,.6),U.models.set(e,t),t.lastAnim=null),t.root.position.set(+e.x||0,+e.y||0,+e.z||0),t.root.rotation.y=(+e.turn||0)*Math.PI/180;let i=Math.max(.05,Math.min(20,+e.size||1));t.root.scale.setScalar(i),t.lastAnim!==e.anim&&(t.lastAnim=e.anim,t.play(e.anim)),e.speech&&e.speechT>2.4&&e._said!==e.speechT&&(e._said=e.speechT,ww(t.root,e.speech,t.h*1.1+.2))}}function Ow(){let n=U.L,e=cm(n,Ze.value);for(let s of U.models.values())ie.remove(s);U.models.clear(),ie.setSky("meadow");let t=new Ea().run(Ze.value);if(U.world=t,t.error||e.error)return rs(t.error||e.error),Ls();for(let s of t.out)un(ft(s),"say");$n(!0);let i=ls;setTimeout(()=>{if(!(!U||U.world!==t||i!==ls)){t.frameFns.length||$n(!1);for(let s of t.out.slice(0));for(let s of e.results)un(`${s.ok?"\u2705":"\u274C"} ${ft(s.label)}`,s.ok?"ok":"bad");if(e.ok){me("holy",.5),Yu();return}e.soft&&un(`\u{1F31F} ${ft(e.soft)}`,"ok"),me("lose",.3),Ls(),t.frameFns.length&&!t.error&&!t.stopped&&$n(!0)}},Math.min(3500,n.simSecs?Math.min(n.simSecs,3)*1e3:900))}function Yu(){let n=Iw(),e=U.fails===0,t=U.build?U.step.id:U.L.id,i=ee.finish(t,n,{firstTry:e,kind:U.L&&U.L.boss?"boss":"lesson"}),s="";if(U.c){let u=U.c.chapters[U.ci];Am(u)&&ee.chapterDone(u.id)&&(s=`<div class="lvup">\u{1F3C6} Chapter complete: ${ft(u.title)}!</div>`,ee.checkBadges(),ee.save())}U.build&&U.si===U.B.steps.length-1&&!ee.d.builds.includes(U.B.id)&&(ee.d.builds.push(U.B.id),ee.checkBadges(),ee.save(),s=`<div class="lvup">\u{1F3AE} You built ${ft(U.B.title)}!</div>`),me(i.levelUps?"level":"cheer",.6);let r=!!vm(),a=Ds(`<div class="kicker">${U.L&&U.L.boss?"Trial cleared":"Spell cast!"}</div><h2>${ft(U.build?U.step.title:U.L.title)}</h2>
    <div class="bigstars">${[0,1,2].map(u=>`<i class="${u<n?"on":""}" style="animation-delay:${.15+u*.2}s">\u2605</i>`).join("")}</div>
    <p style="text-align:center;font-size:13px;color:var(--dim);margin:0">\u2605 solved \xB7 \u2605 ${U.kind==="path"&&U.L.par?`${U.L.par} lines or fewer`:"3 runs or fewer"} \xB7 \u2605 no hints</p>
    <div class="gains"><span>+${i.xp} XP</span>${i.gems?`<span>+${i.gems} \u{1F48E}</span>`:""}${i.combo>1?`<span class="combo">Combo \xD7${i.combo}</span>`:""}${i.streakUp?`<span>\u{1F525} ${i.streak} day streak</span>`:""}</div>
    ${i.levelUps?`<div class="lvup">\u2B06\uFE0F Level ${ee.d.lvl}! You are now a ${ee.title}. +25 \u{1F48E}</div>`:""}${s}
    ${i.badges.map(u=>`<div class="lvup" style="color:var(--gold)">\u{1F3C5} New badge: ${ft(u.name)}</div>`).join("")}
    <div class="mrow"><button class="btn" id="again">Replay</button>${U.build?'<button class="btn mint" id="play">\u{1F3AE} Play game</button>':""}${r?'<button class="btn gold" id="next">Next \u203A</button>':'<button class="btn gold" id="map">Map</button>'}</div>`);a.querySelector("#again").onclick=()=>{Lt(),U.runs=0,U.fails=0};let o=a.querySelector("#next");o&&(o.onclick=()=>{Lt(),vm()()});let l=a.querySelector("#map");l&&(l.onclick=()=>{Lt(),km()});let c=a.querySelector("#play");c&&(c.onclick=()=>{Lt(),Al()})}function vm(){if(U.build){let s=U.B,r=U.si+1;return r<s.steps.length?()=>Ns(s,r):null}let{c:n,ci:e,li:t}=U,i=n.chapters[e];return t+1<i.lessons.length?()=>_l(n,e,t+1):e+1<n.chapters.length&&Xu(n,e+1)?()=>_l(n,e+1,0):null}function wl(){Dn("menu"),ai(),Ml();let n=Ia[3],e=t=>Pa()||!t.after||ee.d.chapters.includes(t.after)||ee.d.duels[t.after]||t.after==="p2"&&ee.d.chapters.includes("p2");oe("#screen").innerHTML=cs()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${os(n.icon).replace("<img",'<img style="width:44px;height:44px"')}Rune Duels</h2><p class="sub">Answer right to strike. Wrong answers or running out of time let the monster hit back. You have 3 hearts.</p><div class="grid2">${ss.map(t=>{let i=e(t),s=ee.d.duels[t.id];return`<button class="card ${i?"":"lock"}" data-d="${t.id}">${os(t.foe)}<b>${t.title}</b><small>${t.topic}</small><span class="stars">${s?qu(s):""}</span><small>${i?s?"Won \xB7 fight again":"Fight!":"\u{1F512} "+ym(t.after)}</small></button>`}).join("")}</div>`,oe("#back").onclick=Di,document.querySelectorAll("[data-d]").forEach(t=>t.onclick=()=>{let i=ss.find(s=>s.id===t.dataset.d);if(!e(i))return jn("\u{1F512} Learn that topic first: "+ym(i.after));me("confirm",.5),Sl(i)})}function ym(n){for(let t of[ks,Aa])for(let i of t)if(i.id===n)return"finish "+i.title;let e=ss.find(t=>t.id===n);return e?"beat "+e.title:""}var Jt=null;function Sl(n){Lt(),Dr(),U={duel:!0,D:n},Dn("duel"),oe("#vTitle").textContent=n.title,ie.newScene("dungeon"),ie.input=null,ie.cam.mode="orbit",ie.ground.position.y=-.01;for(let r=-3;r<=3;r++)for(let a=-3;a<=3;a++)ie.add("floor",r,a,{static:!0,rot:(r+a&1)*Math.PI/2});for(let[r,a]of[[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]])ie.add("column",r,a,{static:!0}),ie.add("torch",r*.9,a*.9,{static:!0});ie.decorate(0,0,7,22,26,["boulder","spire","ore"],9);let e=ie.add(ee.d.skin,0,1.8);e.root.rotation.y=Math.PI;let t=ie.add(n.foe,0,-1.6,{scale:n.boss?1.5:1.6});(n.foe==="dragon"||n.foe==="bee")&&(t.root.position.y=.5),ie.frameOn(0,0,6,{instant:!0,yaw:.9,pitch:.4,dist:8,y:.8});let i=n.qs.slice().sort(()=>Math.random()-.5),s=n.hp||6;Jt={D:n,hero:e,foe:t,pool:i,i:0,hp:s,max:s,hearts:3,combo:0,t:0,limit:25,locked:!1,wrongs:0},U.duelTick&&ie.updaters.delete(U.duelTick),U.duelTick=r=>Uw(r),ie.updaters.add(U.duelTick),Nm()}function Wu(){U&&U.duelTick&&ie.updaters.delete(U.duelTick),Jt=null}function Uw(n){if(!Jt||Jt.locked||oe("#modal").classList.contains("on"))return;Jt.t+=n;let e=oe("#duelPanel .timer b");e&&(e.style.width=Math.max(0,100-Jt.t/Jt.limit*100)+"%"),Jt.t>=Jt.limit&&Dm(-1)}function Nm(){let n=Jt;if(!n)return;n.i>=n.pool.length&&(n.pool=n.pool.concat(n.D.qs.slice().sort(()=>Math.random()-.5)));let e=n.pool[n.i];n.cur=e,n.t=0,n.locked=!1;let t=e.opts.map((i,s)=>s).sort(()=>Math.random()-.5);n.order=t,oe("#duelPanel").innerHTML=`<div class="dtop"><span class="hearts">${"\u2665".repeat(n.hearts)}<span style="color:#3a2f63">${"\u2665".repeat(3-n.hearts)}</span></span><div class="foeHp"><b style="width:${n.hp/n.max*100}%"></b></div><span>${n.combo>1?`<span class="combo">\xD7${n.combo}</span>`:""}</span></div><div class="timer"><b style="width:100%"></b></div>
  <div class="qcard"><div class="q">${ft(e.q)}</div>${e.code?`<pre>${gl(e.code)}</pre>`:""}</div><div class="opts">${t.map(i=>`<button class="opt" data-i="${i}">${ft(e.opts[i])}</button>`).join("")}</div><div id="why" style="min-height:20px;font-size:13.5px;color:var(--dim)"></div>`,document.querySelectorAll(".opt").forEach(i=>i.onclick=()=>Dm(+i.dataset.i))}function Dm(n){let e=Jt;if(!e||e.locked)return;e.locked=!0;let t=e.cur,i=n===t.a;document.querySelectorAll(".opt").forEach(s=>{let r=+s.dataset.i;r===t.a?s.classList.add("right"):r===n&&s.classList.add("wrong"),s.disabled=!0}),oe("#why").innerHTML=(i?"\u2705 ":n<0?"\u231B Too slow! ":"\u274C ")+ft(t.why),i?(e.combo++,e.hp-=e.combo>=3?2:1,e.hero.play("attack",{once:!0,then:"idle"}),me("swing",.6),setTimeout(()=>{Jt&&(e.foe.play("hit",{once:!0,then:"idle"}),me("hit",.7))},350),e.combo>=3&&jn(`Combo \xD7${e.combo}: double damage!`,1200)):(e.combo=0,e.hearts--,e.wrongs++,e.foe.play("attack",{once:!0,then:"idle"}),me("swing",.5),setTimeout(()=>{Jt&&(e.hero.play("hit",{once:!0,then:"idle"}),me("hurt",.7))},350)),e.i++,setTimeout(()=>{if(!(!Jt||Jt!==e)){if(e.hp<=0)return _m(!0);if(e.hearts<=0)return _m(!1);Nm()}},i?1300:2600)}function _m(n){let e=Jt;if(e.locked=!0,n){e.foe.play("die",{once:!0}),e.hero.play("cheer"),me("bigkill",.6);let t=e.hearts,i=ee.d.duels[e.D.id]||0;ee.d.duels[e.D.id]=Math.max(i,t);let s=ee.finish(e.D.id,t,{firstTry:e.wrongs===0,kind:e.D.boss?"boss":"lesson"}),r=Ds(`<div class="kicker">Victory</div><h2>${ft(e.D.title)} defeated!</h2><div class="bigstars">${[0,1,2].map(a=>`<i class="${a<t?"on":""}" style="animation-delay:${.15+a*.2}s">\u2605</i>`).join("")}</div><p style="text-align:center;font-size:13px;color:var(--dim);margin:0">One star for each heart left</p><div class="gains"><span>+${s.xp} XP</span>${s.gems?`<span>+${s.gems} \u{1F48E}</span>`:""}${s.streakUp?`<span>\u{1F525} ${s.streak}</span>`:""}</div>${s.levelUps?`<div class="lvup">\u2B06\uFE0F Level ${ee.d.lvl}!</div>`:""}${s.badges.map(a=>`<div class="lvup" style="color:var(--gold)">\u{1F3C5} ${ft(a.name)}</div>`).join("")}<div class="mrow"><button class="btn" id="again">Fight again</button><button class="btn gold" id="list">Duels</button></div>`);r.querySelector("#again").onclick=()=>{Lt(),Sl(e.D)},r.querySelector("#list").onclick=()=>{Lt(),Wu(),wl()}}else{e.hero.play("die",{once:!0}),me("lose",.6);let t=Ds(`<h2>Defeated\u2026</h2><p>The ${ft(e.D.title)} wins this time. Each wrong answer showed why; read them, then try again. Leaving a duel never costs you anything.</p><div class="mrow"><button class="btn gold" id="again">Try again</button><button class="btn" id="list">Duels</button></div>`);t.querySelector("#again").onclick=()=>{Lt(),Sl(e.D)},t.querySelector("#list").onclick=()=>{Lt(),Wu(),wl()}}}function Ku(){Dn("menu"),ai(),Ml();let n=Ia[4];oe("#screen").innerHTML=cs()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${os(n.icon).replace("<img",'<img style="width:44px;height:44px"')}Build a Classic</h2><p class="sub">Each game is built one function at a time. Play it after every step and watch it come alive. These are original games in famous genres.</p><div class="grid2">${Pr.map(e=>{let t=e.steps.filter(i=>Ni(i.id)).length;return`<button class="card" data-b="${e.id}">${os(e.icon)}<b>${e.title}</b><small>${e.genre} \xB7 ${t}/${e.steps.length} steps</small><small>${ee.d.builds.includes(e.id)?"\u2705 Built!":""}</small></button>`}).join("")}</div>`,oe("#back").onclick=Di,document.querySelectorAll("[data-b]").forEach(e=>e.onclick=()=>{me("confirm",.5),Fm(Pr.find(t=>t.id===e.dataset.b))})}function Fm(n){Dn("menu"),ai(),U=null;let e="",t=i=>Pa()||i===0||Ni(n.steps[i-1].id);oe("#screen").innerHTML=cs()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${os(n.icon).replace("<img",'<img style="width:44px;height:44px"')}${n.title}</h2><p class="sub">${ft(n.blurb)}</p><div class="menuRow" style="margin:0 auto 12px"><button class="btn mint" id="playNow">\u{1F3AE} Play what you've built</button></div><div class="chap"><div class="nodes">${n.steps.map((i,s)=>{let r=t(s),a=ee.d.stars[i.id]||0;return(i.section&&i.section!==e?(e=i.section,`<div style="flex-basis:100%;font-weight:900;color:var(--gold);margin-top:6px">${ft(i.section)}</div>`):"")+`<button class="node ${a?"done":""} ${r&&!a?"next":""} ${r?"":"lock"}" data-i="${s}"><span class="c">${a?"\u2713":r?s+1:"\u{1F512}"}</span><span class="stars">${a?qu(a):""}</span><small>${ft(i.title)}</small></button>`}).join("")}</div></div>`,oe("#back").onclick=Ku,oe("#playNow").onclick=()=>{U={build:!0,B:n,si:Math.max(0,n.steps.findIndex(i=>!Ni(i.id)))},U.si<0&&(U.si=n.steps.length-1),U.fromMenu=!0,Al()},document.querySelectorAll("[data-i]").forEach(i=>i.onclick=()=>{let s=+i.dataset.i;if(!t(s))return jn("\u{1F512} Finish the step before it first");me("confirm",.5),Ns(n,s)})}function Ju(n,e,t){let i="build:"+n.id,s=n.steps[e],r=ee.d.code[i],a=()=>n.steps.slice(0,e).map(l=>l.solution).join(`

`)+(e?`

`:"");r==null&&(r=a());let o=new RegExp("function\\s+"+s.fn+"\\s*\\([^]*?\\n\\}\\n?");return t?(r=o.test(r)?r.replace(o,s.code):a()+s.code,r):(s.fn&&!new RegExp("function\\s+"+s.fn+"\\s*\\(").test(r)&&(r+=(r&&!r.endsWith(`

`)?r.endsWith(`
`)?`
`:`

`:"")+s.code),r)}function Bw(){let n=U.B,e=U.si,t=n.steps[e],i=Ze.value,s=new RegExp("function\\s+"+t.fn+"\\s*\\([^]*?\\n\\}\\n?");return s.test(i)?i.replace(s,t.solution+`
`):i+`
`+t.solution+`
`}function Ns(n,e,t){Lt(),Dr(),ai(),Nr(!1);let i=n.steps[e];U={build:!0,B:n,si:e,step:i,L:{title:i.title,concept:i.concept,hints:i.hints,solution:i.solution,starter:i.code},kind:"lab",runs:0,fails:0,hints:ee.d.hints[i.id]||0,codeKey:"build:"+n.id};let s=Ju(n,e);ee.d.code[U.codeKey]=s,ee.save(),Cm(`${n.title}: ${i.title}`,i.goal,s,[`function ${i.fn}() {
  
}`,"return ",`if () {
  
}`,"Math.floor()","Math.max()","Math.min()","Math.abs()","Math.hypot()","const "],i.concept),Pm(i.tests.length),setTimeout(()=>{let r=Ze.value.lastIndexOf("function "+i.fn);if(r>=0){let a=Ze.value.slice(0,r).split(`
`).length;Ze.scrollTo(a+3)}},60)}var Lr=null;function Al(){let n=U.B,e=ee.d.code["build:"+n.id]??Ju(n,U.si),i=`
;return {${n.steps.map(c=>c.fn).map(c=>`${JSON.stringify(c)}: (typeof ${c} === "undefined" ? undefined : ${c})`).join(",")}};`,s=is(e+i,["console","print"]),r={log(){},info(){},warn(){},error(){}};if(s.error){Ns(n,U.si),rs(s.error);return}let a;try{a=s.run([r,()=>{}])||{}}catch(c){Ns(n,U.si),rs(c);return}for(let c of n.steps)!Ni(c.id)&&c!==U.step&&(a[c.fn]=void 0);Lt(),Dr(),Dn("game"),oe("#vTitle").textContent=n.title,oe("#gameHud").innerHTML="";let o=(ee.d.gameSave=ee.d.gameSave||{})[n.id]=ee.d.gameSave[n.id]||{},l=fm[n.engine];Lr=new l({stage:ie,hud:oe("#gameHud"),fns:a,G:s.G,save:o,persist:()=>ee.save(),onError:c=>{jn("Your code hit a problem. Opening the code\u2026",2600),setTimeout(()=>{ai();let u=n.steps.findIndex(h=>c.message.includes(h.fn+"()"));Ns(n,u>=0?u:U.si),rs(c)},900)}}),Lr.start(),me("confirm",.5)}function ai(){Lr&&(Lr.stop(),Lr=null),oe("#gameHud").innerHTML="",ie&&(ie.input=null)}xw();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
