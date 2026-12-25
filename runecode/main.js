var Dm=0,nd=1,Fm=2;var wf=1,gh=2,pi=3,Jn=0,rn=1,Gn=2,qi=0,Qs=1,id=2,sd=3,rd=4,Om=5,gs=100,Um=101,Bm=102,zm=103,Vm=104,Hm=200,Gm=201,Wm=202,qm=203,nl=204,il=205,Xm=206,jm=207,$m=208,Ym=209,Km=210,Jm=211,Zm=212,Qm=213,eg=214,sl=0,rl=1,al=2,ir=3,ol=4,cl=5,ll=6,hl=7,Sf=0,tg=1,ng=2,Xi=0,ig=1,sg=2,rg=3,ca=4,ag=5,og=6,cg=7,ad="attached",lg="detached",Mf=300,sr=301,rr=302,ul=303,dl=304,zo=306,vs=1e3,mi=1001,$r=1002,Bt=1003,bh=1004;var Ys=1005;var sn=1006,Wr=1007;var Kn=1008;var xi=1009,Af=1010,Ef=1011,Yr=1012,xh=1013,ys=1014,qn=1015,la=1016,vh=1017,yh=1018,ar=1020,Tf=35902,Cf=1021,Rf=1022,Tn=1023,kf=1024,If=1025,er=1026,or=1027,_h=1028,wh=1029,Pf=1030,Sh=1031;var Mh=1033,ro=33776,ao=33777,oo=33778,co=33779,fl=35840,pl=35841,ml=35842,gl=35843,bl=36196,xl=37492,vl=37496,yl=37808,_l=37809,wl=37810,Sl=37811,Ml=37812,Al=37813,El=37814,Tl=37815,Cl=37816,Rl=37817,kl=37818,Il=37819,Pl=37820,Ll=37821,lo=36492,Nl=36494,Dl=36495,Lf=36283,Fl=36284,Ol=36285,Ul=36286,Ah=2200,Eh=2201,hg=2202,cr=2300,lr=2301,Mc=2302,Ks=2400,Js=2401,ho=2402,Th=2500,ug=2501,Nf=0,Vo=1,ha=2,dg=3200,fg=3201;var Df=0,pg=1,Gi="",Mt="srgb",$t="srgb-linear",Ho="linear",gt="srgb";var Ns=7680;var od=519,mg=512,gg=513,bg=514,Ff=515,xg=516,vg=517,yg=518,_g=519,Bl=35044;var cd="300 es",gi=2e3,uo=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=1234567,qr=Math.PI/180,hr=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Xt(n,e,t){return Math.max(e,Math.min(t,n))}function Ch(n,e){return(n%e+e)%e}function wg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Sg(n,e,t){return n!==e?(t-n)/(e-n):0}function Xr(n,e,t){return(1-t)*n+t*e}function Mg(n,e,t,i){return Xr(n,e,1-Math.exp(-t*i))}function Ag(n,e=1){return e-Math.abs(Ch(n,e*2)-e)}function Eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Cg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Rg(n,e){return n+Math.random()*(e-n)}function kg(n){return n*(.5-Math.random())}function Ig(n){n!==void 0&&(ld=n);let e=ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pg(n){return n*qr}function Lg(n){return n*hr}function Ng(n){return(n&n-1)===0&&n!==0}function Dg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Og(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*h,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zi={DEG2RAD:qr,RAD2DEG:hr,generateUUID:Xn,clamp:Xt,euclideanModulo:Ch,mapLinear:wg,inverseLerp:Sg,lerp:Xr,damp:Mg,pingpong:Ag,smoothstep:Eg,smootherstep:Tg,randInt:Cg,randFloat:Rg,randFloatSpread:kg,seededRandom:Ig,degToRad:Pg,radToDeg:Lg,isPowerOfTwo:Ng,ceilPowerOfTwo:Dg,floorPowerOfTwo:Fg,setQuaternionFromProperEuler:Og,normalize:mt,denormalize:Wn},Xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],b=s[0],m=s[3],p=s[6],w=s[1],M=s[4],v=s[7],L=s[2],T=s[5],C=s[8];return r[0]=a*b+o*w+c*L,r[3]=a*m+o*M+c*T,r[6]=a*p+o*v+c*C,r[1]=l*b+u*w+h*L,r[4]=l*m+u*M+h*T,r[7]=l*p+u*v+h*C,r[2]=d*b+f*w+g*L,r[5]=d*m+f*M+g*T,r[8]=d*p+f*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=h*b,e[1]=(s*l-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new Ge;function Of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ug(){let n=Kr("canvas");return n.style.display="block",n}var hd={};function Hr(n){n in hd||(hd[n]=!0,console.warn(n))}function Bg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function zg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Je={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(n.r=bi(n.r),n.g=bi(n.g),n.b=bi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(n.r=tr(n.r),n.g=tr(n.g),n.b=tr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gi?Ho:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ud=[.64,.33,.3,.6,.15,.06],dd=[.2126,.7152,.0722],fd=[.3127,.329],pd=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[$t]:{primaries:ud,whitePoint:fd,transfer:Ho,toXYZ:pd,fromXYZ:md,luminanceCoefficients:dd,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:ud,whitePoint:fd,transfer:gt,toXYZ:pd,fromXYZ:md,luminanceCoefficients:dd,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});var Ds,zl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=Kr("canvas")),Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hg=0,fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ec(s[a].image)):r.push(Ec(s[a]))}else r=Ec(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gg=0,Ht=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,s=mi,r=sn,a=Kn,o=Tn,c=xi,l=n.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Xn(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Mf;Ht.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(f+1)/2,L=(p+1)/2,T=(u+d)/4,C=(h+b)/4,O=(g+m)/4;return M>v&&M>L?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=C/i):v>L?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=O/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=C/r,s=O/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-b)/w,this.z=(d-u)/w,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ht(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},po=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Ht{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=b;return}if(h!==b||c!==d||l!==f||u!==g){let m=1-o,p=c*d+l*f+u*g+h*b,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let L=Math.sqrt(M),T=Math.atan2(L,p*w);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}let v=o*w;if(c=c*m+d*v,l=l*m+f*v,u=u*m+g*v,h=h*m+b*v,m===1-o){let L=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=L,l*=L,u*=L,h*=L}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new I,gd=new an,jt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pa.copy(i.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),La.subVectors(this.max,Nr),Fs.subVectors(e.a,Nr),Os.subVectors(e.b,Nr),Us.subVectors(e.c,Nr),Oi.subVectors(Os,Fs),Ui.subVectors(Us,Os),ls.subVectors(Fs,Us);let t=[0,-Oi.z,Oi.y,0,-Ui.z,Ui.y,0,-ls.z,ls.y,Oi.z,0,-Oi.x,Ui.z,0,-Ui.x,ls.z,0,-ls.x,-Oi.y,Oi.x,0,-Ui.y,Ui.x,0,-ls.y,ls.x,0];return!Cc(t,Fs,Os,Us,La)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Fs,Os,Us,La))?!1:(Na.crossVectors(Oi,Ui),t=[Na.x,Na.y,Na.z],Cc(t,Fs,Os,Us,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ci=[new I,new I,new I,new I,new I,new I,new I,new I],Bn=new I,Pa=new jt,Fs=new I,Os=new I,Us=new I,Oi=new I,Ui=new I,ls=new I,Nr=new I,La=new I,Na=new I,hs=new I;function Cc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Wg=new jt,Dr=new I,Rc=new I,gn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Rc)),this.expandByPoint(Dr.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new I,kc=new I,Da=new I,Bi=new I,Ic=new I,Fa=new I,Pc=new I,_s=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kc.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Da),o=Bi.dot(this.direction),c=-Bi.dot(Da),l=Bi.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kc).addScaledVector(Da,d),f}intersectSphere(e,t){li.subVectors(e.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,i,s,r){Ic.subVectors(t,e),Fa.subVectors(i,e),Pc.crossVectors(Ic,Fa);let a=this.direction.dot(Pc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);let c=o*this.direction.dot(Fa.crossVectors(Bi,Fa));if(c<0)return null;let l=o*this.direction.dot(Ic.cross(Bi));if(l<0||c+l>a)return null;let u=-o*Bi.dot(Pc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(e,t,i,s,r,a,o,c,l,u,h,d,f,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,b,m)}set(e,t,i,s,r,a,o,c,l,u,h,d,f,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,b=l*h;t[0]=d+b*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,b=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qg,e,Xg)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),zi.crossVectors(i,fn),zi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),zi.crossVectors(i,fn)),zi.normalize(),Oa.crossVectors(fn,zi),s[0]=zi.x,s[4]=Oa.x,s[8]=fn.x,s[1]=zi.y,s[5]=Oa.y,s[9]=fn.y,s[2]=zi.z,s[6]=Oa.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],b=i[6],m=i[10],p=i[14],w=i[3],M=i[7],v=i[11],L=i[15],T=s[0],C=s[4],O=s[8],A=s[12],S=s[1],k=s[5],q=s[9],H=s[13],$=s[2],Q=s[6],X=s[10],se=s[14],W=s[3],le=s[7],ge=s[11],Re=s[15];return r[0]=a*T+o*S+c*$+l*W,r[4]=a*C+o*k+c*Q+l*le,r[8]=a*O+o*q+c*X+l*ge,r[12]=a*A+o*H+c*se+l*Re,r[1]=u*T+h*S+d*$+f*W,r[5]=u*C+h*k+d*Q+f*le,r[9]=u*O+h*q+d*X+f*ge,r[13]=u*A+h*H+d*se+f*Re,r[2]=g*T+b*S+m*$+p*W,r[6]=g*C+b*k+m*Q+p*le,r[10]=g*O+b*q+m*X+p*ge,r[14]=g*A+b*H+m*se+p*Re,r[3]=w*T+M*S+v*$+L*W,r[7]=w*C+M*k+v*Q+L*le,r[11]=w*O+M*q+v*X+L*ge,r[15]=w*A+M*H+v*se+L*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*o*d+i*l*d+s*o*f-i*c*f)+b*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*u-r*c*u)+m*(+t*l*h-t*o*f-r*a*h+i*a*f+r*o*u-i*l*u)+p*(-s*o*u-t*c*h+t*o*d+s*a*h-i*a*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],b=e[13],m=e[14],p=e[15],w=h*m*l-b*d*l+b*c*f-o*m*f-h*c*p+o*d*p,M=g*d*l-u*m*l-g*c*f+a*m*f+u*c*p-a*d*p,v=u*b*l-g*h*l+g*o*f-a*b*f-u*o*p+a*h*p,L=g*h*c-u*b*c-g*o*d+a*b*d+u*o*m-a*h*m,T=t*w+i*M+s*v+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=w*C,e[1]=(b*d*r-h*m*r-b*s*f+i*m*f+h*s*p-i*d*p)*C,e[2]=(o*m*r-b*c*r+b*s*l-i*m*l-o*s*p+i*c*p)*C,e[3]=(h*c*r-o*d*r-h*s*l+i*d*l+o*s*f-i*c*f)*C,e[4]=M*C,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*C,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*C,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*f+t*c*f)*C,e[8]=v*C,e[9]=(g*h*r-u*b*r-g*i*f+t*b*f+u*i*p-t*h*p)*C,e[10]=(a*b*r-g*o*r+g*i*l-t*b*l-a*i*p+t*o*p)*C,e[11]=(u*o*r-a*h*r-u*i*l+t*h*l+a*i*f-t*o*f)*C,e[12]=L*C,e[13]=(u*b*s-g*h*s+g*i*d-t*b*d-u*i*m+t*h*m)*C,e[14]=(g*o*s-a*b*s-g*i*c+t*b*c+a*i*m-t*o*m)*C,e[15]=(a*h*s-u*o*s+u*i*c-t*h*c-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,g=r*h,b=a*u,m=a*h,p=o*h,w=c*l,M=c*u,v=c*h,L=i.x,T=i.y,C=i.z;return s[0]=(1-(b+p))*L,s[1]=(f+v)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+M)*C,s[9]=(m-w)*C,s[10]=(1-(d+b))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);let l=1/r,u=1/a,h=1/o;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=gi){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(o===gi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===uo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=gi){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*l,f=(i+s)*u,g,b;if(o===gi)g=(a+r)*h,b=-2*h;else if(o===uo)g=r*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new I,zn=new ze,qg=new I(0,0,0),Xg=new I(1,1,1),zi=new I,Oa=new I,fn=new I,bd=new ze,xd=new an,Zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xd.setFromEuler(this),this.setFromQuaternion(xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jg=0,vd=new I,zs=new an,hi=new ze,Ua=new I,Fr=new I,$g=new I,Yg=new an,yd=new I(1,0,0),_d=new I(0,1,0),wd=new I(0,0,1),Sd={type:"added"},Kg={type:"removed"},Vs={type:"childadded",child:null},Lc={type:"childremoved",child:null},Tt=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Zn,i=new an,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ge}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Fr,Ua,this.up):hi.lookAt(Ua,Fr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(hi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new I(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new I,ui=new I,Nc=new I,di=new I,Hs=new I,Gs=new I,Md=new I,Dc=new I,Fc=new I,Oc=new I,Uc=new ht,Bc=new ht,zc=new ht,bs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vn.subVectors(s,t),ui.subVectors(i,t),Nc.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(ui),c=Vn.dot(Nc),l=ui.dot(ui),u=ui.dot(Nc),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(a,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Uc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Uc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,i),zc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Bc,r.y),a.addScaledVector(zc,r.z),a}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),ui.subVectors(e,t),Vn.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Vn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Gs.subVectors(r,i),Dc.subVectors(e,i);let c=Hs.dot(Dc),l=Gs.dot(Dc);if(c<=0&&l<=0)return t.copy(i);Fc.subVectors(e,s);let u=Hs.dot(Fc),h=Gs.dot(Fc);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Hs,a);Oc.subVectors(e,r);let f=Hs.dot(Oc),g=Gs.dot(Oc);if(g>=0&&f<=g)return t.copy(r);let b=f*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Gs,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Md.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Md,o);let p=1/(m+b+d);return a=b*p,o=d*p,t.copy(i).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=Ch(e,1),t=Xt(t,0,1),i=Xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Vc(a,r,e+1/3),this.g=Vc(a,r,e),this.b=Vc(a,r,e-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let i=Uf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Je.fromWorkingColorSpace(qt.copy(this),e),Math.round(Xt(qt.r*255,0,255))*65536+Math.round(Xt(qt.g*255,0,255))*256+Math.round(Xt(qt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(qt.copy(this),t);let i=qt.r,s=qt.g,r=qt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Mt){Je.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,s=qt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ba);let i=Xr(Vi.h,Ba.h,t),s=Xr(Vi.s,Ba.s,t),r=Xr(Vi.l,Ba.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new ke;ke.NAMES=Uf;var Jg=0,bn=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Xn(),this.name="",this.blending=Qs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==od&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qn=class extends bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new I,za=new Xe,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bl,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bl&&(e.usage=this.usage),e}};var mo=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var go=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var en=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Zg=0,En=new ze,Hc=new Tt,Ws=new I,pn=new jt,Or=new jt,Ot=new I,xn=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Of(e)?go:mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(pn.min,Or.min),pn.expandByPoint(Ot),Ot.addVectors(pn.max,Or.max),pn.expandByPoint(Ot)):(pn.expandByPoint(Or.min),pn.expandByPoint(Or.max))}pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ot.fromBufferAttribute(o,l),c&&(Ws.fromBufferAttribute(e,l),Ot.add(Ws)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<i.count;O++)o[O]=new I,c[O]=new I;let l=new I,u=new I,h=new I,d=new Xe,f=new Xe,g=new Xe,b=new I,m=new I;function p(O,A,S){l.fromBufferAttribute(i,O),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,O),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let k=1/(f.x*g.y-g.x*f.y);isFinite(k)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(k),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(k),o[O].add(b),o[A].add(b),o[S].add(b),c[O].add(m),c[A].add(m),c[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,A=w.length;O<A;++O){let S=w[O],k=S.start,q=S.count;for(let H=k,$=k+q;H<$;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new I,v=new I,L=new I,T=new I;function C(O){L.fromBufferAttribute(s,O),T.copy(L);let A=o[O];M.copy(A),M.sub(L.multiplyScalar(L.dot(A))).normalize(),v.crossVectors(T,A);let k=v.dot(c[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,k)}for(let O=0,A=w.length;O<A;++O){let S=w[O],k=S.start,q=S.count;for(let H=k,$=k+q;H<$;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Lt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ad=new ze,us=new _s,Va=new gn,Ed=new I,Ha=new I,Ga=new I,Wa=new I,Gc=new I,qa=new I,Td=new I,Xa=new I,Ut=class extends Tt{constructor(e=new xn,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Gc.fromBufferAttribute(h,e),a?qa.addScaledVector(Gc,u):qa.addScaledVector(Gc.sub(t),u))}t.add(qa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(Va.containsPoint(us.origin)===!1&&(us.intersectSphere(Va,Ed)===null||us.origin.distanceToSquared(Ed)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),us.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,L=M;v<L;v+=3){let T=o.getX(v),C=o.getX(v+1),O=o.getX(v+2);s=ja(this,p,e,i,l,u,h,T,C,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let w=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=ja(this,a,e,i,l,u,h,w,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,L=M;v<L;v+=3){let T=v,C=v+1,O=v+2;s=ja(this,p,e,i,l,u,h,T,C,O),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=g,p=b;m<p;m+=3){let w=m,M=m+1,v=m+2;s=ja(this,a,e,i,l,u,h,w,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qg(n,e,t,i,s,r,a,o){let c;if(e.side===rn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Jn,o),c===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Xa);return l<t.near||l>t.far?null:{distance:l,point:Xa.clone(),object:n}}function ja(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ha),n.getVertexPosition(c,Ga),n.getVertexPosition(l,Wa);let u=Qg(n,e,t,i,Ha,Ga,Wa,Td);if(u){let h=new I;bs.getBarycoord(Td,Ha,Ga,Wa,h),s&&(u.uv=bs.getInterpolatedAttribute(s,o,c,l,h,new Xe)),r&&(u.uv1=bs.getInterpolatedAttribute(r,o,c,l,h,new Xe)),a&&(u.normal=bs.getInterpolatedAttribute(a,o,c,l,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};bs.getNormal(Ha,Ga,Wa,d.normal),u.face=d,u.barycoord=h}return u}var Zr=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2));function g(b,m,p,w,M,v,L,T,C,O,A){let S=v/C,k=L/O,q=v/2,H=L/2,$=T/2,Q=C+1,X=O+1,se=0,W=0,le=new I;for(let ge=0;ge<X;ge++){let Re=ge*k-H;for(let je=0;je<Q;je++){let bt=je*S-q;le[b]=bt*w,le[m]=Re*M,le[p]=$,l.push(le.x,le.y,le.z),le[b]=0,le[m]=0,le[p]=T>0?1:-1,u.push(le.x,le.y,le.z),h.push(je/C),h.push(1-ge/O),se+=1}}for(let ge=0;ge<O;ge++)for(let Re=0;Re<C;Re++){let je=d+Re+Q*ge,bt=d+Re+Q*(ge+1),Y=d+(Re+1)+Q*(ge+1),re=d+(Re+1)+Q*ge;c.push(je,bt,re),c.push(bt,Y,re),W+=6}o.addGroup(f,W,A),f+=W,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function e0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var t0={clone:ur,merge:Qt},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},bo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new I,Cd=new Xe,Rd=new Xe,It=class extends bo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Rd),t.subVectors(Rd,Cd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Xs=1,Gl=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(qs,Xs,e,t);s.layers=this.layers,this.add(s);let r=new It(qs,Xs,e,t);r.layers=this.layers,this.add(r);let a=new It(qs,Xs,e,t);a.layers=this.layers,this.add(a);let o=new It(qs,Xs,e,t);o.layers=this.layers,this.add(o);let c=new It(qs,Xs,e,t);c.layers=this.layers,this.add(c);let l=new It(qs,Xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xo=class extends Ht{constructor(e,t,i,s,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:sr,super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wl=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zr(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:qi});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=sn),new Gl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Wc=new I,s0=new I,r0=new Ge,Hn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Wc.subVectors(i,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||r0.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new gn,$a=new I,Qr=class{constructor(e=new Hn,t=new Hn,i=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],b=s[10],m=s[11],p=s[12],w=s[13],M=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,m-f,v-p).normalize(),i[1].setComponents(c+r,d+l,m+f,v+p).normalize(),i[2].setComponents(c+a,d+u,m+g,v+w).normalize(),i[3].setComponents(c-a,d-u,m-g,v-w).normalize(),i[4].setComponents(c-o,d-h,m-b,v-M).normalize(),t===gi)i[5].setComponents(c+o,d+h,m+b,v+M).normalize();else if(t===uo)i[5].setComponents(o,h,b,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function a0(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],b=h[f];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,h[d]=b)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let b=h[f];n.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var vo=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],b=[],m=[];for(let p=0;p<u;p++){let w=p*d-a;for(let M=0;M<l;M++){let v=M*h-r;g.push(v,-w,0),b.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let M=w+l*p,v=w+l*(p+1),L=w+1+l*(p+1),T=w+1+l*p;f.push(M,v,T),f.push(v,L,T)}this.setIndex(f),this.setAttribute("position",new en(g,3)),this.setAttribute("normal",new en(b,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sb=`PhysicalMaterial material;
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
#endif`,rb=`struct PhysicalMaterial {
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
}`,ab=`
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
#endif`,ob=`#if defined( RE_IndirectDiffuse )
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
#endif`,cb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gb=`#if defined( USE_POINTS_UV )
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
#endif`,bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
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
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ab=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rb=`#ifdef USE_NORMALMAP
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
#endif`,kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ub=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qb=`float getShadowMask() {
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
}`,Xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jb=`#ifdef USE_SKINNING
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
#endif`,$b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,Kb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Cx=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:o0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:b0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:A0,color_fragment:E0,color_pars_fragment:T0,color_pars_vertex:C0,color_vertex:R0,common:k0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:N0,emissivemap_fragment:D0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:U0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:V0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:q0,fog_fragment:X0,fog_pars_fragment:j0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Y0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:J0,lights_pars_begin:Z0,lights_toon_fragment:eb,lights_toon_pars_fragment:tb,lights_phong_fragment:nb,lights_phong_pars_fragment:ib,lights_physical_fragment:sb,lights_physical_pars_fragment:rb,lights_fragment_begin:ab,lights_fragment_maps:ob,lights_fragment_end:cb,logdepthbuf_fragment:lb,logdepthbuf_pars_fragment:hb,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:db,map_fragment:fb,map_pars_fragment:pb,map_particle_fragment:mb,map_particle_pars_fragment:gb,metalnessmap_fragment:bb,metalnessmap_pars_fragment:xb,morphinstance_vertex:vb,morphcolor_vertex:yb,morphnormal_vertex:_b,morphtarget_pars_vertex:wb,morphtarget_vertex:Sb,normal_fragment_begin:Mb,normal_fragment_maps:Ab,normal_pars_fragment:Eb,normal_pars_vertex:Tb,normal_vertex:Cb,normalmap_pars_fragment:Rb,clearcoat_normal_fragment_begin:kb,clearcoat_normal_fragment_maps:Ib,clearcoat_pars_fragment:Pb,iridescence_pars_fragment:Lb,opaque_fragment:Nb,packing:Db,premultiplied_alpha_fragment:Fb,project_vertex:Ob,dithering_fragment:Ub,dithering_pars_fragment:Bb,roughnessmap_fragment:zb,roughnessmap_pars_fragment:Vb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Gb,shadowmap_vertex:Wb,shadowmask_pars_fragment:qb,skinbase_vertex:Xb,skinning_pars_vertex:jb,skinning_vertex:$b,skinnormal_vertex:Yb,specularmap_fragment:Kb,specularmap_pars_fragment:Jb,tonemapping_fragment:Zb,tonemapping_pars_fragment:Qb,transmission_fragment:ex,transmission_pars_fragment:tx,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:cx,backgroundCube_frag:lx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distanceRGBA_vert:px,distanceRGBA_frag:mx,equirect_vert:gx,equirect_frag:bx,linedashed_vert:xx,linedashed_frag:vx,meshbasic_vert:yx,meshbasic_frag:_x,meshlambert_vert:wx,meshlambert_frag:Sx,meshmatcap_vert:Mx,meshmatcap_frag:Ax,meshnormal_vert:Ex,meshnormal_frag:Tx,meshphong_vert:Cx,meshphong_frag:Rx,meshphysical_vert:kx,meshphysical_frag:Ix,meshtoon_vert:Px,meshtoon_frag:Lx,points_vert:Nx,points_frag:Dx,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:Ux,sprite_frag:Bx},oe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Yn={basic:{uniforms:Qt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Qt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Qt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Qt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Qt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Qt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Qt([oe.points,oe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Qt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Qt([oe.common,oe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Qt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Qt([oe.sprite,oe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Qt([oe.common,oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Qt([oe.lights,oe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Yn.physical={uniforms:Qt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Ya={r:0,b:0,g:0},fs=new Zn,zx=new ze;function Vx(n,e,t,i,s,r,a){let o=new ke(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function b(w){let M=!1,v=g(w);v===null?p(o,c):v&&v.isColor&&(p(v,1),M=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===zo)?(u===void 0&&(u=new Ut(new Zr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ur(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fs.copy(M.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(fs)),u.material.toneMapped=Je.getTransfer(v.colorSpace)!==gt,(h!==v||d!==v.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ut(new vo(2,2),new ei({name:"BackgroundMaterial",uniforms:ur(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Je.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,M){w.getRGB(Ya,Bf(n)),i.buffers.color.setClear(Ya.r,Ya.g,Ya.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:b,addToRenderList:m}}function Hx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,k,q,H,$){let Q=!1,X=h(H,q,k);r!==X&&(r=X,l(r.object)),Q=f(S,H,q,$),Q&&g(S,H,q,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(S,k,q,H),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,k,q){let H=q.wireframe===!0,$=i[S.id];$===void 0&&($={},i[S.id]=$);let Q=$[k.id];Q===void 0&&(Q={},$[k.id]=Q);let X=Q[H];return X===void 0&&(X=d(c()),Q[H]=X),X}function d(S){let k=[],q=[],H=[];for(let $=0;$<t;$++)k[$]=0,q[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:H,object:S,attributes:{},index:null}}function f(S,k,q,H){let $=r.attributes,Q=k.attributes,X=0,se=q.getAttributes();for(let W in se)if(se[W].location>=0){let ge=$[W],Re=Q[W];if(Re===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor)),ge===void 0||ge.attribute!==Re||Re&&ge.data!==Re.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(S,k,q,H){let $={},Q=k.attributes,X=0,se=q.getAttributes();for(let W in se)if(se[W].location>=0){let ge=Q[W];ge===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));let Re={};Re.attribute=ge,ge&&ge.data&&(Re.data=ge.data),$[W]=Re,X++}r.attributes=$,r.attributesNum=X,r.index=H}function b(){let S=r.newAttributes;for(let k=0,q=S.length;k<q;k++)S[k]=0}function m(S){p(S,0)}function p(S,k){let q=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;q[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),$[S]!==k&&(n.vertexAttribDivisor(S,k),$[S]=k)}function w(){let S=r.newAttributes,k=r.enabledAttributes;for(let q=0,H=k.length;q<H;q++)k[q]!==S[q]&&(n.disableVertexAttribArray(q),k[q]=0)}function M(S,k,q,H,$,Q,X){X===!0?n.vertexAttribIPointer(S,k,q,$,Q):n.vertexAttribPointer(S,k,q,H,$,Q)}function v(S,k,q,H){b();let $=H.attributes,Q=q.getAttributes(),X=k.defaultAttributeValues;for(let se in Q){let W=Q[se];if(W.location>=0){let le=$[se];if(le===void 0&&(se==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),se==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){let ge=le.normalized,Re=le.itemSize,je=e.get(le);if(je===void 0)continue;let bt=je.buffer,Y=je.type,re=je.bytesPerElement,Ee=Y===n.INT||Y===n.UNSIGNED_INT||le.gpuType===xh;if(le.isInterleavedBufferAttribute){let he=le.data,Ne=he.stride,Be=le.offset;if(he.isInstancedInterleavedBuffer){for(let $e=0;$e<W.locationSize;$e++)p(W.location+$e,he.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let $e=0;$e<W.locationSize;$e++)m(W.location+$e);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let $e=0;$e<W.locationSize;$e++)M(W.location+$e,Re/W.locationSize,Y,ge,Ne*re,(Be+Re/W.locationSize*$e)*re,Ee)}else{if(le.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)p(W.location+he,le.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let he=0;he<W.locationSize;he++)m(W.location+he);n.bindBuffer(n.ARRAY_BUFFER,bt);for(let he=0;he<W.locationSize;he++)M(W.location+he,Re/W.locationSize,Y,ge,Re*re,Re/W.locationSize*he*re,Ee)}}else if(X!==void 0){let ge=X[se];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(W.location,ge);break;case 3:n.vertexAttrib3fv(W.location,ge);break;case 4:n.vertexAttrib4fv(W.location,ge);break;default:n.vertexAttrib1fv(W.location,ge)}}}}w()}function L(){O();for(let S in i){let k=i[S];for(let q in k){let H=k[q];for(let $ in H)u(H[$].object),delete H[$];delete k[q]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let k=i[S.id];for(let q in k){let H=k[q];for(let $ in H)u(H[$].object),delete H[$];delete k[q]}delete i[S.id]}function C(S){for(let k in i){let q=i[k];if(q[S.id]===void 0)continue;let H=q[S.id];for(let $ in H)u(H[$].object),delete H[$];delete q[S.id]}}function O(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:w}}function Gx(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let b=0;b<h;b++)g+=u[b]*d[b];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Wx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Tn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let O=C===la&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==xi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qn&&!O)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:L,maxSamples:T}}function qx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Hn,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let w=r?0:i,M=w*4,v=p.clippingState||null;c.value=v,v=u(g,d,M,f);for(let L=0;L!==M;++L)v[L]=t[L];p.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=f+b*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==b;++M,v+=4)a.copy(h[M]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function Xx(n){let e=new WeakMap;function t(a,o){return o===ul?a.mapping=sr:o===dl&&(a.mapping=rr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ul||o===dl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Wl(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var dr=class extends bo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zs=4,kd=[.125,.215,.35,.446,.526,.582],xs=20,qc=new dr,Id=new ke,Xc=null,jc=0,$c=0,Yc=!1,ms=(1+Math.sqrt(5))/2,js=1/ms,Pd=[new I(-ms,js,0),new I(ms,js,0),new I(-js,0,ms),new I(js,0,ms),new I(0,ms,-js),new I(0,ms,js),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,jc,$c),this._renderer.xr.enabled=Yc,e.scissorTest=!1,Ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:la,format:Tn,colorSpace:$t,depthBuffer:!1},s=Ld(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jx(r)),this._blurMaterial=$x(r,e,t)}return s}_compileMaterial(e){let t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,s){let o=new It(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Id),u.toneMapping=Xi,u.autoClear=!1;let f=new Qn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),g=new Ut(new Zr,f),b=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,b=!0):(f.color.copy(Id),b=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):w===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;Ka(s,w*M,p>2?M:0,M,M),u.setRenderTarget(s),b&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ka(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pd[(s-r-1)%Pd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ut(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),b=r/g,m=isFinite(r)?1+Math.floor(u*b):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let p=[],w=0;for(let C=0;C<xs;++C){let O=C/b,A=Math.exp(-O*O/2);p.push(A),C===0?w+=A:C<m&&(w+=2*A)}for(let C=0;C<p.length;C++)p[C]=p[C]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let v=this._sizeLods[s],L=3*v*(s>M-Zs?s-M+Zs:0),T=4*(this._cubeSize-v);Ka(t,L,T,3*v,2*v),c.setRenderTarget(t),c.render(h,qc)}};function jx(n){let e=[],t=[],i=[],s=n,r=n-Zs+1+kd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Zs?c=kd[a-n+Zs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,b=3,m=2,p=1,w=new Float32Array(b*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,O=T>2?0:-1,A=[C,O,0,C+2/3,O,0,C+2/3,O+1,0,C,O,0,C+2/3,O+1,0,C,O+1,0];w.set(A,b*g*T),M.set(d,m*g*T);let S=[T,T,T,T,T,T];v.set(S,p*g*T)}let L=new xn;L.setAttribute("position",new Lt(w,b)),L.setAttribute("uv",new Lt(M,m)),L.setAttribute("faceIndex",new Lt(v,p)),e.push(L),s>Zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ld(n,e,t){let i=new yi(n,e,t);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ka(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function $x(n,e,t){let i=new Float32Array(xs),s=new I(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Nd(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Dd(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function Yx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ul||c===dl,u=c===sr||c===rr;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new yo(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new yo(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Kx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jx(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let m=0,p=b.length;m<p;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let b=f[g];for(let m=0,p=b.length;m<p;m++)e.update(b[m],n.ARRAY_BUFFER)}}function l(h){let d=[],f=h.index,g=h.attributes.position,b=0;if(f!==null){let w=f.array;b=f.version;for(let M=0,v=w.length;M<v;M+=3){let L=w[M+0],T=w[M+1],C=w[M+2];d.push(L,T,T,C,C,L)}}else if(g!==void 0){let w=g.array;b=g.version;for(let M=0,v=w.length/3-1;M<v;M+=3){let L=M+0,T=M+1,C=M+2;d.push(L,T,T,C,C,L)}}else return;let m=new(Of(d)?go:mo)(d,1);m.version=b;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Zx(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function h(d,f,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,b,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*b[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Qx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ev(n,e,t){let i=new WeakMap,s=new ht;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let A=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),b===!0&&(M=3);let v=o.attributes.position.count*M,L=1;v>e.maxTextureSize&&(L=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*L*4*h),C=new po(T,v,L,h);C.type=qn,C.needsUpdate=!0;let O=M*4;for(let S=0;S<h;S++){let k=m[S],q=p[S],H=w[S],$=v*L*4*S;for(let Q=0;Q<k.count;Q++){let X=Q*O;f===!0&&(s.fromBufferAttribute(k,Q),T[$+X+0]=s.x,T[$+X+1]=s.y,T[$+X+2]=s.z,T[$+X+3]=0),g===!0&&(s.fromBufferAttribute(q,Q),T[$+X+4]=s.x,T[$+X+5]=s.y,T[$+X+6]=s.z,T[$+X+7]=0),b===!0&&(s.fromBufferAttribute(H,Q),T[$+X+8]=s.x,T[$+X+9]=s.y,T[$+X+10]=s.z,T[$+X+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new Xe(v,L)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function tv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var _o=class extends Ht{constructor(e,t,i,s,r,a,o,c,l,u=er){if(u!==er&&u!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===er&&(i=ys),i===void 0&&u===or&&(i=ar),super(null,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bt,this.minFilter=c!==void 0?c:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vf=new Ht,Fd=new _o(1,1),Hf=new po,Gf=new Hl,Wf=new xo,Od=[],Ud=[],Bd=new Float32Array(16),zd=new Float32Array(9),Vd=new Float32Array(4);function yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Go(n,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),Dt(t,i)}}function ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,i))return;zd.set(i),n.uniformMatrix3fv(this.addr,!1,zd),Dt(t,i)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,i))return;Bd.set(i),n.uniformMatrix4fv(this.addr,!1,Bd),Dt(t,i)}}function lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fd.compareFunction=Ff,r=Fd):r=Vf,t.setTexture2D(e||r,s)}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gf,s)}function vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wf,s)}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hf,s)}function _v(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}function wv(n,e){n.uniform1fv(this.addr,e)}function Sv(n,e){let t=yr(e,this.size,2);n.uniform2fv(this.addr,t)}function Mv(n,e){let t=yr(e,this.size,3);n.uniform3fv(this.addr,t)}function Av(n,e){let t=yr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ev(n,e){let t=yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tv(n,e){let t=yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cv(n,e){let t=yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rv(n,e){n.uniform1iv(this.addr,e)}function kv(n,e){n.uniform2iv(this.addr,e)}function Iv(n,e){n.uniform3iv(this.addr,e)}function Pv(n,e){n.uniform4iv(this.addr,e)}function Lv(n,e){n.uniform1uiv(this.addr,e)}function Nv(n,e){n.uniform2uiv(this.addr,e)}function Dv(n,e){n.uniform3uiv(this.addr,e)}function Fv(n,e){n.uniform4uiv(this.addr,e)}function Ov(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Vf,r[a])}function Uv(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gf,r[a])}function Bv(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Wf,r[a])}function zv(n,e,t){let i=this.cache,s=e.length,r=Go(t,s);Nt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hf,r[a])}function Vv(n){switch(n){case 5126:return wv;case 35664:return Sv;case 35665:return Mv;case 35666:return Av;case 35674:return Ev;case 35675:return Tv;case 35676:return Cv;case 5124:case 35670:return Rv;case 35667:case 35671:return kv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Nv;case 36295:return Dv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}var ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_v(t.type)}},Xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vv(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Hd(n,e){n.seq.push(e),n.map[e.id]=e}function Hv(n,e,t){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),a=Kc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hd(t,l===void 0?new ql(o,n,e):new Xl(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new jl(o),Hd(t,h)),t=h}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Hv(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Gd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gv=37297,Wv=0;function qv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Wd=new Ge;function Xv(n){Je._getMatrix(Wd,Je.workingColorSpace,n);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Ho:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+qv(n.getShaderSource(e),a)}else return s}function jv(n,e){let t=Xv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $v(n,e){let t;switch(e){case ig:t="Linear";break;case sg:t="Reinhard";break;case rg:t="Cineon";break;case ca:t="ACESFilmic";break;case og:t="AgX";break;case cg:t="Neutral";break;case ag:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ja=new I;function Yv(){Je.getLuminanceCoefficients(Ja);let n=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Jv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Gr(n){return n!==""}function Xd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(n){return n.replace(Qv,ty)}var ey=new Map;function ty(n,e){let t=qe[e];if(t===void 0){let i=ey.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $l(t)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(n){return n.replace(ny,iy)}function iy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function ry(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ay(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rr&&(e="ENVMAP_MODE_REFRACTION"),e}function oy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sf:e="ENVMAP_BLENDING_MULTIPLY";break;case tg:e="ENVMAP_BLENDING_MIX";break;case ng:e="ENVMAP_BLENDING_ADD";break}return e}function cy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ly(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sy(t),l=ry(t),u=ay(t),h=oy(t),d=cy(t),f=Kv(t),g=Jv(r),b=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?qe.tonemapping_pars_fragment:"",t.toneMapping!==Xi?$v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),Yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),a=$l(a),a=Xd(a,t),a=jd(a,t),o=$l(o),o=Xd(o,t),o=jd(o,t),a=$d(a),o=$d(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+m+a,v=w+p+o,L=Gd(s,s.VERTEX_SHADER,M),T=Gd(s,s.FRAGMENT_SHADER,v);s.attachShader(b,L),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(k){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(b).trim(),H=s.getShaderInfoLog(L).trim(),$=s.getShaderInfoLog(T).trim(),Q=!0,X=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,L,T);else{let se=qd(s,L,"vertex"),W=qd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+q+`
`+se+`
`+W)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(H===""||$==="")&&(X=!1);X&&(k.diagnostics={runnable:Q,programLog:q,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(L),s.deleteShader(T),O=new nr(s,b),A=Zv(s,b)}let O;this.getUniforms=function(){return O===void 0&&C(this),O};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,Gv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=T,this}var hy=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kl(e),t.set(e,i)),i}},Kl=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function uy(n,e,t,i,s,r,a){let o=new Jr,c=new Yl,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,S,k,q,H){let $=q.fog,Q=H.geometry,X=A.isMeshStandardMaterial?q.environment:null,se=(A.isMeshStandardMaterial?t:e).get(A.envMap||X),W=se&&se.mapping===zo?se.image.height:null,le=g[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Re=ge!==void 0?ge.length:0,je=0;Q.morphAttributes.position!==void 0&&(je=1),Q.morphAttributes.normal!==void 0&&(je=2),Q.morphAttributes.color!==void 0&&(je=3);let bt,Y,re,Ee;if(le){let pt=Yn[le];bt=pt.vertexShader,Y=pt.fragmentShader}else bt=A.vertexShader,Y=A.fragmentShader,c.update(A),re=c.getVertexShaderID(A),Ee=c.getFragmentShaderID(A);let he=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Be=H.isInstancedMesh===!0,$e=H.isBatchedMesh===!0,Et=!!A.map,st=!!A.matcap,kt=!!se,F=!!A.aoMap,Mn=!!A.lightMap,et=!!A.bumpMap,tt=!!A.normalMap,Pe=!!A.displacementMap,_t=!!A.emissiveMap,Ie=!!A.metalnessMap,E=!!A.roughnessMap,y=A.anisotropy>0,B=A.clearcoat>0,K=A.dispersion>0,Z=A.iridescence>0,j=A.sheen>0,Te=A.transmission>0,ue=y&&!!A.anisotropyMap,be=B&&!!A.clearcoatMap,rt=B&&!!A.clearcoatNormalMap,te=B&&!!A.clearcoatRoughnessMap,ye=Z&&!!A.iridescenceMap,Le=Z&&!!A.iridescenceThicknessMap,Oe=j&&!!A.sheenColorMap,_e=j&&!!A.sheenRoughnessMap,nt=!!A.specularMap,We=!!A.specularColorMap,vt=!!A.specularIntensityMap,P=Te&&!!A.transmissionMap,ce=Te&&!!A.thicknessMap,G=!!A.gradientMap,J=!!A.alphaMap,pe=A.alphaTest>0,de=!!A.alphaHash,Ve=!!A.extensions,Ct=Xi;A.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Gt={shaderID:le,shaderType:A.type,shaderName:A.name,vertexShader:bt,fragmentShader:Y,defines:A.defines,customVertexShaderID:re,customFragmentShaderID:Ee,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:$e,batchingColor:$e&&H._colorsTexture!==null,instancing:Be,instancingColor:Be&&H.instanceColor!==null,instancingMorph:Be&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:$t,alphaToCoverage:!!A.alphaToCoverage,map:Et,matcap:st,envMap:kt,envMapMode:kt&&se.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:Mn,bumpMap:et,normalMap:tt,displacementMap:d&&Pe,emissiveMap:_t,normalMapObjectSpace:tt&&A.normalMapType===pg,normalMapTangentSpace:tt&&A.normalMapType===Df,metalnessMap:Ie,roughnessMap:E,anisotropy:y,anisotropyMap:ue,clearcoat:B,clearcoatMap:be,clearcoatNormalMap:rt,clearcoatRoughnessMap:te,dispersion:K,iridescence:Z,iridescenceMap:ye,iridescenceThicknessMap:Le,sheen:j,sheenColorMap:Oe,sheenRoughnessMap:_e,specularMap:nt,specularColorMap:We,specularIntensityMap:vt,transmission:Te,transmissionMap:P,thicknessMap:ce,gradientMap:G,opaque:A.transparent===!1&&A.blending===Qs&&A.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:de,combine:A.combine,mapUv:Et&&b(A.map.channel),aoMapUv:F&&b(A.aoMap.channel),lightMapUv:Mn&&b(A.lightMap.channel),bumpMapUv:et&&b(A.bumpMap.channel),normalMapUv:tt&&b(A.normalMap.channel),displacementMapUv:Pe&&b(A.displacementMap.channel),emissiveMapUv:_t&&b(A.emissiveMap.channel),metalnessMapUv:Ie&&b(A.metalnessMap.channel),roughnessMapUv:E&&b(A.roughnessMap.channel),anisotropyMapUv:ue&&b(A.anisotropyMap.channel),clearcoatMapUv:be&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:rt&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:_e&&b(A.sheenRoughnessMap.channel),specularMapUv:nt&&b(A.specularMap.channel),specularColorMapUv:We&&b(A.specularColorMap.channel),specularIntensityMapUv:vt&&b(A.specularIntensityMap.channel),transmissionMapUv:P&&b(A.transmissionMap.channel),thicknessMapUv:ce&&b(A.thicknessMap.channel),alphaMapUv:J&&b(A.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(tt||y),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(Et||J),fog:!!$,useFog:A.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:je,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Et&&A.map.isVideoTexture===!0&&Je.getTransfer(A.map.colorSpace)===gt,decodeVideoTextureEmissive:_t&&A.emissiveMap.isVideoTexture===!0&&Je.getTransfer(A.emissiveMap.colorSpace)===gt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Gn,flipSided:A.side===rn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ve&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&A.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function p(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let k in A.defines)S.push(k),S.push(A.defines[k]);return A.isRawShaderMaterial===!1&&(w(S,A),M(S,A),S.push(n.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function w(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function M(A,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),A.push(o.mask)}function v(A){let S=g[A.type],k;if(S){let q=Yn[S];k=t0.clone(q.uniforms)}else k=A.uniforms;return k}function L(A,S){let k;for(let q=0,H=u.length;q<H;q++){let $=u[q];if($.cacheKey===S){k=$,++k.usedTimes;break}}return k===void 0&&(k=new ly(n,S,A,r),u.push(k)),k}function T(A){if(--A.usedTimes===0){let S=u.indexOf(A);u[S]=u[u.length-1],u.pop(),A.destroy()}}function C(A){c.remove(A)}function O(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:O}}function dy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,f,g,b,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:b,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=b,p.group=m),e++,p}function o(h,d,f,g,b,m){let p=a(h,d,f,g,b,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,b,m){let p=a(h,d,f,g,b,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||fy),i.length>1&&i.sort(d||Kd),s.length>1&&s.sort(d||Kd)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function py(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Jd,n.set(i,[a])):s>=r.length?(a=new Jd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function my(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ke};break;case"SpotLight":t={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function gy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var by=0;function xy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vy(n){let e=new my,t=gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new ze,a=new ze;function o(l){let u=0,h=0,d=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,g=0,b=0,m=0,p=0,w=0,M=0,v=0,L=0,T=0,C=0;l.sort(xy);for(let A=0,S=l.length;A<S;A++){let k=l[A],q=k.color,H=k.intensity,$=k.distance,Q=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=q.r*H,h+=q.g*H,d+=q.b*H;else if(k.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(k.sh.coefficients[X],H);C++}else if(k.isDirectionalLight){let X=e.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let se=k.shadow,W=t.get(k);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=k.shadow.matrix,w++}i.directional[f]=X,f++}else if(k.isSpotLight){let X=e.get(k);X.position.setFromMatrixPosition(k.matrixWorld),X.color.copy(q).multiplyScalar(H),X.distance=$,X.coneCos=Math.cos(k.angle),X.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),X.decay=k.decay,i.spot[b]=X;let se=k.shadow;if(k.map&&(i.spotLightMap[L]=k.map,L++,se.updateMatrices(k),k.castShadow&&T++),i.spotLightMatrix[b]=se.matrix,k.castShadow){let W=t.get(k);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.spotShadow[b]=W,i.spotShadowMap[b]=Q,v++}b++}else if(k.isRectAreaLight){let X=e.get(k);X.color.copy(q).multiplyScalar(H),X.halfWidth.set(k.width*.5,0,0),X.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=X,m++}else if(k.isPointLight){let X=e.get(k);if(X.color.copy(k.color).multiplyScalar(k.intensity),X.distance=k.distance,X.decay=k.decay,k.castShadow){let se=k.shadow,W=t.get(k);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=k.shadow.matrix,M++}i.point[g]=X,g++}else if(k.isHemisphereLight){let X=e.get(k);X.skyColor.copy(k.color).multiplyScalar(H),X.groundColor.copy(k.groundColor).multiplyScalar(H),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let O=i.hash;(O.directionalLength!==f||O.pointLength!==g||O.spotLength!==b||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==w||O.numPointShadows!==M||O.numSpotShadows!==v||O.numSpotMaps!==L||O.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,O.directionalLength=f,O.pointLength=g,O.spotLength=b,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=w,O.numPointShadows=M,O.numSpotShadows=v,O.numSpotMaps=L,O.numLightProbes=C,i.version=by++)}function c(l,u){let h=0,d=0,f=0,g=0,b=0,m=u.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let M=l[p];if(M.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(M.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=i.hemi[b];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:i}}function Zd(n){let e=new vy(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function yy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zd(n),e.set(s,[o])):r>=a.length?(o=new Zd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Jl=class extends bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zl=class extends bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;function Sy(n,e,t){let i=new Qr,s=new Xe,r=new Xe,a=new ht,o=new Jl({depthPacking:fg}),c=new Zl,l={},u=t.maxTextureSize,h={[Jn]:rn,[rn]:Jn,[Gn]:Gn},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:_y,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new xn;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ut(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wf;let p=this.type;this.render=function(T,C,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=n.getRenderTarget(),S=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),q=n.state;q.setBlending(qi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let H=p!==pi&&this.type===pi,$=p===pi&&this.type!==pi;for(let Q=0,X=T.length;Q<X;Q++){let se=T[Q],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let le=W.getFrameExtents();if(s.multiply(le),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,W.mapSize.y=r.y)),W.map===null||H===!0||$===!0){let Re=this.type!==pi?{minFilter:Bt,magFilter:Bt}:{};W.map!==null&&W.map.dispose(),W.map=new yi(s.x,s.y,Re),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ge=W.getViewportCount();for(let Re=0;Re<ge;Re++){let je=W.getViewport(Re);a.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),q.viewport(a),W.updateMatrices(se,Re),i=W.getFrustum(),v(C,O,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===pi&&w(W,O),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(A,S,k)};function w(T,C){let O=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new yi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,O,d,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,O,f,b,null)}function M(T,C,O,A){let S=null,k=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)S=k;else if(S=O.isPointLight===!0?c:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let q=S.uuid,H=C.uuid,$=l[q];$===void 0&&($={},l[q]=$);let Q=$[H];Q===void 0&&(Q=S.clone(),$[H]=Q,C.addEventListener("dispose",L)),S=Q}if(S.visible=C.visible,S.wireframe=C.wireframe,A===pi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let q=n.properties.get(S);q.light=O}return S}function v(T,C,O,A,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===pi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let H=e.update(T),$=T.material;if(Array.isArray($)){let Q=H.groups;for(let X=0,se=Q.length;X<se;X++){let W=Q[X],le=$[W.materialIndex];if(le&&le.visible){let ge=M(T,le,A,S);T.onBeforeShadow(n,T,C,O,H,ge,W),n.renderBufferDirect(O,null,H,ge,T,W),T.onAfterShadow(n,T,C,O,H,ge,W)}}}else if($.visible){let Q=M(T,$,A,S);T.onBeforeShadow(n,T,C,O,H,Q,null),n.renderBufferDirect(O,null,H,Q,T,null),T.onAfterShadow(n,T,C,O,H,Q,null)}}let q=T.children;for(let H=0,$=q.length;H<$;H++)v(q[H],C,O,A,S)}function L(T){T.target.removeEventListener("dispose",L);for(let O in l){let A=l[O],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var My={[sl]:rl,[al]:ll,[ol]:hl,[ir]:cl,[rl]:sl,[ll]:al,[hl]:ol,[cl]:ir};function Ay(n,e){function t(){let P=!1,ce=new ht,G=null,J=new ht(0,0,0,0);return{setMask:function(pe){G!==pe&&!P&&(n.colorMask(pe,pe,pe,pe),G=pe)},setLocked:function(pe){P=pe},setClear:function(pe,de,Ve,Ct,Gt){Gt===!0&&(pe*=Ct,de*=Ct,Ve*=Ct),ce.set(pe,de,Ve,Ct),J.equals(ce)===!1&&(n.clearColor(pe,de,Ve,Ct),J.copy(ce))},reset:function(){P=!1,G=null,J.set(-1,0,0,0)}}}function i(){let P=!1,ce=!1,G=null,J=null,pe=null;return{setReversed:function(de){if(ce!==de){let Ve=e.get("EXT_clip_control");ce?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let Ct=pe;pe=null,this.setClear(Ct)}ce=de},getReversed:function(){return ce},setTest:function(de){de?he(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(de){G!==de&&!P&&(n.depthMask(de),G=de)},setFunc:function(de){if(ce&&(de=My[de]),J!==de){switch(de){case sl:n.depthFunc(n.NEVER);break;case rl:n.depthFunc(n.ALWAYS);break;case al:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case ol:n.depthFunc(n.EQUAL);break;case cl:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case hl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=de}},setLocked:function(de){P=de},setClear:function(de){pe!==de&&(ce&&(de=1-de),n.clearDepth(de),pe=de)},reset:function(){P=!1,G=null,J=null,pe=null,ce=!1}}}function s(){let P=!1,ce=null,G=null,J=null,pe=null,de=null,Ve=null,Ct=null,Gt=null;return{setTest:function(pt){P||(pt?he(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(pt){ce!==pt&&!P&&(n.stencilMask(pt),ce=pt)},setFunc:function(pt,On,ai){(G!==pt||J!==On||pe!==ai)&&(n.stencilFunc(pt,On,ai),G=pt,J=On,pe=ai)},setOp:function(pt,On,ai){(de!==pt||Ve!==On||Ct!==ai)&&(n.stencilOp(pt,On,ai),de=pt,Ve=On,Ct=ai)},setLocked:function(pt){P=pt},setClear:function(pt){Gt!==pt&&(n.clearStencil(pt),Gt=pt)},reset:function(){P=!1,ce=null,G=null,J=null,pe=null,de=null,Ve=null,Ct=null,Gt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,w=null,M=null,v=null,L=null,T=null,C=new ke(0,0,0),O=0,A=!1,S=null,k=null,q=null,H=null,$=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=se>=2);let le=null,ge={},Re=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),bt=new ht().fromArray(Re),Y=new ht().fromArray(je);function re(P,ce,G,J){let pe=new Uint8Array(4),de=n.createTexture();n.bindTexture(P,de),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<G;Ve++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ce+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return de}let Ee={};Ee[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(ir),et(!1),tt(nd),he(n.CULL_FACE),F(qi);function he(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Ne(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Be(P,ce){return h[P]!==ce?(n.bindFramebuffer(P,ce),h[P]=ce,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ce),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function $e(P,ce){let G=f,J=!1;if(P){G=d.get(ce),G===void 0&&(G=[],d.set(ce,G));let pe=P.textures;if(G.length!==pe.length||G[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ve=pe.length;de<Ve;de++)G[de]=n.COLOR_ATTACHMENT0+de;G.length=pe.length,J=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,J=!0);J&&n.drawBuffers(G)}function Et(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let st={[gs]:n.FUNC_ADD,[Um]:n.FUNC_SUBTRACT,[Bm]:n.FUNC_REVERSE_SUBTRACT};st[zm]=n.MIN,st[Vm]=n.MAX;let kt={[Hm]:n.ZERO,[Gm]:n.ONE,[Wm]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[Km]:n.SRC_ALPHA_SATURATE,[$m]:n.DST_COLOR,[Xm]:n.DST_ALPHA,[qm]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[Ym]:n.ONE_MINUS_DST_COLOR,[jm]:n.ONE_MINUS_DST_ALPHA,[Jm]:n.CONSTANT_COLOR,[Zm]:n.ONE_MINUS_CONSTANT_COLOR,[Qm]:n.CONSTANT_ALPHA,[eg]:n.ONE_MINUS_CONSTANT_ALPHA};function F(P,ce,G,J,pe,de,Ve,Ct,Gt,pt){if(P===qi){b===!0&&(Ne(n.BLEND),b=!1);return}if(b===!1&&(he(n.BLEND),b=!0),P!==Om){if(P!==m||pt!==A){if((p!==gs||v!==gs)&&(n.blendEquation(n.FUNC_ADD),p=gs,v=gs),pt)switch(P){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case id:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case id:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,M=null,L=null,T=null,C.set(0,0,0),O=0,m=P,A=pt}return}pe=pe||ce,de=de||G,Ve=Ve||J,(ce!==p||pe!==v)&&(n.blendEquationSeparate(st[ce],st[pe]),p=ce,v=pe),(G!==w||J!==M||de!==L||Ve!==T)&&(n.blendFuncSeparate(kt[G],kt[J],kt[de],kt[Ve]),w=G,M=J,L=de,T=Ve),(Ct.equals(C)===!1||Gt!==O)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Gt),C.copy(Ct),O=Gt),m=P,A=!1}function Mn(P,ce){P.side===Gn?Ne(n.CULL_FACE):he(n.CULL_FACE);let G=P.side===rn;ce&&(G=!G),et(G),P.blending===Qs&&P.transparent===!1?F(qi):F(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let J=P.stencilWrite;o.setTest(J),J&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(P){S!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),S=P)}function tt(P){P!==Dm?(he(n.CULL_FACE),P!==k&&(P===nd?n.cullFace(n.BACK):P===Fm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),k=P}function Pe(P){P!==q&&(X&&n.lineWidth(P),q=P)}function _t(P,ce,G){P?(he(n.POLYGON_OFFSET_FILL),(H!==ce||$!==G)&&(n.polygonOffset(ce,G),H=ce,$=G)):Ne(n.POLYGON_OFFSET_FILL)}function Ie(P){P?he(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function E(P){P===void 0&&(P=n.TEXTURE0+Q-1),le!==P&&(n.activeTexture(P),le=P)}function y(P,ce,G){G===void 0&&(le===null?G=n.TEXTURE0+Q-1:G=le);let J=ge[G];J===void 0&&(J={type:void 0,texture:void 0},ge[G]=J),(J.type!==P||J.texture!==ce)&&(le!==G&&(n.activeTexture(G),le=G),n.bindTexture(P,ce||Ee[P]),J.type=P,J.texture=ce)}function B(){let P=ge[le];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Le(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Oe(P){bt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),bt.copy(P))}function _e(P){Y.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function nt(P,ce){let G=l.get(ce);G===void 0&&(G=new WeakMap,l.set(ce,G));let J=G.get(P);J===void 0&&(J=n.getUniformBlockIndex(ce,P.name),G.set(P,J))}function We(P,ce){let J=l.get(ce).get(P);c.get(ce)!==J&&(n.uniformBlockBinding(ce,J,P.__bindingPointIndex),c.set(ce,J))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,ge={},h={},d=new WeakMap,f=[],g=null,b=!1,m=null,p=null,w=null,M=null,v=null,L=null,T=null,C=new ke(0,0,0),O=0,A=!1,S=null,k=null,q=null,H=null,$=null,bt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ne,bindFramebuffer:Be,drawBuffers:$e,useProgram:Et,setBlending:F,setMaterial:Mn,setFlipSided:et,setCullFace:tt,setLineWidth:Pe,setPolygonOffset:_t,setScissorTest:Ie,activeTexture:E,bindTexture:y,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:ye,texImage3D:Le,updateUBOMapping:nt,uniformBlockBinding:We,texStorage2D:rt,texStorage3D:te,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:ue,compressedTexSubImage3D:be,scissor:Oe,viewport:_e,reset:vt}}function Qd(n,e,t,i){let s=Ey(i);switch(t){case Cf:return n*e;case kf:return n*e;case If:return n*e*2;case _h:return n*e/s.components*s.byteLength;case wh:return n*e/s.components*s.byteLength;case Pf:return n*e*2/s.components*s.byteLength;case Sh:return n*e*2/s.components*s.byteLength;case Rf:return n*e*3/s.components*s.byteLength;case Tn:return n*e*4/s.components*s.byteLength;case Mh:return n*e*4/s.components*s.byteLength;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(n,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(n,8)*Math.max(e,8)/2;case bl:case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lo:case Nl:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lf:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ol:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(n){switch(n){case xi:case Af:return{byteLength:1,components:1};case Yr:case Ef:case la:return{byteLength:2,components:1};case vh:case yh:return{byteLength:2,components:4};case ys:case xh:case qn:return{byteLength:4,components:1};case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ty(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):Kr("canvas")}function b(E,y,B){let K=1,Z=Ie(E);if((Z.width>B||Z.height>B)&&(K=B/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(K*Z.width),Te=Math.floor(K*Z.height);h===void 0&&(h=g(j,Te));let ue=y?g(j,Te):h;return ue.width=j,ue.height=Te,ue.getContext("2d").drawImage(E,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+Te+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,y,B,K,Z=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=y;if(y===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8)),y===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),y===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8)),y===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),y===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),y===n.RGBA){let Te=Z?Ho:Je.getTransfer(K);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=Te===gt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(E,y){let B;return E?y===null||y===ys||y===ar?B=n.DEPTH24_STENCIL8:y===qn?B=n.DEPTH32F_STENCIL8:y===Yr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ys||y===ar?B=n.DEPTH_COMPONENT24:y===qn?B=n.DEPTH_COMPONENT32F:y===Yr&&(B=n.DEPTH_COMPONENT16),B}function L(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Bt&&E.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),O(y),y.isVideoTexture&&u.delete(y)}function C(E){let y=E.target;y.removeEventListener("dispose",C),S(y)}function O(E){let y=i.get(E);if(y.__webglInit===void 0)return;let B=E.source,K=d.get(B);if(K){let Z=K[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(E),Object.keys(K).length===0&&d.delete(B)}i.remove(E)}function A(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let B=E.source,K=d.get(B);delete K[y.__cacheKey],a.memory.textures--}function S(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let Z=0;Z<y.__webglFramebuffer[K].length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[K][Z]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let K=0,Z=B.length;K<Z;K++){let j=i.get(B[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(B[K])}i.remove(E)}let k=0;function q(){k=0}function H(){let E=k;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function $(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Q(E,y){let B=i.get(E);if(E.isVideoTexture&&Pe(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,E,y);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+y)}function X(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+y)}function se(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Y(B,E,y);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+y)}function W(E,y){let B=i.get(E);if(E.version>0&&B.__version!==E.version){re(B,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+y)}let le={[vs]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[$r]:n.MIRRORED_REPEAT},ge={[Bt]:n.NEAREST,[bh]:n.NEAREST_MIPMAP_NEAREST,[Ys]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Wr]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},Re={[mg]:n.NEVER,[_g]:n.ALWAYS,[gg]:n.LESS,[Ff]:n.LEQUAL,[bg]:n.EQUAL,[yg]:n.GEQUAL,[xg]:n.GREATER,[vg]:n.NOTEQUAL};function je(E,y){if(y.type===qn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===sn||y.magFilter===Wr||y.magFilter===Ys||y.magFilter===Kn||y.minFilter===sn||y.minFilter===Wr||y.minFilter===Ys||y.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,le[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,le[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,le[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ge[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ge[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Re[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Bt||y.minFilter!==Ys&&y.minFilter!==Kn||y.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function bt(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let K=y.source,Z=d.get(K);Z===void 0&&(Z={},d.set(K,Z));let j=$(y);if(j!==E.__cacheKey){Z[j]===void 0&&(Z[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[j].usedTimes++;let Te=Z[E.__cacheKey];Te!==void 0&&(Z[E.__cacheKey].usedTimes--,Te.usedTimes===0&&A(y)),E.__cacheKey=j,E.__webglTexture=Z[j].texture}return B}function Y(E,y,B){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);let Z=bt(E,y),j=y.source;t.bindTexture(K,E.__webglTexture,n.TEXTURE0+B);let Te=i.get(j);if(j.version!==Te.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);let ue=Je.getPrimaries(Je.workingColorSpace),be=y.colorSpace===Gi?null:Je.getPrimaries(y.colorSpace),rt=y.colorSpace===Gi||ue===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let te=b(y.image,!1,s.maxTextureSize);te=_t(y,te);let ye=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),Oe=M(y.internalFormat,ye,Le,y.colorSpace,y.isVideoTexture);je(K,y);let _e,nt=y.mipmaps,We=y.isVideoTexture!==!0,vt=Te.__version===void 0||Z===!0,P=j.dataReady,ce=L(y,te);if(y.isDepthTexture)Oe=v(y.format===or,y.type),vt&&(We?t.texStorage2D(n.TEXTURE_2D,1,Oe,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Oe,te.width,te.height,0,ye,Le,null));else if(y.isDataTexture)if(nt.length>0){We&&vt&&t.texStorage2D(n.TEXTURE_2D,ce,Oe,nt[0].width,nt[0].height);for(let G=0,J=nt.length;G<J;G++)_e=nt[G],We?P&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ye,Le,_e.data):t.texImage2D(n.TEXTURE_2D,G,Oe,_e.width,_e.height,0,ye,Le,_e.data);y.generateMipmaps=!1}else We?(vt&&t.texStorage2D(n.TEXTURE_2D,ce,Oe,te.width,te.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,ye,Le,te.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,te.width,te.height,0,ye,Le,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){We&&vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Oe,nt[0].width,nt[0].height,te.depth);for(let G=0,J=nt.length;G<J;G++)if(_e=nt[G],y.format!==Tn)if(ye!==null)if(We){if(P)if(y.layerUpdates.size>0){let pe=Qd(_e.width,_e.height,y.format,y.type);for(let de of y.layerUpdates){let Ve=_e.data.subarray(de*pe/_e.data.BYTES_PER_ELEMENT,(de+1)*pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,de,_e.width,_e.height,1,ye,Ve)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,_e.width,_e.height,te.depth,ye,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Oe,_e.width,_e.height,te.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,_e.width,_e.height,te.depth,ye,Le,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,G,Oe,_e.width,_e.height,te.depth,0,ye,Le,_e.data)}else{We&&vt&&t.texStorage2D(n.TEXTURE_2D,ce,Oe,nt[0].width,nt[0].height);for(let G=0,J=nt.length;G<J;G++)_e=nt[G],y.format!==Tn?ye!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ye,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,G,Oe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?P&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,_e.width,_e.height,ye,Le,_e.data):t.texImage2D(n.TEXTURE_2D,G,Oe,_e.width,_e.height,0,ye,Le,_e.data)}else if(y.isDataArrayTexture)if(We){if(vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Oe,te.width,te.height,te.depth),P)if(y.layerUpdates.size>0){let G=Qd(te.width,te.height,y.format,y.type);for(let J of y.layerUpdates){let pe=te.data.subarray(J*G/te.data.BYTES_PER_ELEMENT,(J+1)*G/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,ye,Le,pe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Le,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,te.width,te.height,te.depth,0,ye,Le,te.data);else if(y.isData3DTexture)We?(vt&&t.texStorage3D(n.TEXTURE_3D,ce,Oe,te.width,te.height,te.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Le,te.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,te.width,te.height,te.depth,0,ye,Le,te.data);else if(y.isFramebufferTexture){if(vt)if(We)t.texStorage2D(n.TEXTURE_2D,ce,Oe,te.width,te.height);else{let G=te.width,J=te.height;for(let pe=0;pe<ce;pe++)t.texImage2D(n.TEXTURE_2D,pe,Oe,G,J,0,ye,Le,null),G>>=1,J>>=1}}else if(nt.length>0){if(We&&vt){let G=Ie(nt[0]);t.texStorage2D(n.TEXTURE_2D,ce,Oe,G.width,G.height)}for(let G=0,J=nt.length;G<J;G++)_e=nt[G],We?P&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,ye,Le,_e):t.texImage2D(n.TEXTURE_2D,G,Oe,ye,Le,_e);y.generateMipmaps=!1}else if(We){if(vt){let G=Ie(te);t.texStorage2D(n.TEXTURE_2D,ce,Oe,G.width,G.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Le,te)}else t.texImage2D(n.TEXTURE_2D,0,Oe,ye,Le,te);m(y)&&p(K),Te.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function re(E,y,B){if(y.image.length!==6)return;let K=bt(E,y),Z=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let j=i.get(Z);if(Z.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+B);let Te=Je.getPrimaries(Je.workingColorSpace),ue=y.colorSpace===Gi?null:Je.getPrimaries(y.colorSpace),be=y.colorSpace===Gi||Te===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let rt=y.isCompressedTexture||y.image[0].isCompressedTexture,te=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let J=0;J<6;J++)!rt&&!te?ye[J]=b(y.image[J],!0,s.maxCubemapSize):ye[J]=te?y.image[J].image:y.image[J],ye[J]=_t(y,ye[J]);let Le=ye[0],Oe=r.convert(y.format,y.colorSpace),_e=r.convert(y.type),nt=M(y.internalFormat,Oe,_e,y.colorSpace),We=y.isVideoTexture!==!0,vt=j.__version===void 0||K===!0,P=Z.dataReady,ce=L(y,Le);je(n.TEXTURE_CUBE_MAP,y);let G;if(rt){We&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,nt,Le.width,Le.height);for(let J=0;J<6;J++){G=ye[J].mipmaps;for(let pe=0;pe<G.length;pe++){let de=G[pe];y.format!==Tn?Oe!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,de.width,de.height,Oe,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,nt,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,de.width,de.height,Oe,_e,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,nt,de.width,de.height,0,Oe,_e,de.data)}}}else{if(G=y.mipmaps,We&&vt){G.length>0&&ce++;let J=Ie(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,nt,J.width,J.height)}for(let J=0;J<6;J++)if(te){We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye[J].width,ye[J].height,Oe,_e,ye[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,nt,ye[J].width,ye[J].height,0,Oe,_e,ye[J].data);for(let pe=0;pe<G.length;pe++){let Ve=G[pe].image[J].image;We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Ve.width,Ve.height,Oe,_e,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,nt,Ve.width,Ve.height,0,Oe,_e,Ve.data)}}else{We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Oe,_e,ye[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,nt,Oe,_e,ye[J]);for(let pe=0;pe<G.length;pe++){let de=G[pe];We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Oe,_e,de.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,nt,Oe,_e,de.image[J])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),j.__version=Z.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ee(E,y,B,K,Z,j){let Te=r.convert(B.format,B.colorSpace),ue=r.convert(B.type),be=M(B.internalFormat,Te,ue,B.colorSpace),rt=i.get(y),te=i.get(B);if(te.__renderTarget=y,!rt.__hasExternalTextures){let ye=Math.max(1,y.width>>j),Le=Math.max(1,y.height>>j);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,j,be,ye,Le,y.depth,0,Te,ue,null):t.texImage2D(Z,j,be,ye,Le,0,Te,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),tt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Z,te.__webglTexture,0,et(y)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Z,te.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(E,y,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,Z=K&&K.isDepthTexture?K.type:null,j=v(y.stencilBuffer,Z),Te=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=et(y);tt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,j,y.width,y.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,j,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,j,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,E)}else{let K=y.textures;for(let Z=0;Z<K.length;Z++){let j=K[Z],Te=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),be=M(j.internalFormat,Te,ue,j.colorSpace),rt=et(y);B&&tt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,be,y.width,y.height):tt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,be,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,be,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);let Z=K.__webglTexture,j=et(y);if(y.depthTexture.format===er)tt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(y.depthTexture.format===or)tt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Be(E){let y=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ne(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),he(y.__webglDepthbuffer[K],E,!1);else{let Z=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),he(y.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(E,y,B){let K=i.get(E);y!==void 0&&Ee(K.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Be(E)}function Et(E){let y=E.texture,B=i.get(E),K=i.get(y);E.addEventListener("dispose",C);let Z=E.textures,j=E.isWebGLCubeRenderTarget===!0,Te=Z.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ue]=[];for(let be=0;be<y.mipmaps.length;be++)B.__webglFramebuffer[ue][be]=n.createFramebuffer()}else B.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)B.__webglFramebuffer[ue]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ue=0,be=Z.length;ue<be;ue++){let rt=i.get(Z[ue]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&tt(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ue=0;ue<Z.length;ue++){let be=Z[ue];B.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ue]);let rt=r.convert(be.format,be.colorSpace),te=r.convert(be.type),ye=M(be.internalFormat,rt,te,be.colorSpace,E.isXRRenderTarget===!0),Le=et(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ye,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,B.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),he(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),je(n.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Ee(B.__webglFramebuffer[ue][be],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else Ee(B.__webglFramebuffer[ue],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,be=Z.length;ue<be;ue++){let rt=Z[ue],te=i.get(rt);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),je(n.TEXTURE_2D,rt),Ee(B.__webglFramebuffer,E,rt,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),m(rt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),je(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Ee(B.__webglFramebuffer[be],E,y,n.COLOR_ATTACHMENT0,ue,be);else Ee(B.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,ue,0);m(y)&&p(ue),t.unbindTexture()}E.depthBuffer&&Be(E)}function st(E){let y=E.textures;for(let B=0,K=y.length;B<K;B++){let Z=y[B];if(m(Z)){let j=w(E),Te=i.get(Z).__webglTexture;t.bindTexture(j,Te),p(j),t.unbindTexture()}}}let kt=[],F=[];function Mn(E){if(E.samples>0){if(tt(E)===!1){let y=E.textures,B=E.width,K=E.height,Z=n.COLOR_BUFFER_BIT,j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(E),ue=y.length>1;if(ue)for(let be=0;be<y.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<y.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let rt=i.get(y[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,Z,n.NEAREST),c===!0&&(kt.length=0,F.length=0,kt.push(n.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(kt.push(j),F.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let be=0;be<y.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let rt=i.get(y[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,rt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function et(E){return Math.min(s.maxSamples,E.samples)}function tt(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(E){let y=a.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function _t(E,y){let B=E.colorSpace,K=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==$t&&B!==Gi&&(Je.getTransfer(B)===gt?(K!==Tn||Z!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function Ie(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=$e,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=tt}function Cy(n,e){function t(i,s=Gi){let r,a=Je.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.BYTE;if(i===Ef)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===xh)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===la)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Rf)return n.RGB;if(i===Tn)return n.RGBA;if(i===kf)return n.LUMINANCE;if(i===If)return n.LUMINANCE_ALPHA;if(i===er)return n.DEPTH_COMPONENT;if(i===or)return n.DEPTH_STENCIL;if(i===_h)return n.RED;if(i===wh)return n.RED_INTEGER;if(i===Pf)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===Mh)return n.RGBA_INTEGER;if(i===ro||i===ao||i===oo||i===co)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===xl||i===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===xl)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yl||i===_l||i===wl||i===Sl||i===Ml||i===Al||i===El||i===Tl||i===Cl||i===Rl||i===kl||i===Il||i===Pl||i===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Al)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===El)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Il)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lo||i===Nl||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lo)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lf||i===Fl||i===Ol||i===Ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ql=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mn=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ry={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iy=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Ht,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:ky,fragmentShader:Iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new vo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends vi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,b=new eh,m=t.getContextAttributes(),p=null,w=null,M=[],v=[],L=new Xe,T=null,C=new It;C.viewport=new ht;let O=new It;O.viewport=new ht;let A=[C,O],S=new Ql,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=M[Y];return re===void 0&&(re=new jr,M[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=M[Y];return re===void 0&&(re=new jr,M[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=M[Y];return re===void 0&&(re=new jr,M[Y]=re),re.getHandSpace()};function H(Y){let re=v.indexOf(Y.inputSource);if(re===-1)return;let Ee=M[re];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,l||a),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<M.length;Y++){let re=v[Y];re!==null&&(v[Y]=null,M[Y].disconnect(re))}k=null,q=null,b.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,w=null,bt.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new yi(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,Ee=null,he=null;m.depth&&(he=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?or:er,Ee=m.stencil?ar:ys);let Ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new yi(d.textureWidth,d.textureHeight,{format:Tn,type:xi,depthTexture:new _o(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(Y){for(let re=0;re<Y.removed.length;re++){let Ee=Y.removed[re],he=v.indexOf(Ee);he>=0&&(v[he]=null,M[he].disconnect(Ee))}for(let re=0;re<Y.added.length;re++){let Ee=Y.added[re],he=v.indexOf(Ee);if(he===-1){for(let Be=0;Be<M.length;Be++)if(Be>=v.length){v.push(Ee),he=Be;break}else if(v[Be]===null){v[Be]=Ee,he=Be;break}if(he===-1)break}let Ne=M[he];Ne&&Ne.connect(Ee)}}let X=new I,se=new I;function W(Y,re,Ee){X.setFromMatrixPosition(re.matrixWorld),se.setFromMatrixPosition(Ee.matrixWorld);let he=X.distanceTo(se),Ne=re.projectionMatrix.elements,Be=Ee.projectionMatrix.elements,$e=Ne[14]/(Ne[10]-1),Et=Ne[14]/(Ne[10]+1),st=(Ne[9]+1)/Ne[5],kt=(Ne[9]-1)/Ne[5],F=(Ne[8]-1)/Ne[0],Mn=(Be[8]+1)/Be[0],et=$e*F,tt=$e*Mn,Pe=he/(-F+Mn),_t=Pe*-F;if(re.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ne[10]===-1)Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Ie=$e+Pe,E=Et+Pe,y=et-_t,B=tt+(he-_t),K=st*Et/E*Ie,Z=kt*Et/E*Ie;Y.projectionMatrix.makePerspective(y,B,K,Z,Ie,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function le(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let re=Y.near,Ee=Y.far;b.texture!==null&&(b.depthNear>0&&(re=b.depthNear),b.depthFar>0&&(Ee=b.depthFar)),S.near=O.near=C.near=re,S.far=O.far=C.far=Ee,(k!==S.near||q!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),k=S.near,q=S.far),C.layers.mask=Y.layers.mask|2,O.layers.mask=Y.layers.mask|4,S.layers.mask=C.layers.mask|O.layers.mask;let he=Y.parent,Ne=S.cameras;le(S,he);for(let Be=0;Be<Ne.length;Be++)le(Ne[Be],he);Ne.length===2?W(S,C,O):S.projectionMatrix.copy(C.projectionMatrix),ge(Y,S,he)};function ge(Y,re,Ee){Ee===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)};let Re=null;function je(Y,re){if(u=re.getViewerPose(l||a),g=re,u!==null){let Ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let he=!1;Ee.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let Be=0;Be<Ee.length;Be++){let $e=Ee[Be],Et=null;if(f!==null)Et=f.getViewport($e);else{let kt=h.getViewSubImage(d,$e);Et=kt.viewport,Be===0&&(e.setRenderTargetTextures(w,kt.colorTexture,d.ignoreDepthValues?void 0:kt.depthStencilTexture),e.setRenderTarget(w))}let st=A[Be];st===void 0&&(st=new It,st.layers.enable(Be),st.viewport=new ht,A[Be]=st),st.matrix.fromArray($e.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray($e.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Et.x,Et.y,Et.width,Et.height),Be===0&&(S.matrix.copy(st.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(st)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Be=h.getDepthInformation(Ee[0]);Be&&Be.isValid&&Be.texture&&b.init(e,Be,s.renderState)}}for(let Ee=0;Ee<M.length;Ee++){let he=v[Ee],Ne=M[Ee];he!==null&&Ne!==void 0&&Ne.update(he,re,l||a)}Re&&Re(Y,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let bt=new zf;bt.setAnimationLoop(je),this.setAnimationLoop=function(Y){Re=Y},this.dispose=function(){}}},ps=new Zn,Py=new ze;function Ly(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,w,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),M=w.envMap,v=w.envMapRotation;M&&(m.envMap.value=M,ps.copy(v),ps.x*=-1,ps.y*=-1,ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(ps)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ny(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let v=M.program;i.uniformBlockBinding(w,v)}function l(w,M){let v=s[w.id];v===void 0&&(g(w),v=u(w),s[w.id]=v,w.addEventListener("dispose",m));let L=M.program;i.updateUBOMapping(w,L);let T=e.render.frame;r[w.id]!==T&&(d(w),r[w.id]=T)}function u(w){let M=h();w.__bindingPointIndex=M;let v=n.createBuffer(),L=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=s[w.id],v=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,C=v.length;T<C;T++){let O=Array.isArray(v[T])?v[T]:[v[T]];for(let A=0,S=O.length;A<S;A++){let k=O[A];if(f(k,T,A,L)===!0){let q=k.__offset,H=Array.isArray(k.value)?k.value:[k.value],$=0;for(let Q=0;Q<H.length;Q++){let X=H[Q],se=b(X);typeof X=="number"||typeof X=="boolean"?(k.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,q+$,k.__data)):X.isMatrix3?(k.__data[0]=X.elements[0],k.__data[1]=X.elements[1],k.__data[2]=X.elements[2],k.__data[3]=0,k.__data[4]=X.elements[3],k.__data[5]=X.elements[4],k.__data[6]=X.elements[5],k.__data[7]=0,k.__data[8]=X.elements[6],k.__data[9]=X.elements[7],k.__data[10]=X.elements[8],k.__data[11]=0):(X.toArray(k.__data,$),$+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,M,v,L){let T=w.value,C=M+"_"+v;if(L[C]===void 0)return typeof T=="number"||typeof T=="boolean"?L[C]=T:L[C]=T.clone(),!0;{let O=L[C];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return L[C]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function g(w){let M=w.uniforms,v=0,L=16;for(let C=0,O=M.length;C<O;C++){let A=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,k=A.length;S<k;S++){let q=A[S],H=Array.isArray(q.value)?q.value:[q.value];for(let $=0,Q=H.length;$<Q;$++){let X=H[$],se=b(X),W=v%L,le=W%se.boundary,ge=W+le;v+=le,ge!==0&&L-ge<se.storage&&(v+=L-ge),q.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=se.storage}}}let T=v%L;return T>0&&(v+=L-T),w.__size=v,w.__cache={},this}function b(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var fr=class{constructor(e={}){let{canvas:t=Ug(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=Xi,this.toneMappingExposure=1;let v=this,L=!1,T=0,C=0,O=null,A=-1,S=null,k=new ht,q=new ht,H=null,$=new ke(0),Q=0,X=t.width,se=t.height,W=1,le=null,ge=null,Re=new ht(0,0,X,se),je=new ht(0,0,X,se),bt=!1,Y=new Qr,re=!1,Ee=!1,he=new ze,Ne=new ze,Be=new I,$e=new ht,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function kt(){return O===null?W:1}let F=i;function Mn(_,N){return t.getContext(_,N)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",de,!1),F===null){let N="webgl2";if(F=Mn(N,_),F===null)throw Mn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let et,tt,Pe,_t,Ie,E,y,B,K,Z,j,Te,ue,be,rt,te,ye,Le,Oe,_e,nt,We,vt,P;function ce(){et=new Kx(F),et.init(),We=new Cy(F,et),tt=new Wx(F,et,e,We),Pe=new Ay(F,et),tt.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),_t=new Qx(F),Ie=new dy,E=new Ty(F,et,Pe,Ie,tt,We,_t),y=new Xx(v),B=new Yx(v),K=new a0(F),vt=new Hx(F,K),Z=new Jx(F,K,_t,vt),j=new tv(F,Z,K,_t),Oe=new ev(F,tt,E),te=new qx(Ie),Te=new uy(v,y,B,et,tt,vt,te),ue=new Ly(v,Ie),be=new py,rt=new yy(et),Le=new Vx(v,y,B,Pe,j,f,c),ye=new Sy(v,j,tt),P=new Ny(F,_t,tt,Pe),_e=new Gx(F,et,_t),nt=new Zx(F,et,_t),_t.programs=Te.programs,v.capabilities=tt,v.extensions=et,v.properties=Ie,v.renderLists=be,v.shadowMap=ye,v.state=Pe,v.info=_t}ce();let G=new th(v,F);this.xr=G,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=et.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=et.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(_){_!==void 0&&(W=_,this.setSize(X,se,!1))},this.getSize=function(_){return _.set(X,se)},this.setSize=function(_,N,z=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=_,se=N,t.width=Math.floor(_*W),t.height=Math.floor(N*W),z===!0&&(t.style.width=_+"px",t.style.height=N+"px"),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set(X*W,se*W).floor()},this.setDrawingBufferSize=function(_,N,z){X=_,se=N,W=z,t.width=Math.floor(_*z),t.height=Math.floor(N*z),this.setViewport(0,0,_,N)},this.getCurrentViewport=function(_){return _.copy(k)},this.getViewport=function(_){return _.copy(Re)},this.setViewport=function(_,N,z,V){_.isVector4?Re.set(_.x,_.y,_.z,_.w):Re.set(_,N,z,V),Pe.viewport(k.copy(Re).multiplyScalar(W).round())},this.getScissor=function(_){return _.copy(je)},this.setScissor=function(_,N,z,V){_.isVector4?je.set(_.x,_.y,_.z,_.w):je.set(_,N,z,V),Pe.scissor(q.copy(je).multiplyScalar(W).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(_){Pe.setScissorTest(bt=_)},this.setOpaqueSort=function(_){le=_},this.setTransparentSort=function(_){ge=_},this.getClearColor=function(_){return _.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(_=!0,N=!0,z=!0){let V=0;if(_){let D=!1;if(O!==null){let ne=O.texture.format;D=ne===Mh||ne===Sh||ne===wh}if(D){let ne=O.texture.type,fe=ne===xi||ne===ys||ne===Yr||ne===ar||ne===vh||ne===yh,Se=Le.getClearColor(),Me=Le.getClearAlpha(),Ue=Se.r,He=Se.g,Ae=Se.b;fe?(g[0]=Ue,g[1]=He,g[2]=Ae,g[3]=Me,F.clearBufferuiv(F.COLOR,0,g)):(b[0]=Ue,b[1]=He,b[2]=Ae,b[3]=Me,F.clearBufferiv(F.COLOR,0,b))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT),z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),be.dispose(),rt.dispose(),Ie.dispose(),y.dispose(),B.dispose(),j.dispose(),vt.dispose(),P.dispose(),Te.dispose(),G.dispose(),G.removeEventListener("sessionstart",$u),G.removeEventListener("sessionend",Yu),cs.stop()};function J(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let _=_t.autoReset,N=ye.enabled,z=ye.autoUpdate,V=ye.needsUpdate,D=ye.type;ce(),_t.autoReset=_,ye.enabled=N,ye.autoUpdate=z,ye.needsUpdate=V,ye.type=D}function de(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ve(_){let N=_.target;N.removeEventListener("dispose",Ve),Ct(N)}function Ct(_){Gt(_),Ie.remove(_)}function Gt(_){let N=Ie.get(_).programs;N!==void 0&&(N.forEach(function(z){Te.releaseProgram(z)}),_.isShaderMaterial&&Te.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,z,V,D,ne){N===null&&(N=Et);let fe=D.isMesh&&D.matrixWorld.determinant()<0,Se=Pm(_,N,z,V,D);Pe.setMaterial(V,fe);let Me=z.index,Ue=1;if(V.wireframe===!0){if(Me=Z.getWireframeAttribute(z),Me===void 0)return;Ue=2}let He=z.drawRange,Ae=z.attributes.position,ct=He.start*Ue,yt=(He.start+He.count)*Ue;ne!==null&&(ct=Math.max(ct,ne.start*Ue),yt=Math.min(yt,(ne.start+ne.count)*Ue)),Me!==null?(ct=Math.max(ct,0),yt=Math.min(yt,Me.count)):Ae!=null&&(ct=Math.max(ct,0),yt=Math.min(yt,Ae.count));let wt=yt-ct;if(wt<0||wt===1/0)return;vt.setup(D,V,Se,z,Me);let nn,ut=_e;if(Me!==null&&(nn=K.get(Me),ut=nt,ut.setIndex(nn)),D.isMesh)V.wireframe===!0?(Pe.setLineWidth(V.wireframeLinewidth*kt()),ut.setMode(F.LINES)):ut.setMode(F.TRIANGLES);else if(D.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),Pe.setLineWidth(Ce*kt()),D.isLineSegments?ut.setMode(F.LINES):D.isLineLoop?ut.setMode(F.LINE_LOOP):ut.setMode(F.LINE_STRIP)}else D.isPoints?ut.setMode(F.POINTS):D.isSprite&&ut.setMode(F.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ut.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ut.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ce=D._multiDrawStarts,oi=D._multiDrawCounts,dt=D._multiDrawCount,Un=Me?K.get(Me).bytesPerElement:1,Ls=Ie.get(V).currentProgram.getUniforms();for(let dn=0;dn<dt;dn++)Ls.setValue(F,"_gl_DrawID",dn),ut.render(Ce[dn]/Un,oi[dn])}else if(D.isInstancedMesh)ut.renderInstances(ct,wt,D.count);else if(z.isInstancedBufferGeometry){let Ce=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,oi=Math.min(z.instanceCount,Ce);ut.renderInstances(ct,wt,oi)}else ut.render(ct,wt)};function pt(_,N,z){_.transparent===!0&&_.side===Gn&&_.forceSinglePass===!1?(_.side=rn,_.needsUpdate=!0,Ia(_,N,z),_.side=Jn,_.needsUpdate=!0,Ia(_,N,z),_.side=Gn):Ia(_,N,z)}this.compile=function(_,N,z=null){z===null&&(z=_),p=rt.get(z),p.init(N),M.push(p),z.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),_!==z&&_.traverseVisible(function(D){D.isLight&&D.layers.test(N.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();let V=new Set;return _.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let ne=D.material;if(ne)if(Array.isArray(ne))for(let fe=0;fe<ne.length;fe++){let Se=ne[fe];pt(Se,z,D),V.add(Se)}else pt(ne,z,D),V.add(ne)}),M.pop(),p=null,V},this.compileAsync=function(_,N,z=null){let V=this.compile(_,N,z);return new Promise(D=>{function ne(){if(V.forEach(function(fe){Ie.get(fe).currentProgram.isReady()&&V.delete(fe)}),V.size===0){D(_);return}setTimeout(ne,10)}et.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let On=null;function ai(_){On&&On(_)}function $u(){cs.stop()}function Yu(){cs.start()}let cs=new zf;cs.setAnimationLoop(ai),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(_){On=_,G.setAnimationLoop(_),_===null?cs.stop():cs.start()},G.addEventListener("sessionstart",$u),G.addEventListener("sessionend",Yu),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(N),N=G.getCamera()),_.isScene===!0&&_.onBeforeRender(v,_,N,O),p=rt.get(_,M.length),p.init(N),M.push(p),Ne.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ne),Ee=this.localClippingEnabled,re=te.init(this.clippingPlanes,Ee),m=be.get(_,w.length),m.init(),w.push(m),G.enabled===!0&&G.isPresenting===!0){let ne=v.xr.getDepthSensingMesh();ne!==null&&Sc(ne,N,-1/0,v.sortObjects)}Sc(_,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(le,ge),st=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,st&&Le.addToRenderList(m,_),this.info.render.frame++,re===!0&&te.beginShadows();let z=p.state.shadowsArray;ye.render(z,_,N),re===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,D=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ne=N.cameras;if(D.length>0)for(let fe=0,Se=ne.length;fe<Se;fe++){let Me=ne[fe];Ju(V,D,_,Me)}st&&Le.render(_);for(let fe=0,Se=ne.length;fe<Se;fe++){let Me=ne[fe];Ku(m,_,Me,Me.viewport)}}else D.length>0&&Ju(V,D,_,N),st&&Le.render(_),Ku(m,_,N);O!==null&&(E.updateMultisampleRenderTarget(O),E.updateRenderTargetMipmap(O)),_.isScene===!0&&_.onAfterRender(v,_,N),vt.resetDefaultState(),A=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],re===!0&&te.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Sc(_,N,z,V){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Y.intersectsSprite(_)){V&&$e.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ne);let fe=j.update(_),Se=_.material;Se.visible&&m.push(_,fe,Se,z,$e.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Y.intersectsObject(_))){let fe=j.update(_),Se=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),$e.copy(_.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$e.copy(fe.boundingSphere.center)),$e.applyMatrix4(_.matrixWorld).applyMatrix4(Ne)),Array.isArray(Se)){let Me=fe.groups;for(let Ue=0,He=Me.length;Ue<He;Ue++){let Ae=Me[Ue],ct=Se[Ae.materialIndex];ct&&ct.visible&&m.push(_,fe,ct,z,$e.z,Ae)}}else Se.visible&&m.push(_,fe,Se,z,$e.z,null)}}let ne=_.children;for(let fe=0,Se=ne.length;fe<Se;fe++)Sc(ne[fe],N,z,V)}function Ku(_,N,z,V){let D=_.opaque,ne=_.transmissive,fe=_.transparent;p.setupLightsView(z),re===!0&&te.setGlobalState(v.clippingPlanes,z),V&&Pe.viewport(k.copy(V)),D.length>0&&ka(D,N,z),ne.length>0&&ka(ne,N,z),fe.length>0&&ka(fe,N,z),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Ju(_,N,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new yi(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?la:xi,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ne=p.state.transmissionRenderTarget[V.id],fe=V.viewport||k;ne.setSize(fe.z,fe.w);let Se=v.getRenderTarget();v.setRenderTarget(ne),v.getClearColor($),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),st&&Le.render(z);let Me=v.toneMapping;v.toneMapping=Xi;let Ue=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),re===!0&&te.setGlobalState(v.clippingPlanes,V),ka(_,z,V),E.updateMultisampleRenderTarget(ne),E.updateRenderTargetMipmap(ne),et.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ae=0,ct=N.length;Ae<ct;Ae++){let yt=N[Ae],wt=yt.object,nn=yt.geometry,ut=yt.material,Ce=yt.group;if(ut.side===Gn&&wt.layers.test(V.layers)){let oi=ut.side;ut.side=rn,ut.needsUpdate=!0,Zu(wt,z,V,nn,ut,Ce),ut.side=oi,ut.needsUpdate=!0,He=!0}}He===!0&&(E.updateMultisampleRenderTarget(ne),E.updateRenderTargetMipmap(ne))}v.setRenderTarget(Se),v.setClearColor($,Q),Ue!==void 0&&(V.viewport=Ue),v.toneMapping=Me}function ka(_,N,z){let V=N.isScene===!0?N.overrideMaterial:null;for(let D=0,ne=_.length;D<ne;D++){let fe=_[D],Se=fe.object,Me=fe.geometry,Ue=V===null?fe.material:V,He=fe.group;Se.layers.test(z.layers)&&Zu(Se,N,z,Me,Ue,He)}}function Zu(_,N,z,V,D,ne){_.onBeforeRender(v,N,z,V,D,ne),_.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),D.onBeforeRender(v,N,z,V,_,ne),D.transparent===!0&&D.side===Gn&&D.forceSinglePass===!1?(D.side=rn,D.needsUpdate=!0,v.renderBufferDirect(z,N,V,D,_,ne),D.side=Jn,D.needsUpdate=!0,v.renderBufferDirect(z,N,V,D,_,ne),D.side=Gn):v.renderBufferDirect(z,N,V,D,_,ne),_.onAfterRender(v,N,z,V,D,ne)}function Ia(_,N,z){N.isScene!==!0&&(N=Et);let V=Ie.get(_),D=p.state.lights,ne=p.state.shadowsArray,fe=D.state.version,Se=Te.getParameters(_,D.state,ne,N,z),Me=Te.getProgramCacheKey(Se),Ue=V.programs;V.environment=_.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(_.isMeshStandardMaterial?B:y).get(_.envMap||V.environment),V.envMapRotation=V.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,Ue===void 0&&(_.addEventListener("dispose",Ve),Ue=new Map,V.programs=Ue);let He=Ue.get(Me);if(He!==void 0){if(V.currentProgram===He&&V.lightsStateVersion===fe)return ed(_,Se),He}else Se.uniforms=Te.getUniforms(_),_.onBeforeCompile(Se,v),He=Te.acquireProgram(Se,Me),Ue.set(Me,He),V.uniforms=Se.uniforms;let Ae=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ae.clippingPlanes=te.uniform),ed(_,Se),V.needsLights=Nm(_),V.lightsStateVersion=fe,V.needsLights&&(Ae.ambientLightColor.value=D.state.ambient,Ae.lightProbe.value=D.state.probe,Ae.directionalLights.value=D.state.directional,Ae.directionalLightShadows.value=D.state.directionalShadow,Ae.spotLights.value=D.state.spot,Ae.spotLightShadows.value=D.state.spotShadow,Ae.rectAreaLights.value=D.state.rectArea,Ae.ltc_1.value=D.state.rectAreaLTC1,Ae.ltc_2.value=D.state.rectAreaLTC2,Ae.pointLights.value=D.state.point,Ae.pointLightShadows.value=D.state.pointShadow,Ae.hemisphereLights.value=D.state.hemi,Ae.directionalShadowMap.value=D.state.directionalShadowMap,Ae.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ae.spotShadowMap.value=D.state.spotShadowMap,Ae.spotLightMatrix.value=D.state.spotLightMatrix,Ae.spotLightMap.value=D.state.spotLightMap,Ae.pointShadowMap.value=D.state.pointShadowMap,Ae.pointShadowMatrix.value=D.state.pointShadowMatrix),V.currentProgram=He,V.uniformsList=null,He}function Qu(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=nr.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function ed(_,N){let z=Ie.get(_);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Pm(_,N,z,V,D){N.isScene!==!0&&(N=Et),E.resetTextureUnits();let ne=N.fog,fe=V.isMeshStandardMaterial?N.environment:null,Se=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$t,Me=(V.isMeshStandardMaterial?B:y).get(V.envMap||fe),Ue=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,He=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ae=!!z.morphAttributes.position,ct=!!z.morphAttributes.normal,yt=!!z.morphAttributes.color,wt=Xi;V.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(wt=v.toneMapping);let nn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ut=nn!==void 0?nn.length:0,Ce=Ie.get(V),oi=p.state.lights;if(re===!0&&(Ee===!0||_!==S)){let An=_===S&&V.id===A;te.setState(V,_,An)}let dt=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==oi.state.version||Ce.outputColorSpace!==Se||D.isBatchedMesh&&Ce.batching===!1||!D.isBatchedMesh&&Ce.batching===!0||D.isBatchedMesh&&Ce.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Ce.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Ce.instancing===!1||!D.isInstancedMesh&&Ce.instancing===!0||D.isSkinnedMesh&&Ce.skinning===!1||!D.isSkinnedMesh&&Ce.skinning===!0||D.isInstancedMesh&&Ce.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ce.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ce.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ce.instancingMorph===!1&&D.morphTexture!==null||Ce.envMap!==Me||V.fog===!0&&Ce.fog!==ne||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==te.numPlanes||Ce.numIntersection!==te.numIntersection)||Ce.vertexAlphas!==Ue||Ce.vertexTangents!==He||Ce.morphTargets!==Ae||Ce.morphNormals!==ct||Ce.morphColors!==yt||Ce.toneMapping!==wt||Ce.morphTargetsCount!==ut)&&(dt=!0):(dt=!0,Ce.__version=V.version);let Un=Ce.currentProgram;dt===!0&&(Un=Ia(V,N,D));let Ls=!1,dn=!1,Pr=!1,St=Un.getUniforms(),$n=Ce.uniforms;if(Pe.useProgram(Un.program)&&(Ls=!0,dn=!0,Pr=!0),V.id!==A&&(A=V.id,dn=!0),Ls||S!==_){Pe.buffers.depth.getReversed()?(he.copy(_.projectionMatrix),zg(he),Vg(he),St.setValue(F,"projectionMatrix",he)):St.setValue(F,"projectionMatrix",_.projectionMatrix),St.setValue(F,"viewMatrix",_.matrixWorldInverse);let Di=St.map.cameraPosition;Di!==void 0&&Di.setValue(F,Be.setFromMatrixPosition(_.matrixWorld)),tt.logarithmicDepthBuffer&&St.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),S!==_&&(S=_,dn=!0,Pr=!0)}if(D.isSkinnedMesh){St.setOptional(F,D,"bindMatrix"),St.setOptional(F,D,"bindMatrixInverse");let An=D.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),St.setValue(F,"boneTexture",An.boneTexture,E))}D.isBatchedMesh&&(St.setOptional(F,D,"batchingTexture"),St.setValue(F,"batchingTexture",D._matricesTexture,E),St.setOptional(F,D,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",D._indirectTexture,E),St.setOptional(F,D,"batchingColorTexture"),D._colorsTexture!==null&&St.setValue(F,"batchingColorTexture",D._colorsTexture,E));let Lr=z.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&Oe.update(D,z,Un),(dn||Ce.receiveShadow!==D.receiveShadow)&&(Ce.receiveShadow=D.receiveShadow,St.setValue(F,"receiveShadow",D.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($n.envMap.value=Me,$n.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&($n.envMapIntensity.value=N.environmentIntensity),dn&&(St.setValue(F,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&Lm($n,Pr),ne&&V.fog===!0&&ue.refreshFogUniforms($n,ne),ue.refreshMaterialUniforms($n,V,W,se,p.state.transmissionRenderTarget[_.id]),nr.upload(F,Qu(Ce),$n,E)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(nr.upload(F,Qu(Ce),$n,E),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(F,"center",D.center),St.setValue(F,"modelViewMatrix",D.modelViewMatrix),St.setValue(F,"normalMatrix",D.normalMatrix),St.setValue(F,"modelMatrix",D.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let An=V.uniformsGroups;for(let Di=0,Fi=An.length;Di<Fi;Di++){let td=An[Di];P.update(td,Un),P.bind(td,Un)}}return Un}function Lm(_,N){_.ambientLightColor.needsUpdate=N,_.lightProbe.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function Nm(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(_,N,z){Ie.get(_.texture).__webglTexture=N,Ie.get(_.depthTexture).__webglTexture=z;let V=Ie.get(_);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,N){let z=Ie.get(_);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(_,N=0,z=0){O=_,T=N,C=z;let V=!0,D=null,ne=!1,fe=!1;if(_){let Me=Ie.get(_);if(Me.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)E.setupRenderTarget(_);else if(Me.__hasExternalTextures)E.rebindTextures(_,Ie.get(_.texture).__webglTexture,Ie.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ae=_.depthTexture;if(Me.__boundDepthTexture!==Ae){if(Ae!==null&&Ie.has(Ae)&&(_.width!==Ae.image.width||_.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(_)}}let Ue=_.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(fe=!0);let He=Ie.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(He[N])?D=He[N][z]:D=He[N],ne=!0):_.samples>0&&E.useMultisampledRTT(_)===!1?D=Ie.get(_).__webglMultisampledFramebuffer:Array.isArray(He)?D=He[z]:D=He,k.copy(_.viewport),q.copy(_.scissor),H=_.scissorTest}else k.copy(Re).multiplyScalar(W).floor(),q.copy(je).multiplyScalar(W).floor(),H=bt;if(Pe.bindFramebuffer(F.FRAMEBUFFER,D)&&V&&Pe.drawBuffers(_,D),Pe.viewport(k),Pe.scissor(q),Pe.setScissorTest(H),ne){let Me=Ie.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,z)}else if(fe){let Me=Ie.get(_.texture),Ue=N||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,z||0,Ue)}A=-1},this.readRenderTargetPixels=function(_,N,z,V,D,ne,fe){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){Pe.bindFramebuffer(F.FRAMEBUFFER,Se);try{let Me=_.texture,Ue=Me.format,He=Me.type;if(!tt.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-V&&z>=0&&z<=_.height-D&&F.readPixels(N,z,V,D,We.convert(Ue),We.convert(He),ne)}finally{let Me=O!==null?Ie.get(O).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(_,N,z,V,D,ne,fe){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&fe!==void 0&&(Se=Se[fe]),Se){let Me=_.texture,Ue=Me.format,He=Me.type;if(!tt.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=_.width-V&&z>=0&&z<=_.height-D){Pe.bindFramebuffer(F.FRAMEBUFFER,Se);let Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,ne.byteLength,F.STREAM_READ),F.readPixels(N,z,V,D,We.convert(Ue),We.convert(He),0);let ct=O!==null?Ie.get(O).__webglFramebuffer:null;Pe.bindFramebuffer(F.FRAMEBUFFER,ct);let yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bg(F,yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ne),F.deleteBuffer(Ae),F.deleteSync(yt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,N=null,z=0){_.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,_=arguments[1]);let V=Math.pow(2,-z),D=Math.floor(_.image.width*V),ne=Math.floor(_.image.height*V),fe=N!==null?N.x:0,Se=N!==null?N.y:0;E.setTexture2D(_,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,fe,Se,D,ne),Pe.unbindTexture()},this.copyTextureToTexture=function(_,N,z=null,V=null,D=0){_.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,_=arguments[1],N=arguments[2],D=arguments[3]||0,z=null);let ne,fe,Se,Me,Ue,He,Ae,ct,yt,wt=_.isCompressedTexture?_.mipmaps[D]:_.image;z!==null?(ne=z.max.x-z.min.x,fe=z.max.y-z.min.y,Se=z.isBox3?z.max.z-z.min.z:1,Me=z.min.x,Ue=z.min.y,He=z.isBox3?z.min.z:0):(ne=wt.width,fe=wt.height,Se=wt.depth||1,Me=0,Ue=0,He=0),V!==null?(Ae=V.x,ct=V.y,yt=V.z):(Ae=0,ct=0,yt=0);let nn=We.convert(N.format),ut=We.convert(N.type),Ce;N.isData3DTexture?(E.setTexture3D(N,0),Ce=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Ce=F.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Ce=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let oi=F.getParameter(F.UNPACK_ROW_LENGTH),dt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Un=F.getParameter(F.UNPACK_SKIP_PIXELS),Ls=F.getParameter(F.UNPACK_SKIP_ROWS),dn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,wt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),F.pixelStorei(F.UNPACK_SKIP_IMAGES,He);let Pr=_.isDataArrayTexture||_.isData3DTexture,St=N.isDataArrayTexture||N.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let $n=Ie.get(_),Lr=Ie.get(N),An=Ie.get($n.__renderTarget),Di=Ie.get(Lr.__renderTarget);Pe.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),Pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Fi=0;Fi<Se;Fi++)Pr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(_).__webglTexture,D,He+Fi),_.isDepthTexture?(St&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,D,yt+Fi),F.blitFramebuffer(Me,Ue,ne,fe,Ae,ct,ne,fe,F.DEPTH_BUFFER_BIT,F.NEAREST)):St?F.copyTexSubImage3D(Ce,D,Ae,ct,yt+Fi,Me,Ue,ne,fe):F.copyTexSubImage2D(Ce,D,Ae,ct,yt+Fi,Me,Ue,ne,fe);Pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else St?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(Ce,D,Ae,ct,yt,ne,fe,Se,nn,ut,wt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,D,Ae,ct,yt,ne,fe,Se,nn,wt.data):F.texSubImage3D(Ce,D,Ae,ct,yt,ne,fe,Se,nn,ut,wt):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,D,Ae,ct,ne,fe,nn,ut,wt.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,D,Ae,ct,wt.width,wt.height,nn,wt.data):F.texSubImage2D(F.TEXTURE_2D,D,Ae,ct,ne,fe,nn,ut,wt);F.pixelStorei(F.UNPACK_ROW_LENGTH,oi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,dt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Un),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ls),F.pixelStorei(F.UNPACK_SKIP_IMAGES,dn),D===0&&N.generateMipmaps&&F.generateMipmap(Ce),Pe.unbindTexture()},this.copyTextureToTexture3D=function(_,N,z=null,V=null,D=0){return _.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,_=arguments[2],N=arguments[3],D=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,N,z,V,D)},this.initRenderTarget=function(_){Ie.get(_).__webglFramebuffer===void 0&&E.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?E.setTextureCube(_,0):_.isData3DTexture?E.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?E.setTexture2DArray(_,0):E.setTexture2D(_,0),Pe.unbindTexture()},this.resetState=function(){T=0,C=0,O=null,Pe.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var wo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pr=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new I,ta=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ef=new I,tf=new ht,nf=new ht,Dy=new I,sf=new ze,Za=new I,Jc=new gn,rf=new ze,Zc=new _s,So=class extends Ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ad,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jc.copy(this.boundingSphere),Jc.applyMatrix4(s),e.ray.intersectsSphere(Jc)!==!1&&(rf.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(rf),!(this.boundingBox!==null&&Zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ad?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;tf.fromBufferAttribute(s.attributes.skinIndex,e),nf.fromBufferAttribute(s.attributes.skinWeight,e),ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=nf.getComponent(r);if(a!==0){let o=tf.getComponent(r);sf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Dy.copy(ef).applyMatrix4(sf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},na=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mo=class extends Ht{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Bt,u=Bt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new ze,Fy=new ze,Ao=class n{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Fy;af.multiplyMatrices(o,t[r]),af.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Mo(t,e,e,Tn,qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new na),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ws=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new ze,of=new ze,Qa=[],cf=new jt,Oy=new ze,Ur=new Ut,Br=new gn,Eo=class extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Oy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),cf.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Br.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(i),e.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),of.multiplyMatrices(i,$s),Ur.matrixWorld=of,Ur.raycast(e,Qa);for(let a=0,o=Qa.length;a<o;a++){let c=Qa[a];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,_h,qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ia=class extends bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new I,Co=new I,lf=new ze,zr=new _s,eo=new gn,Qc=new I,hf=new I,mr=class extends Tt{constructor(e=new xn,t=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)To.fromBufferAttribute(t,s-1),Co.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=To.distanceTo(Co);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;lf.copy(s).invert(),zr.copy(e.ray).applyMatrix4(lf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){let p=u.getX(b),w=u.getX(b+1),M=to(this,e,zr,c,p,w);M&&t.push(M)}if(this.isLineLoop){let b=u.getX(g-1),m=u.getX(f),p=to(this,e,zr,c,b,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=f,m=g-1;b<m;b+=l){let p=to(this,e,zr,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){let b=to(this,e,zr,c,g-1,f);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function to(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(To.fromBufferAttribute(a,s),Co.fromBufferAttribute(a,r),t.distanceSqToSegment(To,Co,Qc,hf)>i)return;Qc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:hf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var uf=new I,df=new I,Ro=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),df.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uf.distanceTo(df);e.setAttribute("lineDistance",new en(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ko=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},sa=class extends bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ff=new ze,nh=new _s,no=new gn,io=new I,Io=class extends Tt{constructor(e=new xn,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;ff.copy(s).invert(),nh.copy(e.ray).applyMatrix4(ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,b=f;g<b;g++){let m=l.getX(g);io.fromBufferAttribute(h,m),pf(io,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,b=f;g<b;g++)io.fromBufferAttribute(h,g),pf(io,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pf(n,e,t,i,s,r,a){let o=nh.distanceSqToPoint(n);if(o<t){let c=new I;nh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Po=class n extends xn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new Xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new en(a,3)),this.setAttribute("normal",new en(o,3)),this.setAttribute("uv",new en(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var on=class extends bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Df,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends on{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function so(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function By(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function mf(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function qf(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ih=class extends ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ks,endingEnd:Ks}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Js:r=e,o=2*t-i;break;case ho:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Js:a=e,c=2*i-t;break;case ho:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),b=g*g,m=b*g,p=-d*m+2*d*b-d*g,w=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*b+.5*g,v=f*m-f*b;for(let L=0;L!==o;++L)r[L]=p*a[u+L]+w*a[l+L]+M*a[c+L]+v*a[h+L];return r}},Lo=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},sh=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Uy(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let b=t[h+g];if(b!==t[d+g]||b!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=lr;var $i=class extends Cn{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=cr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Cn{};No.prototype.ValueTypeName="color";var _i=class extends Cn{};_i.prototype.ValueTypeName="number";var rh=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},wi=class extends Cn{InterpolantFactoryMethodLinear(e){return new rh(this.times,this.values,this.getValueSize(),e)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Cn{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=cr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends Cn{};Si.prototype.ValueTypeName="vector";var gr=class{constructor(e="",t=-1,i=[],s=Th){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Vy(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(Cn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=By(c);c=mf(c,1,u),l=mf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new _i(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,f,g,b){if(f.length!==0){let m=[],p=[];qf(f,m,p,g),m.length!==0&&b.push(new h(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)f[d[g].morphTargets[b]]=-1;for(let b in f){let m=[],p=[];for(let w=0;w!==d[g].morphTargets.length;++w){let M=d[g];m.push(M.time),p.push(M.morphTarget===b?1:0)}s.push(new _i(".morphTargetInfluence["+b+"]",m,p))}c=f.length*a}else{let f=".bones["+t[h].name+"]";i(Si,f+".position",d,"pos",s),i(wi,f+".quaternion",d,"rot",s),i(Si,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function zy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return Si;case"color":return No;case"quaternion":return wi;case"bool":case"boolean":return $i;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Vy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zy(n.type);if(n.times===void 0){let t=[],i=[];qf(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Wi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ah=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Hy=new ah,Mi=class{constructor(e){this.manager=e!==void 0?e:Hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},oh=class extends Error{constructor(e,t){super(e),this.response=t}},ra=class extends Mi{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Wi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:i,onError:s});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=fi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,b=0,m=new ReadableStream({start(p){w();function w(){h.read().then(({done:M,value:v})=>{if(M)p.close();else{b+=v.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:f});for(let T=0,C=u.length;T<C;T++){let O=u[T];O.onProgress&&O.onProgress(L)}p.enqueue(v),w()}},M=>{p.error(M)})}}});return new Response(m)}else throw new oh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Wi.add(e,l);let u=fi[e];delete fi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ch=class extends Mi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Kr("img");function c(){u(),Wi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var br=class extends Mi{constructor(e){super(e)}load(e,t,i,s){let r=new Ht,a=new ch(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},xr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vr=class extends xr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},el=new ze,gf=new I,bf=new I,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),el.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=class extends aa{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Do=class extends xr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},xf=new ze,Vr=new I,tl=new I,hh=class extends aa{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Vr),tl.copy(i.position),tl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(tl),i.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),xf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf)}},Fo=class extends xr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},uh=class extends aa{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ji=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Oo=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Wi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Wi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(e,c),r.manager.itemStart(e)}};var Uo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=vf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function vf(){return performance.now()}var dh=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){an.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;an.multiplyQuaternionsFlat(e,a,e,t,e,i),an.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},kh="\\[\\]\\.:\\/",Gy=new RegExp("["+kh+"]","g"),Ih="[^"+kh+"]",Wy="[^"+kh.replace("\\.","")+"]",qy=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Xy=/(WCOD+)?/.source.replace("WCOD",Wy),jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),$y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Yy=new RegExp("^"+qy+Xy+jy+$y+"$"),Ky=["material","materials","bones","map"],fh=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(e){let t=Yy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ky.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=fh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ph=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Ks,endingEnd:Ks};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Eh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ug:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Th:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===hg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Ah){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Js,s.endingEnd=Js):(e?s.endingStart=this.zeroSlopeAtStart?Js:Ks:s.endingStart=ho,t?s.endingEnd=this.zeroSlopeAtEnd?Js:Ks:s.endingEnd=ho)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}},Jy=new Float32Array(1),oa=class extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;g=new dh(xt.create(i,f,b),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Lo(new Float32Array(2),new Float32Array(2),1,Jy),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?gr.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Th),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new ph(this,a,t,i);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?gr.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var yf=new ze,Bo=class{constructor(e,t,i=0,s=1/0){this.ray=new _s(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(e,t=!0,i=[]){return mh(e,this,i,t),i.sort(_f),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)mh(e[s],this,i,t);return i.sort(_f),i}};function _f(n,e){return n.distance-e.distance}function mh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)mh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ph(n,e){if(e===Nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ha||e===Vo){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ha)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var qo=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Qh(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ji.extractUrlBase(e);a=Ji.resolveURL(l,this.path)}else a=Ji.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ra(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Kf){try{a[Ye.KHR_BINARY_GLTF]=new eu(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ou(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ye.KHR_MATERIALS_UNLIT:a[h]=new Oh;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[h]=new tu(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[h]=new nu;break;case Ye.KHR_MESH_QUANTIZATION:a[h]=new iu;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Zy(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Fh=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ke(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],$t);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ki(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fo(u),l.distance=h;break;case"spot":l=new Do(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Oh=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(e,t,i){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Bh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(o,o)}return Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],$t)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Mt)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(o[0],o[1],o[2],$t),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(o[0],o[1],o[2],$t),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Mt)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:vn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Kh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Jh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zh=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Qh=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Rn.TRIANGLES&&l.mode!==Rn.TRIANGLE_STRIP&&l.mode!==Rn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let b=new ze,m=new I,p=new an,w=new I(1,1,1),M=new Eo(g.geometry,g.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&w.fromBufferAttribute(c.SCALE,v),M.setMatrixAt(v,b.compose(m,p,w));for(let v in c)if(v==="_COLOR_0"){let L=c[v];M.instanceColor=new ws(L.array,L.itemSize,L.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);Tt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Kf="glTF",ua=12,Xf={JSON:1313821514,BIN:5130562},eu=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ua),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Kf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ua,r=new DataView(e,ua),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Xf.JSON){let l=new Uint8Array(e,ua+a,o);this.content=i.decode(l)}else if(c===Xf.BIN){let l=ua+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},tu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=ru[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=ru[u]||u.toLowerCase();if(a[u]!==void 0){let d=i.accessors[e.attributes[u]],f=_r[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let b=f.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}h(f)},o,l,$t,d)})})}},nu=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},iu=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Xo=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(i-t)/u,d=h*h,f=d*h,g=e*l,b=g-l,m=-2*f+3*d,p=f-d,w=1-m,M=p-d+h;for(let v=0;v!==o;v++){let L=a[b+v+o],T=a[b+v+c]*u,C=a[g+v+o],O=a[g+v]*u;r[v]=w*L+M*T+m*C+p*O}return r}},Qy=new an,su=class extends Xo{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Qy.fromArray(r).normalize().toArray(r),r}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jf={9728:Bt,9729:sn,9984:bh,9985:Wr,9986:Ys,9987:Kn},$f={33071:mi,33648:$r,10497:vs},Lh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ru={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},e_={CUBICSPLINE:void 0,LINEAR:lr,STEP:cr},Nh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function t_(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new on({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),n.DefaultMaterial}function Ss(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ai(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function n_(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function i_(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s_(n){let e,t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dh(t.attributes):e=n.indices+":"+Dh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Dh(n.targets[i]);return e}function Dh(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function au(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r_(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var a_=new ze,ou=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new br(this.options.manager):this.textureLoader=new Oo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ra(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ss(r,o,s),Ai(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Ji.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Lh[s.type],o=_r[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Lt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Lh[s.type],l=_r[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(f&&f!==h){let p=Math.floor(d/f),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(w);M||(b=new l(o,p*f,s.count*f/u),M=new ea(b,f/u),t.cache.add(w,M)),m=new ta(M,c,d%f/u,g)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new Lt(b,c,g);if(s.sparse!==void 0){let p=Lh.SCALAR,w=_r[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,L=new w(a[1],M,s.sparse.count*p),T=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,O=L.length;C<O;C++){let A=L[C];if(m.setX(A,T[C*c]),c>=2&&m.setY(A,T[C*c+1]),c>=3&&m.setZ(A,T[C*c+2]),c>=4&&m.setW(A,T[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=jf[d.magFilter]||sn,u.minFilter=jf[d.minFilter]||Kn,u.wrapS=$f[d.wrapS]||vs,u.wrapT=$f[d.wrapT]||vs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Bt&&u.minFilter!==sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Ht(b);m.needsUpdate=!0,d(m)}),t.load(Ji.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Ai(h,a),h.userData.mimeType=a.mimeType||r_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new sa,bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new ia,bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return on}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Ye.KHR_MATERIALS_UNLIT]){let h=s[Ye.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],$t),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Mt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Gn);let u=r.alphaMode||Nh.OPAQUE;if(u===Nh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Nh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Qn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Qn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Qn){let h=r.emissiveFactor;o.emissive=new ke().setRGB(h[0],h[1],h[2],$t)}return r.emissiveTexture!==void 0&&a!==Qn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ai(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ss(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Yf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=s_(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Yf(new xn,l,t),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?t_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let b=u[f],m=a[f],p,w=l[f];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new So(b,w):new Ut(b,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Rn.TRIANGLE_STRIP?p.geometry=Ph(p.geometry,Vo):m.mode===Rn.TRIANGLE_FAN&&(p.geometry=Ph(p.geometry,ha));else if(m.mode===Rn.LINES)p=new Ro(b,w);else if(m.mode===Rn.LINE_STRIP)p=new mr(b,w);else if(m.mode===Rn.LINE_LOOP)p=new ko(b,w);else if(m.mode===Rn.POINTS)p=new Io(b,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&i_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ai(p,r),m.extensions&&Ss(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ss(s,h[0],r),h[0];let d=new mn;r.extensions&&Ss(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new It(Zi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new dr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ai(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ao(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],b=f.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,w=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",w)),l.push(g),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],b=h[3],m=h[4],p=[];for(let w=0,M=d.length;w<M;w++){let v=d[w],L=f[w],T=g[w],C=b[w],O=m[w];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let A=i._createAnimationTracks(v,L,T,C,O);if(A)for(let S=0;S<A.length;S++)p.push(A[S])}return new gr(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,a_)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new na:l.length>1?u=new mn:l.length===1?u=l[0]:u=new Tt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ai(u,r),r.extensions&&Ss(i,u,r),r.matrix!==void 0){let h=new ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new mn;i.name&&(r.name=s.createUniqueName(i.name)),Ai(r,i),i.extensions&&Ss(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof bn||d instanceof Ht)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Qi[r.path]===Qi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Qi[r.path]){case Qi.weights:l=_i;break;case Qi.rotation:l=wi;break;case Qi.position:case Qi.scale:l=Si;break;default:i.itemSize===1?l=_i:l=Si;break}let u=s.interpolation!==void 0?e_[s.interpolation]:lr,h=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Qi[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=au(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof wi?su:Xo;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function o_(n,e,t){let i=e.attributes,s=new jt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=au(_r[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let b=au(_r[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Yf(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=ru[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return Je.workingColorSpace!==$t&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Ai(n,e),o_(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?n_(n,e.targets,t):n})}var Jf=(function(){"use strict";var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:n,r,a=WebAssembly.instantiate(o(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var w=new Uint8Array(p.length),M=0;M<p.length;++M){var v=p.charCodeAt(M);w[M]=v>96?v-97:v>64?v-39:v+4}for(var L=0,M=0;M<p.length;++M)w[L++]=w[M]<60?i[w[M]]:(w[M]-60)*64+w[++M];return w.buffer.slice(0,L)}function c(p,w,M,v,L,T){var C=r.exports.sbrk,O=M+3&-4,A=C(O*v),S=C(L.length),k=new Uint8Array(r.exports.memory.buffer);k.set(L,S);var q=p(A,M,v,S,L.length);if(q==0&&T&&T(A,O,v),w.set(k.subarray(A,A+M*v)),C(A-C(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(p){var w={object:new Worker(p),pending:0,requests:{}};return w.object.onmessage=function(M){var v=M.data;w.pending-=v.count,w.requests[v.id][v.action](v.value),delete w.requests[v.id]},w}function g(p){for(var w="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),M=new Blob([w],{type:"text/javascript"}),v=URL.createObjectURL(M),L=0;L<p;++L)h[L]=f(v);URL.revokeObjectURL(v)}function b(p,w,M,v,L){for(var T=h[0],C=1;C<h.length;++C)h[C].pending<T.pending&&(T=h[C]);return new Promise(function(O,A){var S=new Uint8Array(M),k=d++;T.pending+=p,T.requests[k]={resolve:O,reject:A},T.object.postMessage({id:k,count:p,size:w,source:S,mode:v,filter:L},[S.buffer])})}function m(p){a.then(function(){var w=p.data;try{var M=new Uint8Array(w.count*w.size);c(r.exports[w.mode],M,w.count,w.size,w.source,r.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:M},[M.buffer])}catch(v){self.postMessage({id:w.id,count:w.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,w,M,v,L){c(r.exports.meshopt_decodeVertexBuffer,p,w,M,v,r.exports[l[L]])},decodeIndexBuffer:function(p,w,M,v){c(r.exports.meshopt_decodeIndexBuffer,p,w,M,v)},decodeIndexSequence:function(p,w,M,v){c(r.exports.meshopt_decodeIndexSequence,p,w,M,v)},decodeGltfBuffer:function(p,w,M,v,L,T){c(r.exports[u[L]],p,w,M,v,r.exports[l[T]])},decodeGltfBufferAsync:function(p,w,M,v,L){return h.length>0?b(p,w,M,u[v],l[L]):a.then(function(){var T=new Uint8Array(p*w);return c(r.exports[u[v]],T,p,w,M,r.exports[l[L]]),T})}}})();function cu(n){let e=new Map,t=new Map,i=n.clone();return Zf(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Zf(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Zf(n.children[i],e.children[i],t)}var ep=new qo;ep.setMeshoptDecoder(Jf);var tp=new Map,np={},fa={},ip=(n,e=4)=>new Promise((t,i)=>ep.load(n,t,void 0,s=>e>1?setTimeout(()=>ip(n,e-1).then(t,i),900):i(s))),lu={hero:["adventurer",1,"h"],rogue:["rogue",1,"h"],ranger:["hooded_adventurer",1,"h"],king:["monarch",1.05,"h"],pirate:["pirate",1,"h"],worker:["worker",.95,"h"],soldier:["soldier",1,"h"],slime:["slime_spiky",.55,"h"],imp:["mushroom_imp",.6,"h"],blob:["blob_wizard",.65,"h"],crab:["crab",.5,"h"],bee:["armored_bee",.6,"h"],dragon:["dragon_whelp",.9,"h"],yeti:["yeti",1.5,"h"],orc:["orc_brute",1.4,"h"],dino:["dino",1.3,"h"],deer:["deer",1,"h"],stag:["stag",1.25,"h"],zombie:["zombie",1,"h"],grunt:["zombie_grunt",.8,"h"],skeleton:["skeleton",1,"h"],ghost:["ghost",.9,"h"],crystal:["crystal",.55,"h"],gem:["gem_pink",.4,"h"],coin:["coin",.4,"h"],meteor:["meteor",.45,"w"],pebble:["rock_small",.35,"w"],boulder:["rock_large",1.1,"w"],spire:["rock_tall",1.3,"w"],ore:["crystal_rock",.8,"h"],stump:["stump",.45,"h"],chest:["chest",.6,"w"],target:["target",.9,"h"],campfire:["campfire",.6,"w"],fence:["fence",.9,"w"],blaster:["blaster_a",.5,"w"],bigblaster:["blaster_h",.7,"w"],oak:["tree_oak",2.2,"h"],pine:["tree_pine",2.4,"h"],tree:["@Tree1",2.4,"h"],tree2:["@Tree2",2.6,"h"],tree3:["@Tree3",2.2,"h"],tree4:["@Tree4",2.4,"h"],bush:["@Bush1",.7,"h"],bush2:["@Bush2",.6,"h"],grass:["@Grass1",.3,"h"],grass2:["@Grass2",.3,"h"],rock:["@Rock1",.7,"h"],rock2:["@Rock2",.6,"h"],rock3:["@Rock3",.8,"h"],crate:["@Crate",.75,"h"],barrel:["@Barrel",.8,"h"],column:["@Column",1.8,"h"],pedestal:["@Pedestal",.6,"h"],torch:["@Torch",1,"h"],spikes:["@Trap_spikes",.92,"f"],trapdoor:["@Trapdoor_open",.95,"f"],coins:["@Coin_Pile",.5,"w"],woodfire:["@Woodfire",.7,"w"],skull:["@Skull",.3,"w"],floor:["@Floor_Modular",1,"f"],stonefloor:["@Floor_SquareLarge",1,"f"],diamondfloor:["@Floor_Diamond",1,"f"],wall:["@Wall_Modular",1,"w"],arch:["@Arch_Round",1.8,"h"],archdoor:["@Arch_Door",1.8,"h"],statue:["@Statue_Stag",1.3,"h"],ruinwall:["@Wall_Broken",1,"w"],cart:["@Cart",1,"w"],log:["@WoodLog",1,"w"],heart:["@Heart",.4,"h"],scroll:["@Scroll",.4,"w"],sword:["@Sword_big",.8,"w"],armor:["@Armor_Metal",.5,"h"],tower:["@Tower",3.2,"h"],windmill:["@Windmill",3.4,"h"],barn:["@SmallBarn",2.4,"h"],silo:["@Silo",3,"h"],dummy:["@Dummy",1.1,"h"],watchtower:["@WatchTowerWRoof",3.4,"h"],coop:["@ChickenCoop",1.4,"h"],cactus:["@Cactus",1.4,"h"],palm:["@BigPalmTree",3,"h"],deadtree:["@DeadTree",2.2,"h"]},jo=["tree","pine","oak","bush","rock","boulder","crystal","gem","coin","chest","deer","stag","slime","imp","blob","crab","bee","dragon","yeti","orc","dino","zombie","skeleton","ghost","hero","king","worker","crate","barrel","tower","windmill","barn","statue","campfire","cactus","palm","mushroom","stump","target","torch","column","fence"],l_={mushroom:"imp"},pa=n=>l_[n]||n,Qf={idle:[/\|Idle$/,/^Idle$/,/Flying_Idle$/,/Skeleton_Idle$/,/Man_Idle$/,/Idle/],walk:[/\|Walk$/,/^Walk$/,/Fast_Flying$/,/Skeleton_Running$/,/Man_Walk$/],run:[/\|Run$/,/^Run$/,/\|Gallop$/,/^Gallop$/,/Fast_Flying$/,/Skeleton_Running$/,/Man_Run$/,/Walk$/],attack:[/Sword_Slash$/,/Man_SwordSlash$/,/Dagger_Attack$/,/\|Attack$/,/\|Punch_Right$/,/\|Punch$/,/^Punch$/,/Bite_Front$/,/Headbutt$/,/Skeleton_Attack$/,/\|Weapon$/],shoot:[/Idle_Shoot$/,/Idle_Gun_Shoot$/,/Gun_Shoot$/,/Run_Gun$/,/Punch/],hit:[/HitRecieve$/,/HitReact$/,/RecieveHit$/,/Idle_HitReact_Left$/,/HitRecieve/],die:[/\|Death$/,/^Death$/,/Skeleton_Death$/,/Man_Death$/,/Death/,/Dea$/],jump:[/Gallop_Jump$/,/Man_RunningJump$/,/\|Jump$/,/^Jump$/,/\|Roll$/,/Man_Jump$/],cheer:[/\|Wave$/,/Man_Clapping$/,/\|Yes$/,/^Yes$/,/\|Dance$/,/Interact$/,/Eating$/],dance:[/\|Dance$/,/\|Yes$/,/Man_Clapping$/,/\|Wave$/],no:[/\|No$/,/HitRe/],spawn:[/Skeleton_Spawn$/,/\|Jump$/]};function h_(n){let e={};for(let t in Qf)for(let i of Qf[t]){let s=n.find(r=>i.test(r.name));if(s){e[t]=s;break}}return e}var da={leaf:new on({color:6266938,roughness:.9,flatShading:!0}),bark:new on({color:8016434,roughness:1,flatShading:!0}),rock:new on({color:9277332,roughness:1,flatShading:!0}),grass:new on({color:7124292,roughness:1,flatShading:!0})};async function sp(n){let e=new Set(Object.values(lu).map(c=>c[0]).filter(c=>c[0]!=="@")),t=["dungeon_kit","nature_kit","ruins_kit","items_kit","medieval_kit","desert_kit"],i=[...e,...t],s=0,r=()=>n&&n(++s/(i.length+1)),[a]=await Promise.all([new Promise(c=>new br().load("assets/models/Desert_Palette.png",c,void 0,()=>c(null)))]);r(),a&&(a.colorSpace=Mt,a.magFilter=a.minFilter=Bt,a.generateMipmaps=!1);let o=[];await Promise.all(i.map(c=>ip(`assets/models/${c}.glb`).then(l=>{if(t.includes(c)){let u=l.scene.children.length===1?l.scene.children[0]:l.scene;for(let h of[...u.children]){if(c==="nature_kit"){let d=[];h.traverse(g=>g.isMesh&&d.push(g));for(let g of d)g.geometry.computeBoundingBox();let f=d.length>1?d.reduce((g,b)=>g.geometry.boundingBox.min.y<=b.geometry.boundingBox.min.y?g:b):null;for(let g of d)g.material=/^Rock/.test(h.name)?da.rock:/^Grass/.test(h.name)?da.grass:/^Tree/.test(h.name)&&g===f?da.bark:da.leaf}if(c==="desert_kit"&&a){let d=new on({map:a,roughness:.9,flatShading:!0});h.traverse(f=>{f.isMesh&&(f.material=d)})}h.traverse(d=>{d.isMesh&&d.material&&d.material.name==="Texture_Leaves"&&!d.material.map&&(d.material=da.leaf)}),np[h.name]=h}}else tp.set(c,l);r()}).catch(l=>{console.warn("model failed",c,l),o.push(c),r()})));for(let c in lu)u_(c);return o}function u_(n){let[e,t,i]=lu[n],s,r={},a=!1;if(e[0]==="@"){let f=np[e.slice(1)];if(!f)return;s=f.clone(!0),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1)}else{let f=tp.get(e);if(!f)return;s=cu(f.scene),r=h_(f.animations),f.scene.traverse(g=>{g.isSkinnedMesh&&(a=!0)})}if(s.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0,a&&(f.frustumCulled=!1))}),r.idle){let f=new oa(s);f.clipAction(r.idle).play(),f.update(.01),s.updateMatrixWorld(!0)}let o=new jt().setFromObject(s,!0),c=o.getSize(new I),l=o.getCenter(new I),u=i==="h"?t/(c.y||1):i==="w"?t/(Math.max(c.x,c.z,c.y)||1):t/(Math.max(c.x,c.z)||1),h=new mn;h.add(s),s.position.set(-l.x,-o.min.y,-l.z),h.scale.setScalar(u);let d=new mn;d.add(h),fa[n]={obj:d,clips:r,skinned:a,h:c.y*u,w:Math.max(c.x,c.z)*u}}var rp=n=>fa[pa(n)]||{h:1,w:1},wr=class{constructor(e){e=pa(e);let t=fa[e]||fa.crate||Object.values(fa)[0];this.kind=e,this.root=t.skinned?cu(t.obj):t.obj.clone(!0),this.h=t.h,this.w=t.w,this.root.traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0,t.skinned&&(i.frustumCulled=!1))}),this.clips=t.clips,this.mixer=Object.keys(t.clips).length?new oa(this.root):null,this.cur=null,this.once=0,this.mixer&&this.play("idle")}play(e,t={}){if(!this.mixer)return 0;let i=this.clips[e]||e==="run"&&this.clips.walk||this.clips.idle;if(!i)return 0;let s=this.mixer.clipAction(i);return this.cur===s&&!t.once?i.duration:(s.reset(),s.timeScale=t.speed||1,s.setLoop(t.once?Ah:Eh,1/0),s.clampWhenFinished=!!t.once,s.enabled=!0,s.setEffectiveWeight(1),s.play(),this.cur&&this.cur!==s&&this.cur.crossFadeTo(s,t.fade??.15,!1),this.cur=s,this.curName=e,t.once&&t.then?this.once={t:i.duration/(t.speed||1),then:t.then}:this.once=0,i.duration/(t.speed||1))}update(e){if(this.mixer&&(this.mixer.update(e),this.once&&(this.once.t-=e,this.once.t<=0))){let t=this.once.then;this.once=0,this.play(t)}}glow(e=6737151,t=.6){return this.root.traverse(i=>{i.isMesh&&(i.material=i.material.clone(),i.material.emissive=new ke(e),i.material.emissiveIntensity=t)}),this}tint(e,t=.5){let i=new ke(e);return this.root.traverse(s=>{s.isMesh&&(s.material=s.material.clone(),s.material.color.lerp(i,t))}),this}dispose(){this.mixer&&(this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root)),this.root.removeFromParent()}};var $o=class{constructor(e){this.host=e,this.renderer=new fr({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Mt,this.renderer.toneMapping=ca,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gh,this.canvas=this.renderer.domElement,this.canvas.className="stage",e.appendChild(this.canvas),this.camera=new It(45,1,.1,400),this.cam={target:new I,dist:12,yaw:.6,pitch:.9,minD:4,maxD:40,mode:"orbit"},this.camGoal=null,this.things=[],this.updaters=new Set,this.quality={dpr:Math.min(window.devicePixelRatio||1,3),auto:!0,slow:0},this.newScene("meadow"),this.clock=new Uo,this.running=!0,this.visible=!0,this.raycaster=new Bo,this.groundPlane=new Hn(new I(0,1,0),0),this.input=null,this.bindTouch(),new ResizeObserver(()=>this.resize()).observe(e),this.resize();let t=()=>{requestAnimationFrame(t),this.frame()};requestAnimationFrame(t)}newScene(e="meadow"){if(this.scene)for(let c of this.things)c.dispose();this.things=[],this.updaters.clear();let t=hu[e]||hu.meadow;this.theme=e;let i=new pr;i.background=new ke(t.sky),i.fog=new wo(t.sky,t.fog[0],t.fog[1]);let s=new vr(t.skyLight,t.groundLight,t.hemi);i.add(s);let r=new Ki(t.sun,t.sunI);r.position.set(8,14,6),r.castShadow=!0;let a=r.shadow.camera;a.left=a.bottom=-14,a.right=a.top=14,a.near=1,a.far=50,r.shadow.mapSize.set(1536,1536),r.shadow.bias=-4e-4,r.shadow.normalBias=.02,i.add(r),i.add(r.target),this.sun=r;let o=new Ut(new Po(160,48),new on({color:t.ground,roughness:1}));return o.rotation.x=-Math.PI/2,o.position.y=-.02,o.receiveShadow=!0,i.add(o),this.ground=o,this.scene=i,i}setSky(e){let t=hu[e];return t?(this.scene.background.set(t.sky),this.scene.fog.color.set(t.sky),this.ground.material.color.set(t.ground),this.sun.color.set(t.sun),this.sun.intensity=t.sunI,!0):!1}add(e,t=0,i=0,s={}){let r=new wr(e);return r.root.position.set(t,s.y||0,i),s.rot!=null&&(r.root.rotation.y=s.rot),s.scale&&r.root.scale.setScalar(s.scale),this.scene.add(r.root),s.static?r.static=!0:this.things.push(r),r}remove(e){let t=this.things.indexOf(e);t>=0&&this.things.splice(t,1),e.dispose()}decorate(e,t,i,s,r,a,o=7,c=0){let l=o,u=()=>(l=l*16807%2147483647)/2147483647;for(let h=0;h<r;h++){let d=u()*Math.PI*2,f=i+u()*(s-i),g=a[u()*a.length|0];this.add(g,e+Math.cos(d)*f,t+Math.sin(d)*f,{y:c,rot:u()*6.28,scale:.8+u()*.5,static:!0})}}frameOn(e,t,i,s={}){this.resize();let r=this.camera.fov*Math.PI/180,a=this.w/this.h,o=i/2/Math.tan(r/2),c=Math.max(o,o/Math.min(1,a))*.9;this.camGoal={target:new I(e,s.y||0,t),dist:Zi.clamp(s.dist||c+1.5,this.cam.minD,this.cam.maxD),yaw:s.yaw??.55,pitch:s.pitch??.92},s.instant&&(Object.assign(this.cam,{dist:this.camGoal.dist,yaw:this.camGoal.yaw,pitch:this.camGoal.pitch}),this.cam.target.copy(this.camGoal.target),this.camGoal=null),this.sun.position.set(e+8,14,t+6),this.sun.target.position.set(e,0,t)}resize(){let e=this.host.getBoundingClientRect();this.w=Math.max(1,e.width),this.h=Math.max(1,e.height),this.renderer.setPixelRatio(this.quality.dpr),this.renderer.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix()}frame(){let e=Math.min(.05,this.clock.getDelta());if(!this.visible||this.w<2)return;if(this.quality.auto){e>.034?this.quality.slow++:this.quality.slow=Math.max(0,this.quality.slow-.5);let s=Math.min(window.devicePixelRatio||1,3),r=Math.min(s,2);this.quality.slow>90&&this.quality.dpr>r&&(this.quality.dpr=Math.max(r,this.quality.dpr-.25),this.quality.slow=0,this.resize())}for(let s of[...this.updaters])try{s(e)}catch(r){console.error(r),this.updaters.delete(s),this.onError&&this.onError(r)}for(let s of this.things)s.update(e);let t=this.cam;if(this.camGoal){let s=this.camGoal,r=1-Math.exp(-e*5);t.target.lerp(s.target,r),t.dist+=(s.dist-t.dist)*r,t.yaw+=(s.yaw-t.yaw)*r,t.pitch+=(s.pitch-t.pitch)*r,Math.abs(s.dist-t.dist)<.01&&t.target.distanceTo(s.target)<.01&&(this.camGoal=null)}let i=Math.cos(t.pitch);this.camera.position.set(t.target.x+Math.sin(t.yaw)*i*t.dist,t.target.y+Math.sin(t.pitch)*t.dist,t.target.z+Math.cos(t.yaw)*i*t.dist),this.camera.lookAt(t.target),this.renderer.render(this.scene,this.camera)}toWorld(e,t){let i=this.canvas.getBoundingClientRect(),s=new Xe((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);this.raycaster.setFromCamera(s,this.camera);let r=new I;return this.raycaster.ray.intersectPlane(this.groundPlane,r)?r:null}pickThing(e,t,i){let s=this.canvas.getBoundingClientRect(),r=new Xe((e-s.left)/s.width*2-1,-((t-s.top)/s.height)*2+1);this.raycaster.setFromCamera(r,this.camera);let a=this.raycaster.intersectObjects(i.map(c=>c.root),!0);if(!a.length)return null;let o=a[0].object;for(;o;){let c=i.find(l=>l.root===o);if(c)return c;o=o.parent}return null}bindTouch(){let e=this.canvas,t=new Map,i=null,s=null,r=o=>({x:o.clientX,y:o.clientY,world:this.toWorld(o.clientX,o.clientY),id:o.pointerId});e.addEventListener("pointerdown",o=>{if(e.setPointerCapture(o.pointerId),t.set(o.pointerId,{x:o.clientX,y:o.clientY}),t.size===2){s=null,this.input&&this.input.cancel&&this.input.cancel();let[c,l]=[...t.values()];i={d:Math.hypot(c.x-l.x,c.y-l.y),ang:Math.atan2(l.y-c.y,l.x-c.x),dist:this.cam.dist,yaw:this.cam.yaw};return}if(this.input){this.input.down&&this.input.down(r(o));return}this.cam.mode==="orbit"&&(s={x:o.clientX,y:o.clientY,t:this.cam.target.clone(),right:o.button===2})}),e.addEventListener("pointermove",o=>{if(!t.has(o.pointerId)){this.input&&this.input.hover&&this.input.hover(r(o));return}if(t.set(o.pointerId,{x:o.clientX,y:o.clientY}),i&&t.size>=2){let[c,l]=[...t.values()],u=Math.hypot(c.x-l.x,c.y-l.y),h=Math.atan2(l.y-c.y,l.x-c.x);if(this.camGoal=null,this.cam.dist=Zi.clamp(i.dist*i.d/Math.max(20,u),this.cam.minD,this.cam.maxD),this.cam.mode==="orbit"){let d=h-i.ang;d=Math.atan2(Math.sin(d),Math.cos(d)),Math.abs(d)>.06&&(this.cam.yaw=i.yaw-(d-Math.sign(d)*.06))}return}if(this.input){this.input.move&&this.input.move(r(o));return}if(s){if(this.camGoal=null,s.right){this.cam.yaw-=o.movementX*.01,this.cam.pitch=Zi.clamp(this.cam.pitch+o.movementY*.01,.35,1.45);return}let c=this.cam.dist/this.h*1.1,l=(o.clientX-s.x)*c,u=(o.clientY-s.y)*c,h=Math.sin(this.cam.yaw),d=Math.cos(this.cam.yaw);this.cam.target.set(s.t.x-l*d-u*h,s.t.y,s.t.z+l*h-u*d)}});let a=o=>{let c=t.has(o.pointerId);if(t.delete(o.pointerId),t.size<2&&(i=null),t.size===0&&(s=null),t.size===1&&c&&!this.input&&this.cam.mode==="orbit"){let[l]=[...t.values()];s={x:l.x,y:l.y,t:this.cam.target.clone()}}c&&this.input&&this.input.up&&t.size===0&&this.input.up(r(o))};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a),e.addEventListener("lostpointercapture",a),e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("wheel",o=>{o.preventDefault(),this.camGoal=null,this.cam.dist=Zi.clamp(this.cam.dist*(1+Math.sign(o.deltaY)*.1),this.cam.minD,this.cam.maxD)},{passive:!1})}zoom(e){this.camGoal=null,this.cam.dist=Zi.clamp(this.cam.dist*e,this.cam.minD,this.cam.maxD)}},hu={meadow:{sky:10474741,fog:[30,90],skyLight:14676735,groundLight:4876842,hemi:1.15,sun:16773590,sunI:2.2,ground:6989898},dungeon:{sky:2300979,fog:[18,55],skyLight:11575520,groundLight:4864554,hemi:1.35,sun:16765600,sunI:2.5,ground:2893344},desert:{sky:15914658,fog:[30,95],skyLight:16774109,groundLight:9071162,hemi:1.1,sun:16769712,sunI:2.4,ground:14203e3},night:{sky:1582151,fog:[26,80],skyLight:10137840,groundLight:2767402,hemi:1.2,sun:13293311,sunI:2,ground:3428410},sunset:{sky:15964779,fog:[28,90],skyLight:16765104,groundLight:5913130,hemi:1,sun:16756858,sunI:2.1,ground:8030794},snow:{sky:13624306,fog:[26,85],skyLight:16777215,groundLight:9085112,hemi:1.2,sun:16774890,sunI:2,ground:15266038},arcade:{sky:2234426,fog:[30,90],skyLight:11575551,groundLight:3153984,hemi:1,sun:16773344,sunI:2,ground:3814226}};var d_=[509,0,227,0,150,4,294,9,1368,2,2,1,6,3,41,2,5,0,166,1,574,3,9,9,7,9,32,4,318,1,31,4,33,15,71,10,50,3,123,2,54,14,32,10,3,1,11,3,46,10,8,0,46,9,7,2,37,13,2,9,6,1,45,0,13,2,49,13,9,3,2,11,83,11,7,0,3,0,158,11,6,9,7,3,56,1,2,6,3,1,3,2,10,0,11,1,3,6,4,4,68,8,2,0,3,0,2,3,2,4,2,0,15,1,83,17,10,9,5,0,82,19,13,9,214,6,3,8,28,1,83,16,16,9,82,12,9,9,7,19,58,14,5,9,243,14,166,9,71,5,2,1,3,3,2,0,2,1,13,9,120,6,3,6,4,0,29,9,41,6,2,3,9,0,10,10,47,15,199,7,137,9,54,7,2,7,17,9,57,21,2,13,123,5,4,0,2,1,2,6,2,0,9,9,49,4,2,1,2,4,9,9,55,9,7,0,259,3,10,1,2,0,49,6,4,4,14,10,5350,0,7,14,11465,27,2343,9,87,9,39,4,60,6,26,9,535,9,470,0,2,54,8,3,82,0,12,1,19628,1,4178,9,519,45,3,22,481,1,61,4,4,5,9,7,3,6,31,3,149,2,12,2,9,1,3,0,33,1,1357,49,513,54,5,49,9,0,15,0,23,4,2,14,1361,6,2,16,3,6,2,1,2,4,101,0,161,6,10,9,357,0,62,13,499,13,245,1,2,9,233,0,3,0,8,1,6,0,475,6,110,6,6,9,4759,9,787719,239],dp=[0,11,2,25,2,18,2,1,2,14,3,13,35,122,70,52,268,28,4,48,48,31,14,29,6,37,11,29,3,35,5,7,2,4,43,157,19,35,5,35,5,39,9,51,13,10,2,14,2,6,2,1,2,10,2,14,2,6,2,1,4,51,13,310,10,21,11,7,25,5,2,41,2,13,65,5,3,0,2,43,2,1,4,0,3,22,11,22,10,30,66,18,2,1,11,21,11,25,7,25,39,55,7,1,65,0,16,3,2,2,2,28,43,28,4,28,36,7,2,27,28,53,11,21,11,18,14,17,111,72,56,50,14,50,14,35,39,27,10,22,251,41,7,1,17,5,18,21,18,28,11,0,9,21,43,17,47,20,28,22,13,52,58,1,3,0,14,44,33,24,27,35,30,0,3,0,9,34,4,0,13,47,15,3,22,0,2,0,36,17,2,24,20,1,64,6,2,0,2,3,2,14,2,9,8,46,39,7,3,1,3,21,2,6,2,1,2,4,4,0,19,0,13,4,31,9,2,0,3,0,2,37,2,0,26,0,2,0,45,52,19,3,21,2,31,47,21,1,2,0,185,46,42,3,37,47,21,0,60,42,14,0,72,26,38,6,186,43,117,63,32,7,3,0,3,7,2,1,2,23,16,0,2,0,95,7,3,38,17,0,2,0,29,0,11,39,8,0,22,0,12,45,20,0,19,72,18,0,182,32,32,8,2,36,18,0,50,29,113,6,2,1,2,37,22,0,26,5,2,1,2,31,15,0,24,43,22,0,239,18,16,0,2,12,2,33,125,0,80,921,103,111,6,206,13,310,2314,96,16,1071,18,5,26,3994,6,582,6842,29,1763,568,8,30,18,78,18,29,19,47,17,3,32,20,6,18,433,44,212,63,33,24,3,24,45,74,6,0,67,12,65,1,2,0,15,4,10,7386,37,33,96,114,14,913,15,50,7710,3,2,6,2,1,2,296,10,0,30,2,3,0,15,4,8,395,2309,106,6,12,4,8,8,9,5991,84,2,70,2,1,3,0,3,1,3,3,2,11,2,0,2,6,2,64,2,3,3,7,2,6,2,27,2,3,2,4,2,0,4,6,2,340,2,24,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,30,2,24,2,7,1845,129,15,6,55,50,49,61,147,44,11,6,17,0,322,29,19,43,485,27,229,29,3,0,208,30,2,2,2,1,2,6,3,4,10,1,225,6,2,3,2,1,2,14,2,196,60,67,8,0,1205,3,2,26,2,1,2,0,3,0,2,9,2,3,2,0,2,0,7,0,5,0,2,0,2,0,2,2,2,1,2,0,3,0,2,0,2,0,2,0,2,0,2,1,2,0,3,3,2,6,2,3,2,3,2,0,2,9,2,16,6,2,2,4,2,16,4421,42719,33,4382,2,5773,3,7472,16,621,2467,541,1507,4938,6,8489,39815,11327],f_="\u200C\u200D\xB7\u0300-\u036F\u0387\u0483-\u0487\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7-\u05C9\u0610-\u061A\u064B-\u0669\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07C0-\u07C9\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0897-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0966-\u096F\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09E6-\u09EF\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A66-\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AE6-\u0AEF\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B53-\u0B57\u0B62\u0B63\u0B66-\u0B6F\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0BE6-\u0BEF\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CE6-\u0CEF\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D66-\u0D6F\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0E50-\u0E59\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0ED0-\u0ED9\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1040-\u1049\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109D\u135D-\u135F\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u18A9\u1920-\u192B\u1930-\u193B\u1946-\u194F\u19D0-\u19DA\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AB0-\u1ABD\u1ABF-\u1AF0\u1B00-\u1B04\u1B34-\u1B44\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BF3\u1C24-\u1C37\u1C40-\u1C49\u1C50-\u1C59\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u203F\u2040\u2054\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\u30FB\uA620-\uA629\uA66F\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F1\uA8FF-\uA909\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9D0-\uA9D9\uA9E5\uA9F0-\uA9F9\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA50-\uAA59\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uABF0-\uABF9\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFF10-\uFF19\uFF3F\uFF65",fp="\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC",uu={3:"abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",5:"class enum extends super const export import",6:"enum",strict:"implements interface let package private protected public static yield",strictBind:"eval arguments"},du="break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this",p_={5:du,"5module":du+" export import",6:du+" const class extends export import super"},pp=/^in(stanceof)?$/,m_=new RegExp("["+fp+"]"),g_=new RegExp("["+fp+f_+"]");function pu(n,e){for(var t=65536,i=0;i<e.length;i+=2){if(t+=e[i],t>n)return!1;if(t+=e[i+1],t>=n)return!0}return!1}function ti(n,e){return n<65?n===36:n<91?!0:n<97?n===95:n<123?!0:n<=65535?n>=170&&m_.test(String.fromCharCode(n)):e===!1?!1:pu(n,dp)}function Ei(n,e){return n<48?n===36:n<58?!0:n<65?!1:n<91?!0:n<97?n===95:n<123?!0:n<=65535?n>=170&&g_.test(String.fromCharCode(n)):e===!1?!1:pu(n,dp)||pu(n,d_)}var at=function(e,t){t===void 0&&(t={}),this.label=e,this.keyword=t.keyword,this.beforeExpr=!!t.beforeExpr,this.startsExpr=!!t.startsExpr,this.isLoop=!!t.isLoop,this.isAssign=!!t.isAssign,this.prefix=!!t.prefix,this.postfix=!!t.postfix,this.binop=t.binop||null,this.updateContext=null};function kn(n,e){return new at(n,{beforeExpr:!0,binop:e})}var In={beforeExpr:!0},cn={startsExpr:!0},Qo={};function Ze(n,e){return e===void 0&&(e={}),e.keyword=n,Qo[n]=new at(n,e)}var x={num:new at("num",cn),regexp:new at("regexp",cn),string:new at("string",cn),name:new at("name",cn),privateId:new at("privateId",cn),eof:new at("eof"),bracketL:new at("[",{beforeExpr:!0,startsExpr:!0}),bracketR:new at("]"),braceL:new at("{",{beforeExpr:!0,startsExpr:!0}),braceR:new at("}"),parenL:new at("(",{beforeExpr:!0,startsExpr:!0}),parenR:new at(")"),comma:new at(",",In),semi:new at(";",In),colon:new at(":",In),dot:new at("."),question:new at("?",In),questionDot:new at("?."),arrow:new at("=>",In),template:new at("template"),invalidTemplate:new at("invalidTemplate"),ellipsis:new at("...",In),backQuote:new at("`",cn),dollarBraceL:new at("${",{beforeExpr:!0,startsExpr:!0}),eq:new at("=",{beforeExpr:!0,isAssign:!0}),assign:new at("_=",{beforeExpr:!0,isAssign:!0}),incDec:new at("++/--",{prefix:!0,postfix:!0,startsExpr:!0}),prefix:new at("!/~",{beforeExpr:!0,prefix:!0,startsExpr:!0}),logicalOR:kn("||",1),logicalAND:kn("&&",2),bitwiseOR:kn("|",3),bitwiseXOR:kn("^",4),bitwiseAND:kn("&",5),equality:kn("==/!=/===/!==",6),relational:kn("</>/<=/>=",7),bitShift:kn("<</>>/>>>",8),plusMin:new at("+/-",{beforeExpr:!0,binop:9,prefix:!0,startsExpr:!0}),modulo:kn("%",10),star:kn("*",10),slash:kn("/",10),starstar:new at("**",{beforeExpr:!0}),coalesce:kn("??",1),_break:Ze("break"),_case:Ze("case",In),_catch:Ze("catch"),_continue:Ze("continue"),_debugger:Ze("debugger"),_default:Ze("default",In),_do:Ze("do",{isLoop:!0,beforeExpr:!0}),_else:Ze("else",In),_finally:Ze("finally"),_for:Ze("for",{isLoop:!0}),_function:Ze("function",cn),_if:Ze("if"),_return:Ze("return",In),_switch:Ze("switch"),_throw:Ze("throw",In),_try:Ze("try"),_var:Ze("var"),_const:Ze("const"),_while:Ze("while",{isLoop:!0}),_with:Ze("with"),_new:Ze("new",{beforeExpr:!0,startsExpr:!0}),_this:Ze("this",cn),_super:Ze("super",cn),_class:Ze("class",cn),_extends:Ze("extends",In),_export:Ze("export"),_import:Ze("import",cn),_null:Ze("null",cn),_true:Ze("true",cn),_false:Ze("false",cn),_in:Ze("in",{beforeExpr:!0,binop:7}),_instanceof:Ze("instanceof",{beforeExpr:!0,binop:7}),_typeof:Ze("typeof",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_void:Ze("void",{beforeExpr:!0,prefix:!0,startsExpr:!0}),_delete:Ze("delete",{beforeExpr:!0,prefix:!0,startsExpr:!0})},ap=typeof Map=="function"?new Map(Object.entries(Qo)):null,b_=ap?function(n){return ap.get(n)}:function(n){return Qo[n]},ln=/\r\n?|\n|\u2028|\u2029/,x_=new RegExp(ln.source,"g");function Sr(n){return n===10||n===13||n===8232||n===8233}function mp(n,e,t){t===void 0&&(t=n.length);for(var i=e;i<t;i++){var s=n.charCodeAt(i);if(Sr(s))return i<t-1&&s===13&&n.charCodeAt(i+1)===10?i+2:i+1}return-1}var gp=/[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/,v_=/(?:[\n\r\u2028\u2029]\s*(:?-->.*)?|\s|\/\/.*|<!--.*|\/\*[^]*?\*\/)*/g,y_=/(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g;function ba(n){return n?y_:v_}var bp=Object.prototype,__=bp.hasOwnProperty,w_=bp.toString,Mr=Object.hasOwn||(function(n,e){return __.call(n,e)}),op=Array.isArray||(function(n){return w_.call(n)==="[object Array]"}),cp=Object.create(null);function es(n){return cp[n]||(cp[n]=new RegExp("^(?:"+n.replace(/ /g,"|")+")$"))}function Ti(n){return n<=65535?String.fromCharCode(n):(n-=65536,String.fromCharCode((n>>10)+55296,(n&1023)+56320))}var S_=/(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/,ga=function(e,t){this.line=e,this.column=t};ga.prototype.offset=function(e){return new ga(this.line,this.column+e)};var ec=function(e,t,i){this.start=t,this.end=i,e.sourceFile!==null&&(this.source=e.sourceFile)};function xp(n,e){for(var t=1,i=0;;){var s=mp(n,i,e);if(s<0)return new ga(t,e-i);++t,i=s}}var mu={ecmaVersion:null,sourceType:"script",strict:!1,onInsertedSemicolon:null,onTrailingComma:null,allowReserved:null,allowReturnOutsideFunction:!1,allowImportExportEverywhere:!1,allowAwaitOutsideFunction:null,allowSuperOutsideMethod:null,allowHashBang:!1,checkPrivateFields:!0,locations:!1,startLocation:null,onToken:null,onComment:null,ranges:!1,program:null,sourceFile:null,directSourceFile:null,preserveParens:!1},lp=!1;function M_(n){var e={};for(var t in mu)e[t]=n&&Mr(n,t)?n[t]:mu[t];if(e.ecmaVersion==="latest"?e.ecmaVersion=1e8:e.ecmaVersion==null?(!lp&&typeof console=="object"&&console.warn&&(lp=!0,console.warn(`Since Acorn 8.0.0, options.ecmaVersion is required.
Defaulting to 2020, but this will stop working in the future.`)),e.ecmaVersion=11):e.ecmaVersion>=2015&&(e.ecmaVersion-=2009),e.allowReserved==null&&(e.allowReserved=e.ecmaVersion<5),(!n||n.allowHashBang==null)&&(e.allowHashBang=e.ecmaVersion>=14),op(e.onToken)){var i=e.onToken;e.onToken=function(s){return i.push(s)}}if(op(e.onComment)&&(e.onComment=A_(e,e.onComment)),e.sourceType==="commonjs"&&e.allowAwaitOutsideFunction)throw new Error("Cannot use allowAwaitOutsideFunction with sourceType: commonjs");return e}function A_(n,e){return function(t,i,s,r,a,o){var c={type:t?"Block":"Line",value:i,start:s,end:r};n.locations&&(c.loc=new ec(this,a,o)),n.ranges&&(c.range=[s,r]),e.push(c)}}var Ms=1,As=2,vu=4,vp=8,yu=16,yp=32,tc=64,_p=128,Es=256,xa=512,wp=1024,nc=Ms|As|Es;function _u(n,e){return As|(n?vu:0)|(e?vp:0)}var Ko=0,wu=1,Ri=2,Sp=3,Mp=4,Ap=5,Ft=function(e,t,i){this.options=e=M_(e),this.sourceFile=e.sourceFile,this.keywords=es(p_[e.ecmaVersion>=6?6:e.sourceType==="module"?"5module":5]);var s="";e.allowReserved!==!0&&(s=uu[e.ecmaVersion>=6?6:e.ecmaVersion===5?5:3],e.sourceType==="module"&&(s+=" await")),this.reservedWords=es(s);var r=(s?s+" ":"")+uu.strict;this.reservedWordsStrict=es(r),this.reservedWordsStrictBind=es(r+" "+uu.strictBind),this.input=String(t),this.containsEsc=!1,this.pos=i||0,this.curLine=1,e.startLocation?(this.lineStart=this.pos-e.startLocation.column,this.curLine=e.startLocation.line):i?(this.lineStart=this.input.lastIndexOf(`
`,i-1)+1,this.options.locations&&(this.curLine=this.input.slice(0,this.lineStart).split(ln).length)):this.lineStart=0,this.type=x.eof,this.value=null,this.start=this.end=this.pos,this.startLoc=this.endLoc=this.curPosition(),this.lastTokEndLoc=this.lastTokStartLoc=null,this.lastTokStart=this.lastTokEnd=this.pos,this.context=this.initialContext(),this.exprAllowed=!0,this.inModule=e.sourceType==="module",this.strict=this.inModule||e.strict===!0||this.strictDirective(this.pos),this.potentialArrowAt=-1,this.potentialArrowInForAwait=!1,this.statementStart=-1,this.yieldPos=this.awaitPos=this.awaitIdentPos=0,this.labels=[],this.undefinedExports=Object.create(null),this.pos===0&&e.allowHashBang&&this.input.slice(0,2)==="#!"&&this.skipLineComment(2),this.scopeStack=[],this.enterScope(this.options.sourceType==="commonjs"?As:Ms),this.regexpState=null,this.privateNameStack=[]},Ln={inFunction:{configurable:!0},inGenerator:{configurable:!0},inAsync:{configurable:!0},canAwait:{configurable:!0},allowReturn:{configurable:!0},allowSuper:{configurable:!0},allowDirectSuper:{configurable:!0},treatFunctionsAsVar:{configurable:!0},allowNewDotTarget:{configurable:!0},allowUsing:{configurable:!0},inClassStaticBlock:{configurable:!0}};Ft.prototype.parse=function(){var e=this,t=this.options.program||this.startNode();return this.nextToken(),this.catchStackOverflow(function(){return e.parseTopLevel(t)})};Ln.inFunction.get=function(){return(this.currentVarScope().flags&As)>0};Ln.inGenerator.get=function(){return(this.currentVarScope().flags&vp)>0};Ln.inAsync.get=function(){return(this.currentVarScope().flags&vu)>0};Ln.canAwait.get=function(){for(var n=this.scopeStack.length-1;n>=0;n--){var e=this.scopeStack[n],t=e.flags;if(t&(Es|xa))return!1;if(t&As)return(t&vu)>0}return this.inModule&&this.options.ecmaVersion>=13||this.options.allowAwaitOutsideFunction};Ln.allowReturn.get=function(){return!!(this.inFunction||this.options.allowReturnOutsideFunction&&this.currentVarScope().flags&Ms)};Ln.allowSuper.get=function(){var n=this.currentThisScope(),e=n.flags;return(e&tc)>0||this.options.allowSuperOutsideMethod};Ln.allowDirectSuper.get=function(){return(this.currentThisScope().flags&_p)>0};Ln.treatFunctionsAsVar.get=function(){return this.treatFunctionsAsVarInScope(this.currentScope())};Ln.allowNewDotTarget.get=function(){for(var n=this.scopeStack.length-1;n>=0;n--){var e=this.scopeStack[n],t=e.flags;if(t&(Es|xa)||t&As&&!(t&yu))return!0}return!1};Ln.allowUsing.get=function(){var n=this.currentScope(),e=n.flags;return!(e&wp||!this.inModule&&e&Ms)};Ln.inClassStaticBlock.get=function(){return(this.currentVarScope().flags&Es)>0};Ft.extend=function(){for(var e=[],t=arguments.length;t--;)e[t]=arguments[t];for(var i=this,s=0;s<e.length;s++)i=e[s](i);return i};Ft.parse=function(e,t){return new this(t,e).parse()};Ft.parseExpressionAt=function(e,t,i){var s=new this(i,e,t);return s.nextToken(),s.parseExpression()};Ft.tokenizer=function(e,t){return new this(t,e)};Object.defineProperties(Ft.prototype,Ln);var Yt=Ft.prototype,E_=/^(?:'((?:\\[^]|[^'\\])*?)'|"((?:\\[^]|[^"\\])*?)")/;Yt.strictDirective=function(n){if(this.options.ecmaVersion<5)return!1;for(var e=ba(this.inModule);;){e.lastIndex=n,n+=e.exec(this.input)[0].length;var t=E_.exec(this.input.slice(n));if(!t)return!1;if((t[1]||t[2])==="use strict"){e.lastIndex=n+t[0].length;var i=e.exec(this.input),s=i.index+i[0].length,r=this.input.charAt(s);return s===this.input.length||r===";"||r==="}"||ln.test(i[0])&&!(/[(`.[/*%<>=,?^&]/.test(r)||(r==="+"||r==="-")&&this.input.charAt(s+1)!==r||r==="!"&&this.input.charAt(s+1)==="="||r==="i"&&T_(this,s))}n+=t[0].length,e.lastIndex=n,n+=e.exec(this.input)[0].length,this.input[n]===";"&&n++}};function T_(n,e){for(var t=e+1,i=Math.min(n.input.length,e+11);t<i;){var s=n.fullCharCodeAt(t);if(!Ei(s,!0))break;t+=s<=65535?1:2}return n.input.charCodeAt(t)===92?!1:t===e+2&&n.input.slice(e,t)==="in"||t===e+10&&n.input.slice(e,t)==="instanceof"}Yt.eat=function(n){return this.type===n?(this.next(),!0):!1};Yt.isContextual=function(n){return this.type===x.name&&this.value===n&&!this.containsEsc};Yt.eatContextual=function(n){return this.isContextual(n)?(this.next(),!0):!1};Yt.catchStackOverflow=function(n){try{return n()}catch(e){if(e instanceof Error&&(/\bstack\b.*\b(exceeded|overflow)\b/i.test(e.message)||/\btoo much recursion\b/i.test(e.message)))this.raise(this.start,"Not enough stack space to parse input");else throw e}};Yt.expectContextual=function(n){this.eatContextual(n)||this.unexpected()};Yt.canInsertSemicolon=function(){return this.type===x.eof||this.type===x.braceR||ln.test(this.input.slice(this.lastTokEnd,this.start))};Yt.insertSemicolon=function(){if(this.canInsertSemicolon())return this.options.onInsertedSemicolon&&this.options.onInsertedSemicolon(this.lastTokEnd,this.lastTokEndLoc),!0};Yt.semicolon=function(){!this.eat(x.semi)&&!this.insertSemicolon()&&this.unexpected()};Yt.afterTrailingComma=function(n,e){if(this.type===n)return this.options.onTrailingComma&&this.options.onTrailingComma(this.lastTokStart,this.lastTokStartLoc),e||this.next(),!0};Yt.expect=function(n){this.eat(n)||this.unexpected()};Yt.unexpected=function(n){this.raise(n??this.start,"Unexpected token")};var ic=function(){this.shorthandAssign=this.trailingComma=this.parenthesizedAssign=this.parenthesizedBind=this.doubleProto=-1};Yt.checkPatternErrors=function(n,e){if(n){n.trailingComma>-1&&this.raiseRecoverable(n.trailingComma,"Comma is not permitted after the rest element");var t=e?n.parenthesizedAssign:n.parenthesizedBind;t>-1&&this.raiseRecoverable(t,e?"Assigning to rvalue":"Parenthesized pattern")}};Yt.checkExpressionErrors=function(n,e){if(!n)return!1;var t=n.shorthandAssign,i=n.doubleProto;if(!e)return t>=0||i>=0;t>=0&&this.raise(t,"Shorthand property assignments are valid only in destructuring patterns"),i>=0&&this.raiseRecoverable(i,"Redefinition of __proto__ property")};Yt.checkYieldAwaitInDefaultParams=function(){this.yieldPos&&(!this.awaitPos||this.yieldPos<this.awaitPos)&&this.raise(this.yieldPos,"Yield expression cannot be a default value"),this.awaitPos&&this.raise(this.awaitPos,"Await expression cannot be a default value")};Yt.isSimpleAssignTarget=function(n){return n.type==="ParenthesizedExpression"?this.isSimpleAssignTarget(n.expression):n.type==="Identifier"||n.type==="MemberExpression"};var we=Ft.prototype;we.parseTopLevel=function(n){var e=Object.create(null);for(n.body||(n.body=[]);this.type!==x.eof;){var t=this.parseStatement(null,!0,e);n.body.push(t)}if(this.inModule)for(var i=0,s=Object.keys(this.undefinedExports);i<s.length;i+=1){var r=s[i];this.raiseRecoverable(this.undefinedExports[r].start,"Export '"+r+"' is not defined")}return this.adaptDirectivePrologue(n.body),this.next(),n.sourceType=this.options.sourceType==="commonjs"?"script":this.options.sourceType,this.finishNode(n,"Program")};var Su={kind:"loop"},C_={kind:"switch"};we.isLet=function(n){if(this.options.ecmaVersion<6||!this.isContextual("let"))return!1;var e=ba(this.inModule);e.lastIndex=this.pos;var t=e.exec(this.input),i=this.pos+t[0].length,s=this.fullCharCodeAt(i);if(s===91||s===92)return!0;if(n)return!1;if(s===123)return!0;if(ti(s)){var r=i;do i+=s<=65535?1:2;while(Ei(s=this.fullCharCodeAt(i)));if(s===92)return!0;var a=this.input.slice(r,i);if(!pp.test(a))return!0}return!1};we.isAsyncFunction=function(){if(this.options.ecmaVersion<8||!this.isContextual("async"))return!1;var n=ba(this.inModule);n.lastIndex=this.pos;var e=n.exec(this.input),t=this.pos+e[0].length,i;return!ln.test(this.input.slice(this.pos,t))&&this.input.slice(t,t+8)==="function"&&(t+8===this.input.length||!(Ei(i=this.fullCharCodeAt(t+8))||i===92))};we.isUsingKeyword=function(n,e){if(this.options.ecmaVersion<17||!this.isContextual(n?"await":"using"))return!1;var t=ba(this.inModule);t.lastIndex=this.pos;var i=t.exec(this.input),s=this.pos+i[0].length;if(ln.test(this.input.slice(this.pos,s)))return!1;if(n){var r=s+5,a;if(this.input.slice(s,r)!=="using"||r===this.input.length||Ei(a=this.fullCharCodeAt(r))||a===92)return!1;t.lastIndex=r;var o=t.exec(this.input);if(s=r+o[0].length,o&&ln.test(this.input.slice(r,s)))return!1}var c=this.fullCharCodeAt(s);if(!ti(c)&&c!==92)return!1;var l=s;do s+=c<=65535?1:2;while(Ei(c=this.fullCharCodeAt(s)));if(c===92)return!0;var u=this.input.slice(l,s);if(pp.test(u))return!1;if(e&&!n&&u==="of"){t.lastIndex=s;var h=t.exec(this.input);if(s=s+h[0].length,this.input.charCodeAt(s)!==61||(c=this.input.charCodeAt(s+1))===61||c===62)return!1}return!0};we.isAwaitUsing=function(n){return this.isUsingKeyword(!0,n)};we.isUsing=function(n){return this.isUsingKeyword(!1,n)};we.parseStatement=function(n,e,t){var i=this.type,s=this.startNode(),r;switch(this.statementStart=this.start,this.isLet(n)&&(i=x._var,r="let"),i){case x._break:case x._continue:return this.parseBreakContinueStatement(s,i.keyword);case x._debugger:return this.parseDebuggerStatement(s);case x._do:return this.parseDoStatement(s);case x._for:return this.parseForStatement(s);case x._function:return n&&(this.strict||n!=="if"&&n!=="label")&&this.options.ecmaVersion>=6&&this.unexpected(),this.parseFunctionStatement(s,!1,!n);case x._class:return n&&this.unexpected(),this.parseClass(s,!0);case x._if:return this.parseIfStatement(s);case x._return:return this.parseReturnStatement(s);case x._switch:return this.parseSwitchStatement(s);case x._throw:return this.parseThrowStatement(s);case x._try:return this.parseTryStatement(s);case x._const:case x._var:return r=r||this.value,n&&r!=="var"&&this.unexpected(),this.parseVarStatement(s,r);case x._while:return this.parseWhileStatement(s);case x._with:return this.parseWithStatement(s);case x.braceL:return this.parseBlock(!0,s);case x.semi:return this.parseEmptyStatement(s);case x._export:case x._import:if(this.options.ecmaVersion>10&&i===x._import){var a=ba(this.inModule);a.lastIndex=this.pos;var o=a.exec(this.input),c=this.pos+o[0].length,l=this.input.charCodeAt(c);if(l===40||l===46)return this.parseExpressionStatement(s,this.parseExpression())}return this.options.allowImportExportEverywhere||(e||this.raise(this.start,"'import' and 'export' may only appear at the top level"),this.inModule||this.raise(this.start,"'import' and 'export' may appear only with 'sourceType: module'")),i===x._import?this.parseImport(s):this.parseExport(s,t);default:if(this.isAsyncFunction())return n&&this.unexpected(),this.next(),this.parseFunctionStatement(s,!0,!n);var u=this.isAwaitUsing(!1)?"await using":this.isUsing(!1)?"using":null;if(u)return this.allowUsing||this.raise(this.start,"Using declaration cannot appear in the top level when source type is `script` or in the bare case statement"),n&&this.raise(this.start,"Using declaration is not allowed in single-statement positions"),u==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.next(),this.parseVar(s,!1,u),this.semicolon(),this.finishNode(s,"VariableDeclaration");var h=this.value,d=this.parseExpression();return i===x.name&&d.type==="Identifier"&&this.eat(x.colon)?this.parseLabeledStatement(s,h,d,n):this.parseExpressionStatement(s,d)}};we.parseBreakContinueStatement=function(n,e){var t=e==="break";this.next(),this.eat(x.semi)||this.insertSemicolon()?n.label=null:this.type!==x.name?this.unexpected():(n.label=this.parseIdent(!0),this.semicolon());for(var i=0;i<this.labels.length;++i){var s=this.labels[i];if((n.label==null||s.name===n.label.name)&&(s.kind!=null&&(t||s.kind==="loop")||n.label&&t))break}return i===this.labels.length&&this.raise(n.start,"Unsyntactic "+e),this.finishNode(n,t?"BreakStatement":"ContinueStatement")};we.parseDebuggerStatement=function(n){return this.next(),this.semicolon(),this.finishNode(n,"DebuggerStatement")};we.parseDoStatement=function(n){return this.next(),this.labels.push(Su),n.body=this.parseStatement("do"),this.labels.pop(),this.expect(x._while),n.test=this.parseParenExpression(),this.options.ecmaVersion>=6?this.eat(x.semi):this.semicolon(),this.finishNode(n,"DoWhileStatement")};we.parseForStatement=function(n){this.next();var e=this.options.ecmaVersion>=9&&this.canAwait&&this.eatContextual("await")?this.lastTokStart:-1;if(this.labels.push(Su),this.enterScope(0),this.expect(x.parenL),this.type===x.semi)return e>-1&&this.unexpected(e),this.parseFor(n,null);var t=this.isLet();if(this.type===x._var||this.type===x._const||t){var i=this.startNode(),s=t?"let":this.value;return this.next(),this.parseVar(i,!0,s),this.finishNode(i,"VariableDeclaration"),this.parseForAfterInit(n,i,e)}var r=this.isContextual("let"),a=!1,o=this.isUsing(!0)?"using":this.isAwaitUsing(!0)?"await using":null;if(o){var c=this.startNode();return this.next(),o==="await using"&&(this.canAwait||this.raise(this.start,"Await using cannot appear outside of async function"),this.next()),this.parseVar(c,!0,o),this.finishNode(c,"VariableDeclaration"),this.parseForAfterInit(n,c,e)}var l=this.containsEsc,u=new ic,h=this.start,d=e>-1?this.parseExprSubscripts(u,"await"):this.parseExpression(!0,u);return this.type===x._in||(a=this.options.ecmaVersion>=6&&this.isContextual("of"))?(e>-1?(this.type===x._in&&this.unexpected(e),n.await=!0):a&&this.options.ecmaVersion>=8&&(d.start===h&&!l&&d.type==="Identifier"&&d.name==="async"?this.unexpected():this.options.ecmaVersion>=9&&(n.await=!1)),r&&a&&this.raise(d.start,"The left-hand side of a for-of loop may not start with 'let'."),this.toAssignable(d,!1,u),this.checkLValPattern(d),this.parseForIn(n,d)):(this.checkExpressionErrors(u,!0),e>-1&&this.unexpected(e),this.parseFor(n,d))};we.parseForAfterInit=function(n,e,t){return(this.type===x._in||this.options.ecmaVersion>=6&&this.isContextual("of"))&&e.declarations.length===1?(this.type===x._in?((e.kind==="using"||e.kind==="await using")&&!e.declarations[0].init&&this.raise(this.start,"Using declaration is not allowed in for-in loops"),this.options.ecmaVersion>=9&&t>-1&&this.unexpected(t)):this.options.ecmaVersion>=9&&(n.await=t>-1),this.parseForIn(n,e)):(t>-1&&this.unexpected(t),this.parseFor(n,e))};we.parseFunctionStatement=function(n,e,t){return this.next(),this.parseFunction(n,ma|(t?0:gu),!1,e)};we.parseIfStatement=function(n){return this.next(),n.test=this.parseParenExpression(),n.consequent=this.parseStatement("if"),n.alternate=this.eat(x._else)?this.parseStatement("if"):null,this.finishNode(n,"IfStatement")};we.parseReturnStatement=function(n){return this.allowReturn||this.raise(this.start,"'return' outside of function"),this.next(),this.eat(x.semi)||this.insertSemicolon()?n.argument=null:(n.argument=this.parseExpression(),this.semicolon()),this.finishNode(n,"ReturnStatement")};we.parseSwitchStatement=function(n){this.next(),n.discriminant=this.parseParenExpression(),n.cases=[],this.expect(x.braceL),this.labels.push(C_),this.enterScope(wp);for(var e,t=!1;this.type!==x.braceR;)if(this.type===x._case||this.type===x._default){var i=this.type===x._case;e&&this.finishNode(e,"SwitchCase"),n.cases.push(e=this.startNode()),e.consequent=[],this.next(),i?e.test=this.parseExpression():(t&&this.raiseRecoverable(this.lastTokStart,"Multiple default clauses"),t=!0,e.test=null),this.expect(x.colon)}else e||this.unexpected(),e.consequent.push(this.parseStatement(null));return this.exitScope(),e&&this.finishNode(e,"SwitchCase"),this.next(),this.labels.pop(),this.finishNode(n,"SwitchStatement")};we.parseThrowStatement=function(n){return this.next(),ln.test(this.input.slice(this.lastTokEnd,this.start))&&this.raise(this.lastTokEnd,"Illegal newline after throw"),n.argument=this.parseExpression(),this.semicolon(),this.finishNode(n,"ThrowStatement")};var R_=[];we.parseCatchClauseParam=function(){var n=this.parseBindingAtom(),e=n.type==="Identifier";return this.enterScope(e?yp:0),this.checkLValPattern(n,e?Mp:Ri),this.expect(x.parenR),n};we.parseTryStatement=function(n){if(this.next(),n.block=this.parseBlock(),n.handler=null,this.type===x._catch){var e=this.startNode();this.next(),this.eat(x.parenL)?e.param=this.parseCatchClauseParam():(this.options.ecmaVersion<10&&this.unexpected(),e.param=null,this.enterScope(0)),e.body=this.parseBlock(!1),this.exitScope(),n.handler=this.finishNode(e,"CatchClause")}return n.finalizer=this.eat(x._finally)?this.parseBlock():null,!n.handler&&!n.finalizer&&this.raise(n.start,"Missing catch or finally clause"),this.finishNode(n,"TryStatement")};we.parseVarStatement=function(n,e,t){return this.next(),this.parseVar(n,!1,e,t),this.semicolon(),this.finishNode(n,"VariableDeclaration")};we.parseWhileStatement=function(n){return this.next(),n.test=this.parseParenExpression(),this.labels.push(Su),n.body=this.parseStatement("while"),this.labels.pop(),this.finishNode(n,"WhileStatement")};we.parseWithStatement=function(n){return this.strict&&this.raise(this.start,"'with' in strict mode"),this.next(),n.object=this.parseParenExpression(),n.body=this.parseStatement("with"),this.finishNode(n,"WithStatement")};we.parseEmptyStatement=function(n){return this.next(),this.finishNode(n,"EmptyStatement")};we.parseLabeledStatement=function(n,e,t,i){for(var s=0,r=this.labels;s<r.length;s+=1){var a=r[s];a.name===e&&this.raise(t.start,"Label '"+e+"' is already declared")}for(var o=this.type.isLoop?"loop":this.type===x._switch?"switch":null,c=this.labels.length-1;c>=0;c--){var l=this.labels[c];if(l.statementStart===n.start)l.statementStart=this.start,l.kind=o;else break}return this.labels.push({name:e,kind:o,statementStart:this.start}),n.body=this.parseStatement(i?i.indexOf("label")===-1?i+"label":i:"label"),this.labels.pop(),n.label=t,this.finishNode(n,"LabeledStatement")};we.parseExpressionStatement=function(n,e){return n.expression=e,this.semicolon(),this.finishNode(n,"ExpressionStatement")};we.parseBlock=function(n,e,t){for(n===void 0&&(n=!0),e===void 0&&(e=this.startNode()),e.body=[],this.expect(x.braceL),n&&this.enterScope(0);this.type!==x.braceR;){var i=this.parseStatement(null);e.body.push(i)}return t&&(this.strict=!1),this.next(),n&&this.exitScope(),this.finishNode(e,"BlockStatement")};we.parseFor=function(n,e){return n.init=e,this.expect(x.semi),n.test=this.type===x.semi?null:this.parseExpression(),this.expect(x.semi),n.update=this.type===x.parenR?null:this.parseExpression(),this.expect(x.parenR),n.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(n,"ForStatement")};we.parseForIn=function(n,e){var t=this.type===x._in;return this.next(),e.type==="VariableDeclaration"&&e.declarations[0].init!=null&&(!t||this.options.ecmaVersion<8||this.strict||e.kind!=="var"||e.declarations[0].id.type!=="Identifier")&&this.raise(e.start,(t?"for-in":"for-of")+" loop variable declaration may not have an initializer"),n.left=e,n.right=t?this.parseExpression():this.parseMaybeAssign(),this.expect(x.parenR),n.body=this.parseStatement("for"),this.exitScope(),this.labels.pop(),this.finishNode(n,t?"ForInStatement":"ForOfStatement")};we.parseVar=function(n,e,t,i){for(n.declarations=[],n.kind=t;;){var s=this.startNode();if(this.parseVarId(s,t),this.eat(x.eq)?s.init=this.parseMaybeAssign(e):!i&&(t==="const"||t==="using"||t==="await using"||s.id.type!=="Identifier")&&!(e&&(this.type===x._in||this.options.ecmaVersion>=6&&this.isContextual("of")))?this.raise(this.lastTokEnd,s.id.type!=="Identifier"?"Complex binding patterns require an initialization value":"Missing initializer in "+t+" declaration"):s.init=null,n.declarations.push(this.finishNode(s,"VariableDeclarator")),!this.eat(x.comma))break}return n};we.parseVarId=function(n,e){n.id=e==="using"||e==="await using"?this.parseIdent():this.parseBindingAtom(),this.checkLValPattern(n.id,e==="var"?wu:Ri,!1)};var ma=1,gu=2,Ep=4;we.parseFunction=function(n,e,t,i,s){this.initFunction(n),(this.options.ecmaVersion>=9||this.options.ecmaVersion>=6&&!i)&&(this.type===x.star&&e&gu&&this.unexpected(),n.generator=this.eat(x.star)),this.options.ecmaVersion>=8&&(n.async=!!i),e&ma&&(n.id=e&Ep&&this.type!==x.name?null:this.parseIdent(),n.id&&!(e&gu)&&this.checkLValSimple(n.id,this.strict||n.generator||n.async?this.treatFunctionsAsVar?wu:Ri:Sp));var r=this.yieldPos,a=this.awaitPos,o=this.awaitIdentPos;return this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(_u(n.async,n.generator)),e&ma||(n.id=this.type===x.name?this.parseIdent():null),this.parseFunctionParams(n),this.parseFunctionBody(n,t,!1,s),this.yieldPos=r,this.awaitPos=a,this.awaitIdentPos=o,this.finishNode(n,e&ma?"FunctionDeclaration":"FunctionExpression")};we.parseFunctionParams=function(n){this.expect(x.parenL),n.params=this.parseBindingList(x.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams()};we.parseClass=function(n,e){this.next();var t=this.strict;this.strict=!0,this.parseClassId(n,e),this.parseClassSuper(n);var i=this.enterClassBody(),s=this.startNode(),r=!1;for(s.body=[],this.expect(x.braceL);this.type!==x.braceR;){var a=this.parseClassElement(n.superClass!==null);a&&(s.body.push(a),a.type==="MethodDefinition"&&a.kind==="constructor"?(r&&this.raiseRecoverable(a.start,"Duplicate constructor in the same class"),r=!0):a.key&&a.key.type==="PrivateIdentifier"&&k_(i,a)&&this.raiseRecoverable(a.key.start,"Identifier '#"+a.key.name+"' has already been declared"))}return this.strict=t,this.next(),n.body=this.finishNode(s,"ClassBody"),this.exitClassBody(),this.finishNode(n,e?"ClassDeclaration":"ClassExpression")};we.parseClassElement=function(n){if(this.eat(x.semi))return null;var e=this.options.ecmaVersion,t=this.startNode(),i="",s=!1,r=!1,a="method",o=!1;if(this.eatContextual("static")){if(e>=13&&this.eat(x.braceL))return this.parseClassStaticBlock(t),t;this.isClassElementNameStart()||this.type===x.star?o=!0:i="static"}if(t.static=o,!i&&e>=8&&this.eatContextual("async")&&((this.isClassElementNameStart()||this.type===x.star)&&!this.canInsertSemicolon()?r=!0:i="async"),!i&&(e>=9||!r)&&this.eat(x.star)&&(s=!0),!i&&!r&&!s){var c=this.value;(this.eatContextual("get")||this.eatContextual("set"))&&(this.isClassElementNameStart()?a=c:i=c)}if(i?(t.computed=!1,t.key=this.startNodeAt(this.lastTokStart,this.lastTokStartLoc),t.key.name=i,this.finishNode(t.key,"Identifier")):this.parseClassElementName(t),e<13||this.type===x.parenL||a!=="method"||s||r){var l=!t.static&&Jo(t,"constructor"),u=l&&n;l&&a!=="method"&&this.raise(t.key.start,"Constructor can't have get/set modifier"),t.kind=l?"constructor":a,this.parseClassMethod(t,s,r,u)}else this.parseClassField(t);return t};we.isClassElementNameStart=function(){return this.type===x.name||this.type===x.privateId||this.type===x.num||this.type===x.string||this.type===x.bracketL||this.type.keyword};we.parseClassElementName=function(n){this.type===x.privateId?(this.value==="constructor"&&this.raise(this.start,"Classes can't have an element named '#constructor'"),n.computed=!1,n.key=this.parsePrivateIdent()):this.parsePropertyName(n)};we.parseClassMethod=function(n,e,t,i){var s=n.key;n.kind==="constructor"?(e&&this.raise(s.start,"Constructor can't be a generator"),t&&this.raise(s.start,"Constructor can't be an async method")):n.static&&Jo(n,"prototype")&&this.raise(s.start,"Classes may not have a static property named prototype");var r=n.value=this.parseMethod(e,t,i);return n.kind==="get"&&r.params.length!==0&&this.raiseRecoverable(r.start,"getter should have no params"),n.kind==="set"&&r.params.length!==1&&this.raiseRecoverable(r.start,"setter should have exactly one param"),n.kind==="set"&&r.params[0].type==="RestElement"&&this.raiseRecoverable(r.params[0].start,"Setter cannot use rest params"),this.finishNode(n,"MethodDefinition")};we.parseClassField=function(n){return Jo(n,"constructor")?this.raise(n.key.start,"Classes can't have a field named 'constructor'"):n.static&&Jo(n,"prototype")&&this.raise(n.key.start,"Classes can't have a static field named 'prototype'"),this.eat(x.eq)?(this.enterScope(xa|tc),n.value=this.parseMaybeAssign(),this.exitScope()):n.value=null,this.semicolon(),this.finishNode(n,"PropertyDefinition")};we.parseClassStaticBlock=function(n){n.body=[];var e=this.labels;for(this.labels=[],this.enterScope(Es|tc);this.type!==x.braceR;){var t=this.parseStatement(null);n.body.push(t)}return this.next(),this.exitScope(),this.labels=e,this.finishNode(n,"StaticBlock")};we.parseClassId=function(n,e){this.type===x.name?(n.id=this.parseIdent(),e?this.checkLValSimple(n.id,Ri,!1):this.strict&&this.reservedWordsStrictBind.test(n.id.name)&&this.raiseRecoverable(n.id.start,"Binding "+n.id.name+" in strict mode")):(e===!0&&this.unexpected(),n.id=null)};we.parseClassSuper=function(n){n.superClass=this.eat(x._extends)?this.parseExprSubscripts(null,!1):null};we.enterClassBody=function(){var n={declared:Object.create(null),used:[]};return this.privateNameStack.push(n),n.declared};we.exitClassBody=function(){var n=this.privateNameStack.pop(),e=n.declared,t=n.used;if(this.options.checkPrivateFields)for(var i=this.privateNameStack.length,s=i===0?null:this.privateNameStack[i-1],r=0;r<t.length;++r){var a=t[r];Mr(e,a.name)||(s?s.used.push(a):this.raiseRecoverable(a.start,"Private field '#"+a.name+"' must be declared in an enclosing class"))}};function k_(n,e){var t=e.key.name,i=n[t],s="true";return e.type==="MethodDefinition"&&(e.kind==="get"||e.kind==="set")&&(s=(e.static?"s":"i")+e.kind),i==="iget"&&s==="iset"||i==="iset"&&s==="iget"||i==="sget"&&s==="sset"||i==="sset"&&s==="sget"?(n[t]="true",!1):i?!0:(n[t]=s,!1)}function Jo(n,e){var t=n.computed,i=n.key;return!t&&(i.type==="Identifier"&&i.name===e||i.type==="Literal"&&i.value===e)}we.parseExportAllDeclaration=function(n,e){return this.options.ecmaVersion>=11&&(this.eatContextual("as")?(n.exported=this.parseModuleExportName(),this.checkExport(e,n.exported,this.lastTokStart)):n.exported=null),this.expectContextual("from"),this.type!==x.string&&this.unexpected(),n.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(n.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(n,"ExportAllDeclaration")};we.parseExport=function(n,e){if(this.next(),this.eat(x.star))return this.parseExportAllDeclaration(n,e);if(this.eat(x._default))return this.checkExport(e,"default",this.lastTokStart),n.declaration=this.parseExportDefaultDeclaration(),this.finishNode(n,"ExportDefaultDeclaration");if(this.shouldParseExportStatement())n.declaration=this.parseExportDeclaration(n),n.declaration.type==="VariableDeclaration"?this.checkVariableExport(e,n.declaration.declarations):this.checkExport(e,n.declaration.id,n.declaration.id.start),n.specifiers=[],n.source=null,this.options.ecmaVersion>=16&&(n.attributes=[]);else{if(n.declaration=null,n.specifiers=this.parseExportSpecifiers(e),this.eatContextual("from"))this.type!==x.string&&this.unexpected(),n.source=this.parseExprAtom(),this.options.ecmaVersion>=16&&(n.attributes=this.parseWithClause());else{for(var t=0,i=n.specifiers;t<i.length;t+=1){var s=i[t];this.checkUnreserved(s.local),this.checkLocalExport(s.local),s.local.type==="Literal"&&this.raise(s.local.start,"A string literal cannot be used as an exported binding without `from`.")}n.source=null,this.options.ecmaVersion>=16&&(n.attributes=[])}this.semicolon()}return this.finishNode(n,"ExportNamedDeclaration")};we.parseExportDeclaration=function(n){return this.parseStatement(null)};we.parseExportDefaultDeclaration=function(){var n;if(this.type===x._function||(n=this.isAsyncFunction())){var e=this.startNode();return this.next(),n&&this.next(),this.parseFunction(e,ma|Ep,!1,n)}else if(this.type===x._class){var t=this.startNode();return this.parseClass(t,"nullableID")}else{var i=this.parseMaybeAssign();return this.semicolon(),i}};we.checkExport=function(n,e,t){n&&(typeof e!="string"&&(e=e.type==="Identifier"?e.name:e.value),Mr(n,e)&&this.raiseRecoverable(t,"Duplicate export '"+e+"'"),n[e]=!0)};we.checkPatternExport=function(n,e){var t=e.type;if(t==="Identifier")this.checkExport(n,e,e.start);else if(t==="ObjectPattern")for(var i=0,s=e.properties;i<s.length;i+=1){var r=s[i];this.checkPatternExport(n,r)}else if(t==="ArrayPattern")for(var a=0,o=e.elements;a<o.length;a+=1){var c=o[a];c&&this.checkPatternExport(n,c)}else t==="Property"?this.checkPatternExport(n,e.value):t==="AssignmentPattern"?this.checkPatternExport(n,e.left):t==="RestElement"&&this.checkPatternExport(n,e.argument)};we.checkVariableExport=function(n,e){if(n)for(var t=0,i=e;t<i.length;t+=1){var s=i[t];this.checkPatternExport(n,s.id)}};we.shouldParseExportStatement=function(){return this.type.keyword==="var"||this.type.keyword==="const"||this.type.keyword==="class"||this.type.keyword==="function"||this.isLet()||this.isAsyncFunction()};we.parseExportSpecifier=function(n){var e=this.startNode();return e.local=this.parseModuleExportName(),e.exported=this.eatContextual("as")?this.parseModuleExportName():e.local,this.checkExport(n,e.exported,e.exported.start),this.finishNode(e,"ExportSpecifier")};we.parseExportSpecifiers=function(n){var e=[],t=!0;for(this.expect(x.braceL);!this.eat(x.braceR);){if(t)t=!1;else if(this.expect(x.comma),this.afterTrailingComma(x.braceR))break;e.push(this.parseExportSpecifier(n))}return e};we.parseImport=function(n){return this.next(),this.type===x.string?(n.specifiers=R_,n.source=this.parseExprAtom()):(n.specifiers=this.parseImportSpecifiers(),this.expectContextual("from"),n.source=this.type===x.string?this.parseExprAtom():this.unexpected()),this.options.ecmaVersion>=16&&(n.attributes=this.parseWithClause()),this.semicolon(),this.finishNode(n,"ImportDeclaration")};we.parseImportSpecifier=function(){var n=this.startNode();return n.imported=this.parseModuleExportName(),this.eatContextual("as")?n.local=this.parseIdent():(this.checkUnreserved(n.imported),n.local=n.imported),this.checkLValSimple(n.local,Ri),this.finishNode(n,"ImportSpecifier")};we.parseImportDefaultSpecifier=function(){var n=this.startNode();return n.local=this.parseIdent(),this.checkLValSimple(n.local,Ri),this.finishNode(n,"ImportDefaultSpecifier")};we.parseImportNamespaceSpecifier=function(){var n=this.startNode();return this.next(),this.expectContextual("as"),n.local=this.parseIdent(),this.checkLValSimple(n.local,Ri),this.finishNode(n,"ImportNamespaceSpecifier")};we.parseImportSpecifiers=function(){var n=[],e=!0;if(this.type===x.name&&(n.push(this.parseImportDefaultSpecifier()),!this.eat(x.comma)))return n;if(this.type===x.star)return n.push(this.parseImportNamespaceSpecifier()),n;for(this.expect(x.braceL);!this.eat(x.braceR);){if(e)e=!1;else if(this.expect(x.comma),this.afterTrailingComma(x.braceR))break;n.push(this.parseImportSpecifier())}return n};we.parseWithClause=function(){var n=[];if(!this.eat(x._with))return n;this.expect(x.braceL);for(var e={},t=!0;!this.eat(x.braceR);){if(t)t=!1;else if(this.expect(x.comma),this.afterTrailingComma(x.braceR))break;var i=this.parseImportAttribute(),s=i.key.type==="Identifier"?i.key.name:i.key.value;Mr(e,s)&&this.raiseRecoverable(i.key.start,"Duplicate attribute key '"+s+"'"),e[s]=!0,n.push(i)}return n};we.parseImportAttribute=function(){var n=this.startNode();return n.key=this.type===x.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never"),this.expect(x.colon),this.type!==x.string&&this.unexpected(),n.value=this.parseExprAtom(),this.finishNode(n,"ImportAttribute")};we.parseModuleExportName=function(){if(this.options.ecmaVersion>=13&&this.type===x.string){var n=this.parseLiteral(this.value);return S_.test(n.value)&&this.raise(n.start,"An export name cannot include a lone surrogate."),n}return this.parseIdent(!0)};we.adaptDirectivePrologue=function(n){for(var e=0;e<n.length&&this.isDirectiveCandidate(n[e]);++e)n[e].directive=n[e].expression.raw.slice(1,-1)};we.isDirectiveCandidate=function(n){return this.options.ecmaVersion>=5&&n.type==="ExpressionStatement"&&n.expression.type==="Literal"&&typeof n.expression.value=="string"&&(this.input[n.start]==='"'||this.input[n.start]==="'")};var Nn=Ft.prototype;Nn.toAssignable=function(n,e,t){if(this.options.ecmaVersion>=6&&n)switch(n.type){case"Identifier":this.inAsync&&n.name==="await"&&this.raise(n.start,"Cannot use 'await' as identifier inside an async function");break;case"ObjectPattern":case"ArrayPattern":case"AssignmentPattern":case"RestElement":break;case"ObjectExpression":n.type="ObjectPattern",t&&this.checkPatternErrors(t,!0);for(var i=0,s=n.properties;i<s.length;i+=1){var r=s[i];this.toAssignable(r,e),r.type==="RestElement"&&(r.argument.type==="ArrayPattern"||r.argument.type==="ObjectPattern")&&this.raise(r.argument.start,"Unexpected token")}break;case"Property":n.kind!=="init"&&this.raise(n.key.start,"Object pattern can't contain getter or setter"),this.toAssignable(n.value,e);break;case"ArrayExpression":n.type="ArrayPattern",t&&this.checkPatternErrors(t,!0),this.toAssignableList(n.elements,e);break;case"SpreadElement":n.type="RestElement",this.toAssignable(n.argument,e),n.argument.type==="AssignmentPattern"&&this.raise(n.argument.start,"Rest elements cannot have a default value");break;case"AssignmentExpression":n.operator!=="="&&this.raise(n.left.end,"Only '=' operator can be used for specifying default value."),n.type="AssignmentPattern",delete n.operator,this.toAssignable(n.left,e);break;case"ParenthesizedExpression":this.toAssignable(n.expression,e,t);break;case"ChainExpression":this.raiseRecoverable(n.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":if(!e)break;default:this.raise(n.start,"Assigning to rvalue")}else t&&this.checkPatternErrors(t,!0);return n};Nn.toAssignableList=function(n,e){for(var t=n.length,i=0;i<t;i++){var s=n[i];s&&this.toAssignable(s,e)}if(t){var r=n[t-1];this.options.ecmaVersion===6&&e&&r&&r.type==="RestElement"&&r.argument.type!=="Identifier"&&this.unexpected(r.argument.start)}return n};Nn.parseSpread=function(n){var e=this.startNode();return this.next(),e.argument=this.parseMaybeAssign(!1,n),this.finishNode(e,"SpreadElement")};Nn.parseRestBinding=function(){var n=this.startNode();return this.next(),this.options.ecmaVersion===6&&this.type!==x.name&&this.unexpected(),n.argument=this.parseBindingAtom(),this.finishNode(n,"RestElement")};Nn.parseBindingAtom=function(){if(this.options.ecmaVersion>=6)switch(this.type){case x.bracketL:var n=this.startNode();return this.next(),n.elements=this.parseBindingList(x.bracketR,!0,!0),this.finishNode(n,"ArrayPattern");case x.braceL:return this.parseObj(!0)}return this.parseIdent()};Nn.parseBindingList=function(n,e,t,i){for(var s=[],r=!0;!this.eat(n);)if(r?r=!1:this.expect(x.comma),e&&this.type===x.comma)s.push(null);else{if(t&&this.afterTrailingComma(n))break;if(this.type===x.ellipsis){var a=this.parseRestBinding();this.parseBindingListItem(a),s.push(a),this.type===x.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.expect(n);break}else s.push(this.parseAssignableListItem(i))}return s};Nn.parseAssignableListItem=function(n){var e=this.parseMaybeDefault(this.start,this.startLoc);return this.parseBindingListItem(e),e};Nn.parseBindingListItem=function(n){return n};Nn.parseMaybeDefault=function(n,e,t){if(t=t||this.parseBindingAtom(),this.options.ecmaVersion<6||!this.eat(x.eq))return t;var i=this.startNodeAt(n,e);return i.left=t,i.right=this.parseMaybeAssign(),this.finishNode(i,"AssignmentPattern")};Nn.checkLValSimple=function(n,e,t){e===void 0&&(e=Ko);var i=e!==Ko;switch(n.type){case"Identifier":this.strict&&this.reservedWordsStrictBind.test(n.name)&&this.raiseRecoverable(n.start,(i?"Binding ":"Assigning to ")+n.name+" in strict mode"),i&&(e===Ri&&n.name==="let"&&this.raiseRecoverable(n.start,"let is disallowed as a lexically bound name"),t&&(Mr(t,n.name)&&this.raiseRecoverable(n.start,"Argument name clash"),t[n.name]=!0),e!==Ap&&this.declareName(n.name,e,n.start));break;case"ChainExpression":this.raiseRecoverable(n.start,"Optional chaining cannot appear in left-hand side");break;case"MemberExpression":i&&this.raiseRecoverable(n.start,"Binding member expression");break;case"ParenthesizedExpression":return i&&this.raiseRecoverable(n.start,"Binding parenthesized expression"),this.checkLValSimple(n.expression,e,t);default:this.raise(n.start,(i?"Binding":"Assigning to")+" rvalue")}};Nn.checkLValPattern=function(n,e,t){switch(e===void 0&&(e=Ko),n.type){case"ObjectPattern":for(var i=0,s=n.properties;i<s.length;i+=1){var r=s[i];this.checkLValInnerPattern(r,e,t)}break;case"ArrayPattern":for(var a=0,o=n.elements;a<o.length;a+=1){var c=o[a];c&&this.checkLValInnerPattern(c,e,t)}break;default:this.checkLValSimple(n,e,t)}};Nn.checkLValInnerPattern=function(n,e,t){switch(e===void 0&&(e=Ko),n.type){case"Property":this.checkLValInnerPattern(n.value,e,t);break;case"AssignmentPattern":this.checkLValPattern(n.left,e,t);break;case"RestElement":this.checkLValPattern(n.argument,e,t);break;default:this.checkLValPattern(n,e,t)}};var jn=function(e,t,i,s,r){this.token=e,this.isExpr=!!t,this.preserveSpace=!!i,this.override=s,this.generator=!!r},At={b_stat:new jn("{",!1),b_expr:new jn("{",!0),b_tmpl:new jn("${",!1),p_stat:new jn("(",!1),p_expr:new jn("(",!0),q_tmpl:new jn("`",!0,!0,function(n){return n.tryReadTemplateToken()}),f_stat:new jn("function",!1),f_expr:new jn("function",!0),f_expr_gen:new jn("function",!0,!1,null,!0),f_gen:new jn("function",!1,!1,null,!0)},Ar=Ft.prototype;Ar.initialContext=function(){return[At.b_stat]};Ar.curContext=function(){return this.context[this.context.length-1]};Ar.braceIsBlock=function(n){var e=this.curContext();return e===At.f_expr||e===At.f_stat?!0:n===x.colon&&(e===At.b_stat||e===At.b_expr)?!e.isExpr:n===x._return||n===x.name&&this.exprAllowed?ln.test(this.input.slice(this.lastTokEnd,this.start)):n===x._else||n===x.semi||n===x.eof||n===x.parenR||n===x.arrow?!0:n===x.braceL?e===At.b_stat:n===x._var||n===x._const||n===x.name?!1:!this.exprAllowed};Ar.inGeneratorContext=function(){for(var n=this.context.length-1;n>=1;n--){var e=this.context[n];if(e.token==="function")return e.generator}return!1};Ar.updateContext=function(n){var e,t=this.type;t.keyword&&(n===x.dot||n===x.questionDot)?this.exprAllowed=!1:(e=t.updateContext)?e.call(this,n):this.exprAllowed=t.beforeExpr};Ar.overrideContext=function(n){this.curContext()!==n&&(this.context[this.context.length-1]=n)};x.parenR.updateContext=x.braceR.updateContext=function(){if(this.context.length===1){this.exprAllowed=!0;return}var n=this.context.pop();n===At.b_stat&&this.curContext().token==="function"&&(n=this.context.pop()),this.exprAllowed=!n.isExpr};x.braceL.updateContext=function(n){this.context.push(this.braceIsBlock(n)?At.b_stat:At.b_expr),this.exprAllowed=!0};x.dollarBraceL.updateContext=function(){this.context.push(At.b_tmpl),this.exprAllowed=!0};x.parenL.updateContext=function(n){var e=n===x._if||n===x._for||n===x._with||n===x._while;this.context.push(e?At.p_stat:At.p_expr),this.exprAllowed=!0};x.incDec.updateContext=function(){};x._function.updateContext=x._class.updateContext=function(n){n.beforeExpr&&n!==x._else&&!(n===x.semi&&this.curContext()!==At.p_stat)&&!(n===x._return&&ln.test(this.input.slice(this.lastTokEnd,this.start)))&&!((n===x.colon||n===x.braceL)&&this.curContext()===At.b_stat)?this.context.push(At.f_expr):this.context.push(At.f_stat),this.exprAllowed=!1};x.colon.updateContext=function(){this.curContext().token==="function"&&this.context.pop(),this.exprAllowed=!0};x.backQuote.updateContext=function(){this.curContext()===At.q_tmpl?this.context.pop():this.context.push(At.q_tmpl),this.exprAllowed=!1};x.star.updateContext=function(n){if(n===x._function){var e=this.context.length-1;this.context[e]===At.f_expr?this.context[e]=At.f_expr_gen:this.context[e]=At.f_gen}this.exprAllowed=!0};x.name.updateContext=function(n){var e=!1;this.options.ecmaVersion>=6&&n!==x.dot&&n!==x.questionDot&&(this.value==="of"&&!this.exprAllowed||this.value==="yield"&&this.inGeneratorContext())&&(e=!0),this.exprAllowed=e};var Fe=Ft.prototype;Fe.checkPropClash=function(n,e,t){if(!(this.options.ecmaVersion>=9&&n.type==="SpreadElement")&&!(this.options.ecmaVersion>=6&&(n.computed||n.method||n.shorthand))){var i=n.key,s;switch(i.type){case"Identifier":s=i.name;break;case"Literal":s=String(i.value);break;default:return}var r=n.kind;if(this.options.ecmaVersion>=6){s==="__proto__"&&r==="init"&&(e.proto&&(t?t.doubleProto<0&&(t.doubleProto=i.start):this.raiseRecoverable(i.start,"Redefinition of __proto__ property")),e.proto=!0);return}s="$"+s;var a=e[s];if(a){var o;r==="init"?o=this.strict&&a.init||a.get||a.set:o=a.init||a[r],o&&this.raiseRecoverable(i.start,"Redefinition of property")}else a=e[s]={init:!1,get:!1,set:!1};a[r]=!0}};Fe.parseExpression=function(n,e){var t=this;return this.catchStackOverflow(function(){var i=t.start,s=t.startLoc,r=t.parseMaybeAssign(n,e);if(t.type===x.comma){var a=t.startNodeAt(i,s);for(a.expressions=[r];t.eat(x.comma);)a.expressions.push(t.parseMaybeAssign(n,e));return t.finishNode(a,"SequenceExpression")}return r})};Fe.parseMaybeAssign=function(n,e,t){if(this.isContextual("yield")){if(this.inGenerator)return this.parseYield(n);this.exprAllowed=!1}var i=!1,s=-1,r=-1,a=-1;e?(s=e.parenthesizedAssign,r=e.trailingComma,a=e.doubleProto,e.parenthesizedAssign=e.trailingComma=-1):(e=new ic,i=!0);var o=this.start,c=this.startLoc;(this.type===x.parenL||this.type===x.name)&&(this.potentialArrowAt=this.start,this.potentialArrowInForAwait=n==="await");var l=this.parseMaybeConditional(n,e);if(t&&(l=t.call(this,l,o,c)),this.type.isAssign){var u=this.startNodeAt(o,c);return u.operator=this.value,this.type===x.eq&&(l=this.toAssignable(l,!1,e)),i||(e.parenthesizedAssign=e.trailingComma=-1,e.shorthandAssign>=l.start&&(e.shorthandAssign=-1),e.doubleProto>=l.start&&(e.doubleProto=-1)),this.type===x.eq?this.checkLValPattern(l):this.checkLValSimple(l),u.left=l,this.next(),u.right=this.parseMaybeAssign(n),a>-1&&(e.doubleProto=a),r>-1&&(e.trailingComma=r),s>-1&&(e.parenthesizedAssign=s),this.finishNode(u,"AssignmentExpression")}else i&&this.checkExpressionErrors(e,!0);return s>-1&&(e.parenthesizedAssign=s),r>-1&&(e.trailingComma=r),l};Fe.parseMaybeConditional=function(n,e){var t=this.start,i=this.startLoc,s=this.parseExprOps(n,e);if(this.checkExpressionErrors(e))return s;if(!(s.type==="ArrowFunctionExpression"&&s.start===t)&&this.eat(x.question)){var r=this.startNodeAt(t,i);return r.test=s,r.consequent=this.parseMaybeAssign(),this.expect(x.colon),r.alternate=this.parseMaybeAssign(n),this.finishNode(r,"ConditionalExpression")}return s};Fe.parseExprOps=function(n,e){var t=this.start,i=this.startLoc,s=this.parseMaybeUnary(e,!1,!1,n);return this.checkExpressionErrors(e)||s.start===t&&s.type==="ArrowFunctionExpression"?s:this.parseExprOp(s,t,i,-1,n)};Fe.parseExprOp=function(n,e,t,i,s){var r=this.type.binop;if(r!=null&&(!s||this.type!==x._in)&&r>i){var a=this.type===x.logicalOR||this.type===x.logicalAND,o=this.type===x.coalesce;o&&(r=x.logicalAND.binop);var c=this.value;this.next();var l=this.start,u=this.startLoc,h=this.parseExprOp(this.parseMaybeUnary(null,!1,!1,s),l,u,r,s),d=this.buildBinary(e,t,n,h,c,a||o);return(a&&this.type===x.coalesce||o&&(this.type===x.logicalOR||this.type===x.logicalAND))&&this.raiseRecoverable(this.start,"Logical expressions and coalesce expressions cannot be mixed. Wrap either by parentheses"),this.parseExprOp(d,e,t,i,s)}return n};Fe.buildBinary=function(n,e,t,i,s,r){i.type==="PrivateIdentifier"&&this.raise(i.start,"Private identifier can only be left side of binary expression");var a=this.startNodeAt(n,e);return a.left=t,a.operator=s,a.right=i,this.finishNode(a,r?"LogicalExpression":"BinaryExpression")};Fe.parseMaybeUnary=function(n,e,t,i){var s=this.start,r=this.startLoc,a;if(this.isContextual("await")&&this.canAwait)a=this.parseAwait(i),e=!0;else if(this.type.prefix){var o=this.startNode(),c=this.type===x.incDec;o.operator=this.value,o.prefix=!0,this.next(),o.argument=this.parseMaybeUnary(null,!0,c,i),this.checkExpressionErrors(n,!0),c?this.checkLValSimple(o.argument):this.strict&&o.operator==="delete"&&Tp(o.argument)?this.raiseRecoverable(o.start,"Deleting local variable in strict mode"):o.operator==="delete"&&bu(o.argument)?this.raiseRecoverable(o.start,"Private fields can not be deleted"):e=!0,a=this.finishNode(o,c?"UpdateExpression":"UnaryExpression")}else if(!e&&this.type===x.privateId)(i||this.privateNameStack.length===0)&&this.options.checkPrivateFields&&this.unexpected(),a=this.parsePrivateIdent(),this.type!==x._in&&this.unexpected();else{if(a=this.parseExprSubscripts(n,i),this.checkExpressionErrors(n))return a;for(;this.type.postfix&&!this.canInsertSemicolon();){var l=this.startNodeAt(s,r);l.operator=this.value,l.prefix=!1,l.argument=a,this.checkLValSimple(a),this.next(),a=this.finishNode(l,"UpdateExpression")}}if(!t&&!(a.type==="ArrowFunctionExpression"&&a.start===s)&&this.eat(x.starstar))if(e)this.unexpected(this.lastTokStart);else return this.buildBinary(s,r,a,this.parseMaybeUnary(null,!1,!1,i),"**",!1);else return a};function Tp(n){return n.type==="Identifier"||n.type==="ParenthesizedExpression"&&Tp(n.expression)}function bu(n){return n.type==="MemberExpression"&&n.property.type==="PrivateIdentifier"||n.type==="ChainExpression"&&bu(n.expression)||n.type==="ParenthesizedExpression"&&bu(n.expression)}Fe.parseExprSubscripts=function(n,e){var t=this.start,i=this.startLoc,s=-1,r=-1;n&&(s=n.doubleProto,r=n.shorthandAssign,n.doubleProto=n.shorthandAssign=-1);var a=this.parseExprAtom(n,e);if(a.type==="ArrowFunctionExpression"&&this.input.slice(this.lastTokStart,this.lastTokEnd)!==")")return a;var o=this.parseSubscripts(a,t,i,!1,e);return n&&(o.end>a.end&&(this.checkExpressionErrors(n,!0),n.parenthesizedAssign>=o.start&&(n.parenthesizedAssign=-1),n.parenthesizedBind>=o.start&&(n.parenthesizedBind=-1),n.trailingComma>=o.start&&(n.trailingComma=-1)),s>-1&&(n.doubleProto=s),r>-1&&(n.shorthandAssign=r)),o};Fe.parseSubscripts=function(n,e,t,i,s){for(var r=this.options.ecmaVersion>=8&&n.type==="Identifier"&&n.name==="async"&&this.lastTokEnd===n.end&&!this.canInsertSemicolon()&&n.end-n.start===5&&this.potentialArrowAt===n.start,a=!1;;){var o=this.parseSubscript(n,e,t,i,r,a,s);if(o.optional&&(a=!0),o.end===n.end||o.type==="ArrowFunctionExpression"){if(a){var c=this.startNodeAt(e,t);c.expression=o,o=this.finishNode(c,"ChainExpression")}return o}n=o,r=!1}};Fe.shouldParseAsyncArrow=function(){return!this.canInsertSemicolon()&&this.eat(x.arrow)};Fe.parseSubscriptAsyncArrow=function(n,e,t,i){return this.parseArrowExpression(this.startNodeAt(n,e),t,!0,i)};Fe.parseSubscript=function(n,e,t,i,s,r,a){var o=this.options.ecmaVersion>=11,c=o&&this.eat(x.questionDot);i&&c&&this.raise(this.lastTokStart,"Optional chaining cannot appear in the callee of new expressions");var l=this.eat(x.bracketL);if(l||c&&this.type!==x.parenL&&this.type!==x.backQuote||this.eat(x.dot)){var u=this.startNodeAt(e,t);u.object=n,l?(u.property=this.parseExpression(),this.expect(x.bracketR)):this.type===x.privateId&&n.type!=="Super"?u.property=this.parsePrivateIdent():u.property=this.parseIdent(this.options.allowReserved!=="never"),u.computed=!!l,o&&(u.optional=c),n=this.finishNode(u,"MemberExpression")}else if(!i&&this.eat(x.parenL)){var h=new ic,d=this.yieldPos,f=this.awaitPos,g=this.awaitIdentPos;this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0;var b=this.parseExprList(x.parenR,this.options.ecmaVersion>=8,!1,h);if(s&&!c&&this.shouldParseAsyncArrow())return this.checkPatternErrors(h,!1),this.checkYieldAwaitInDefaultParams(),this.awaitIdentPos>0&&this.raise(this.awaitIdentPos,"Cannot use 'await' as identifier inside an async function"),this.yieldPos=d,this.awaitPos=f,this.awaitIdentPos=g,this.parseSubscriptAsyncArrow(e,t,b,a);this.checkExpressionErrors(h,!0),this.yieldPos=d||this.yieldPos,this.awaitPos=f||this.awaitPos,this.awaitIdentPos=g||this.awaitIdentPos;var m=this.startNodeAt(e,t);m.callee=n,m.arguments=b,o&&(m.optional=c),n=this.finishNode(m,"CallExpression")}else if(this.type===x.backQuote){(c||r)&&this.raise(this.start,"Optional chaining cannot appear in the tag of tagged template expressions");var p=this.startNodeAt(e,t);p.tag=n,p.quasi=this.parseTemplate({isTagged:!0}),n=this.finishNode(p,"TaggedTemplateExpression")}return n};Fe.parseExprAtom=function(n,e,t){this.type===x.slash&&this.readRegexp();var i,s=this.potentialArrowAt===this.start;switch(this.type){case x._super:return this.allowSuper||this.raise(this.start,"'super' keyword outside a method"),i=this.startNode(),this.next(),this.type===x.parenL&&!this.allowDirectSuper&&this.raise(i.start,"super() call outside constructor of a subclass"),this.type!==x.dot&&this.type!==x.bracketL&&this.type!==x.parenL&&this.unexpected(),this.finishNode(i,"Super");case x._this:return i=this.startNode(),this.next(),this.finishNode(i,"ThisExpression");case x.name:var r=this.start,a=this.startLoc,o=this.containsEsc,c=this.parseIdent(!1);if(this.options.ecmaVersion>=8&&!o&&c.name==="async"&&!this.canInsertSemicolon()&&this.type===x._function)return this.overrideContext(At.f_expr),this.next(),this.parseFunction(this.startNodeAt(r,a),0,!1,!0,e);if(s&&!this.canInsertSemicolon()){if(this.eat(x.arrow))return this.parseArrowExpression(this.startNodeAt(r,a),[c],!1,e);if(this.options.ecmaVersion>=8&&c.name==="async"&&this.type===x.name&&!o&&(!this.potentialArrowInForAwait||this.value!=="of"||this.containsEsc))return c=this.parseIdent(!1),(this.canInsertSemicolon()||!this.eat(x.arrow))&&this.unexpected(),this.parseArrowExpression(this.startNodeAt(r,a),[c],!0,e)}return c;case x.regexp:var l=this.value;return i=this.parseLiteral(l.value),i.regex={pattern:l.pattern,flags:l.flags},i;case x.num:case x.string:return this.parseLiteral(this.value);case x._null:case x._true:case x._false:return i=this.startNode(),i.value=this.type===x._null?null:this.type===x._true,i.raw=this.type.keyword,this.next(),this.finishNode(i,"Literal");case x.parenL:var u=this.start,h=this.parseParenAndDistinguishExpression(s,e);return n&&(n.parenthesizedAssign<0&&!this.isSimpleAssignTarget(h)&&(n.parenthesizedAssign=u),n.parenthesizedBind<0&&(n.parenthesizedBind=u)),h;case x.bracketL:return i=this.startNode(),this.next(),i.elements=this.parseExprList(x.bracketR,!0,!0,n),this.finishNode(i,"ArrayExpression");case x.braceL:return this.overrideContext(At.b_expr),this.parseObj(!1,n);case x._function:return i=this.startNode(),this.next(),this.parseFunction(i,0);case x._class:return this.parseClass(this.startNode(),!1);case x._new:return this.parseNew();case x.backQuote:return this.parseTemplate();case x._import:return this.options.ecmaVersion>=11?this.parseExprImport(t):this.unexpected();default:return this.parseExprAtomDefault()}};Fe.parseExprAtomDefault=function(){this.unexpected()};Fe.parseExprImport=function(n){var e=this.startNode();if(this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword import"),this.next(),this.type===x.parenL&&!n)return this.parseDynamicImport(e);if(this.type===x.dot){var t=this.startNodeAt(e.start,e.loc&&e.loc.start);return t.name="import",e.meta=this.finishNode(t,"Identifier"),this.parseImportMeta(e)}else this.unexpected()};Fe.parseDynamicImport=function(n){if(this.next(),n.source=this.parseMaybeAssign(),this.options.ecmaVersion>=16)this.eat(x.parenR)?n.options=null:(this.expect(x.comma),this.afterTrailingComma(x.parenR)?n.options=null:(n.options=this.parseMaybeAssign(),this.eat(x.parenR)||(this.expect(x.comma),this.afterTrailingComma(x.parenR)||this.unexpected())));else if(!this.eat(x.parenR)){var e=this.start;this.eat(x.comma)&&this.eat(x.parenR)?this.raiseRecoverable(e,"Trailing comma is not allowed in import()"):this.unexpected(e)}return this.finishNode(n,"ImportExpression")};Fe.parseImportMeta=function(n){this.next();var e=this.containsEsc;return n.property=this.parseIdent(!0),n.property.name!=="meta"&&this.raiseRecoverable(n.property.start,"The only valid meta property for import is 'import.meta'"),e&&this.raiseRecoverable(n.start,"'import.meta' must not contain escaped characters"),this.options.sourceType!=="module"&&!this.options.allowImportExportEverywhere&&this.raiseRecoverable(n.start,"Cannot use 'import.meta' outside a module"),this.finishNode(n,"MetaProperty")};Fe.parseLiteral=function(n){var e=this.startNode();return e.value=n,e.raw=this.input.slice(this.start,this.end),e.raw.charCodeAt(e.raw.length-1)===110&&(e.bigint=e.value!=null?e.value.toString():e.raw.slice(0,-1).replace(/_/g,"")),this.next(),this.finishNode(e,"Literal")};Fe.parseParenExpression=function(){this.expect(x.parenL);var n=this.parseExpression();return this.expect(x.parenR),n};Fe.shouldParseArrow=function(n){return!this.canInsertSemicolon()};Fe.parseParenAndDistinguishExpression=function(n,e){var t=this.start,i=this.startLoc,s,r=this.options.ecmaVersion>=8;if(this.options.ecmaVersion>=6){this.next();var a=this.start,o=this.startLoc,c=[],l=!0,u=!1,h=new ic,d=this.yieldPos,f=this.awaitPos,g;for(this.yieldPos=0,this.awaitPos=0;this.type!==x.parenR;)if(l?l=!1:this.expect(x.comma),r&&this.afterTrailingComma(x.parenR,!0)){u=!0;break}else if(this.type===x.ellipsis){g=this.start,c.push(this.parseParenItem(this.parseRestBinding())),this.type===x.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element");break}else c.push(this.parseMaybeAssign(!1,h,this.parseParenItem));var b=this.lastTokEnd,m=this.lastTokEndLoc;if(this.expect(x.parenR),n&&this.shouldParseArrow(c)&&this.eat(x.arrow))return this.checkPatternErrors(h,!1),this.checkYieldAwaitInDefaultParams(),this.yieldPos=d,this.awaitPos=f,this.parseParenArrowList(t,i,c,e);(!c.length||u)&&this.unexpected(this.lastTokStart),g&&this.unexpected(g),this.checkExpressionErrors(h,!0),this.yieldPos=d||this.yieldPos,this.awaitPos=f||this.awaitPos,c.length>1?(s=this.startNodeAt(a,o),s.expressions=c,this.finishNodeAt(s,"SequenceExpression",b,m)):s=c[0]}else s=this.parseParenExpression();if(this.options.preserveParens){var p=this.startNodeAt(t,i);return p.expression=s,this.finishNode(p,"ParenthesizedExpression")}else return s};Fe.parseParenItem=function(n){return n};Fe.parseParenArrowList=function(n,e,t,i){return this.parseArrowExpression(this.startNodeAt(n,e),t,!1,i)};var I_=[];Fe.parseNew=function(){this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword new");var n=this.startNode();if(this.next(),this.options.ecmaVersion>=6&&this.type===x.dot){var e=this.startNodeAt(n.start,n.loc&&n.loc.start);e.name="new",n.meta=this.finishNode(e,"Identifier"),this.next();var t=this.containsEsc;return n.property=this.parseIdent(!0),n.property.name!=="target"&&this.raiseRecoverable(n.property.start,"The only valid meta property for new is 'new.target'"),t&&this.raiseRecoverable(n.start,"'new.target' must not contain escaped characters"),this.allowNewDotTarget||this.raiseRecoverable(n.start,"'new.target' can only be used in functions and class static block"),this.finishNode(n,"MetaProperty")}var i=this.start,s=this.startLoc;return n.callee=this.parseSubscripts(this.parseExprAtom(null,!1,!0),i,s,!0,!1),n.callee.type==="Super"&&this.raiseRecoverable(i,"Invalid use of 'super'"),this.eat(x.parenL)?n.arguments=this.parseExprList(x.parenR,this.options.ecmaVersion>=8,!1):n.arguments=I_,this.finishNode(n,"NewExpression")};Fe.parseTemplateElement=function(n){var e=n.isTagged,t=this.startNode();return this.type===x.invalidTemplate?(e||this.raiseRecoverable(this.start,"Bad escape sequence in untagged template literal"),t.value={raw:this.value.replace(/\r\n?/g,`
`),cooked:null}):t.value={raw:this.input.slice(this.start,this.end).replace(/\r\n?/g,`
`),cooked:this.value},this.next(),t.tail=this.type===x.backQuote,this.finishNode(t,"TemplateElement")};Fe.parseTemplate=function(n){n===void 0&&(n={});var e=n.isTagged;e===void 0&&(e=!1);var t=this.startNode();this.next(),t.expressions=[];var i=this.parseTemplateElement({isTagged:e});for(t.quasis=[i];!i.tail;)this.type===x.eof&&this.raise(this.pos,"Unterminated template literal"),this.expect(x.dollarBraceL),t.expressions.push(this.parseExpression()),this.expect(x.braceR),t.quasis.push(i=this.parseTemplateElement({isTagged:e}));return this.next(),this.finishNode(t,"TemplateLiteral")};Fe.isAsyncProp=function(n){return!n.computed&&n.key.type==="Identifier"&&n.key.name==="async"&&(this.type===x.name||this.type===x.num||this.type===x.string||this.type===x.bracketL||this.type.keyword||this.options.ecmaVersion>=9&&this.type===x.star)&&!ln.test(this.input.slice(this.lastTokEnd,this.start))};Fe.parseObj=function(n,e){var t=this.startNode(),i=!0,s={};for(t.properties=[],this.next();!this.eat(x.braceR);){if(i)i=!1;else if(this.expect(x.comma),this.options.ecmaVersion>=5&&this.afterTrailingComma(x.braceR))break;var r=this.parseProperty(n,e);n||this.checkPropClash(r,s,e),t.properties.push(r)}return this.finishNode(t,n?"ObjectPattern":"ObjectExpression")};Fe.parseProperty=function(n,e){var t=this.startNode(),i,s,r,a;if(this.options.ecmaVersion>=9&&this.eat(x.ellipsis))return n?(t.argument=this.parseIdent(!1),this.type===x.comma&&this.raiseRecoverable(this.start,"Comma is not permitted after the rest element"),this.finishNode(t,"RestElement")):(t.argument=this.parseMaybeAssign(!1,e),this.type===x.comma&&e&&e.trailingComma<0&&(e.trailingComma=this.start),this.finishNode(t,"SpreadElement"));this.options.ecmaVersion>=6&&(t.method=!1,t.shorthand=!1,(n||e)&&(r=this.start,a=this.startLoc),n||(i=this.eat(x.star)));var o=this.containsEsc;return this.parsePropertyName(t),!n&&!o&&this.options.ecmaVersion>=8&&!i&&this.isAsyncProp(t)?(s=!0,i=this.options.ecmaVersion>=9&&this.eat(x.star),this.parsePropertyName(t)):s=!1,this.parsePropertyValue(t,n,i,s,r,a,e,o),this.finishNode(t,"Property")};Fe.parseGetterSetter=function(n){var e=n.key.name;this.parsePropertyName(n),n.value=this.parseMethod(!1),n.kind=e;var t=n.kind==="get"?0:1;if(n.value.params.length!==t){var i=n.value.start;n.kind==="get"?this.raiseRecoverable(i,"getter should have no params"):this.raiseRecoverable(i,"setter should have exactly one param")}else n.kind==="set"&&n.value.params[0].type==="RestElement"&&this.raiseRecoverable(n.value.params[0].start,"Setter cannot use rest params")};Fe.parsePropertyValue=function(n,e,t,i,s,r,a,o){(t||i)&&this.type===x.colon&&this.unexpected(),this.eat(x.colon)?(n.value=e?this.parseMaybeDefault(this.start,this.startLoc):this.parseMaybeAssign(!1,a),n.kind="init"):this.options.ecmaVersion>=6&&this.type===x.parenL?(e&&this.unexpected(),n.method=!0,n.value=this.parseMethod(t,i),n.kind="init"):!e&&!o&&this.options.ecmaVersion>=5&&!n.computed&&n.key.type==="Identifier"&&(n.key.name==="get"||n.key.name==="set")&&this.type!==x.comma&&this.type!==x.braceR&&this.type!==x.eq?((t||i)&&this.unexpected(),this.parseGetterSetter(n)):this.options.ecmaVersion>=6&&!n.computed&&n.key.type==="Identifier"?((t||i)&&this.unexpected(),this.checkUnreserved(n.key),n.key.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=s),e?n.value=this.parseMaybeDefault(s,r,this.copyNode(n.key)):this.type===x.eq&&a?(a.shorthandAssign<0&&(a.shorthandAssign=this.start),n.value=this.parseMaybeDefault(s,r,this.copyNode(n.key))):n.value=this.copyNode(n.key),n.kind="init",n.shorthand=!0):this.unexpected()};Fe.parsePropertyName=function(n){if(this.options.ecmaVersion>=6){if(this.eat(x.bracketL))return n.computed=!0,n.key=this.parseMaybeAssign(),this.expect(x.bracketR),n.key;n.computed=!1}return n.key=this.type===x.num||this.type===x.string?this.parseExprAtom():this.parseIdent(this.options.allowReserved!=="never")};Fe.initFunction=function(n){n.id=null,this.options.ecmaVersion>=6&&(n.generator=n.expression=!1),this.options.ecmaVersion>=8&&(n.async=!1)};Fe.parseMethod=function(n,e,t){var i=this.startNode(),s=this.yieldPos,r=this.awaitPos,a=this.awaitIdentPos;return this.initFunction(i),this.options.ecmaVersion>=6&&(i.generator=n),this.options.ecmaVersion>=8&&(i.async=!!e),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,this.enterScope(_u(e,i.generator)|tc|(t?_p:0)),this.expect(x.parenL),i.params=this.parseBindingList(x.parenR,!1,this.options.ecmaVersion>=8),this.checkYieldAwaitInDefaultParams(),this.parseFunctionBody(i,!1,!0,!1),this.yieldPos=s,this.awaitPos=r,this.awaitIdentPos=a,this.finishNode(i,"FunctionExpression")};Fe.parseArrowExpression=function(n,e,t,i){var s=this.yieldPos,r=this.awaitPos,a=this.awaitIdentPos;return this.enterScope(_u(t,!1)|yu),this.initFunction(n),this.options.ecmaVersion>=8&&(n.async=!!t),this.yieldPos=0,this.awaitPos=0,this.awaitIdentPos=0,n.params=this.toAssignableList(e,!0),this.parseFunctionBody(n,!0,!1,i),this.yieldPos=s,this.awaitPos=r,this.awaitIdentPos=a,this.finishNode(n,"ArrowFunctionExpression")};Fe.parseFunctionBody=function(n,e,t,i){var s=e&&this.type!==x.braceL,r=this.strict,a=!1;if(s)n.body=this.parseMaybeAssign(i),n.expression=!0,this.checkParams(n,!1);else{var o=this.options.ecmaVersion>=7&&!this.isSimpleParamList(n.params);(!r||o)&&(a=this.strictDirective(this.end),a&&o&&this.raiseRecoverable(n.start,"Illegal 'use strict' directive in function with non-simple parameter list"));var c=this.labels;this.labels=[],a&&(this.strict=!0),this.checkParams(n,!r&&!a&&!e&&!t&&this.isSimpleParamList(n.params)),this.strict&&n.id&&this.checkLValSimple(n.id,Ap),n.body=this.parseBlock(!1,void 0,a&&!r),n.expression=!1,this.adaptDirectivePrologue(n.body.body),this.labels=c}this.exitScope()};Fe.isSimpleParamList=function(n){for(var e=0,t=n;e<t.length;e+=1){var i=t[e];if(i.type!=="Identifier")return!1}return!0};Fe.checkParams=function(n,e){for(var t=Object.create(null),i=0,s=n.params;i<s.length;i+=1){var r=s[i];this.checkLValInnerPattern(r,wu,e?null:t)}};Fe.parseExprList=function(n,e,t,i){for(var s=[],r=!0;!this.eat(n);){if(r)r=!1;else if(this.expect(x.comma),e&&this.afterTrailingComma(n))break;var a=void 0;t&&this.type===x.comma?a=null:this.type===x.ellipsis?(a=this.parseSpread(i),i&&this.type===x.comma&&i.trailingComma<0&&(i.trailingComma=this.start)):a=this.parseMaybeAssign(!1,i),s.push(a)}return s};Fe.checkUnreserved=function(n){var e=n.start,t=n.end,i=n.name;this.inGenerator&&i==="yield"&&this.raiseRecoverable(e,"Cannot use 'yield' as identifier inside a generator"),this.inAsync&&i==="await"&&this.raiseRecoverable(e,"Cannot use 'await' as identifier inside an async function");var s=i==="arguments"&&!(e===this.statementStart&&this.type===x.colon);if(!(this.currentThisScope().flags&nc)&&s&&this.raiseRecoverable(e,"Cannot use 'arguments' in class field initializer"),this.inClassStaticBlock&&(s||i==="await")&&this.raise(e,"Cannot use "+i+" in class static initialization block"),this.keywords.test(i)&&this.raise(e,"Unexpected keyword '"+i+"'"),!(this.options.ecmaVersion<6&&this.input.slice(e,t).indexOf("\\")!==-1)){var r=this.strict?this.reservedWordsStrict:this.reservedWords;r.test(i)&&(!this.inAsync&&i==="await"&&this.raiseRecoverable(e,"Cannot use keyword 'await' outside an async function"),this.raiseRecoverable(e,"The keyword '"+i+"' is reserved"))}};Fe.parseIdent=function(n){var e=this.parseIdentNode();return this.next(!!n),this.finishNode(e,"Identifier"),n||(this.checkUnreserved(e),e.name==="await"&&!this.awaitIdentPos&&(this.awaitIdentPos=e.start)),e};Fe.parseIdentNode=function(){var n=this.startNode();return this.type===x.name?n.name=this.value:this.type.keyword?(n.name=this.type.keyword,(n.name==="class"||n.name==="function")&&!(this.lastTokEnd===this.lastTokStart+1&&this.input.charCodeAt(this.lastTokStart)===46||this.lastTokEnd===this.lastTokStart+2&&this.input.slice(this.lastTokStart,this.lastTokEnd)==="?.")&&this.context.pop(),this.type=x.name):this.unexpected(),n};Fe.parsePrivateIdent=function(){var n=this.startNode();return this.type===x.privateId?n.name=this.value:this.unexpected(),this.next(),this.finishNode(n,"PrivateIdentifier"),this.options.checkPrivateFields&&(this.privateNameStack.length===0?this.raise(n.start,"Private field '#"+n.name+"' must be declared in an enclosing class"):this.privateNameStack[this.privateNameStack.length-1].used.push(n)),n};Fe.parseYield=function(n){this.yieldPos||(this.yieldPos=this.start);var e=this.startNode();return this.next(),this.type===x.semi||this.canInsertSemicolon()||this.type!==x.star&&!this.type.startsExpr?(e.delegate=!1,e.argument=null):(e.delegate=this.eat(x.star),e.argument=this.parseMaybeAssign(n)),this.finishNode(e,"YieldExpression")};Fe.parseAwait=function(n){this.awaitPos||(this.awaitPos=this.start);var e=this.startNode();return this.next(),e.argument=this.parseMaybeUnary(null,!0,!1,n),this.finishNode(e,"AwaitExpression")};var Zo=Ft.prototype;Zo.raise=function(n,e){var t=xp(this.input,n);e+=" ("+t.line+":"+t.column+")",this.sourceFile&&(e+=" in "+this.sourceFile);var i=new SyntaxError(e);throw i.pos=n,i.loc=t,i.raisedAt=this.pos,i};Zo.raiseRecoverable=Zo.raise;Zo.curPosition=function(){if(this.options.locations)return new ga(this.curLine,this.pos-this.lineStart)};var ts=Ft.prototype,P_=function(e){this.flags=e,this.var=[],this.lexical=[],this.functions=[]};ts.enterScope=function(n){this.scopeStack.push(new P_(n))};ts.exitScope=function(){this.scopeStack.pop()};ts.treatFunctionsAsVarInScope=function(n){return n.flags&As||!this.inModule&&n.flags&Ms};ts.declareName=function(n,e,t){var i=!1;if(e===Ri){var s=this.currentScope();i=s.lexical.indexOf(n)>-1||s.functions.indexOf(n)>-1||s.var.indexOf(n)>-1,s.lexical.push(n),this.inModule&&s.flags&Ms&&delete this.undefinedExports[n]}else if(e===Mp){var r=this.currentScope();r.lexical.push(n)}else if(e===Sp){var a=this.currentScope();this.treatFunctionsAsVar?i=a.lexical.indexOf(n)>-1:i=a.lexical.indexOf(n)>-1||a.var.indexOf(n)>-1,a.functions.push(n)}else for(var o=this.scopeStack.length-1;o>=0;--o){var c=this.scopeStack[o];if(c.lexical.indexOf(n)>-1&&!(c.flags&yp&&c.lexical[0]===n)||!this.treatFunctionsAsVarInScope(c)&&c.functions.indexOf(n)>-1){i=!0;break}if(c.var.push(n),this.inModule&&c.flags&Ms&&delete this.undefinedExports[n],c.flags&nc)break}i&&this.raiseRecoverable(t,"Identifier '"+n+"' has already been declared")};ts.checkLocalExport=function(n){this.scopeStack[0].lexical.indexOf(n.name)===-1&&this.scopeStack[0].var.indexOf(n.name)===-1&&(this.undefinedExports[n.name]=n)};ts.currentScope=function(){return this.scopeStack[this.scopeStack.length-1]};ts.currentVarScope=function(){for(var n=this.scopeStack.length-1;;n--){var e=this.scopeStack[n];if(e.flags&(nc|xa|Es))return e}};ts.currentThisScope=function(){for(var n=this.scopeStack.length-1;;n--){var e=this.scopeStack[n];if(e.flags&(nc|xa|Es)&&!(e.flags&yu))return e}};var sc=function(e,t,i){this.type="",this.start=t,this.end=0,e.options.locations&&(this.loc=new ec(e,i)),e.options.directSourceFile&&(this.sourceFile=e.options.directSourceFile),e.options.ranges&&(this.range=[t,0])},va=Ft.prototype;va.startNode=function(){return new sc(this,this.start,this.startLoc)};va.startNodeAt=function(n,e){return new sc(this,n,e)};function Cp(n,e,t,i){return n.type=e,n.end=t,this.options.locations&&(n.loc.end=i),this.options.ranges&&(n.range[1]=t),n}va.finishNode=function(n,e){return Cp.call(this,n,e,this.lastTokEnd,this.lastTokEndLoc)};va.finishNodeAt=function(n,e,t,i){return Cp.call(this,n,e,t,i)};va.copyNode=function(n){var e=new sc(this,n.start,this.startLoc);for(var t in n)e[t]=n[t];return e};var L_="Berf Beria_Erfe Gara Garay Gukh Gurung_Khema Hrkt Katakana_Or_Hiragana Kawi Kirat_Rai Krai Nag_Mundari Nagm Ol_Onal Onao Sidetic Sidt Sunu Sunuwar Tai_Yo Tayo Todhri Todr Tolong_Siki Tols Tulu_Tigalari Tutg Unknown Zzzz",Rp="ASCII ASCII_Hex_Digit AHex Alphabetic Alpha Any Assigned Bidi_Control Bidi_C Bidi_Mirrored Bidi_M Case_Ignorable CI Cased Changes_When_Casefolded CWCF Changes_When_Casemapped CWCM Changes_When_Lowercased CWL Changes_When_NFKC_Casefolded CWKCF Changes_When_Titlecased CWT Changes_When_Uppercased CWU Dash Default_Ignorable_Code_Point DI Deprecated Dep Diacritic Dia Emoji Emoji_Component Emoji_Modifier Emoji_Modifier_Base Emoji_Presentation Extender Ext Grapheme_Base Gr_Base Grapheme_Extend Gr_Ext Hex_Digit Hex IDS_Binary_Operator IDSB IDS_Trinary_Operator IDST ID_Continue IDC ID_Start IDS Ideographic Ideo Join_Control Join_C Logical_Order_Exception LOE Lowercase Lower Math Noncharacter_Code_Point NChar Pattern_Syntax Pat_Syn Pattern_White_Space Pat_WS Quotation_Mark QMark Radical Regional_Indicator RI Sentence_Terminal STerm Soft_Dotted SD Terminal_Punctuation Term Unified_Ideograph UIdeo Uppercase Upper Variation_Selector VS White_Space space XID_Continue XIDC XID_Start XIDS",kp=Rp+" Extended_Pictographic",Ip=kp,Pp=Ip+" EBase EComp EMod EPres ExtPict",Lp=Pp,N_=Lp,D_={9:Rp,10:kp,11:Ip,12:Pp,13:Lp,14:N_},F_="Basic_Emoji Emoji_Keycap_Sequence RGI_Emoji_Modifier_Sequence RGI_Emoji_Flag_Sequence RGI_Emoji_Tag_Sequence RGI_Emoji_ZWJ_Sequence RGI_Emoji",O_={9:"",10:"",11:"",12:"",13:"",14:F_},hp="Cased_Letter LC Close_Punctuation Pe Connector_Punctuation Pc Control Cc cntrl Currency_Symbol Sc Dash_Punctuation Pd Decimal_Number Nd digit Enclosing_Mark Me Final_Punctuation Pf Format Cf Initial_Punctuation Pi Letter L Letter_Number Nl Line_Separator Zl Lowercase_Letter Ll Mark M Combining_Mark Math_Symbol Sm Modifier_Letter Lm Modifier_Symbol Sk Nonspacing_Mark Mn Number N Open_Punctuation Ps Other C Other_Letter Lo Other_Number No Other_Punctuation Po Other_Symbol So Paragraph_Separator Zp Private_Use Co Punctuation P punct Separator Z Space_Separator Zs Spacing_Mark Mc Surrogate Cs Symbol S Titlecase_Letter Lt Unassigned Cn Uppercase_Letter Lu",Np="Adlam Adlm Ahom Anatolian_Hieroglyphs Hluw Arabic Arab Armenian Armn Avestan Avst Balinese Bali Bamum Bamu Bassa_Vah Bass Batak Batk Bengali Beng Bhaiksuki Bhks Bopomofo Bopo Brahmi Brah Braille Brai Buginese Bugi Buhid Buhd Canadian_Aboriginal Cans Carian Cari Caucasian_Albanian Aghb Chakma Cakm Cham Cham Cherokee Cher Common Zyyy Coptic Copt Qaac Cuneiform Xsux Cypriot Cprt Cyrillic Cyrl Deseret Dsrt Devanagari Deva Duployan Dupl Egyptian_Hieroglyphs Egyp Elbasan Elba Ethiopic Ethi Georgian Geor Glagolitic Glag Gothic Goth Grantha Gran Greek Grek Gujarati Gujr Gurmukhi Guru Han Hani Hangul Hang Hanunoo Hano Hatran Hatr Hebrew Hebr Hiragana Hira Imperial_Aramaic Armi Inherited Zinh Qaai Inscriptional_Pahlavi Phli Inscriptional_Parthian Prti Javanese Java Kaithi Kthi Kannada Knda Katakana Kana Kayah_Li Kali Kharoshthi Khar Khmer Khmr Khojki Khoj Khudawadi Sind Lao Laoo Latin Latn Lepcha Lepc Limbu Limb Linear_A Lina Linear_B Linb Lisu Lisu Lycian Lyci Lydian Lydi Mahajani Mahj Malayalam Mlym Mandaic Mand Manichaean Mani Marchen Marc Masaram_Gondi Gonm Meetei_Mayek Mtei Mende_Kikakui Mend Meroitic_Cursive Merc Meroitic_Hieroglyphs Mero Miao Plrd Modi Mongolian Mong Mro Mroo Multani Mult Myanmar Mymr Nabataean Nbat New_Tai_Lue Talu Newa Newa Nko Nkoo Nushu Nshu Ogham Ogam Ol_Chiki Olck Old_Hungarian Hung Old_Italic Ital Old_North_Arabian Narb Old_Permic Perm Old_Persian Xpeo Old_South_Arabian Sarb Old_Turkic Orkh Oriya Orya Osage Osge Osmanya Osma Pahawh_Hmong Hmng Palmyrene Palm Pau_Cin_Hau Pauc Phags_Pa Phag Phoenician Phnx Psalter_Pahlavi Phlp Rejang Rjng Runic Runr Samaritan Samr Saurashtra Saur Sharada Shrd Shavian Shaw Siddham Sidd SignWriting Sgnw Sinhala Sinh Sora_Sompeng Sora Soyombo Soyo Sundanese Sund Syloti_Nagri Sylo Syriac Syrc Tagalog Tglg Tagbanwa Tagb Tai_Le Tale Tai_Tham Lana Tai_Viet Tavt Takri Takr Tamil Taml Tangut Tang Telugu Telu Thaana Thaa Thai Thai Tibetan Tibt Tifinagh Tfng Tirhuta Tirh Ugaritic Ugar Vai Vaii Warang_Citi Wara Yi Yiii Zanabazar_Square Zanb",Dp=Np+" Dogra Dogr Gunjala_Gondi Gong Hanifi_Rohingya Rohg Makasar Maka Medefaidrin Medf Old_Sogdian Sogo Sogdian Sogd",Fp=Dp+" Elymaic Elym Nandinagari Nand Nyiakeng_Puachue_Hmong Hmnp Wancho Wcho",Op=Fp+" Chorasmian Chrs Diak Dives_Akuru Khitan_Small_Script Kits Yezi Yezidi",Up=Op+" Cypro_Minoan Cpmn Old_Uyghur Ougr Tangsa Tnsa Toto Vithkuqi Vith",U_=Up+" "+L_,B_={9:Np,10:Dp,11:Fp,12:Op,13:Up,14:U_},Bp={};function z_(n){var e=Bp[n]={binary:es(D_[n]+" "+hp),binaryOfStrings:es(O_[n]),nonBinary:{General_Category:es(hp),Script:es(B_[n])}};e.nonBinary.Script_Extensions=e.nonBinary.Script,e.nonBinary.gc=e.nonBinary.General_Category,e.nonBinary.sc=e.nonBinary.Script,e.nonBinary.scx=e.nonBinary.Script_Extensions}for(Yo=0,fu=[9,10,11,12,13,14];Yo<fu.length;Yo+=1)up=fu[Yo],z_(up);var up,Yo,fu,xe=Ft.prototype,xu=function(e,t){this.parent=e,this.mark=null};xu.prototype.separatedFrom=function(e){for(var t=this;t;t=t.parent)t.mark=this;for(var i=e;i;i=i.parent)if(i.mark===this)return i!==e&&i!==this;return e!==this};var ni=function(e){this.parser=e,this.validFlags="gim"+(e.options.ecmaVersion>=6?"uy":"")+(e.options.ecmaVersion>=9?"s":"")+(e.options.ecmaVersion>=13?"d":"")+(e.options.ecmaVersion>=15?"v":""),this.unicodeProperties=Bp[e.options.ecmaVersion>=14?14:e.options.ecmaVersion],this.source="",this.flags="",this.start=0,this.switchU=!1,this.switchV=!1,this.switchN=!1,this.pos=0,this.lastIntValue=0,this.lastStringValue="",this.lastAssertionIsQuantifiable=!1,this.numCapturingParens=0,this.maxBackReference=0,this.groupNames=Object.create(null),this.backReferenceNames=[],this.branchID=null};ni.prototype.reset=function(e,t,i){var s=i.indexOf("v")!==-1,r=i.indexOf("u")!==-1;this.start=e|0,this.source=t+"",this.flags=i,s&&this.parser.options.ecmaVersion>=15?(this.switchU=!0,this.switchV=!0,this.switchN=!0):(this.switchU=r&&this.parser.options.ecmaVersion>=6,this.switchV=!1,this.switchN=r&&this.parser.options.ecmaVersion>=9)};ni.prototype.raise=function(e){this.parser.raiseRecoverable(this.start,"Invalid regular expression: /"+this.source+"/: "+e)};ni.prototype.at=function(e,t){t===void 0&&(t=!1);var i=this.source,s=i.length;if(e>=s)return-1;var r=i.charCodeAt(e);if(!(t||this.switchU)||r<=55295||r>=57344||e+1>=s)return r;var a=i.charCodeAt(e+1);return a>=56320&&a<=57343?(r<<10)+a-56613888:r};ni.prototype.nextIndex=function(e,t){t===void 0&&(t=!1);var i=this.source,s=i.length;if(e>=s)return s;var r=i.charCodeAt(e),a;return!(t||this.switchU)||r<=55295||r>=57344||e+1>=s||(a=i.charCodeAt(e+1))<56320||a>57343?e+1:e+2};ni.prototype.current=function(e){return e===void 0&&(e=!1),this.at(this.pos,e)};ni.prototype.lookahead=function(e){return e===void 0&&(e=!1),this.at(this.nextIndex(this.pos,e),e)};ni.prototype.advance=function(e){e===void 0&&(e=!1),this.pos=this.nextIndex(this.pos,e)};ni.prototype.eat=function(e,t){return t===void 0&&(t=!1),this.current(t)===e?(this.advance(t),!0):!1};ni.prototype.eatChars=function(e,t){t===void 0&&(t=!1);for(var i=this.pos,s=0,r=e;s<r.length;s+=1){var a=r[s],o=this.at(i,t);if(o===-1||o!==a)return!1;i=this.nextIndex(i,t)}return this.pos=i,!0};xe.validateRegExpFlags=function(n){for(var e=n.validFlags,t=n.flags,i=!1,s=!1,r=0;r<t.length;r++){var a=t.charAt(r);e.indexOf(a)===-1&&this.raise(n.start,"Invalid regular expression flag"),t.indexOf(a,r+1)>-1&&this.raise(n.start,"Duplicate regular expression flag"),a==="u"&&(i=!0),a==="v"&&(s=!0)}this.options.ecmaVersion>=15&&i&&s&&this.raise(n.start,"Invalid regular expression flag")};function V_(n){for(var e in n)return!0;return!1}xe.validateRegExpPattern=function(n){this.regexp_pattern(n),!n.switchN&&this.options.ecmaVersion>=9&&V_(n.groupNames)&&(n.switchN=!0,this.regexp_pattern(n))};xe.regexp_pattern=function(n){n.pos=0,n.lastIntValue=0,n.lastStringValue="",n.lastAssertionIsQuantifiable=!1,n.numCapturingParens=0,n.maxBackReference=0,n.groupNames=Object.create(null),n.backReferenceNames.length=0,n.branchID=null,this.regexp_disjunction(n),n.pos!==n.source.length&&(n.eat(41)&&n.raise("Unmatched ')'"),(n.eat(93)||n.eat(125))&&n.raise("Lone quantifier brackets")),n.maxBackReference>n.numCapturingParens&&n.raise("Invalid escape");for(var e=0,t=n.backReferenceNames;e<t.length;e+=1){var i=t[e];n.groupNames[i]||n.raise("Invalid named capture referenced")}};xe.regexp_disjunction=function(n){var e=this.options.ecmaVersion>=16;for(e&&(n.branchID=new xu(n.branchID)),this.regexp_alternative(n);n.eat(124);)e&&(n.branchID=new xu(n.branchID.parent)),this.regexp_alternative(n);e&&(n.branchID=n.branchID.parent),this.regexp_eatQuantifier(n,!0)&&n.raise("Nothing to repeat"),n.eat(123)&&n.raise("Lone quantifier brackets")};xe.regexp_alternative=function(n){for(;n.pos<n.source.length&&this.regexp_eatTerm(n););};xe.regexp_eatTerm=function(n){return this.regexp_eatAssertion(n)?(n.lastAssertionIsQuantifiable&&this.regexp_eatQuantifier(n)&&n.switchU&&n.raise("Invalid quantifier"),!0):(n.switchU?this.regexp_eatAtom(n):this.regexp_eatExtendedAtom(n))?(this.regexp_eatQuantifier(n),!0):!1};xe.regexp_eatAssertion=function(n){var e=n.pos;if(n.lastAssertionIsQuantifiable=!1,n.eat(94)||n.eat(36))return!0;if(n.eat(92)){if(n.eat(66)||n.eat(98))return!0;n.pos=e}if(n.eat(40)&&n.eat(63)){var t=!1;if(this.options.ecmaVersion>=9&&(t=n.eat(60)),n.eat(61)||n.eat(33))return this.regexp_disjunction(n),n.eat(41)||n.raise("Unterminated group"),n.lastAssertionIsQuantifiable=!t,!0}return n.pos=e,!1};xe.regexp_eatQuantifier=function(n,e){return e===void 0&&(e=!1),this.regexp_eatQuantifierPrefix(n,e)?(n.eat(63),!0):!1};xe.regexp_eatQuantifierPrefix=function(n,e){return n.eat(42)||n.eat(43)||n.eat(63)||this.regexp_eatBracedQuantifier(n,e)};xe.regexp_eatBracedQuantifier=function(n,e){var t=n.pos;if(n.eat(123)){var i=0,s=-1;if(this.regexp_eatDecimalDigits(n)&&(i=n.lastIntValue,n.eat(44)&&this.regexp_eatDecimalDigits(n)&&(s=n.lastIntValue),n.eat(125)))return s!==-1&&s<i&&!e&&n.raise("numbers out of order in {} quantifier"),!0;n.switchU&&!e&&n.raise("Incomplete quantifier"),n.pos=t}return!1};xe.regexp_eatAtom=function(n){return this.regexp_eatPatternCharacters(n)||n.eat(46)||this.regexp_eatReverseSolidusAtomEscape(n)||this.regexp_eatCharacterClass(n)||this.regexp_eatUncapturingGroup(n)||this.regexp_eatCapturingGroup(n)};xe.regexp_eatReverseSolidusAtomEscape=function(n){var e=n.pos;if(n.eat(92)){if(this.regexp_eatAtomEscape(n))return!0;n.pos=e}return!1};xe.regexp_eatUncapturingGroup=function(n){var e=n.pos;if(n.eat(40)){if(n.eat(63)){if(this.options.ecmaVersion>=16){var t=this.regexp_eatModifiers(n),i=n.eat(45);if(t||i){for(var s=0;s<t.length;s++){var r=t.charAt(s);t.indexOf(r,s+1)>-1&&n.raise("Duplicate regular expression modifiers")}if(i){var a=this.regexp_eatModifiers(n);!t&&!a&&n.current()===58&&n.raise("Invalid regular expression modifiers");for(var o=0;o<a.length;o++){var c=a.charAt(o);(a.indexOf(c,o+1)>-1||t.indexOf(c)>-1)&&n.raise("Duplicate regular expression modifiers")}}}}if(n.eat(58)){if(this.regexp_disjunction(n),n.eat(41))return!0;n.raise("Unterminated group")}}n.pos=e}return!1};xe.regexp_eatCapturingGroup=function(n){if(n.eat(40)){if(this.options.ecmaVersion>=9?this.regexp_groupSpecifier(n):n.current()===63&&n.raise("Invalid group"),this.regexp_disjunction(n),n.eat(41))return n.numCapturingParens+=1,!0;n.raise("Unterminated group")}return!1};xe.regexp_eatModifiers=function(n){for(var e="",t=0;(t=n.current())!==-1&&H_(t);)e+=Ti(t),n.advance();return e};function H_(n){return n===105||n===109||n===115}xe.regexp_eatExtendedAtom=function(n){return n.eat(46)||this.regexp_eatReverseSolidusAtomEscape(n)||this.regexp_eatCharacterClass(n)||this.regexp_eatUncapturingGroup(n)||this.regexp_eatCapturingGroup(n)||this.regexp_eatInvalidBracedQuantifier(n)||this.regexp_eatExtendedPatternCharacter(n)};xe.regexp_eatInvalidBracedQuantifier=function(n){return this.regexp_eatBracedQuantifier(n,!0)&&n.raise("Nothing to repeat"),!1};xe.regexp_eatSyntaxCharacter=function(n){var e=n.current();return zp(e)?(n.lastIntValue=e,n.advance(),!0):!1};function zp(n){return n===36||n>=40&&n<=43||n===46||n===63||n>=91&&n<=94||n>=123&&n<=125}xe.regexp_eatPatternCharacters=function(n){for(var e=n.pos,t=0;(t=n.current())!==-1&&!zp(t);)n.advance();return n.pos!==e};xe.regexp_eatExtendedPatternCharacter=function(n){var e=n.current();return e!==-1&&e!==36&&!(e>=40&&e<=43)&&e!==46&&e!==63&&e!==91&&e!==94&&e!==124?(n.advance(),!0):!1};xe.regexp_groupSpecifier=function(n){if(n.eat(63)){this.regexp_eatGroupName(n)||n.raise("Invalid group");var e=this.options.ecmaVersion>=16,t=n.groupNames[n.lastStringValue];if(t)if(e)for(var i=0,s=t;i<s.length;i+=1){var r=s[i];r.separatedFrom(n.branchID)||n.raise("Duplicate capture group name")}else n.raise("Duplicate capture group name");e?(t||(n.groupNames[n.lastStringValue]=[])).push(n.branchID):n.groupNames[n.lastStringValue]=!0}};xe.regexp_eatGroupName=function(n){if(n.lastStringValue="",n.eat(60)){if(this.regexp_eatRegExpIdentifierName(n)&&n.eat(62))return!0;n.raise("Invalid capture group name")}return!1};xe.regexp_eatRegExpIdentifierName=function(n){if(n.lastStringValue="",this.regexp_eatRegExpIdentifierStart(n)){for(n.lastStringValue+=Ti(n.lastIntValue);this.regexp_eatRegExpIdentifierPart(n);)n.lastStringValue+=Ti(n.lastIntValue);return!0}return!1};xe.regexp_eatRegExpIdentifierStart=function(n){var e=n.pos,t=this.options.ecmaVersion>=11,i=n.current(t);return n.advance(t),i===92&&this.regexp_eatRegExpUnicodeEscapeSequence(n,t)&&(i=n.lastIntValue),G_(i)?(n.lastIntValue=i,!0):(n.pos=e,!1)};function G_(n){return ti(n,!0)||n===36||n===95}xe.regexp_eatRegExpIdentifierPart=function(n){var e=n.pos,t=this.options.ecmaVersion>=11,i=n.current(t);return n.advance(t),i===92&&this.regexp_eatRegExpUnicodeEscapeSequence(n,t)&&(i=n.lastIntValue),W_(i)?(n.lastIntValue=i,!0):(n.pos=e,!1)};function W_(n){return Ei(n,!0)||n===36||n===95||n===8204||n===8205}xe.regexp_eatAtomEscape=function(n){return this.regexp_eatBackReference(n)||this.regexp_eatCharacterClassEscape(n)||this.regexp_eatCharacterEscape(n)||n.switchN&&this.regexp_eatKGroupName(n)?!0:(n.switchU&&(n.current()===99&&n.raise("Invalid unicode escape"),n.raise("Invalid escape")),!1)};xe.regexp_eatBackReference=function(n){var e=n.pos;if(this.regexp_eatDecimalEscape(n)){var t=n.lastIntValue;if(n.switchU)return t>n.maxBackReference&&(n.maxBackReference=t),!0;if(t<=n.numCapturingParens)return!0;n.pos=e}return!1};xe.regexp_eatKGroupName=function(n){if(n.eat(107)){if(this.regexp_eatGroupName(n))return n.backReferenceNames.push(n.lastStringValue),!0;n.raise("Invalid named reference")}return!1};xe.regexp_eatCharacterEscape=function(n){return this.regexp_eatControlEscape(n)||this.regexp_eatCControlLetter(n)||this.regexp_eatZero(n)||this.regexp_eatHexEscapeSequence(n)||this.regexp_eatRegExpUnicodeEscapeSequence(n,!1)||!n.switchU&&this.regexp_eatLegacyOctalEscapeSequence(n)||this.regexp_eatIdentityEscape(n)};xe.regexp_eatCControlLetter=function(n){var e=n.pos;if(n.eat(99)){if(this.regexp_eatControlLetter(n))return!0;n.pos=e}return!1};xe.regexp_eatZero=function(n){return n.current()===48&&!rc(n.lookahead())?(n.lastIntValue=0,n.advance(),!0):!1};xe.regexp_eatControlEscape=function(n){var e=n.current();return e===116?(n.lastIntValue=9,n.advance(),!0):e===110?(n.lastIntValue=10,n.advance(),!0):e===118?(n.lastIntValue=11,n.advance(),!0):e===102?(n.lastIntValue=12,n.advance(),!0):e===114?(n.lastIntValue=13,n.advance(),!0):!1};xe.regexp_eatControlLetter=function(n){var e=n.current();return Vp(e)?(n.lastIntValue=e%32,n.advance(),!0):!1};function Vp(n){return n>=65&&n<=90||n>=97&&n<=122}xe.regexp_eatRegExpUnicodeEscapeSequence=function(n,e){e===void 0&&(e=!1);var t=n.pos,i=e||n.switchU;if(n.eat(117)){if(this.regexp_eatFixedHexDigits(n,4)){var s=n.lastIntValue;if(i&&s>=55296&&s<=56319){var r=n.pos;if(n.eat(92)&&n.eat(117)&&this.regexp_eatFixedHexDigits(n,4)){var a=n.lastIntValue;if(a>=56320&&a<=57343)return n.lastIntValue=(s-55296)*1024+(a-56320)+65536,!0}n.pos=r,n.lastIntValue=s}return!0}if(i&&n.eat(123)&&this.regexp_eatHexDigits(n)&&n.eat(125)&&q_(n.lastIntValue))return!0;i&&n.raise("Invalid unicode escape"),n.pos=t}return!1};function q_(n){return n>=0&&n<=1114111}xe.regexp_eatIdentityEscape=function(n){if(n.switchU)return this.regexp_eatSyntaxCharacter(n)?!0:n.eat(47)?(n.lastIntValue=47,!0):!1;var e=n.current();return e!==99&&(!n.switchN||e!==107)?(n.lastIntValue=e,n.advance(),!0):!1};xe.regexp_eatDecimalEscape=function(n){n.lastIntValue=0;var e=n.current();if(e>=49&&e<=57){do n.lastIntValue=10*n.lastIntValue+(e-48),n.advance();while((e=n.current())>=48&&e<=57);return!0}return!1};var Hp=0,Ci=1,Pn=2;xe.regexp_eatCharacterClassEscape=function(n){var e=n.current();if(X_(e))return n.lastIntValue=-1,n.advance(),Ci;var t=!1;if(n.switchU&&this.options.ecmaVersion>=9&&((t=e===80)||e===112)){n.lastIntValue=-1,n.advance();var i;if(n.eat(123)&&(i=this.regexp_eatUnicodePropertyValueExpression(n))&&n.eat(125))return t&&i===Pn&&n.raise("Invalid property name"),i;n.raise("Invalid property name")}return Hp};function X_(n){return n===100||n===68||n===115||n===83||n===119||n===87}xe.regexp_eatUnicodePropertyValueExpression=function(n){var e=n.pos;if(this.regexp_eatUnicodePropertyName(n)&&n.eat(61)){var t=n.lastStringValue;if(this.regexp_eatUnicodePropertyValue(n)){var i=n.lastStringValue;return this.regexp_validateUnicodePropertyNameAndValue(n,t,i),Ci}}if(n.pos=e,this.regexp_eatLoneUnicodePropertyNameOrValue(n)){var s=n.lastStringValue;return this.regexp_validateUnicodePropertyNameOrValue(n,s)}return Hp};xe.regexp_validateUnicodePropertyNameAndValue=function(n,e,t){Mr(n.unicodeProperties.nonBinary,e)||n.raise("Invalid property name"),n.unicodeProperties.nonBinary[e].test(t)||n.raise("Invalid property value")};xe.regexp_validateUnicodePropertyNameOrValue=function(n,e){if(n.unicodeProperties.binary.test(e))return Ci;if(n.switchV&&n.unicodeProperties.binaryOfStrings.test(e))return Pn;n.raise("Invalid property name")};xe.regexp_eatUnicodePropertyName=function(n){var e=0;for(n.lastStringValue="";Gp(e=n.current());)n.lastStringValue+=Ti(e),n.advance();return n.lastStringValue!==""};function Gp(n){return Vp(n)||n===95}xe.regexp_eatUnicodePropertyValue=function(n){var e=0;for(n.lastStringValue="";j_(e=n.current());)n.lastStringValue+=Ti(e),n.advance();return n.lastStringValue!==""};function j_(n){return Gp(n)||rc(n)}xe.regexp_eatLoneUnicodePropertyNameOrValue=function(n){return this.regexp_eatUnicodePropertyValue(n)};xe.regexp_eatCharacterClass=function(n){if(n.eat(91)){var e=n.eat(94),t=this.regexp_classContents(n);return n.eat(93)||n.raise("Unterminated character class"),e&&t===Pn&&n.raise("Negated character class may contain strings"),!0}return!1};xe.regexp_classContents=function(n){return n.current()===93?Ci:n.switchV?this.regexp_classSetExpression(n):(this.regexp_nonEmptyClassRanges(n),Ci)};xe.regexp_nonEmptyClassRanges=function(n){for(;this.regexp_eatClassAtom(n);){var e=n.lastIntValue;if(n.eat(45)&&this.regexp_eatClassAtom(n)){var t=n.lastIntValue;n.switchU&&(e===-1||t===-1)&&n.raise("Invalid character class"),e!==-1&&t!==-1&&e>t&&n.raise("Range out of order in character class")}}};xe.regexp_eatClassAtom=function(n){var e=n.pos;if(n.eat(92)){if(this.regexp_eatClassEscape(n))return!0;if(n.switchU){var t=n.current();(t===99||Xp(t))&&n.raise("Invalid class escape"),n.raise("Invalid escape")}n.pos=e}var i=n.current();return i!==93?(n.lastIntValue=i,n.advance(),!0):!1};xe.regexp_eatClassEscape=function(n){var e=n.pos;if(n.eat(98))return n.lastIntValue=8,!0;if(n.switchU&&n.eat(45))return n.lastIntValue=45,!0;if(!n.switchU&&n.eat(99)){if(this.regexp_eatClassControlLetter(n))return!0;n.pos=e}return this.regexp_eatCharacterClassEscape(n)||this.regexp_eatCharacterEscape(n)};xe.regexp_classSetExpression=function(n){var e=Ci,t;if(!this.regexp_eatClassSetRange(n))if(t=this.regexp_eatClassSetOperand(n)){t===Pn&&(e=Pn);for(var i=n.pos;n.eatChars([38,38]);){if(n.current()!==38&&(t=this.regexp_eatClassSetOperand(n))){t!==Pn&&(e=Ci);continue}n.raise("Invalid character in character class")}if(i!==n.pos)return e;for(;n.eatChars([45,45]);)this.regexp_eatClassSetOperand(n)||n.raise("Invalid character in character class");if(i!==n.pos)return e}else n.raise("Invalid character in character class");for(;;)if(!this.regexp_eatClassSetRange(n)){if(t=this.regexp_eatClassSetOperand(n),!t)return e;t===Pn&&(e=Pn)}};xe.regexp_eatClassSetRange=function(n){var e=n.pos;if(this.regexp_eatClassSetCharacter(n)){var t=n.lastIntValue;if(n.eat(45)&&this.regexp_eatClassSetCharacter(n)){var i=n.lastIntValue;return t!==-1&&i!==-1&&t>i&&n.raise("Range out of order in character class"),!0}n.pos=e}return!1};xe.regexp_eatClassSetOperand=function(n){return this.regexp_eatClassSetCharacter(n)?Ci:this.regexp_eatClassStringDisjunction(n)||this.regexp_eatNestedClass(n)};xe.regexp_eatNestedClass=function(n){var e=n.pos;if(n.eat(91)){var t=n.eat(94),i=this.regexp_classContents(n);if(n.eat(93))return t&&i===Pn&&n.raise("Negated character class may contain strings"),i;n.pos=e}if(n.eat(92)){var s=this.regexp_eatCharacterClassEscape(n);if(s)return s;n.pos=e}return null};xe.regexp_eatClassStringDisjunction=function(n){var e=n.pos;if(n.eatChars([92,113])){if(n.eat(123)){var t=this.regexp_classStringDisjunctionContents(n);if(n.eat(125))return t}else n.raise("Invalid escape");n.pos=e}return null};xe.regexp_classStringDisjunctionContents=function(n){for(var e=this.regexp_classString(n);n.eat(124);)this.regexp_classString(n)===Pn&&(e=Pn);return e};xe.regexp_classString=function(n){for(var e=0;this.regexp_eatClassSetCharacter(n);)e++;return e===1?Ci:Pn};xe.regexp_eatClassSetCharacter=function(n){var e=n.pos;if(n.eat(92))return this.regexp_eatCharacterEscape(n)||this.regexp_eatClassSetReservedPunctuator(n)?!0:n.eat(98)?(n.lastIntValue=8,!0):(n.pos=e,!1);var t=n.current();return t<0||t===n.lookahead()&&$_(t)||Y_(t)?!1:(n.advance(),n.lastIntValue=t,!0)};function $_(n){return n===33||n>=35&&n<=38||n>=42&&n<=44||n===46||n>=58&&n<=64||n===94||n===96||n===126}function Y_(n){return n===40||n===41||n===45||n===47||n>=91&&n<=93||n>=123&&n<=125}xe.regexp_eatClassSetReservedPunctuator=function(n){var e=n.current();return K_(e)?(n.lastIntValue=e,n.advance(),!0):!1};function K_(n){return n===33||n===35||n===37||n===38||n===44||n===45||n>=58&&n<=62||n===64||n===96||n===126}xe.regexp_eatClassControlLetter=function(n){var e=n.current();return rc(e)||e===95?(n.lastIntValue=e%32,n.advance(),!0):!1};xe.regexp_eatHexEscapeSequence=function(n){var e=n.pos;if(n.eat(120)){if(this.regexp_eatFixedHexDigits(n,2))return!0;n.switchU&&n.raise("Invalid escape"),n.pos=e}return!1};xe.regexp_eatDecimalDigits=function(n){var e=n.pos,t=0;for(n.lastIntValue=0;rc(t=n.current());)n.lastIntValue=10*n.lastIntValue+(t-48),n.advance();return n.pos!==e};function rc(n){return n>=48&&n<=57}xe.regexp_eatHexDigits=function(n){var e=n.pos,t=0;for(n.lastIntValue=0;Wp(t=n.current());)n.lastIntValue=16*n.lastIntValue+qp(t),n.advance();return n.pos!==e};function Wp(n){return n>=48&&n<=57||n>=65&&n<=70||n>=97&&n<=102}function qp(n){return n>=65&&n<=70?10+(n-65):n>=97&&n<=102?10+(n-97):n-48}xe.regexp_eatLegacyOctalEscapeSequence=function(n){if(this.regexp_eatOctalDigit(n)){var e=n.lastIntValue;if(this.regexp_eatOctalDigit(n)){var t=n.lastIntValue;e<=3&&this.regexp_eatOctalDigit(n)?n.lastIntValue=e*64+t*8+n.lastIntValue:n.lastIntValue=e*8+t}else n.lastIntValue=e;return!0}return!1};xe.regexp_eatOctalDigit=function(n){var e=n.current();return Xp(e)?(n.lastIntValue=e-48,n.advance(),!0):(n.lastIntValue=0,!1)};function Xp(n){return n>=48&&n<=55}xe.regexp_eatFixedHexDigits=function(n,e){var t=n.pos;n.lastIntValue=0;for(var i=0;i<e;++i){var s=n.current();if(!Wp(s))return n.pos=t,!1;n.lastIntValue=16*n.lastIntValue+qp(s),n.advance()}return!0};var Mu=function(e){this.type=e.type,this.value=e.value,this.start=e.start,this.end=e.end,e.options.locations&&(this.loc=new ec(e,e.startLoc,e.endLoc)),e.options.ranges&&(this.range=[e.start,e.end])},Ke=Ft.prototype;Ke.next=function(n){!n&&this.type.keyword&&this.containsEsc&&this.raiseRecoverable(this.start,"Escape sequence in keyword "+this.type.keyword),this.options.onToken&&this.options.onToken(new Mu(this)),this.lastTokEnd=this.end,this.lastTokStart=this.start,this.lastTokEndLoc=this.endLoc,this.lastTokStartLoc=this.startLoc,this.nextToken()};Ke.getToken=function(){return this.next(),new Mu(this)};typeof Symbol<"u"&&(Ke[Symbol.iterator]=function(){var n=this;return{next:function(){var e=n.getToken();return{done:e.type===x.eof,value:e}}}});Ke.nextToken=function(){var n=this.curContext();if((!n||!n.preserveSpace)&&this.skipSpace(),this.start=this.pos,this.options.locations&&(this.startLoc=this.curPosition()),this.pos>=this.input.length)return this.finishToken(x.eof);if(n.override)return n.override(this);this.readToken(this.fullCharCodeAtPos())};Ke.readToken=function(n){return ti(n,this.options.ecmaVersion>=6)||n===92?this.readWord():this.getTokenFromCode(n)};Ke.fullCharCodeAt=function(n){var e=this.input.charCodeAt(n);if(e<=55295||e>=56320)return e;var t=this.input.charCodeAt(n+1);return t<=56319||t>=57344?e:(e<<10)+t-56613888};Ke.fullCharCodeAtPos=function(){return this.fullCharCodeAt(this.pos)};Ke.skipBlockComment=function(){var n=this.options.onComment&&this.curPosition(),e=this.pos,t=this.input.indexOf("*/",this.pos+=2);if(t===-1&&this.raise(this.pos-2,"Unterminated comment"),this.pos=t+2,this.options.locations)for(var i=void 0,s=e;(i=mp(this.input,s,this.pos))>-1;)++this.curLine,s=this.lineStart=i;this.options.onComment&&this.options.onComment(!0,this.input.slice(e+2,t),e,this.pos,n,this.curPosition())};Ke.skipLineComment=function(n){for(var e=this.pos,t=this.options.onComment&&this.curPosition(),i=this.input.charCodeAt(this.pos+=n);this.pos<this.input.length&&!Sr(i);)i=this.input.charCodeAt(++this.pos);this.options.onComment&&this.options.onComment(!1,this.input.slice(e+n,this.pos),e,this.pos,t,this.curPosition())};Ke.skipSpace=function(){e:for(;this.pos<this.input.length;){var n=this.input.charCodeAt(this.pos);switch(n){case 32:case 160:++this.pos;break;case 13:this.input.charCodeAt(this.pos+1)===10&&++this.pos;case 10:case 8232:case 8233:++this.pos,this.options.locations&&(++this.curLine,this.lineStart=this.pos);break;case 47:switch(this.input.charCodeAt(this.pos+1)){case 42:this.skipBlockComment();break;case 47:this.skipLineComment(2);break;default:break e}break;default:if(n>8&&n<14||n>=5760&&gp.test(String.fromCharCode(n)))++this.pos;else break e}}};Ke.finishToken=function(n,e){this.end=this.pos,this.options.locations&&(this.endLoc=this.curPosition());var t=this.type;this.type=n,this.value=e,this.updateContext(t)};Ke.readToken_dot=function(){var n=this.input.charCodeAt(this.pos+1);if(n>=48&&n<=57)return this.readNumber(!0);var e=this.input.charCodeAt(this.pos+2);return this.options.ecmaVersion>=6&&n===46&&e===46?(this.pos+=3,this.finishToken(x.ellipsis)):(++this.pos,this.finishToken(x.dot))};Ke.readToken_slash=function(){var n=this.input.charCodeAt(this.pos+1);return this.exprAllowed?(++this.pos,this.readRegexp()):n===61?this.finishOp(x.assign,2):this.finishOp(x.slash,1)};Ke.readToken_mult_modulo_exp=function(n){var e=this.input.charCodeAt(this.pos+1),t=1,i=n===42?x.star:x.modulo;return this.options.ecmaVersion>=7&&n===42&&e===42&&(++t,i=x.starstar,e=this.input.charCodeAt(this.pos+2)),e===61?this.finishOp(x.assign,t+1):this.finishOp(i,t)};Ke.readToken_pipe_amp=function(n){var e=this.input.charCodeAt(this.pos+1);if(e===n){if(this.options.ecmaVersion>=12){var t=this.input.charCodeAt(this.pos+2);if(t===61)return this.finishOp(x.assign,3)}return this.finishOp(n===124?x.logicalOR:x.logicalAND,2)}return e===61?this.finishOp(x.assign,2):this.finishOp(n===124?x.bitwiseOR:x.bitwiseAND,1)};Ke.readToken_caret=function(){var n=this.input.charCodeAt(this.pos+1);return n===61?this.finishOp(x.assign,2):this.finishOp(x.bitwiseXOR,1)};Ke.readToken_plus_min=function(n){var e=this.input.charCodeAt(this.pos+1);return e===n?e===45&&!this.inModule&&this.input.charCodeAt(this.pos+2)===62&&(this.lastTokEnd===0||ln.test(this.input.slice(this.lastTokEnd,this.pos)))?(this.skipLineComment(3),this.skipSpace(),this.nextToken()):this.finishOp(x.incDec,2):e===61?this.finishOp(x.assign,2):this.finishOp(x.plusMin,1)};Ke.readToken_lt_gt=function(n){var e=this.input.charCodeAt(this.pos+1),t=1;return e===n?(t=n===62&&this.input.charCodeAt(this.pos+2)===62?3:2,this.input.charCodeAt(this.pos+t)===61?this.finishOp(x.assign,t+1):this.finishOp(x.bitShift,t)):e===33&&n===60&&!this.inModule&&this.input.charCodeAt(this.pos+2)===45&&this.input.charCodeAt(this.pos+3)===45?(this.skipLineComment(4),this.skipSpace(),this.nextToken()):(e===61&&(t=2),this.finishOp(x.relational,t))};Ke.readToken_eq_excl=function(n){var e=this.input.charCodeAt(this.pos+1);return e===61?this.finishOp(x.equality,this.input.charCodeAt(this.pos+2)===61?3:2):n===61&&e===62&&this.options.ecmaVersion>=6?(this.pos+=2,this.finishToken(x.arrow)):this.finishOp(n===61?x.eq:x.prefix,1)};Ke.readToken_question=function(){var n=this.options.ecmaVersion;if(n>=11){var e=this.input.charCodeAt(this.pos+1);if(e===46){var t=this.input.charCodeAt(this.pos+2);if(t<48||t>57)return this.finishOp(x.questionDot,2)}if(e===63){if(n>=12){var i=this.input.charCodeAt(this.pos+2);if(i===61)return this.finishOp(x.assign,3)}return this.finishOp(x.coalesce,2)}}return this.finishOp(x.question,1)};Ke.readToken_numberSign=function(){var n=this.options.ecmaVersion,e=35;if(n>=13&&this.pos<this.input.length-1&&(++this.pos,e=this.fullCharCodeAtPos(),ti(e,!0)||e===92))return this.finishToken(x.privateId,this.readWord1());this.raise(this.pos,"Unexpected character '"+Ti(e)+"'")};Ke.getTokenFromCode=function(n){switch(n){case 46:return this.readToken_dot();case 40:return++this.pos,this.finishToken(x.parenL);case 41:return++this.pos,this.finishToken(x.parenR);case 59:return++this.pos,this.finishToken(x.semi);case 44:return++this.pos,this.finishToken(x.comma);case 91:return++this.pos,this.finishToken(x.bracketL);case 93:return++this.pos,this.finishToken(x.bracketR);case 123:return++this.pos,this.finishToken(x.braceL);case 125:return++this.pos,this.finishToken(x.braceR);case 58:return++this.pos,this.finishToken(x.colon);case 96:if(this.options.ecmaVersion<6)break;return++this.pos,this.finishToken(x.backQuote);case 48:var e=this.input.charCodeAt(this.pos+1);if(e===120||e===88)return this.readRadixNumber(16);if(this.options.ecmaVersion>=6){if(e===111||e===79)return this.readRadixNumber(8);if(e===98||e===66)return this.readRadixNumber(2)}case 49:case 50:case 51:case 52:case 53:case 54:case 55:case 56:case 57:return this.readNumber(!1);case 34:case 39:return this.readString(n);case 47:return this.readToken_slash();case 37:case 42:return this.readToken_mult_modulo_exp(n);case 124:case 38:return this.readToken_pipe_amp(n);case 94:return this.readToken_caret();case 43:case 45:return this.readToken_plus_min(n);case 60:case 62:return this.readToken_lt_gt(n);case 61:case 33:return this.readToken_eq_excl(n);case 63:return this.readToken_question();case 126:return this.finishOp(x.prefix,1);case 35:return this.readToken_numberSign()}this.raise(this.pos,"Unexpected character '"+Ti(n)+"'")};Ke.finishOp=function(n,e){var t=this.input.slice(this.pos,this.pos+e);return this.pos+=e,this.finishToken(n,t)};Ke.readRegexp=function(){for(var n,e,t=this.pos;;){this.pos>=this.input.length&&this.raise(t,"Unterminated regular expression");var i=this.input.charAt(this.pos);if(ln.test(i)&&this.raise(t,"Unterminated regular expression"),n)n=!1;else{if(i==="[")e=!0;else if(i==="]"&&e)e=!1;else if(i==="/"&&!e)break;n=i==="\\"}++this.pos}var s=this.input.slice(t,this.pos);++this.pos;var r=this.pos,a=this.readWord1();this.containsEsc&&this.unexpected(r);var o=this.regexpState||(this.regexpState=new ni(this));o.reset(t,s,a),this.validateRegExpFlags(o),this.validateRegExpPattern(o);var c=null;try{c=new RegExp(s,a)}catch{}return this.finishToken(x.regexp,{pattern:s,flags:a,value:c})};Ke.readInt=function(n,e,t){for(var i=this.options.ecmaVersion>=12&&e===void 0,s=t&&this.input.charCodeAt(this.pos)===48,r=this.pos,a=0,o=0,c=0,l=e??1/0;c<l;++c,++this.pos){var u=this.input.charCodeAt(this.pos),h=void 0;if(i&&u===95){s&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed in legacy octal numeric literals"),o===95&&this.raiseRecoverable(this.pos,"Numeric separator must be exactly one underscore"),c===0&&this.raiseRecoverable(this.pos,"Numeric separator is not allowed at the first of digits"),o=u;continue}if(u>=97?h=u-97+10:u>=65?h=u-65+10:u>=48&&u<=57?h=u-48:h=1/0,h>=n)break;o=u,a=a*n+h}return i&&o===95&&this.raiseRecoverable(this.pos-1,"Numeric separator is not allowed at the last of digits"),this.pos===r||e!=null&&this.pos-r!==e?null:a};function J_(n,e){return e?parseInt(n,8):parseFloat(n.replace(/_/g,""))}function jp(n){return typeof BigInt!="function"?null:BigInt(n.replace(/_/g,""))}Ke.readRadixNumber=function(n){var e=this.pos;this.pos+=2;var t=this.readInt(n);return t==null&&this.raise(this.start+2,"Expected number in radix "+n),this.options.ecmaVersion>=11&&this.input.charCodeAt(this.pos)===110?(t=jp(this.input.slice(e,this.pos)),++this.pos):ti(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(x.num,t)};Ke.readNumber=function(n){var e=this.pos;!n&&this.readInt(10,void 0,!0)===null&&this.raise(e,"Invalid number");var t=this.pos-e>=2&&this.input.charCodeAt(e)===48;t&&this.strict&&this.raise(e,"Invalid number");var i=this.input.charCodeAt(this.pos);if(!t&&!n&&this.options.ecmaVersion>=11&&i===110){var s=jp(this.input.slice(e,this.pos));return++this.pos,ti(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number"),this.finishToken(x.num,s)}t&&/[89]/.test(this.input.slice(e,this.pos))&&(t=!1),i===46&&!t&&(++this.pos,this.readInt(10),i=this.input.charCodeAt(this.pos)),(i===69||i===101)&&!t&&(i=this.input.charCodeAt(++this.pos),(i===43||i===45)&&++this.pos,this.readInt(10)===null&&this.raise(e,"Invalid number")),ti(this.fullCharCodeAtPos())&&this.raise(this.pos,"Identifier directly after number");var r=J_(this.input.slice(e,this.pos),t);return this.finishToken(x.num,r)};Ke.readCodePoint=function(){var n=this.input.charCodeAt(this.pos),e;if(n===123){this.options.ecmaVersion<6&&this.unexpected();var t=++this.pos;e=this.readHexChar(this.input.indexOf("}",this.pos)-this.pos),++this.pos,e>1114111&&this.invalidStringToken(t,"Code point out of bounds")}else e=this.readHexChar(4);return e};Ke.readString=function(n){for(var e="",t=++this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated string constant");var i=this.input.charCodeAt(this.pos);if(i===n)break;i===92?(e+=this.input.slice(t,this.pos),e+=this.readEscapedChar(!1),t=this.pos):i===8232||i===8233?(this.options.ecmaVersion<10&&this.raise(this.start,"Unterminated string constant"),++this.pos,this.options.locations&&(this.curLine++,this.lineStart=this.pos)):(Sr(i)&&this.raise(this.start,"Unterminated string constant"),++this.pos)}return e+=this.input.slice(t,this.pos++),this.finishToken(x.string,e)};var $p={};Ke.tryReadTemplateToken=function(){this.inTemplateElement=!0;try{this.readTmplToken()}catch(n){if(n===$p)this.readInvalidTemplateToken();else throw n}this.inTemplateElement=!1};Ke.invalidStringToken=function(n,e){if(this.inTemplateElement&&this.options.ecmaVersion>=9)throw $p;this.raise(n,e)};Ke.readTmplToken=function(){for(var n="",e=this.pos;;){this.pos>=this.input.length&&this.raise(this.start,"Unterminated template");var t=this.input.charCodeAt(this.pos);if(t===96||t===36&&this.input.charCodeAt(this.pos+1)===123)return this.pos===this.start&&(this.type===x.template||this.type===x.invalidTemplate)?t===36?(this.pos+=2,this.finishToken(x.dollarBraceL)):(++this.pos,this.finishToken(x.backQuote)):(n+=this.input.slice(e,this.pos),this.finishToken(x.template,n));if(t===92)n+=this.input.slice(e,this.pos),n+=this.readEscapedChar(!0),e=this.pos;else if(Sr(t)){switch(n+=this.input.slice(e,this.pos),++this.pos,t){case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:n+=`
`;break;default:n+=String.fromCharCode(t);break}this.options.locations&&(++this.curLine,this.lineStart=this.pos),e=this.pos}else++this.pos}};Ke.readInvalidTemplateToken=function(){for(;this.pos<this.input.length;this.pos++)switch(this.input[this.pos]){case"\\":++this.pos;break;case"$":if(this.input[this.pos+1]!=="{")break;case"`":return this.finishToken(x.invalidTemplate,this.input.slice(this.start,this.pos));case"\r":this.input[this.pos+1]===`
`&&++this.pos;case`
`:case"\u2028":case"\u2029":++this.curLine,this.lineStart=this.pos+1;break}this.raise(this.start,"Unterminated template")};Ke.readEscapedChar=function(n){var e=this.input.charCodeAt(++this.pos);switch(++this.pos,e){case 110:return`
`;case 114:return"\r";case 120:return String.fromCharCode(this.readHexChar(2));case 117:return Ti(this.readCodePoint());case 116:return"	";case 98:return"\b";case 118:return"\v";case 102:return"\f";case 13:this.input.charCodeAt(this.pos)===10&&++this.pos;case 10:return this.options.locations&&(this.lineStart=this.pos,++this.curLine),"";case 56:case 57:if(this.strict&&this.invalidStringToken(this.pos-1,"Invalid escape sequence"),n){var t=this.pos-1;this.invalidStringToken(t,"Invalid escape sequence in template string")}default:if(e>=48&&e<=55){var i=this.input.substr(this.pos-1,3).match(/^[0-7]+/)[0],s=parseInt(i,8);return s>255&&(i=i.slice(0,-1),s=parseInt(i,8)),this.pos+=i.length-1,e=this.input.charCodeAt(this.pos),(i!=="0"||e===56||e===57)&&(this.strict||n)&&this.invalidStringToken(this.pos-1-i.length,n?"Octal literal in template string":"Octal literal in strict mode"),String.fromCharCode(s)}return Sr(e)?(this.options.locations&&(this.lineStart=this.pos,++this.curLine),""):String.fromCharCode(e)}};Ke.readHexChar=function(n){var e=this.pos,t=this.readInt(16,n);return t===null&&this.invalidStringToken(e,"Bad character escape sequence"),t};Ke.readWord1=function(){this.containsEsc=!1;for(var n="",e=!0,t=this.pos,i=this.options.ecmaVersion>=6;this.pos<this.input.length;){var s=this.fullCharCodeAtPos();if(Ei(s,i))this.pos+=s<=65535?1:2;else if(s===92){this.containsEsc=!0,n+=this.input.slice(t,this.pos);var r=this.pos;this.input.charCodeAt(++this.pos)!==117&&this.invalidStringToken(this.pos,"Expecting Unicode escape sequence \\uXXXX"),++this.pos;var a=this.readCodePoint();(e?ti:Ei)(a,i)||this.invalidStringToken(r,"Invalid Unicode escape"),n+=Ti(a),t=this.pos}else break;e=!1}return n+this.input.slice(t,this.pos)};Ke.readWord=function(){var n=this.readWord1(),e=x.name;if(this.keywords.test(n)){var t=b_(n);(!this.containsEsc||t!==x._in&&t!==x._instanceof)&&(e=t)}return this.finishToken(e,n)};var Z_="8.19.2";Ft.acorn={Parser:Ft,version:Z_,defaultOptions:mu,Position:ga,SourceLocation:ec,getLineInfo:xp,Node:sc,TokenType:at,tokTypes:x,keywordTypes:Qo,TokContext:jn,tokContexts:At,isIdentifierChar:Ei,isIdentifierStart:ti,Token:Mu,isNewLine:Sr,lineBreak:ln,lineBreakG:x_,nonASCIIwhitespace:gp};function Yp(n,e){return Ft.parse(n,e)}var lt=class extends Error{constructor(e,t,i="error"){super(e),this.line=t,this.kind=i}},Er=class extends Error{constructor(){super("halt"),this.halt=!0}};function ew(n){try{return{ast:Yp(n,{ecmaVersion:2022,locations:!0,sourceType:"script",allowReturnOutsideFunction:!0})}}catch(e){return{error:new lt(Kp(e,n),e.loc?e.loc.line:null,"syntax")}}}function Kp(n,e){let t=n.message.replace(/\s*\(\d+:\d+\)$/,""),i=n.loc&&e.split(`
`)[n.loc.line-1]||"";return/Unterminated string/.test(t)?'This text is missing its closing quote. Every " needs a partner ".':/Unterminated template/.test(t)?"This template text is missing its closing backtick `.":/Unexpected token \)/.test(t)||/Unexpected token/.test(t)&&/\)/.test(i)?"Something is out of place near here. Count your ( and ) brackets: each ( needs a ).":/Unexpected token \}/.test(t)?"A } is out of place here. Each { needs exactly one }.":/Unexpected end of input/.test(t)?"The code ends too early. A { or ( was opened but never closed.":/Unexpected token/.test(t)&&/\bfor\s*\(/.test(i)?"A for loop needs three parts split by ; like for (let i = 0; i < 5; i++)":/Unexpected token/.test(t)?"Something is out of place on this line. Check for a missing ( ) { } , or ;":/Assigning to rvalue|Invalid left-hand/.test(t)?"You can only put a value into a variable. Did you mean === to compare?":/has already been declared/.test(t)?t.replace(/Identifier '(.+)' has already been declared/,"The name '$1' is already used. Use a new name, or drop let/const to change it."):/Unexpected keyword/.test(t)?"A keyword is in the wrong place here.":/Unexpected character/.test(t)?'There is a character JavaScript does not understand on this line. Use straight quotes " and plain symbols.':t}function ii(n){let e=String(n&&n.message||n),t;return(t=/^(\w+) is not defined/.exec(e))?`JavaScript doesn't know the word '${t[1]}'. Check the spelling: capital letters matter, and variables need let or const first.`:(t=/(\S+) is not a function/.exec(e))?`'${t[1]}' isn't a command you can call with (). Check the spelling.`:(t=/Cannot read propert(?:y|ies) of (undefined|null)(?: \(reading '(.+)'\))?/.exec(e))?`You tried to use .${t[2]||"something"} on ${t[1]}. That value is empty here.`:/Cannot access '(.+)' before initialization/.test(e)?e.replace(/Cannot access '(.+)' before initialization/,"'$1' is used before the line that creates it. Move the let/const line up."):/Assignment to constant/.test(e)?"A const can't change. Use let if the value needs to change.":/Maximum call stack/.test(e)?"A function kept calling itself forever. Add a stop condition.":e}function ya(n,e,t){if(!(!n||typeof n.type!="string")){e(n,t);for(let i in n){if(i==="loc")continue;let s=n[i];Array.isArray(s)?s.forEach(r=>r&&typeof r.type=="string"&&ya(r,e,n)):s&&typeof s.type=="string"&&ya(s,e,n)}}}var tw=new Set(["ForStatement","WhileStatement","DoWhileStatement","ForOfStatement","ForInStatement"]),Au=new Set(["ExpressionStatement","VariableDeclaration","IfStatement","ReturnStatement","ForStatement","WhileStatement","DoWhileStatement","ForOfStatement","ForInStatement","BreakStatement","ContinueStatement","ThrowStatement","SwitchStatement"]);function nw(n,e){let t=[],i=o=>`__G.l=${o.loc.start.line};`,s="if(++__G.n>__G.max)__G.tooLong();",r=(o,c="")=>{o&&(o.type==="BlockStatement"?t.push({pos:o.start+1,text:c}):(t.push({pos:o.start,text:"{"+c+(Au.has(o.type)?i(o):"")}),t.push({pos:o.end,text:"}",after:!0})))};ya(e,(o,c)=>{if((o.type==="Program"||o.type==="BlockStatement"||o.type==="StaticBlock")&&o.body)for(let l of o.body)Au.has(l.type)&&t.push({pos:l.start,text:i(l)});if(o.type==="SwitchCase")for(let l of o.consequent)Au.has(l.type)&&t.push({pos:l.start,text:i(l)});tw.has(o.type)&&r(o.body,s),o.type==="IfStatement"&&(o.consequent.type!=="BlockStatement"&&r(o.consequent),o.alternate&&o.alternate.type!=="BlockStatement"&&o.alternate.type!=="IfStatement"&&r(o.alternate)),(o.type==="FunctionDeclaration"||o.type==="FunctionExpression"||o.type==="ArrowFunctionExpression")&&o.body.type==="BlockStatement"&&t.push({pos:o.body.start+1,text:"if(++__G.d>__G.maxD)__G.tooDeep();try{",fn:!0})&&t.push({pos:o.body.end-1,text:"}finally{__G.d--}",after:!0})}),t.sort((o,c)=>c.pos-o.pos||(o.after?1:0)-(c.after?1:0));let a=n;for(let o of t)a=a.slice(0,o.pos)+o.text+a.slice(o.pos);return a}function ns(n,e){let t=ew(n);if(t.error)return{error:t.error};let i={l:0,n:0,max:25e4,d:0,maxD:400,tooLong(){throw new lt("A loop ran too many times, so I stopped it. Does your loop have a way to end?",i.l,"loop")},tooDeep(){throw new lt("A function kept calling itself too deep. Add a stop condition.",i.l,"loop")}},s;try{s=new Function("__G",...e,`"use strict";
`+nw(n,t.ast))}catch(r){return{error:new lt(Kp(r,n),null,"syntax")}}return{ast:t.ast,G:i,run(r){return i.n=0,i.d=0,s(i,...r)}}}function Ts(n,e,t){n.n=0,n.d=0;try{return e(...t)}catch(i){throw i instanceof lt||i.halt?i:new lt(ii(i),n.l)}}function Tr(n){let e=new Set,t=0;return ya(n,i=>{e.add(i.type),/Statement$|Declaration$/.test(i.type)&&i.type!=="BlockStatement"&&i.type!=="EmptyStatement"&&t++,i.type==="CallExpression"&&i.callee.type==="MemberExpression"&&i.callee.property.name&&e.add("call:"+i.callee.property.name),i.type==="CallExpression"&&i.callee.type==="Identifier"&&e.add("call:"+i.callee.name),(i.type==="BinaryExpression"||i.type==="LogicalExpression")&&e.add("op:"+i.operator),i.type==="UpdateExpression"&&e.add("op:"+i.operator),i.type==="TemplateLiteral"&&i.expressions.length&&e.add("template"),i.type==="MemberExpression"&&i.computed&&e.add("index")}),{used:e,statements:t}}var ac=n=>n.split(`
`).filter(e=>e.trim()&&!/^\s*\/\//.test(e)&&!/^\s*[{}]\s*$/.test(e)).length;function Cr(n){let e=null;return ya(n,t=>{e||(t.type==="ExpressionStatement"&&t.expression.type==="MemberExpression"&&(e=new lt("This line names a command but never runs it. Add () at the end, like hero.move();",t.loc.start.line)),t.type==="ExpressionStatement"&&t.expression.type==="Identifier"&&(e=new lt(`'${t.expression.name}' on its own does nothing. Did you mean to call it with ()?`,t.loc.start.line)))}),e}var oc=[[0,-1],[1,0],[0,1],[-1,0]],Jp={"^":0,">":1,v:2,"<":3};function Tu(n){let e=n.map(r=>r.replace(/\s+$/,"")),t=e.length,i=Math.max(...e.map(r=>r.length)),s={w:i,h:t,tiles:[],gems:new Set,foes:new Map,spikes:new Set,goal:null,hero:null};for(let r=0;r<t;r++)for(let a=0;a<i;a++){let o=e[r][a]||" ",c=a+","+r,l=o===" "?0:o==="#"?2:1;o==="g"&&s.gems.add(c),o==="s"&&s.foes.set(c,{kind:"slime",hp:1}),o==="m"&&s.foes.set(c,{kind:"imp",hp:2}),o==="x"&&s.spikes.add(c),o==="F"&&(s.goal=c),o in Jp&&(s.hero={x:a,y:r,dir:Jp[o]}),s.tiles.push(l)}return s}var Eu=class{constructor(e,t={}){let i=Tu(e);Object.assign(this,i),this.rows=e,this.rules=t,this.start={...i.hero},this.got=0,this.totalGems=i.gems.size,this.totalFoes=i.foes.size,this.log=[],this.said=[],this.result=null,this.G=null,this.maxActions=t.maxActions||400}tile(e,t){return e<0||t<0||e>=this.w||t>=this.h?0:this.tiles[e+t*this.w]}front(e=1){let[t,i]=oc[this.hero.dir];return{x:this.hero.x+t*e,y:this.hero.y+i*e}}key(e){return e.x+","+e.y}rec(e){e.line=this.G?this.G.l:0,this.log.push(e),this.log.length>this.maxActions&&this.fail("Your hero is worn out after "+this.maxActions+" moves. Is a loop running forever?","tired")}fail(e,t){throw this.result={ok:!1,msg:e,kind:t,line:this.G?this.G.l:null},this.log.push({t:"fail",kind:t,msg:e,line:this.G?this.G.l:0}),new Er}done(){return this.goal&&this.key(this.hero)===this.goal&&this.reqsMet()}reqsMet(){return(!this.rules.allGems||this.gems.size===0)&&(!this.rules.allFoes||this.foes.size===0)}api(){let e=this,t=r=>e.tile(r.x,r.y)===1&&!e.foes.has(e.key(r)),i={move(){let r=e.front(),a=e.key(r),o=e.tile(r.x,r.y);if(o===0&&(e.rec({t:"fall",x:r.x,y:r.y}),e.fail("Your hero walked off the edge! Check your turns and step counts.","fall")),o===2&&(e.rec({t:"bonk"}),e.fail("Bonk! Your hero walked into something solid.","bonk")),e.foes.has(a)&&(e.rec({t:"bonk",foe:!0}),e.fail("A monster blocks the way. Use hero.attack() on it first.","foe")),e.hero.x=r.x,e.hero.y=r.y,e.rec({t:"move",x:r.x,y:r.y}),e.spikes.has(a)&&(e.rec({t:"ouch"}),e.fail("Ouch, spikes! Use hero.jump() to leap over them.","spikes")),e.gems.has(a)&&(e.gems.delete(a),e.got++,e.rec({t:"gem",k:a})),!e.rules.stay&&e.done())throw e.rec({t:"win"}),e.result={ok:!0},new Er},turnLeft(){e.hero.dir=(e.hero.dir+3)%4,e.rec({t:"turn",dir:e.hero.dir,side:-1})},turnRight(){e.hero.dir=(e.hero.dir+1)%4,e.rec({t:"turn",dir:e.hero.dir,side:1})},jump(){let r=e.front(1),a=e.front(2),o=e.key(a);(e.tile(r.x,r.y)===2||e.foes.has(e.key(r)))&&(e.rec({t:"bonk"}),e.fail("You can only jump over spikes, gaps and gems, not over rocks or monsters.","bonk"));let c=e.tile(a.x,a.y);if(c===0&&(e.rec({t:"jump",x:a.x,y:a.y,fall:!0}),e.fail("Your hero jumped right off the edge!","fall")),(c===2||e.foes.has(o))&&(e.rec({t:"bonk"}),e.fail("Something is in the way where you would land.","bonk")),e.hero.x=a.x,e.hero.y=a.y,e.rec({t:"jump",x:a.x,y:a.y}),e.spikes.has(o)&&(e.rec({t:"ouch"}),e.fail("You landed on spikes! Jump from right before them.","spikes")),e.gems.has(o)&&(e.gems.delete(o),e.got++,e.rec({t:"gem",k:o})),!e.rules.stay&&e.done())throw e.rec({t:"win"}),e.result={ok:!0},new Er},attack(){let r=e.front(),a=e.key(r),o=e.foes.get(a);o?(o.hp--,e.rec({t:"attack",k:a,hp:o.hp}),o.hp<=0&&e.foes.delete(a)):e.rec({t:"attack",miss:!0})},say(r){let a=typeof r=="string"?r:JSON.stringify(r);e.said.push(r),e.rec({t:"say",text:String(a).slice(0,40)})},isPathClear(){let r=e.front();return t(r)&&!e.spikes.has(e.key(r))},isEnemyAhead(){return e.foes.has(e.key(e.front()))},isSpikesAhead(){return e.spikes.has(e.key(e.front()))},isGemAhead(){return e.gems.has(e.key(e.front()))},isGapAhead(){return e.tile(e.front().x,e.front().y)===0},isAtGoal(){return e.key(e.hero)===e.goal},get gems(){return e.got},get x(){return e.hero.x},get y(){return e.hero.y}};i.isHazardAhead=i.isSpikesAhead,i.isBlocked=()=>!i.isPathClear();let s=(...r)=>{e.said.push(r.length===1?r[0]:r.join(" ")),e.rec({t:"log",text:r.map(a=>typeof a=="string"?a:JSON.stringify(a)).join(" ")})};return{hero:i,console:{log:s,info:s,warn:s,error:s},print:s}}};function iw(n,e,t){let i=new Eu(e,t),s=i.api(),r=Object.keys(s),a=ns(n,r);if(a.error)return i.result={ok:!1,msg:a.error.message,line:a.error.line,kind:"syntax"},i;let o=Cr(a.ast);if(o)return i.result={ok:!1,msg:o.message,line:o.line,kind:"syntax"},i;i.G=a.G,i.ast=a.ast;try{a.run(r.map(c=>s[c]))}catch(c){if(!c.halt){let l=c instanceof lt?c.message:ii(c);i.result={ok:!1,msg:l,line:c.line||a.G.l,kind:"runtime"},i.log.push({t:"fail",msg:l,line:a.G.l})}}return i.result||(!i.goal&&t.goalSay?i.result=null:i.key(i.hero)!==i.goal?i.result={ok:!1,msg:"Your code finished, but your hero isn't at the portal yet.",kind:"short"}:i.reqsMet()?i.result={ok:!0}:i.result={ok:!1,msg:t.allGems&&i.gems.size?`You reached the portal, but ${i.gems.size} gem${i.gems.size>1?"s are":" is"} still left. The portal opens when all gems are collected.`:"Defeat every monster first, then the portal opens.",kind:"reqs"}),i}function Zp(n,e){let i=(n.maps?n.maps():[n.map]).map(o=>iw(e,o,n.rules||{})),s=i[0],r=i.find(o=>o.result&&!o.result.ok),a={sims:i,show:r||s,ok:!r,passed:i.filter(o=>o.result&&o.result.ok).length,total:i.length};if(n.check)for(let o of i){if(!a.ok)break;let c=n.check(o,e);c!==!0&&(a.ok=!1,a.show=o,o.result={ok:!1,msg:c,kind:"goal"})}if(a.ok&&n.needs&&s.ast){let o=Tr(s.ast);for(let[c,l]of n.needs)if(!(Array.isArray(c)?c.some(u=>o.used.has(u)):o.used.has(c))){a.ok=!1,a.show=s,s.result={ok:!0,msg:l},a.soft=l;break}}return a.lines=ac(e),a}var sw=["click","confirm","coin","coins","level","hurt","cheer","lose","hit","step","swing","spell","holy","build","shoot","die","impact","boom","dash","land","bigkill","revive","bell"],ki=null,Cu={},Qp=!0;function Ru(n){Qp=n}function em(){let n=()=>{if(!ki)try{ki=new(window.AudioContext||window.webkitAudioContext),rw()}catch{return}ki.state==="suspended"&&ki.resume()};window.addEventListener("pointerdown",n,{capture:!0}),window.addEventListener("keydown",n,{capture:!0})}function rw(){for(let n of sw)fetch(`assets/sfx/${n}.mp3`).then(e=>e.arrayBuffer()).then(e=>ki.decodeAudioData(e,t=>{Cu[n]=t})).catch(()=>{})}function me(n,e=.7,t=1){if(!(!Qp||!ki||!Cu[n]))try{let i=ki.createBufferSource();i.buffer=Cu[n],i.playbackRate.value=t;let s=ki.createGain();s.gain.value=e,i.connect(s).connect(ki.destination),i.start()}catch{}}var hn=1.25,cc=n=>[Math.PI,Math.PI/2,0,-Math.PI/2][n],lc=class{constructor(e){this.stage=e,this.speed=1,this.queue=[],this.cur=null}build(e,t={}){let i=this.stage;i.newScene(t.theme||"meadow"),i.cam.mode="orbit",i.input=null,i.cam.minD=4,i.cam.maxD=34,i.ground.position.y=-3.2;let s=Tu(e);this.m=s,this.rows=e,this.rules=t.rules||{};let r=t.theme==="dungeon",a=r?"floor":"stonefloor";this.top=rp(a).h*.98;let o=e.join("").length*31+7,c=()=>(o=o*16807%2147483647)/2147483647,l=r?["crate","barrel","column","rock3","barrel"]:["bush","bush2","rock","rock3","rock2","bush"],u=(g,b)=>g===0||b===0||g===s.w-1||b===s.h-1,h=(g,b)=>{for(let m=-1;m<=1;m++)for(let p=-1;p<=1;p++){let w=g+p,M=b+m;if(w>=0&&M>=0&&w<s.w&&M<s.h&&s.tiles[w+M*s.w]===1)return!0}return!1};this.cx=(s.w-1)/2*hn,this.cz=(s.h-1)/2*hn,this.objs={gems:new Map,foes:new Map,spikes:new Map};for(let g=0;g<s.h;g++)for(let b=0;b<s.w;b++){let m=s.tiles[b+g*s.w];if(!m)continue;let p=this.pos(b,g);if(!(m===2&&!h(b,g)))if(i.add(a,p.x,p.z,{scale:hn,static:!0,rot:r?0:(b+g)%2*Math.PI/2}),m===2){let w=!r&&u(b,g)&&c()<.45?["tree","tree2","tree4","pine"][c()*4|0]:l[c()*l.length|0];i.add(w,p.x,p.z,{y:this.top,rot:c()*6.28,scale:/tree|pine/.test(w)?.42+c()*.12:1.05,static:!0})}else!r&&c()<.18&&i.add("grass",p.x+(c()-.5)*.8,p.z+(c()-.5)*.8,{y:this.top,static:!0,scale:.8})}for(let g of s.spikes){let[b,m]=g.split(",").map(Number),p=this.pos(b,m);this.objs.spikes.set(g,i.add("spikes",p.x,p.z,{y:this.top-.02,scale:hn*.95,static:!0}))}for(let g of s.gems){let[b,m]=g.split(",").map(Number),p=this.pos(b,m),w=i.add("crystal",p.x,p.z,{y:this.top+.25});w.glow(5953791,.7),w.base=this.top+.25,w.spin=c()*6,this.objs.gems.set(g,w)}for(let[g,b]of s.foes){let[m,p]=g.split(",").map(Number),w=this.pos(m,p),M=i.add(b.kind,w.x,w.z,{y:this.top});M.root.rotation.y=Math.atan2(s.hero?s.hero.x-m:0,s.hero?s.hero.y-p:1),M.hp=b.hp,this.objs.foes.set(g,M)}if(s.goal){let[g,b]=s.goal.split(",").map(Number),m=this.pos(g,b),p=i.add("arch",m.x,m.z,{y:this.top,static:!0,scale:.85});p.root.rotation.y=this.archYaw(g,b),this.goalObj=p;let w=i.add("crystal",m.x,m.z,{y:this.top+.45,scale:.9});w.glow(16757818,.6),w.base=this.top+.45,w.spin=0,this.portal=w,this.updatePortal(s.gems.size===0&&(!this.rules.allFoes||s.foes.size===0)||!this.rules.allGems)}let d=s.hero||{x:0,y:0,dir:2},f=this.pos(d.x,d.y);this.hero=i.add(t.skin||"hero",f.x,f.z,{y:this.top}),this.hero.root.rotation.y=cc(d.dir),this.heroDir=d.dir,i.decorate(this.cx,this.cz,Math.max(s.w,s.h)*hn*.7+2,26,70,r?["boulder","spire","ore","rock3"]:["tree","tree2","tree3","tree4","pine","bush","boulder"],s.w*13+s.h,-3.2),i.frameOn(this.cx,this.cz,Math.max(s.w,s.h)*hn,{instant:!t.keepCam,yaw:.35,pitch:.95}),this.bubble=t.bubble,this.queue=[],this.cur=null,this.t=0,this.tick&&i.updaters.delete(this.tick),this.tick=g=>this.update(g),i.updaters.add(this.tick)}isBoard(e){let t=e.root.position.x,i=e.root.position.z;return t>-hn&&i>-hn&&t<this.m.w*hn&&i<this.m.h*hn}archYaw(e,t){let i=s=>{let[r,a]=oc[s],o=e+r,c=t+a;return o>=0&&c>=0&&o<this.m.w&&c<this.m.h&&this.m.tiles[o+c*this.m.w]===1};return i(1)||i(3)?Math.PI/2:0}pos(e,t){return{x:e*hn,z:t*hn}}updatePortal(e){this.portal&&(this.portalOpen=e,this.portal.root.visible=!0,this.portal.root.traverse(t=>{t.isMesh&&(t.material.emissiveIntensity=e?.75:.08)}))}play(e,t,i){this.queue=e.slice(),this.onLine=t,this.onDone=i,this.cur=null,this.gemsLeft=this.m.gems.size,this.foesLeft=this.m.foes.size}skip(){this.speed=50}update(e){let t=performance.now()/1e3;for(let r of this.objs.gems.values())r.root.visible&&!r.taken&&(r.root.rotation.y+=e*1.5,r.root.position.y=r.base+Math.sin(t*2+r.spin)*.08);this.portal&&(this.portal.root.rotation.y+=e*(this.portalOpen?2.5:.4),this.portal.root.position.y=this.portal.base+Math.sin(t*1.6)*.06);for(let r of this.objs.gems.values())if(r.taken){r.tk+=e,r.root.position.y+=e*3,r.root.rotation.y+=e*10;let a=Math.max(0,1-r.tk*1.6);r.root.scale.setScalar(a),a<=0&&(r.root.visible=!1)}if(!this.cur&&this.queue.length&&this.start(this.queue.shift()),!this.cur)return;let i=this.cur;i.t+=e*this.speed;let s=Math.min(1,i.t/i.d);if(i.step&&i.step(s,e*this.speed),s>=1&&(i.end&&i.end(),this.cur=null,!this.queue.length&&this.onDone)){let r=this.onDone;this.onDone=null,r()}}start(e){let t=this.hero,i=t.root;e.line&&this.onLine&&this.onLine(e.line);let s=o=>o<.5?2*o*o:1-Math.pow(-2*o+2,2)/2,r=Math.min(3,this.speed),a=(o,c,l)=>{this.cur={t:0,d:o,step:c,end:l}};if(e.t==="move"){let o=this.pos(e.x,e.y),c=i.position.clone();t.play("walk",{speed:1.4*r}),this.speed<8&&me("step",.25),a(.42,l=>{i.position.x=c.x+(o.x-c.x)*l,i.position.z=c.z+(o.z-c.z)*l},()=>{(!this.queue.length||this.queue[0].t!=="move")&&t.play("idle")})}else if(e.t==="turn"){let o=i.rotation.y,l=cc(e.dir)-o;l=Math.atan2(Math.sin(l),Math.cos(l)),a(.22,u=>{i.rotation.y=o+l*s(u)})}else if(e.t==="jump"){let o=this.pos(e.x,e.y),c=i.position.clone();t.play("jump",{once:!0,speed:1.2*r,then:"idle"}),me("dash",.5),a(.6,l=>{i.position.x=c.x+(o.x-c.x)*l,i.position.z=c.z+(o.z-c.z)*l,i.position.y=this.top+Math.sin(l*Math.PI)*.9-(e.fall&&l>.5?(l-.5)*8:0)})}else if(e.t==="attack"){t.play("attack",{once:!0,speed:1.3*r,then:"idle"}),me("swing",.6);let o=e.k&&this.objs.foes.get(e.k);a(.55,null,()=>{if(o)if(me("hit",.7),e.hp<=0){o.play("die",{once:!0}),me("die",.6);let c=o;setTimeout(()=>{c.root.visible=!1},700/Math.min(this.speed,4)),this.objs.foes.delete(e.k),this.foesLeft--,this.checkPortal()}else o.play("hit",{once:!0,then:"idle"})})}else if(e.t==="gem"){let o=this.objs.gems.get(e.k);o&&(o.taken=!0,o.tk=0),me("coin",.6),this.gemsLeft--,this.checkPortal(),a(.05)}else if(e.t==="bonk"){t.play("hit",{once:!0,then:"idle"}),me("impact",.6);let o=i.position.clone(),[c,l]=oc[this.dirOf()];a(.4,u=>{let h=Math.sin(u*Math.PI)*.25;i.position.x=o.x+c*h,i.position.z=o.z+l*h})}else if(e.t==="fall"){let o=this.pos(e.x,e.y),c=i.position.clone();me("lose",.4),t.play("jump",{once:!0}),a(1,l=>{i.position.x=c.x+(o.x-c.x)*Math.min(1,l*2),i.position.z=c.z+(o.z-c.z)*Math.min(1,l*2),i.position.y=this.top-Math.max(0,l-.4)*9})}else e.t==="ouch"?(t.play("hit",{once:!0}),me("hurt",.7),a(.5)):e.t==="say"||e.t==="log"?(this.bubble&&this.bubble(e.text,e.t),e.t==="say"&&(t.play("cheer",{once:!0,then:"idle"}),me("click",.4)),a(e.t==="say"?.7:.25)):e.t==="win"?(t.play("cheer"),me("holy",.7),a(.9,o=>{i.rotation.y+=.02})):e.t==="fail"?(e.kind!=="fall"&&e.kind!=="tired"&&t.play("no",{once:!0,then:"idle"}),a(.4)):a(.01)}dirOf(){let e=this.hero.root.rotation.y,t=0,i=9;for(let s=0;s<4;s++){let r=Math.abs(Math.atan2(Math.sin(e-cc(s)),Math.cos(e-cc(s))));r<i&&(i=r,t=s)}return t}checkPortal(){if(!this.portal)return;let e=(!this.rules.allGems||this.gemsLeft<=0)&&(!this.rules.allFoes||this.foesLeft<=0);e&&!this.portalOpen&&me("bell",.5),this.updatePortal(e)}};var aw=n=>{let e=(n*9301+49297)%233280||1;return()=>(e=e*16807%2147483647)/2147483647},Rt=n=>{let e=Math.max(...n.map(i=>i.length)),t="#".repeat(e+2);return[t,...n.map(i=>"#"+i.padEnd(e,"#")+"#"),t]},ow={move:"hero.move();",left:"hero.turnLeft();",right:"hero.turnRight();",attack:"hero.attack();",jump:"hero.jump();",for:`for (let i = 0; i < 3; i++) {
  
}`,if:`if () {
  
}`,else:` else {
  
}`,elseif:` else if () {
  
}`,while:`while () {
  
}`,enemy:"hero.isEnemyAhead()",spikes:"hero.isSpikesAhead()",clear:"hero.isPathClear()",goal:"hero.isAtGoal()",not:"!",say:"hero.say();",fn:`function name() {
  
}`,let:"let "},ot=(...n)=>n.map(e=>ow[e]||e);function Ii(n,e,t){let i=[];for(let s=0;s<e;s++)i.push(t(n,s,i));return Rt([">"+i.join("")+"F"])}function ku(n,e=22,t=11){for(let i=0;i<400;i++){let s=[[0,-1],[1,0],[0,1],[-1,0]],r=1+(n()*2|0),a=1+(n()*2|0),o=[[r,a]],c=new Set([r+","+a]),l=n()<.5?1:2,u=!0,h=0,d=(v,L)=>{if(v<1||L<1||v>t-2||L>t-2||c.has(v+","+L))return!1;let T=0;for(let[C,O]of s)c.has(v+C+","+(L+O))&&T++;return T<=1};for(;o.length<e;){let[v,L]=o[o.length-1],T=h>=2+(n()*3|0),C=n()<.5?1:3,A=(T?[(l+C)%4,(l+4-C)%4,l]:[l,(l+C)%4,(l+4-C)%4]).find(q=>(q===l||h>=1)&&d(v+s[q][0],L+s[q][1]));if(A===void 0){u=!1;break}A!==l&&(h=0),l=A;let S=v+s[l][0],k=L+s[l][1];o.push([S,k]),c.add(S+","+k),h++}if(!u)continue;let f=Array.from({length:t},()=>Array(t).fill("#"));for(let[v,L]of o)f[L][v]=".";let[g,b]=o[0],[m,p]=o[o.length-1],[w,M]=o[1];return f[b][g]=w>g?">":w<g?"<":M>b?"v":"^",f[p][m]="F",{rows:f.map(v=>v.join("")),path:o,grid:f}}throw new Error("no path")}function tm(n,e,{gems:t=0,slimes:i=0,imps:s=0,spikes:r=0}){let a=n.path,o=n.grid,c=h=>o[a[h][1]][a[h][0]]===".",l=h=>h>1&&h<a.length-2&&(a[h-1][0]===a[h+1][0]||a[h-1][1]===a[h+1][1])&&a[h][0]-a[h-1][0]===a[h+1][0]-a[h][0]&&a[h][1]-a[h-1][1]===a[h+1][1]-a[h][1],u=(h,d,f)=>{for(let g=0,b=0;g<h&&b<200;b++){let m=2+(e()*(a.length-4)|0);!c(m)||f&&!f(m)||(o[a[m][1]][a[m][0]]=d,g++)}};return u(r,"x",h=>l(h)&&c(h-1)&&c(h+1)&&o[a[h+1][1]][a[h+1][0]]!=="x"&&o[a[h-1][1]][a[h-1][0]]!=="x"&&c(h+1)),u(i,"s",h=>o[a[h-1][1]][a[h-1][0]]!=="x"),u(s,"m",h=>o[a[h-1][1]][a[h-1][0]]!=="x"),u(t,"g"),o.map(h=>h.join(""))}var yn=(n,e=3)=>(t=0)=>Array.from({length:e},(i,s)=>aw(n*97+t*13+s*7+1)),Cs=[{id:"p1",title:"First Spells",blurb:"Commands and order",theme:"meadow",lessons:[{id:"p1.1",title:"First Steps",concept:{title:"Code is a list of commands",text:'A program is a list of instructions the computer follows <b>from top to bottom</b>, one line at a time.<br><br><code>hero.move();</code> makes your hero step forward one tile. The <b>()</b> means "do it now", and the <b>;</b> ends the command.',example:`hero.move();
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
hero.move();`},goal:"Slimes appear at random. Attack only when one is ahead.",maps:n=>yn(31)(n).map(e=>Ii(e,7,(t,i)=>t()<.45?"s":".")),starter:`for (let i = 0; i < 8; i++) {
  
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
}`},goal:"Spikes appear at random. Jump them, walk otherwise.",maps:n=>yn(37)(n).map(e=>Ii(e,9,(t,i,s)=>i>0&&i<8&&s[i-1]!=="x"&&t()<.4?"x":".")),starter:`for (let i = 0; i < 10; i++) {
  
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
}`},goal:"Slimes, imps and spikes at random. Handle all three.",maps:n=>yn(43)(n).map(e=>Ii(e,10,(t,i,s)=>{let r=t();return i===0||i===9||s[i-1]==="x"?".":r<.2?"s":r<.32?"m":r<.52?"x":"."})),starter:`for (let i = 0; i < 20; i++) {
  
}
`,solution:`for (let i = 0; i < 20; i++) {
  if (hero.isEnemyAhead()) {
    hero.attack();
  } else if (hero.isSpikesAhead()) {
    hero.jump();
  } else {
    hero.move();
  }
}`,par:8,needs:[["IfStatement","Use if / else if / else."]],hints:["Three cases: monster, spikes, or clear.","if (enemy) attack; else if (spikes) jump; else move.","Use the example from the lesson card inside the loop."],chips:ot("if","elseif","else","enemy","spikes","attack","jump","move","for")},{id:"p3.5",title:"Trial: Wild Road",boss:!0,concept:{title:"Chapter trial",text:"A long random road with everything. Your if / else chain from the last lesson is a good start. Collect the gems on the way, they are just floor you walk over.",example:""},goal:"A long random road: monsters, spikes and gems. Get every gem.",rules:{allGems:!0},maps:n=>yn(47)(n).map(e=>Ii(e,16,(t,i,s)=>{let r=t();return i===0||i===15||s[i-1]==="x"?i===15?"g":".":r<.15?"s":r<.27?"m":r<.45?"x":r<.6&&s[i-1]!=="x"?"g":"."}).map(t=>t.replace(/xg/g,"x."))),starter:"",solution:`for (let i = 0; i < 40; i++) {
  if (hero.isEnemyAhead()) {
    hero.attack();
  } else if (hero.isSpikesAhead()) {
    hero.jump();
  } else {
    hero.move();
  }
}`,par:8,needs:[["IfStatement","Use if / else to handle every board."]],hints:["Gems need nothing special: walk onto them.","Never jump onto a gem: only jump when spikes are ahead.","The if / else if / else loop from Three Ways works here."],chips:ot("for","if","elseif","else","enemy","spikes","attack","jump","move")}]},{id:"p4",title:"Until Spells",blurb:"while loops",theme:"dungeon",lessons:[{id:"p4.1",title:"Unknown Hall",concept:{title:"The while loop",text:`A <b>while</b> loop repeats <b>as long as</b> its question is true. Use it when you don't know how many times to repeat.<br><br><b>!</b> means "not", so <code>!hero.isAtGoal()</code> reads "not at the goal".`,example:`while (!hero.isAtGoal()) {
  hero.move();
}`},goal:"The hall is a different length each time. Walk until you arrive.",maps:n=>yn(53)(n).map(e=>Ii(e,2+(e()*10|0),()=>".")),starter:`while () {
  
}
`,solution:`while (!hero.isAtGoal()) {
  hero.move();
}`,par:2,needs:[["WhileStatement","Made it! Now use a while loop for the win."]],hints:["Keep moving while you are not at the goal.","The question is !hero.isAtGoal()","while (!hero.isAtGoal()) { hero.move(); }"],chips:ot("while","not","goal","move")},{id:"p4.2",title:"Tough Crowd",concept:{title:"while inside while",text:"An imp takes 2 hits. A <b>while</b> loop can keep attacking <b>as long as</b> a monster is in front.",example:`while (hero.isEnemyAhead()) {
  hero.attack();
}`},goal:"Monsters of any toughness. Keep attacking while one blocks you.",maps:n=>yn(59)(n).map(e=>Ii(e,4+(e()*8|0),(t,i)=>i===0?".":t()<.25?"s":t()<.4?"m":".")),starter:`while (!hero.isAtGoal()) {
  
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
}`},goal:"A new twisting hall every run. Find the way out.",maps:n=>yn(61)(n).map(e=>ku(e,16+(e()*10|0),10).rows),starter:`while (!hero.isAtGoal()) {
  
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
hero.say(steps);`},goal:"Walk to the portal, counting steps. Then say the total.",rules:{stay:!0},maps:n=>yn(67)(n).map(e=>Ii(e,2+(e()*9|0),()=>".")),starter:`let steps = 0;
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
}`},goal:"Write smartStep() and loop it over a random road.",maps:n=>yn(71)(n).map(e=>Ii(e,12,(t,i,s)=>{let r=t();return i===0||i===11||s[i-1]==="x"?".":r<.2?"s":r<.3?"m":r<.5?"x":"."})),starter:`function smartStep() {
  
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

if (danger()) { ... }`},goal:"Write danger() that returns true for monsters OR spikes, and use it.",maps:n=>yn(73)(n).map(e=>Ii(e,12,(t,i,s)=>{let r=t();return i===0||i===11||s[i-1]==="x"?".":r<.25?"s":r<.5?"x":"."})),starter:`function danger() {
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
hero.move();`,par:9,needs:[["IfStatement","Use if to read each turn."]],hints:["After 2 moves, check t.",'if (t === "R") hero.turnRight(); else hero.turnLeft();',"After the loop, 2 more steps reach the portal."],chips:ot("if","else",'t === "R"',"right","left","move")}]},{id:"p7",title:"Final Trials",blurb:"Everything together",theme:"dungeon",lessons:[{id:"p7.1",title:"Gem Maze",boss:!0,concept:{title:"Trial",text:"A new maze every run, with gems on the way. Gems count as clear floor. Reuse your maze rule!",example:""},goal:"Collect every gem in a random twisting maze.",rules:{allGems:!0},maps:n=>yn(79)(n).map(e=>tm(ku(e,20+(e()*8|0),11),e,{gems:4})),starter:"",solution:`while (!hero.isAtGoal()) {
  if (hero.isPathClear()) {
    hero.move();
  } else {
    hero.turnLeft();
    if (!hero.isPathClear()) {
      hero.turnRight();
      hero.turnRight();
    }
  }
}`,par:9,hints:["The maze rule from Maze Runner still works.","Gems are on the path, so walking the whole path collects them.","while not at goal: move if clear, else turn left (and turn around if still blocked)."],chips:ot("while","if","else","not","goal","clear","move","left","right")},{id:"p7.2",title:"Monster Maze",boss:!0,concept:{title:"Final trial",text:`The last trial: a random maze with monsters, spikes and gems. Think about the order of your questions: a monster or spikes make "path clear" false, but you shouldn't turn away from them!`,example:""},goal:"Beat the maze: monsters, spikes, gems. Every run is different.",rules:{allGems:!0},maps:n=>yn(83)(n).map(e=>tm(ku(e,24+(e()*6|0),11),e,{gems:3,slimes:2,imps:1,spikes:2})),starter:"",solution:`function blocked() {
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
}`,par:16,hints:["Check monsters first, then spikes, then clear path.","After turning left, the way is open if there is floor, a monster or spikes.","A helper function blocked() that returns true only for walls keeps it readable."],chips:ot("while","if","elseif","else","not","goal","clear","enemy","spikes","attack","jump","move","left","right","&&")}]}];(function(){let n=Cs[5].lessons[3],e=["R","L","L","R","R"],t=[[0,-1],[1,0],[0,1],[-1,0]];t[2]=[0,1];let i=0,s=0,r=1,a=[[0,0]];for(let d of e){for(let f=0;f<2;f++)i+=t[r][0],s+=t[r][1],a.push([i,s]);r=(r+(d==="R"?1:3))%4}for(let d=0;d<2;d++)i+=t[r][0],s+=t[r][1],a.push([i,s]);let o=Math.min(...a.map(d=>d[0])),c=Math.min(...a.map(d=>d[1])),l=Math.max(...a.map(d=>d[0])),u=Math.max(...a.map(d=>d[1])),h=Array.from({length:u-c+1},()=>Array(l-o+1).fill("#"));a.forEach(([d,f],g)=>{h[f-c][d-o]=g===0?">":g===a.length-1?"F":"."}),n.map=Rt(h.map(d=>d.join("")))})();(function(){let n=Cs[5].lessons[2],e=[3,2,4,1],t=[[0,-1],[1,0],[0,1],[-1,0]],i=1,s=0,r=1,a=[[i,s]],o=[];for(let f of e){for(let g=0;g<f;g++)i+=t[r][0],s+=t[r][1],a.push([i,s]);o.push([i,s]),r=(r+1)%4}let c=1+Math.max(...a.map(f=>f[0])),l=1+Math.max(...a.map(f=>f[1])),u=Array.from({length:l},()=>Array(c).fill("#"));a.forEach(([f,g],b)=>{u[g][f]=b===0?">":"."}),o.slice(0,3).forEach(([f,g])=>{u[g][f]="g"});let[h,d]=o[3];u[d][h]="F",n.map=Rt(u.map(f=>f.join("")))})();var R={out:(n,e)=>({kind:"out",lines:n,label:e||"Prints "+n.map(t=>JSON.stringify(t)).join(", ")}),v:(n,e,t)=>({kind:"var",name:n,value:e,label:t||`${n} is ${JSON.stringify(e)}`}),f:(n,e,t,i)=>({kind:"fn",name:n,args:e,value:t,label:i||`${n}(${e.map(s=>JSON.stringify(s)).join(", ")}) gives ${JSON.stringify(t)}`}),has:(n,e)=>({kind:"has",name:n,label:e||`${n} exists`})},De=(n,e,t)=>({title:n,text:e,example:t}),_a=[{id:"b1",title:"Values & Variables",blurb:"console.log, numbers, text",lessons:[{id:"b1.1",title:"Hello, Console",concept:De("console.log",'<code>console.log()</code> prints a value to the console (the panel under your code). Text goes in quotes: <code>"like this"</code>. Text values are called <b>strings</b>.',`console.log("Hello!");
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
}`,tests:[R.f("safeParse",['{"hp":5}'],{hp:5}),R.f("safeParse",["[1,2]"],[1,2]),R.f("safeParse",["nope"],null)],hints:["try { return JSON.parse(text); }","catch (e) { return null; }",""]}]}],nm=n=>JSON.stringify(n,(e,t)=>typeof t=="number"?Math.round(t*1e9)/1e9:t&&typeof t=="object"&&!Array.isArray(t)?Object.keys(t).sort().reduce((i,s)=>(i[s]=t[s],i),{}):t),Iu=(n,e)=>nm(n)===nm(e);function im(n,e){let t=[],i=(...d)=>t.push(d.length===1?d[0]:d.map(f=>typeof f=="string"?f:JSON.stringify(f)).join(" ")),r=`
;return {${[...new Set(n.tests.map(d=>d.name).filter(Boolean).concat(n.tests.some(d=>d.kind==="custom")?(n.solution.match(/(?:const|let|class|function)\s+(\w+)/g)||[]).map(d=>d.split(/\s+/)[1]):[]))].map(d=>`${JSON.stringify(d)}: (typeof ${d} === "undefined" ? undefined : ${d})`).join(",")}};`,a=ns(e+r,["console","print"]);if(a.error)return{error:a.error,out:t,results:[]};let o=Cr(a.ast);if(o)return{error:o,out:t,results:[]};let c;try{c=a.run([{log:i,info:i,warn:i,error:i},i])||{}}catch(d){return{error:d instanceof lt?d:new lt(ii(d),a.G.l),out:t,results:[]}}let l=[],u={vars:c,out:t};for(let d of n.tests){let f=!1,g;try{if(d.kind==="out")g=t.slice(),f=Iu(t.map(String),d.lines.map(String)),g=t.length?t.join(" | "):"nothing printed";else if(d.kind==="var")g=c[d.name],f=Iu(g,d.value),g=g===void 0?`${d.name} is missing`:JSON.stringify(g);else if(d.kind==="fn"){let b=c[d.name];if(typeof b!="function")g=`there is no function ${d.name}`;else{let m=JSON.parse(JSON.stringify(d.args)),p=Ts(a.G,b,m);f=Iu(p,d.value),g=p===void 0?"undefined (did you return?)":JSON.stringify(p)}}else d.kind==="custom"&&([f,g]=d.run(u))}catch(b){f=!1,g=b instanceof lt?b.message:ii(b)}l.push({ok:f,label:d.label,got:g})}let h=null;if(l.every(d=>d.ok)&&n.needs){let d=Tr(a.ast);for(let[f,g]of n.needs)if(!(Array.isArray(f)?f.some(b=>d.used.has(b)):d.used.has(f))){h=g;break}}return{results:l,out:t,ok:l.every(d=>d.ok)&&!h,soft:h}}var wa=class{constructor(){this.things=[],this.frameFns=[],this.tapFns=[],this.time=0,this.out=[],this.skyName=null,this.G=null,this.error=null}api(){let e=this,t=(s,r=0,a=0)=>{if(typeof s!="string"||!jo.includes(s))throw new lt(`I don't know how to spawn ${JSON.stringify(s)}. Try one of: ${jo.slice(0,14).join(", ")}...`,e.G&&e.G.l);if(typeof r!="number"||typeof a!="number"||!isFinite(r)||!isFinite(a))throw new lt('spawn needs numbers for x and z, like spawn("tree", 2, -3)',e.G&&e.G.l);if(e.things.length>=400)throw new lt("That's a lot of things! The world holds up to 400.",e.G&&e.G.l);let o={kind:s,x:r,y:0,z:a,turn:0,size:1,anim:"idle",speech:null,gone:!1,id:e.things.length,play(c){return o.anim=String(c),o},say(c){return o.speech=String(c).slice(0,40),o.speechT=2.5,o},remove(){o.gone=!0},forward(c){let l=o.turn*Math.PI/180;return o.x+=Math.sin(l)*c,o.z+=Math.cos(l)*c,o},distanceTo(c){return Math.hypot(c.x-o.x,c.z-o.z)},turnToward(c){return o.turn=Math.atan2(c.x-o.x,c.z-o.z)*180/Math.PI,o}};return e.things.push(o),o},i=(...s)=>e.out.push(s.map(r=>typeof r=="string"?r:typeof r=="number"?+r.toFixed(3):JSON.stringify(r)).join(" "));return{spawn:t,onFrame:s=>{if(typeof s!="function")throw new lt("onFrame needs a function, like onFrame((dt, time) => { ... })",e.G&&e.G.l);e.frameFns.push(s)},onTap:s=>{if(typeof s!="function")throw new lt("onTap needs a function, like onTap((x, z) => { ... })",e.G&&e.G.l);e.tapFns.push(s)},random:(s=0,r=1)=>s+Math.random()*(r-s),sky:s=>{e.skyName=String(s)},console:{log:i,info:i,warn:i,error:i},print:i,get things(){return e.things.filter(s=>!s.gone)}}}run(e){let t=this.api(),s=ns(e,["spawn","onFrame","onTap","random","sky","console","print"]);if(s.error)return this.error=s.error,this;let r=Cr(s.ast);if(r)return this.error=r,this;this.G=s.G,this.ast=s.ast;try{s.run([t.spawn,t.onFrame,t.onTap,t.random,t.sky,t.console,t.print])}catch(a){this.error=a instanceof lt?a:new lt(ii(a),s.G.l)}return this}step(e){if(!this.error){this.time+=e;for(let t of this.things)t.speechT>0&&(t.speechT-=e);for(let t of this.frameFns)try{Ts(this.G,t,[e,this.time])}catch(i){this.error=i instanceof lt?i:new lt(ii(i),this.G.l);return}}}tap(e,t){if(!this.error)for(let i of this.tapFns)try{Ts(this.G,i,[e,t])}catch(s){this.error=s instanceof lt?s:new lt(ii(s),this.G.l);return}}live(){return this.things.filter(e=>!e.gone)}of(e){return this.live().filter(t=>t.kind===e)}},_n=(n,e,t=.35)=>Math.abs(n-e)<=t,wn=(n,e,t)=>({title:n,text:e,example:t}),cw=(n,e)=>{let t=[];for(let i=1;i<=Math.round(e*60)&&(n.step(1/60),i%15===0&&t.push(n.live().map(s=>({kind:s.kind,x:s.x,y:s.y,z:s.z,turn:s.turn,anim:s.anim}))),!n.error);i++);return t},hc=[{id:"m1",title:"World Builder",blurb:"spawn, loops, positions",lessons:[{id:"m1.1",title:"Let There Be Trees",concept:wn("spawn","<code>spawn(kind, x, z)</code> puts a model into the world and gives it back. <b>x</b> moves it left/right, <b>z</b> moves it toward/away from you. The middle of the world is 0, 0.<br><br>Tap the ground to see the x and z of any spot.",`spawn("tree", 0, 0);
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
});`,taps:[[1,2],[-3,0],[4,-4]],tests:[["A pine at each tap",n=>[[1,2],[-3,0],[4,-4]].every(([e,t])=>n.of("pine").some(i=>_n(i.x,e)&&_n(i.z,t)))]],hints:['spawn a "pine" inside the function.',"Use the x and z it gives you.",'spawn("pine", x, z);']},{id:"m2.7",title:"Playground",free:!0,concept:wn("Free play",'No rules here: build anything! Try <code>sky("night")</code>, <code>sky("sunset")</code>, <code>sky("snow")</code> or <code>sky("desert")</code>. Things you can spawn: '+jo.join(", ")+". Animations to try with play(): walk, run, attack, jump, dance, cheer, die.",`sky("sunset");
for (let i = 0; i < 20; i++) {
  const d = spawn("deer", random(-8, 8), random(-8, 8));
  d.play("run");
}`),goal:"Build anything you like. Run it to finish.",starter:`sky("sunset");
`,solution:`sky("night");
spawn("campfire", 0, 0);`,tests:[],hints:["Try a loop of random monsters.","Use onFrame to animate them.","Use onTap to add things where you tap."]}]}];for(let n of hc)for(let e of n.lessons)e.kind="magic";function sm(n,e){let t=new wa().run(e);if(t.error)return{error:t.error,world:t,results:[]};let i=[];if(n.simSecs&&(i=cw(t,n.simSecs)),n.taps)for(let[a,o]of n.taps)t.tap(a,o);if(t.error)return{error:t.error,world:t,results:[]};let s=n.tests.map(([a,o])=>{let c=!1;try{c=!!o(t,i)}catch{c=!1}return{ok:c,label:a}}),r=null;if(s.every(a=>a.ok)&&n.needs){let a=Tr(t.ast);for(let[o,c]of n.needs)if(!(Array.isArray(o)?o.some(l=>a.used.has(l)):a.used.has(o))){r=c;break}}return{world:t,results:s,ok:s.every(a=>a.ok)&&!r,soft:r,out:t.out}}var ve=(n,e,t,i,s)=>({q:n,code:e,opts:t,a:i,why:s}),is=[{id:"d1",title:"Slime of Syntax",foe:"slime",topic:"Values & variables",after:"b1",qs:[ve("What does this print?",`let x = 5;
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
const b = a.map(n => n * 2);`,["Yes","No, it makes a new one","Only the first item","It empties a"],1,"map returns a new array."),ve("What is the value?",'["ab", "c"].map(s => s.length)',["[2, 1]","3",'["ab", "c"]',"[1, 1]"],0,"Length of each string."),ve("What is the value?","[1, 2, 3, 4].filter(n => n % 2 === 0).map(n => n * n)",["[4, 16]","[1, 9]","[2, 4]","20"],0,"Keep 2 and 4, then square them.")]}],rm={id:"d9",title:"The Code Yeti",foe:"yeti",topic:"Everything",boss:!0,hp:9,after:"d8"};rm.qs=is.flatMap(n=>n.qs);is.push(rm);var Qe=(n,e,t="")=>({title:n,text:e,example:t}),am=(n,e)=>({kind:"custom",label:n,run:e}),Rr=[{id:"g1",title:"Slime Smack",engine:"smack",icon:"slime",genre:"whack-a-mole",blurb:"Tap slimes as they pop out of holes before time runs out.",steps:[{title:"Pick a hole",concept:Qe("Random whole numbers","<code>Math.random()</code> gives a number from 0 up to (not including) 1. Multiply and round down with <code>Math.floor</code> to get a whole number.","Math.floor(Math.random() * 6); // 0 to 5"),goal:"pickHole(count) returns a random whole number from 0 to count - 1.",code:`function pickHole(count) {
  return 0;
}
`,solution:`function pickHole(count) {
  return Math.floor(Math.random() * count);
}`,tests:[am("Always a whole number from 0 to 8 for 9 holes",n=>{let e=n.vars.pickHole;if(typeof e!="function")return[!1,"no pickHole"];let t=new Set;for(let i=0;i<400;i++){let s=e(9);if(!Number.isInteger(s)||s<0||s>8)return[!1,"got "+s];t.add(s)}return[t.size===9,"used "+t.size+" of 9 holes"]})],hints:["Math.random() * count gives 0 up to count.","Math.floor rounds down.","return Math.floor(Math.random() * count);"]},{title:"Score points",concept:Qe("Scoring","Golden slimes are rare and worth more."),goal:"addScore(score, slime) returns the new score: +5 if slime.gold is true, otherwise +1.",code:`function addScore(score, slime) {
  return score;
}
`,solution:`function addScore(score, slime) {
  if (slime.gold) return score + 5;
  return score + 1;
}`,tests:[R.f("addScore",[0,{gold:!1}],1),R.f("addScore",[10,{gold:!0}],15),R.f("addScore",[3,{gold:!1}],4)],hints:["Check slime.gold with if.","Return score + 5 or score + 1.",""]},{title:"Countdown clock",concept:Qe("Time left","Games measure time in seconds. Time left = length - time passed, but never below 0. <code>Math.max(a, b)</code> gives the bigger of two numbers.","Math.max(0, -3); // 0"),goal:"timeLeft(start, now, length) returns seconds left, never less than 0.",code:`function timeLeft(start, now, length) {
  return length;
}
`,solution:`function timeLeft(start, now, length) {
  return Math.max(0, length - (now - start));
}`,tests:[R.f("timeLeft",[0,10,30],20),R.f("timeLeft",[5,5,30],30),R.f("timeLeft",[0,45,30],0)],hints:["Time passed is now - start.","length minus time passed.","Wrap it in Math.max(0, ...)."]},{title:"Speed up",concept:Qe("Difficulty","Good games get harder as you get better. Here slimes pop faster as your score climbs, down to a limit."),goal:"popDelay(score) returns 1.2 - score \xD7 0.02, but never less than 0.4.",code:`function popDelay(score) {
  return 1.2;
}
`,solution:`function popDelay(score) {
  return Math.max(0.4, 1.2 - score * 0.02);
}`,tests:[R.f("popDelay",[0],1.2),R.f("popDelay",[10],1),R.f("popDelay",[100],.4)],hints:["1.2 - score * 0.02","Use Math.max(0.4, ...) as the floor.",""]},{title:"High score",concept:Qe("Remembering the best","Keep the best score so players have something to beat."),goal:"best(score, record) returns whichever is higher.",code:`function best(score, record) {
  return record;
}
`,solution:`function best(score, record) {
  return Math.max(score, record);
}`,tests:[R.f("best",[10,5],10),R.f("best",[3,8],8),R.f("best",[7,7],7)],hints:["Math.max does it.","",""]}]},{id:"g2",title:"Royal Parade",engine:"parade",icon:"king",genre:"snake",blurb:"Lead the king around the field. Every crystal recruits a villager to your parade. Don't crash!",steps:[{title:"Move the head",concept:Qe("Grid positions","The field is a grid. A position is an object <code>{ x, y }</code>. Up is y - 1, down is y + 1, left is x - 1, right is x + 1."),goal:'nextHead(head, dir) returns a NEW position one step in dir ("up", "down", "left" or "right").',code:`function nextHead(head, dir) {
  return { x: head.x, y: head.y };
}
`,solution:`function nextHead(head, dir) {
  if (dir === "up") return { x: head.x, y: head.y - 1 };
  if (dir === "down") return { x: head.x, y: head.y + 1 };
  if (dir === "left") return { x: head.x - 1, y: head.y };
  return { x: head.x + 1, y: head.y };
}`,tests:[R.f("nextHead",[{x:5,y:5},"up"],{x:5,y:4}),R.f("nextHead",[{x:5,y:5},"down"],{x:5,y:6}),R.f("nextHead",[{x:5,y:5},"left"],{x:4,y:5}),R.f("nextHead",[{x:5,y:5},"right"],{x:6,y:5})],hints:["One if per direction.",'if (dir === "up") return { x: head.x, y: head.y - 1 };',""]},{title:"March the parade",concept:Qe("Moving a list","The parade is an array of positions, head first. Each step, the new head goes on the front and the tail drops off, unless we just grew. <code>[a, ...list]</code> makes a new array with a in front.",`const b = [p, ...body];
b.pop(); // drop the last`),goal:"march(body, head, grow) returns a new array: head in front of body, dropping the last item unless grow is true.",code:`function march(body, head, grow) {
  return body;
}
`,solution:`function march(body, head, grow) {
  const next = [head, ...body];
  if (!grow) next.pop();
  return next;
}`,tests:[R.f("march",[[{x:2,y:0},{x:1,y:0}],{x:3,y:0},!1],[{x:3,y:0},{x:2,y:0}]),R.f("march",[[{x:2,y:0},{x:1,y:0}],{x:3,y:0},!0],[{x:3,y:0},{x:2,y:0},{x:1,y:0}])],hints:["const next = [head, ...body];","if (!grow) next.pop();","return next;"]},{title:"Walls hurt",concept:Qe("Out of bounds","The field goes from 0 to size - 1 on both x and y. Anything else is outside."),goal:"hitsWall(pos, size) returns true if pos is outside the field.",code:`function hitsWall(pos, size) {
  return false;
}
`,solution:`function hitsWall(pos, size) {
  return pos.x < 0 || pos.y < 0 || pos.x >= size || pos.y >= size;
}`,tests:[R.f("hitsWall",[{x:0,y:0},12],!1),R.f("hitsWall",[{x:-1,y:4},12],!0),R.f("hitsWall",[{x:4,y:12},12],!0),R.f("hitsWall",[{x:11,y:11},12],!1)],hints:["Four ways out: x < 0, y < 0, x >= size, y >= size.","Join them with ||",""]},{title:"Don't trip",concept:Qe("Checking a list","<code>list.some(fn)</code> is true if fn is true for any item.","body.some(p => p.x === 3)"),goal:"hitsSelf(pos, body) returns true if pos is on any part of the body.",code:`function hitsSelf(pos, body) {
  return false;
}
`,solution:`function hitsSelf(pos, body) {
  return body.some(p => p.x === pos.x && p.y === pos.y);
}`,tests:[R.f("hitsSelf",[{x:1,y:1},[{x:0,y:0},{x:1,y:1}]],!0),R.f("hitsSelf",[{x:2,y:1},[{x:0,y:0},{x:1,y:1}]],!1),R.f("hitsSelf",[{x:0,y:0},[]],!1)],hints:["Use body.some(...)","Match both x and y.",""]},{title:"No U-turns",concept:Qe("Opposites","The king can't turn straight back into the parade. Up and down are opposites, so are left and right."),goal:"canTurn(dir, next) returns false if next is the opposite of dir, true otherwise.",code:`function canTurn(dir, next) {
  return true;
}
`,solution:`function canTurn(dir, next) {
  const opposite = { up: "down", down: "up", left: "right", right: "left" };
  return opposite[dir] !== next;
}`,tests:[R.f("canTurn",["up","down"],!1),R.f("canTurn",["up","left"],!0),R.f("canTurn",["left","right"],!1),R.f("canTurn",["right","right"],!0)],hints:["A lookup object of opposites helps.","return opposite[dir] !== next;",""]},{title:"Faster and faster",concept:Qe("Tempo","A longer parade marches faster."),goal:"stepTime(length) returns 0.28 - length \xD7 0.01 seconds, but not below 0.09.",code:`function stepTime(length) {
  return 0.28;
}
`,solution:`function stepTime(length) {
  return Math.max(0.09, 0.28 - length * 0.01);
}`,tests:[R.f("stepTime",[0],.28),R.f("stepTime",[10],.18),R.f("stepTime",[40],.09)],hints:["Math.max(0.09, ...)","",""]}]},{id:"g3",title:"Rock Smash",engine:"smash",icon:"meteor",genre:"brick breaker",blurb:"Bounce a blazing meteor off your log paddle to smash every crystal rock.",steps:[{title:"Keep the paddle in",concept:Qe("Clamping","Clamping keeps a value between a min and a max.","Math.min(max, Math.max(min, v))"),goal:"clamp(v, min, max) returns v, but no lower than min and no higher than max.",code:`function clamp(v, min, max) {
  return v;
}
`,solution:`function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}`,tests:[R.f("clamp",[5,0,10],5),R.f("clamp",[-3,0,10],0),R.f("clamp",[12,0,10],10)],hints:["Math.max(min, v) handles the low side.","Then Math.min(max, ...) the high side.",""]},{title:"Move the meteor",concept:Qe("Velocity","Velocity is speed with a direction: vx (sideways) and vz (forward/back). Each frame, position += velocity \xD7 dt."),goal:"moveBall(ball, dt) changes ball.x by vx \xD7 dt and ball.z by vz \xD7 dt, and returns the ball.",code:`function moveBall(ball, dt) {
  return ball;
}
`,solution:`function moveBall(ball, dt) {
  ball.x += ball.vx * dt;
  ball.z += ball.vz * dt;
  return ball;
}`,tests:[R.f("moveBall",[{x:0,z:0,vx:2,vz:-4},.5],{x:1,z:-2,vx:2,vz:-4}),R.f("moveBall",[{x:1,z:1,vx:0,vz:10},.1],{x:1,z:2,vx:0,vz:10})],hints:["ball.x += ball.vx * dt;","Same for z with vz.","return ball;"]},{title:"Bounce off walls",concept:Qe("Reflecting","To bounce, flip the velocity: vx = -vx. Also push the ball back inside so it can't get stuck."),goal:"bounceWalls(ball, halfW, top): if |x| > halfW flip vx and set x back to \xB1halfW; if z < top flip vz and set z = top. Return ball.",code:`function bounceWalls(ball, halfW, top) {
  return ball;
}
`,solution:`function bounceWalls(ball, halfW, top) {
  if (ball.x > halfW) { ball.x = halfW; ball.vx = -Math.abs(ball.vx); }
  if (ball.x < -halfW) { ball.x = -halfW; ball.vx = Math.abs(ball.vx); }
  if (ball.z < top) { ball.z = top; ball.vz = Math.abs(ball.vz); }
  return ball;
}`,tests:[R.f("bounceWalls",[{x:6,z:0,vx:3,vz:1},5,-8],{x:5,z:0,vx:-3,vz:1}),R.f("bounceWalls",[{x:-6,z:0,vx:-3,vz:1},5,-8],{x:-5,z:0,vx:3,vz:1}),R.f("bounceWalls",[{x:0,z:-9,vx:1,vz:-4},5,-8],{x:0,z:-8,vx:1,vz:4}),R.f("bounceWalls",[{x:0,z:0,vx:1,vz:1},5,-8],{x:0,z:0,vx:1,vz:1})],hints:["Right wall: x > halfW. Left wall: x < -halfW.","Math.abs makes a number positive; -Math.abs negative.","Top: if (ball.z < top) { ball.z = top; ball.vz = Math.abs(ball.vz); }"]},{title:"Hit a rock?",concept:Qe("Collision boxes","A rock is a box: centre x, z with half-width hw and half-depth hd. The meteor (radius r) touches it when it is close on BOTH axes."),goal:"hits(ball, box) returns true when |ball.x - box.x| < box.hw + ball.r AND |ball.z - box.z| < box.hd + ball.r.",code:`function hits(ball, box) {
  return false;
}
`,solution:`function hits(ball, box) {
  return Math.abs(ball.x - box.x) < box.hw + ball.r && Math.abs(ball.z - box.z) < box.hd + ball.r;
}`,tests:[R.f("hits",[{x:0,z:0,r:.3},{x:.5,z:0,hw:.5,hd:.3}],!0),R.f("hits",[{x:3,z:0,r:.3},{x:0,z:0,hw:.5,hd:.3}],!1),R.f("hits",[{x:0,z:2,r:.3},{x:0,z:0,hw:.5,hd:.3}],!1)],hints:["Math.abs gives the distance on one axis.","Both axes must be close: use &&.",""]},{title:"Aim with the paddle",concept:Qe("Angles","Where the meteor lands on the paddle sets its angle: the edges send it sideways. That gives the player control!"),goal:"paddleBounce(ball, paddleX): set vz to -Math.abs(vz) (back up) and vx to (ball.x - paddleX) \xD7 6. Return ball.",code:`function paddleBounce(ball, paddleX) {
  return ball;
}
`,solution:`function paddleBounce(ball, paddleX) {
  ball.vz = -Math.abs(ball.vz);
  ball.vx = (ball.x - paddleX) * 6;
  return ball;
}`,tests:[R.f("paddleBounce",[{x:1,z:7,vx:0,vz:8},0],{x:1,z:7,vx:6,vz:-8}),R.f("paddleBounce",[{x:-.5,z:7,vx:2,vz:8},0],{x:-.5,z:7,vx:-3,vz:-8})],hints:["ball.vz = -Math.abs(ball.vz);","ball.vx = (ball.x - paddleX) * 6;",""]},{title:"Level cleared",concept:Qe("Checking every item","<code>list.every(fn)</code> is true only if fn is true for every item."),goal:"cleared(rocks) returns true when every rock has hp 0 or less.",code:`function cleared(rocks) {
  return false;
}
`,solution:`function cleared(rocks) {
  return rocks.every(r => r.hp <= 0);
}`,tests:[R.f("cleared",[[{hp:0},{hp:0}]],!0),R.f("cleared",[[{hp:0},{hp:2}]],!1),R.f("cleared",[[]],!0)],hints:["rocks.every(...)","r => r.hp <= 0",""]}]},{id:"g4",title:"Stag Dash",engine:"dash",icon:"stag",genre:"lane runner",blurb:"Gallop down three lanes, dodge stumps and boulders, leap and grab coins.",steps:[{title:"Lane positions",concept:Qe("Mapping numbers","Lanes 0, 1, 2 sit at x = -2, 0, 2."),goal:"laneX(lane) returns the x position of a lane: (lane - 1) \xD7 2.",code:`function laneX(lane) {
  return 0;
}
`,solution:`function laneX(lane) {
  return (lane - 1) * 2;
}`,tests:[R.f("laneX",[0],-2),R.f("laneX",[1],0),R.f("laneX",[2],2)],hints:["(lane - 1) * 2","",""]},{title:"Switch lanes",concept:Qe("Staying in range","Swipes move one lane left (-1) or right (+1), but never off the road."),goal:"changeLane(lane, dir) returns lane + dir, kept between 0 and 2.",code:`function changeLane(lane, dir) {
  return lane;
}
`,solution:`function changeLane(lane, dir) {
  return Math.min(2, Math.max(0, lane + dir));
}`,tests:[R.f("changeLane",[1,-1],0),R.f("changeLane",[0,-1],0),R.f("changeLane",[2,1],2),R.f("changeLane",[1,1],2)],hints:["lane + dir, then clamp.","Math.min(2, Math.max(0, ...))",""]},{title:"Gravity",concept:Qe("Jump physics","Gravity pulls velocity down every frame: vy -= 25 \xD7 dt. Then height changes: y += vy \xD7 dt. Landing: if y goes below 0, set y and vy to 0."),goal:"fall(s, dt) updates s.vy and s.y as above, lands on 0, and returns s.",code:`function fall(s, dt) {
  return s;
}
`,solution:`function fall(s, dt) {
  s.vy -= 25 * dt;
  s.y += s.vy * dt;
  if (s.y < 0) { s.y = 0; s.vy = 0; }
  return s;
}`,tests:[R.f("fall",[{y:0,vy:10},.1],{y:.75,vy:7.5}),R.f("fall",[{y:.1,vy:-5},.1],{y:0,vy:0}),R.f("fall",[{y:0,vy:0},.1],{y:0,vy:0})],hints:["s.vy -= 25 * dt; first.","Then s.y += s.vy * dt;","if (s.y < 0) { s.y = 0; s.vy = 0; }"]},{title:"Crash check",concept:Qe("Collisions","The stag hits an obstacle when it's in the same lane, close in z, and not jumping high enough."),goal:"crashes(stag, ob) returns true when stag.lane === ob.lane AND |stag.z - ob.z| < 0.8 AND stag.y < ob.h.",code:`function crashes(stag, ob) {
  return false;
}
`,solution:`function crashes(stag, ob) {
  return stag.lane === ob.lane && Math.abs(stag.z - ob.z) < 0.8 && stag.y < ob.h;
}`,tests:[R.f("crashes",[{lane:1,z:0,y:0},{lane:1,z:.3,h:.8}],!0),R.f("crashes",[{lane:1,z:0,y:0},{lane:2,z:0,h:.8}],!1),R.f("crashes",[{lane:1,z:0,y:1},{lane:1,z:0,h:.8}],!1),R.f("crashes",[{lane:0,z:0,y:0},{lane:0,z:3,h:.8}],!1)],hints:["Three conditions joined with &&.","Math.abs(stag.z - ob.z) < 0.8",""]},{title:"Speed ramp",concept:Qe("Ramping up","Endless runners get faster over time, up to a top speed."),goal:"runSpeed(t) returns 9 + t \xD7 0.25, but not more than 22.",code:`function runSpeed(t) {
  return 9;
}
`,solution:`function runSpeed(t) {
  return Math.min(22, 9 + t * 0.25);
}`,tests:[R.f("runSpeed",[0],9),R.f("runSpeed",[20],14),R.f("runSpeed",[200],22)],hints:["Math.min(22, ...)","",""]},{title:"Score",concept:Qe("Rounding","<code>Math.floor</code> drops the decimals."),goal:"score(distance, coins) returns Math.floor(distance) + coins \xD7 10.",code:`function score(distance, coins) {
  return 0;
}
`,solution:`function score(distance, coins) {
  return Math.floor(distance) + coins * 10;
}`,tests:[R.f("score",[12.7,0],12),R.f("score",[100.2,3],130)],hints:["Math.floor(distance)","plus coins * 10",""]}]},{id:"g5",title:"Graveyard Shift",engine:"shift",icon:"zombie",genre:"zombie wave survival",blurb:"An original top-down zombie shooter: survive 10 waves, level up, pick upgrades, beat the boss. Built in 5 sections.",steps:[{section:"Section 1: Movement",title:"Face the target",concept:Qe("Angles with atan2","<code>Math.atan2(dx, dz)</code> gives the angle that points from one spot to another. Games use it to aim and to turn characters.","Math.atan2(1, 0); // 1.57 (a quarter turn)"),goal:"angleTo(from, to) returns Math.atan2(to.x - from.x, to.z - from.z).",code:`function angleTo(from, to) {
  return 0;
}
`,solution:`function angleTo(from, to) {
  return Math.atan2(to.x - from.x, to.z - from.z);
}`,tests:[R.f("angleTo",[{x:0,z:0},{x:0,z:5}],0),R.f("angleTo",[{x:0,z:0},{x:3,z:0}],Math.atan2(3,0)),R.f("angleTo",[{x:1,z:1},{x:1,z:-2}],Math.atan2(0,-3))],hints:["dx is to.x - from.x","dz is to.z - from.z","return Math.atan2(dx, dz);"]},{section:"Section 1: Movement",title:"Shamble toward you",concept:Qe("Chasing","To move toward a target at a speed: find the gap (dx, dz), its length d, then step (dx / d) \xD7 speed \xD7 dt. Dividing by d makes the step the same size in every direction."),goal:"stepToward(pos, target, speed, dt) returns a NEW {x, z} moved toward target. If already there (d is 0), return pos as it is.",code:`function stepToward(pos, target, speed, dt) {
  return { x: pos.x, z: pos.z };
}
`,solution:`function stepToward(pos, target, speed, dt) {
  const dx = target.x - pos.x, dz = target.z - pos.z;
  const d = Math.hypot(dx, dz);
  if (d === 0) return { x: pos.x, z: pos.z };
  return { x: pos.x + dx / d * speed * dt, z: pos.z + dz / d * speed * dt };
}`,tests:[R.f("stepToward",[{x:0,z:0},{x:10,z:0},2,1],{x:2,z:0}),R.f("stepToward",[{x:0,z:0},{x:0,z:-4},1,.5],{x:0,z:-.5}),R.f("stepToward",[{x:3,z:3},{x:3,z:3},2,1],{x:3,z:3})],hints:["Math.hypot(dx, dz) is the distance.","If d is 0 return a copy of pos.","x: pos.x + dx / d * speed * dt"]},{section:"Section 2: Combat",title:"In range?",concept:Qe("Distance","Your blaster fires at the nearest zombie within range."),goal:"inRange(a, b, range) returns true if the distance between a and b is at most range.",code:`function inRange(a, b, range) {
  return false;
}
`,solution:`function inRange(a, b, range) {
  return Math.hypot(a.x - b.x, a.z - b.z) <= range;
}`,tests:[R.f("inRange",[{x:0,z:0},{x:3,z:4},5],!0),R.f("inRange",[{x:0,z:0},{x:3,z:4},4.9],!1),R.f("inRange",[{x:1,z:1},{x:1,z:1},0],!0)],hints:["Math.hypot(a.x - b.x, a.z - b.z)","Compare with <= range",""]},{section:"Section 2: Combat",title:"Nearest zombie",concept:Qe("Finding the closest","Loop through all zombies, keep the closest one so far."),goal:"nearest(pos, zombies) returns the zombie closest to pos, or null if the list is empty.",code:`function nearest(pos, zombies) {
  return null;
}
`,solution:`function nearest(pos, zombies) {
  let best = null, bestD = Infinity;
  for (const z of zombies) {
    const d = Math.hypot(z.x - pos.x, z.z - pos.z);
    if (d < bestD) { bestD = d; best = z; }
  }
  return best;
}`,tests:[R.f("nearest",[{x:0,z:0},[{id:1,x:5,z:0},{id:2,x:1,z:1},{id:3,x:-4,z:0}]],{id:2,x:1,z:1}),R.f("nearest",[{x:0,z:0},[]],null)],hints:["Start with best = null and bestD = Infinity.","Update both when a zombie is closer.",""]},{section:"Section 2: Combat",title:"Damage",concept:Qe("Armor","Big zombies have armor that soaks some damage, but every hit does at least 1."),goal:"damage(power, armor) returns power - armor, but at least 1.",code:`function damage(power, armor) {
  return power;
}
`,solution:`function damage(power, armor) {
  return Math.max(1, power - armor);
}`,tests:[R.f("damage",[10,2],8),R.f("damage",[3,5],1),R.f("damage",[7,0],7)],hints:["Math.max(1, power - armor)","",""]},{section:"Section 3: Waves",title:"Wave size",concept:Qe("Growing waves","Each wave brings more zombies."),goal:"waveSize(wave) returns 4 + wave \xD7 3.",code:`function waveSize(wave) {
  return 4;
}
`,solution:`function waveSize(wave) {
  return 4 + wave * 3;
}`,tests:[R.f("waveSize",[1],7),R.f("waveSize",[5],19)],hints:["4 + wave * 3","",""]},{section:"Section 3: Waves",title:"Spawn ring",concept:Qe("Placing around a circle","Zombies rise from graves in a ring around the yard. Spot i of count: angle = i / count \xD7 2\u03C0, then x = cos \xD7 radius, z = sin \xD7 radius."),goal:"spawnSpot(i, count, radius) returns { x, z } on the ring.",code:`function spawnSpot(i, count, radius) {
  return { x: 0, z: 0 };
}
`,solution:`function spawnSpot(i, count, radius) {
  const a = i / count * Math.PI * 2;
  return { x: Math.cos(a) * radius, z: Math.sin(a) * radius };
}`,tests:[R.f("spawnSpot",[0,4,10],{x:10,z:0}),am("spawnSpot(1, 4, 10) is at the top of the ring",n=>{let e=n.vars.spawnSpot;if(typeof e!="function")return[!1,"missing"];let t=e(1,4,10);return[Math.abs(t.x)<1e-6&&Math.abs(t.z-10)<1e-6,JSON.stringify(t)]})],hints:["const a = i / count * Math.PI * 2;","x: Math.cos(a) * radius","z: Math.sin(a) * radius"]},{section:"Section 3: Waves",title:"Boss waves",concept:Qe("Every Nth","<code>%</code> tells you if a number divides evenly: every 5th wave is a boss wave."),goal:"isBossWave(wave) returns true for waves 5, 10, 15...",code:`function isBossWave(wave) {
  return false;
}
`,solution:`function isBossWave(wave) {
  return wave % 5 === 0;
}`,tests:[R.f("isBossWave",[5],!0),R.f("isBossWave",[10],!0),R.f("isBossWave",[7],!1),R.f("isBossWave",[1],!1)],hints:["wave % 5 === 0","",""]},{section:"Section 4: Level ups",title:"XP curve",concept:Qe("Levelling","Each level needs more XP than the last."),goal:"xpNeeded(level) returns 20 + level \xD7 level \xD7 10.",code:`function xpNeeded(level) {
  return 20;
}
`,solution:`function xpNeeded(level) {
  return 20 + level * level * 10;
}`,tests:[R.f("xpNeeded",[1],30),R.f("xpNeeded",[3],110)],hints:["level * level * 10","plus 20",""]},{section:"Section 4: Level ups",title:"Upgrades",concept:Qe("Changing stats","On level up you pick an upgrade. Return a NEW stats object with one stat improved. <code>{ ...stats }</code> copies an object.","const s = { ...stats, power: stats.power + 1 };"),goal:'upgrade(stats, pick): "power" adds 3 to power, "speed" adds 1 to speed, "rate" multiplies fireDelay by 0.8, "heal" sets hp to maxHp. Return a new object.',code:`function upgrade(stats, pick) {
  return { ...stats };
}
`,solution:`function upgrade(stats, pick) {
  const s = { ...stats };
  if (pick === "power") s.power += 3;
  if (pick === "speed") s.speed += 1;
  if (pick === "rate") s.fireDelay *= 0.8;
  if (pick === "heal") s.hp = s.maxHp;
  return s;
}`,tests:[R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"power"],{power:8,speed:4,fireDelay:.5,hp:3,maxHp:10}),R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"rate"],{power:5,speed:4,fireDelay:.4,hp:3,maxHp:10}),R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"heal"],{power:5,speed:4,fireDelay:.5,hp:10,maxHp:10}),R.f("upgrade",[{power:5,speed:4,fireDelay:.5,hp:3,maxHp:10},"speed"],{power:5,speed:5,fireDelay:.5,hp:3,maxHp:10})],hints:["const s = { ...stats };","One if per pick.","return s;"]},{section:"Section 5: Loot and restart",title:"Loot drops",concept:Qe("Chance","A random roll from 0 to 1 decides drops. Luck makes drops more likely."),goal:"drops(roll, luck) returns true when roll is less than 0.12 + luck.",code:`function drops(roll, luck) {
  return false;
}
`,solution:`function drops(roll, luck) {
  return roll < 0.12 + luck;
}`,tests:[R.f("drops",[.05,0],!0),R.f("drops",[.5,0],!1),R.f("drops",[.2,.1],!0)],hints:["roll < 0.12 + luck","",""]},{section:"Section 5: Loot and restart",title:"New run",concept:Qe("Resetting state","A restart puts everything back to the start. Returning a fresh object makes that easy and bug-free."),goal:"newRun() returns { wave: 1, level: 1, xp: 0, score: 0, hp: 10, maxHp: 10, power: 4, speed: 5, fireDelay: 0.45 }.",code:`function newRun() {
  return {};
}
`,solution:`function newRun() {
  return { wave: 1, level: 1, xp: 0, score: 0, hp: 10, maxHp: 10, power: 4, speed: 5, fireDelay: 0.45 };
}`,tests:[R.f("newRun",[],{wave:1,level:1,xp:0,score:0,hp:10,maxHp:10,power:4,speed:5,fireDelay:.45})],hints:["Return an object with all nine properties.","Order doesn't matter to the game, but the test compares in this order.",""]}]}];for(let n of Rr)n.steps.forEach((e,t)=>{e.id=`${n.id}.${t+1}`,e.fn=(e.code.match(/function (\w+)/)||[])[1]});var Dn=(n,e)=>n+Math.random()*(e-n),Ma=(n,e,t)=>n+(e-n)*t,lw=n=>typeof n=="number"?Math.round(n*10)/10:n,Rs=class{constructor(e){this.ctx=e,this.st=e.stage,this.hud=e.hud,this.fns=e.fns||{},this.G=e.G,this.missing=new Set,this.over=!1,this.dead=!1,this.keys={}}call(e,t,...i){let s=this.fns[e];if(typeof s!="function")return this.missing.add(e),t(...i);try{return Ts(this.G,s,i)}catch(r){throw this.fail(r,e),r}}fail(e,t){if(this.dead)return;this.dead=!0,this.stop();let i=e instanceof lt?e.message:String(e&&e.message||e);this.ctx.onError&&this.ctx.onError(new lt(`In ${t}(): ${i}`,e.line))}bad(e,t){throw this.fail(new lt(t),e),new Error("stop")}begin(e){let t=this.st;t.newScene(e),t.ground.position.y=-.01,t.cam.mode="fixed",t.cam.minD=6,t.cam.maxD=40,this.tickFn=i=>{if(!this.dead)try{this.tick(i)}catch(s){this.dead||this.fail(s,"the game")}},t.updaters.add(this.tickFn),this.onKey=i=>{this.keys[i.key]=i.type==="keydown",i.type==="keydown"&&this.key&&this.key(i.key)},window.addEventListener("keydown",this.onKey),window.addEventListener("keyup",this.onKey)}stop(){this.tickFn&&this.st.updaters.delete(this.tickFn),window.removeEventListener("keydown",this.onKey),window.removeEventListener("keyup",this.onKey),this.st.input=null}swipe(e){let t=null;this.st.input={down:i=>{t=i},move:i=>{if(!t)return;let s=i.x-t.x,r=i.y-t.y;Math.hypot(s,r)>28&&(e(Math.abs(s)>Math.abs(r)?s>0?"right":"left":r>0?"down":"up"),t=null)},up:i=>{t&&this.tap&&this.tap(i),t=null},cancel:()=>{t=null}}}notBuilt(e){let t=[...this.missing].map(i=>e[i]).filter(Boolean);return t.length?`<div class="gnote">Not built yet: ${t.join(", ")}</div>`:""}panel(e){if(this.hud.querySelector(".gpanel")?.remove(),!e)return;let t=document.createElement("div");return t.className="gpanel",t.innerHTML=e,this.hud.appendChild(t),t}bar(e){let t=this.hud.querySelector(".gbar");t||(t=document.createElement("div"),t.className="gbar",this.hud.appendChild(t)),t._h!==e&&(t.innerHTML=e,t._h=e)}gameOver(e,t,i){this.over=!0;let s=this.panel(`<h2>${e}</h2>${t.map(r=>`<p>${r}</p>`).join("")}<button class="btn gold again">Play again</button>`);me("lose",.5),s.querySelector(".again").onclick=()=>{this.panel(""),i()}}},Pu=class extends Rs{start(){this.begin("meadow");let e=this.st;this.holes=[];for(let t=0;t<9;t++){let i=(t%3-1)*2.4,s=(Math.floor(t/3)-1)*2.4;e.add("stonefloor",i,s,{scale:2.1,static:!0}),e.add("trapdoor",i,s,{y:.06,scale:1.3,static:!0}),this.holes.push({x:i,z:s,slime:null})}e.decorate(0,0,6,18,40,["tree","tree2","bush","pine","boulder","bush2"]),e.frameOn(0,.6,8.4,{instant:!0,yaw:0,pitch:1.05}),this.record=this.ctx.save.record||0,this.tap=t=>this.hit(t),this.st.input={down:t=>this.hit(t)},this.reset()}reset(){for(let e of this.holes)e.slime&&(this.st.remove(e.slime.t),e.slime=null);this.score=0,this.t=0,this.next=.8,this.over=!1,this.dead=!1}tick(e){for(let i of this.holes){let s=i.slime;if(!s)continue;s.age+=e;let r=s.age<.2?s.age/.2:s.age>s.life-.25?Math.max(0,(s.life-s.age)/.25):1;s.t.root.position.y=Ma(-.7,.08,r),s.dying&&(s.dt+=e,s.t.root.scale.setScalar(Math.max(.01,1-s.dt*2.5))),(s.age>=s.life||s.dying&&s.dt>.4)&&(this.st.remove(s.t),i.slime=null)}if(this.over)return;this.t+=e;let t=this.call("timeLeft",()=>1/0,0,this.t,30);if((typeof t!="number"||isNaN(t))&&this.bad("timeLeft",`timeLeft should give a number, but gave ${JSON.stringify(t)}`),this.next-=e,this.next<=0){let i=this.call("popDelay",()=>1.2,this.score);(typeof i!="number"||!(i>0))&&this.bad("popDelay",`popDelay should give a number above 0, but gave ${JSON.stringify(i)}`),this.next=Math.max(.2,i);let s=this.call("pickHole",()=>4,9);(!Number.isInteger(s)||s<0||s>8)&&this.bad("pickHole",`pickHole(9) gave ${JSON.stringify(s)}; it must be a whole number from 0 to 8.`);let r=this.holes[s];if(!r.slime){let a=Math.random()<.12,o=this.st.add(a?"blob":"slime",r.x,r.z,{y:-.7,scale:1.6});a&&o.tint(16763955,.6).glow(16755200,.4),o.root.rotation.y=Dn(-.4,.4),r.slime={t:o,age:0,life:Math.max(.7,this.next*1.1+.4),gold:a},me("land",.3)}}if(t<=0){let i=this.call("best",(s,r)=>r,this.score,this.record);typeof i=="number"&&(this.record=i,this.ctx.save.record=i,this.ctx.persist()),this.gameOver("Time's up!",[`Score: <b>${this.score}</b>`,`Best: <b>${this.record}</b>`],()=>this.reset())}this.bar(`<span>\u2B50 ${this.score}</span><span>\u23F1 ${t===1/0?"\u221E":Math.ceil(t)}</span><span>\u{1F3C6} ${this.record}</span>`+this.notBuilt({addScore:"scoring",timeLeft:"the clock",popDelay:"speed-up",best:"high score"}))}hit(e){if(this.over)return;let t=this.holes.filter(o=>o.slime&&!o.slime.dying).map(o=>o.slime.t),i=this.st.pickThing(e.x,e.y,t);if(!i)return;let r=this.holes.find(o=>o.slime&&o.slime.t===i).slime;r.dying=!0,r.dt=0,r.life=r.age+.5,i.play("die",{once:!0}),me(r.gold?"coins":"hit",.7);let a=this.call("addScore",o=>o,this.score,{gold:r.gold});(typeof a!="number"||isNaN(a))&&this.bad("addScore",`addScore should give a number, but gave ${JSON.stringify(a)}`),this.score=a}},tn=12,si=1.1,Lu=class extends Rs{start(){this.begin("meadow");let e=this.st,t=(tn-1)/2*si;for(let i=0;i<tn;i++)for(let s=0;s<tn;s++)e.add("stonefloor",s*si-t,i*si-t,{scale:si,static:!0,rot:(s+i)%2*Math.PI/2});for(let i=-1;i<=tn;i++)for(let[s,r]of[[i,-1],[i,tn],[-1,i],[tn,i]])(i+7)%2===0&&e.add("fence",s*si-t,r*si-t,{scale:1.1,rot:r===-1||r===tn?0:Math.PI/2,static:!0});e.decorate(0,0,tn*.8+2,26,50,["tree","tree3","windmill","bush","pine","barn","tree4"]),e.frameOn(0,.6,tn*si+.6,{instant:!0,yaw:0,pitch:1.15}),this.swipe(i=>this.turn(i)),this.reset()}key(e){let t={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"};t[e]&&this.turn(t[e])}turn(e){if(this.over)return;this.call("canTurn",()=>!0,this.dir,e)&&(this.want=e)}wp(e){let t=(tn-1)/2*si;return{x:e.x*si-t,z:e.y*si-t}}reset(){for(let e of this.models||[])this.st.remove(e);this.foodT&&this.st.remove(this.foodT),this.body=[{x:5,y:6},{x:4,y:6},{x:3,y:6}],this.dir="right",this.want="right",this.models=[],this.prev=this.body.map(e=>({...e})),this.k=1,this.score=0,this.over=!1,this.dead=!1,this.acc=0,this.sync(),this.placeFood()}sync(){for(;this.models.length<this.body.length;){let e=this.st.add(this.models.length===0?"king":"worker",0,0,{scale:this.models.length===0?1.35:1.15});e.play("walk"),this.models.push(e)}for(;this.models.length>this.body.length;)this.st.remove(this.models.pop())}placeFood(){let e=[];for(let i=0;i<tn;i++)for(let s=0;s<tn;s++)this.body.some(r=>r.x===s&&r.y===i)||e.push({x:s,y:i});this.food=e[Math.random()*e.length|0],this.foodT&&this.st.remove(this.foodT);let t=this.wp(this.food);this.foodT=this.st.add("crystal",t.x,t.z,{y:.15}),this.foodT.glow(16763989,.9)}tick(e){let t=performance.now()/1e3;if(this.foodT&&(this.foodT.root.rotation.y+=e*2,this.foodT.root.position.y=.2+Math.sin(t*3)*.08),this.over)return;let i=this.call("stepTime",()=>.28,this.body.length);(typeof i!="number"||!(i>0))&&this.bad("stepTime",`stepTime should give a number above 0, got ${JSON.stringify(i)}`),this.acc+=e,this.k=Math.min(1,this.acc/i);for(let s=0;s<this.models.length;s++){let r=this.wp(this.prev[s]||this.body[s]),a=this.wp(this.body[s]),o=this.models[s].root;if(o.position.x=Ma(r.x,a.x,this.k),o.position.z=Ma(r.z,a.z,this.k),r.x!==a.x||r.z!==a.z){let l=Math.atan2(a.x-r.x,a.z-r.z)-o.rotation.y;l=Math.atan2(Math.sin(l),Math.cos(l)),o.rotation.y+=l*Math.min(1,e*14)}}this.acc>=i&&(this.acc=0,this.step()),this.bar(`<span>\u{1F451} Recruits: ${this.score}</span>`+this.notBuilt({march:"followers",hitsWall:"walls",hitsSelf:"tripping",canTurn:"no U-turns",stepTime:"speed-up"}))}step(){this.dir=this.want;let e=this.body[0],t=this.call("nextHead",a=>({x:a.x,y:a.y}),{...e},this.dir);(!t||typeof t.x!="number"||typeof t.y!="number")&&this.bad("nextHead",`nextHead should give an object like { x: 3, y: 4 }, but gave ${JSON.stringify(t)}`);let i=this.call("hitsWall",a=>!1,t,tn);if(this.fns.hitsWall||(t={x:Math.max(0,Math.min(tn-1,t.x)),y:Math.max(0,Math.min(tn-1,t.y))}),i)return this.crash("The king hit the fence!");if(this.call("hitsSelf",()=>!1,t,this.body.slice(0,-1)))return this.crash("The king tripped over the parade!");let s=t.x===this.food.x&&t.y===this.food.y;this.prev=this.body.map(a=>({...a})),this.prev.unshift({...this.body[0]});let r=this.call("march",(a,o)=>[o],this.body.map(a=>({...a})),t,s);(!Array.isArray(r)||!r.length||r.some(a=>!a||typeof a.x!="number"))&&this.bad("march",`march should give an array of positions, but gave ${JSON.stringify(r).slice(0,80)}`),this.body=r,this.prev=this.prev.slice(0,this.body.length),this.sync(),s&&(this.score++,me("coin",.7),this.placeFood())}crash(e){me("impact",.8),this.models[0].play("die",{once:!0});for(let t of this.models.slice(1))t.play("idle");this.gameOver("Parade over!",[e,`Recruits: <b>${this.score}</b>`],()=>this.reset())}},zt=5,uc=-8,Sa=6.5,om=[[".ooooooo.",".ooooooo.","..ooooo.."],["ccccccccc","o.o.o.o.o","ccccccccc",".ooooooo."],["oc.coc.co","ooooooooo","c.c.c.c.c","ooooooooo","cccc.cccc"]],Nu=class extends Rs{start(){this.begin("dungeon");let e=this.st;for(let t=-9;t<=8;t+=1)e.add("floor",-zt-.9,t,{static:!0}),e.add("floor",zt+.9,t,{static:!0});for(let t=-zt;t<=zt;t++)for(let i=-9;i<=8;i++)e.add("floor",t,i,{static:!0,rot:(t+i&1)*Math.PI/2});for(let t=-9;t<=8;t+=2)e.add("column",-zt-1.1,t,{static:!0,scale:.6}),e.add("column",zt+1.1,t,{static:!0,scale:.6});for(let t=-zt-1;t<=zt+1;t+=2)e.add("column",t,uc-1.2,{static:!0,scale:.6});e.add("torch",-zt-1.1,3,{static:!0}),e.add("torch",zt+1.1,3,{static:!0}),e.frameOn(0,-.8,e.w>e.h?19:14.5,{instant:!0,yaw:0,pitch:e.w>e.h?1.15:1.3}),this.paddle=e.add("log",0,Sa,{y:.25,scale:2.3}),this.ball=e.add("meteor",0,Sa-.6,{y:.35,scale:1.3}),this.ball.glow(16742944,1.2),this.st.input={down:t=>{this.drag(t),!this.launched&&!this.over&&this.launch()},move:t=>this.drag(t),up:()=>{}},this.lives=3,this.level=0,this.score=0,this.newLevel()}drag(e){!e.world||this.over||(this.px=this.call("clamp",t=>t,e.world.x,-zt+1,zt-1))}key(e){e===" "&&!this.launched&&!this.over&&this.launch()}newLevel(){for(let t of this.bricks||[])t.t&&this.st.remove(t.t);this.bricks=[],om[this.level%om.length].forEach((t,i)=>[...t].forEach((s,r)=>{if(s===".")return;let a=(r-(t.length-1)/2)*1.12,o=uc+1.2+i*1,c=this.st.add(s==="o"?"ore":"crate",a,o,{scale:s==="o"?1.15:1.3,rot:Dn(-.2,.2)});this.bricks.push({x:a,z:o,hw:.52,hd:.42,hp:s==="c"?2:1,t:c})})),this.px=0,this.resetBall()}resetBall(){this.launched=!1,this.b={x:this.px||0,z:Sa-.6,vx:0,vz:0,r:.3}}launch(){this.launched=!0,this.b.vx=Dn(-3,3),this.b.vz=-9,me("dash",.5)}tick(e){let t=performance.now()/1e3;if(this.over)return;this.keys.ArrowLeft&&(this.px=this.call("clamp",s=>s,(this.px||0)-10*e,-zt+1,zt-1)),this.keys.ArrowRight&&(this.px=this.call("clamp",s=>s,(this.px||0)+10*e,-zt+1,zt-1)),(typeof this.px!="number"||isNaN(this.px))&&this.bad("clamp",`clamp should give a number, but gave ${JSON.stringify(this.px)}`),this.paddle.root.position.x=Ma(this.paddle.root.position.x,this.px,Math.min(1,e*20));let i=this.b;if(!this.launched)i.x=this.paddle.root.position.x;else{for(let r=0;r<3;r++){let a=this.call("moveBall",l=>l,i,e/3);(!a||typeof a.x!="number"||typeof a.z!="number")&&this.bad("moveBall",`moveBall should give back the ball, but gave ${JSON.stringify(a)}`),Object.assign(i,a);let o=this.call("bounceWalls",l=>l,i,zt-.2,uc);o&&typeof o.x=="number"&&Object.assign(i,o);for(let l of this.bricks)if(!(l.hp<=0)&&this.call("hits",()=>!1,i,l)){l.hp--;let u=(Math.abs(i.x-l.x)-l.hw)/l.hw,h=(Math.abs(i.z-l.z)-l.hd)/l.hd;u>h?i.vx=Math.sign(i.x-l.x)*Math.abs(i.vx||1):i.vz=Math.sign(i.z-l.z)*Math.abs(i.vz),this.score+=10,me(l.hp<=0?"boom":"hit",.5),l.hp<=0?l.dying=0:l.t.tint(8947848,.3);break}let c={x:this.paddle.root.position.x,z:Sa,hw:1.15,hd:.25};if(i.vz>0&&this.call("hits",(l,u)=>Math.abs(l.x-u.x)<u.hw+l.r&&Math.abs(l.z-u.z)<u.hd+l.r,i,c)){let l=this.call("paddleBounce",d=>(d.vz=-Math.abs(d.vz),d),i,c.x);l&&typeof l.vz=="number"&&Object.assign(i,l);let u=Math.hypot(i.vx,i.vz)||1,h=9+this.level;i.vx=i.vx/u*h,i.vz=Math.min(-h*.45,i.vz/u*h),me("swing",.5)}}if(i.z>Sa+2.5||Math.abs(i.x)>zt+3||i.z<uc-4){if(this.lives--,me("hurt",.7),this.lives<=0)return this.gameOver("Out of meteors!",[`Score: <b>${this.score}</b>`,`Level ${this.level+1}`],()=>{this.lives=3,this.level=0,this.score=0,this.over=!1,this.newLevel()});this.resetBall()}}this.ball.root.position.set(i.x,.35,i.z),this.ball.root.rotation.x+=e*6;for(let s of this.bricks)s.dying!==void 0&&s.t&&(s.dying+=e,s.t.root.position.y+=e*4,s.t.root.scale.multiplyScalar(.9),s.dying>.4&&(this.st.remove(s.t),s.t=null));this.call("cleared",()=>!1,this.bricks.map(s=>({hp:s.hp})))&&(this.level++,me("holy",.7),this.newLevel()),this.bar(`<span>\u{1F4A5} ${this.score}</span><span>\u2604\uFE0F ${"\u25CF".repeat(Math.max(0,this.lives))}</span><span>Lvl ${this.level+1}</span>`+(this.launched?"":'<div class="gnote">Tap to launch, drag to move</div>')+this.notBuilt({moveBall:"moving meteor",bounceWalls:"wall bounces",hits:"rock hits",paddleBounce:"aiming",cleared:"next level",clamp:"paddle limits"}))}},Du=class extends Rs{start(){this.begin("meadow");let e=this.st;this.road=[];for(let t=6;t>-70;t-=2)for(let i of[-2,0,2])this.road.push(e.add("stonefloor",i,t,{scale:2,static:!0}));this.side=[];for(let t=0;t<26;t++){let i=e.add(["tree","tree2","pine","tree3","bush","boulder"][t%6],(t%2?1:-1)*Dn(4.5,9),-t*3+6,{rot:Dn(0,6),scale:Dn(.8,1.2)});this.side.push(i)}this.stag=e.add("stag",0,0),this.stag.root.rotation.y=Math.PI,this.stag.play("run"),e.frameOn(0,-2.5,6,{instant:!0,yaw:0,pitch:.36,dist:8,y:.6}),this.swipe(t=>this.move(t)),this.tap=()=>this.move("up"),this.reset()}key(e){let t={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up"," ":"up",a:"left",d:"right",w:"up"};t[e]&&this.move(t[e])}move(e){if(!this.over){if(e==="left"||e==="right"){let t=this.call("changeLane",i=>i,this.s.lane,e==="left"?-1:1);Number.isInteger(t)||this.bad("changeLane",`changeLane should give a whole lane number, but gave ${JSON.stringify(t)}`),this.s.lane=t,me("dash",.3)}e==="up"&&this.s.y<=.01&&this.fns.fall&&(this.s.vy=9.5,this.stag.play("jump",{once:!0,then:"run"}),me("dash",.5))}}reset(){for(let e of this.obs||[])this.st.remove(e.t);this.obs=[],this.s={lane:1,y:0,vy:0,z:0},this.t=0,this.dist=0,this.coins=0,this.spawnZ=-20,this.over=!1,this.dead=!1,this.stag.play("run"),this.stag.root.position.set(0,0,0)}tick(e){if(this.over)return;this.t+=e;let t=this.call("runSpeed",()=>9,this.t);(typeof t!="number"||!(t>0))&&this.bad("runSpeed",`runSpeed should give a number above 0, got ${JSON.stringify(t)}`);let i=Math.min(t,40)*e;if(this.dist+=i,this.fns.fall){let o=this.call("fall",c=>c,{y:this.s.y,vy:this.s.vy},e);(!o||typeof o.y!="number")&&this.bad("fall",`fall should give back { y, vy }, got ${JSON.stringify(o)}`),this.s.y=o.y,this.s.vy=o.vy}let s=this.call("laneX",()=>0,this.s.lane);typeof s!="number"&&this.bad("laneX",`laneX should give a number, got ${JSON.stringify(s)}`);let r=this.stag.root;r.position.x=Ma(r.position.x,s,Math.min(1,e*12)),r.position.y=this.s.y,this.stag.mixer&&this.stag.cur&&(this.stag.cur.timeScale=t/10);for(let o of[...this.road,...this.side])o.root.position.z+=i,o.root.position.z>8&&(o.root.position.z-=this.road.includes(o)?76:78);for(;this.spawnZ>-64;){this.spawnZ-=Dn(5,10)*(1+this.t*.01);let o=Math.random()*3|0,c=Math.random()<.3?"coin":["stump","boulder","crate"][Math.random()*3|0],l={stump:.5,boulder:.9,crate:.75,coin:0}[c],u=this.st.add(c,(o-1)*2,this.spawnZ,{y:c==="coin"?.6:0,scale:c==="coin"?1.4:1});c==="coin"&&u.glow(16763955,.5),this.obs.push({t:u,lane:o,z:this.spawnZ,h:l,coin:c==="coin"})}this.spawnZ+=i;for(let o of this.obs)o.z+=i,o.t.root.position.z=o.z,this.fns.laneX&&(o.t.root.position.x=this.call("laneX",()=>0,o.lane)),o.coin&&(o.t.root.rotation.y+=e*4);for(let o of[...this.obs]){if(o.coin)o.lane===this.s.lane&&Math.abs(o.z)<.8&&this.s.y<1.4&&(this.coins++,me("coin",.6),this.st.remove(o.t),this.obs.splice(this.obs.indexOf(o),1));else if(this.call("crashes",()=>!1,{lane:this.s.lane,z:0,y:this.s.y},{lane:o.lane,z:o.z,h:o.h})){me("impact",.8),this.stag.play("die",{once:!0});let c=this.call("score",u=>Math.floor(u),this.dist,this.coins),l=Math.max(this.ctx.save.record||0,c);return this.ctx.save.record=l,this.ctx.persist(),this.gameOver("Crash!",[`Score: <b>${c}</b>`,`Best: <b>${l}</b>`],()=>this.reset())}o.z>6&&(this.st.remove(o.t),this.obs.splice(this.obs.indexOf(o),1))}let a=this.call("score",o=>Math.floor(o),this.dist,this.coins);this.bar(`<span>\u{1F3C1} ${a}</span><span>\u{1FA99} ${this.coins}</span><span>${lw(t)} m/s</span>`+(this.t<3?'<div class="gnote">Swipe to change lanes, swipe up to jump</div>':"")+this.notBuilt({laneX:"lanes",changeLane:"lane switching",fall:"jumping",crashes:"crashes",runSpeed:"speed-up",score:"scoring"}))}},Pi=11.5,hw={zombie:{hp:8,speed:1.7,armor:0,xp:6},grunt:{hp:4,speed:2.6,armor:0,xp:4},skeleton:{hp:14,speed:1.4,armor:2,xp:9},boss:{kind:"orc",hp:120,speed:1.3,armor:3,xp:60,scale:1.7}},Fu=class extends Rs{start(){this.begin("night");let e=this.st;for(let t=0;t<28;t++){let i=t/28*Math.PI*2;e.add("fence",Math.cos(i)*(Pi+1),Math.sin(i)*(Pi+1),{rot:-i+Math.PI/2,scale:1.3,static:!0})}for(let t=0;t<14;t++){let i=Dn(0,6.28),s=Dn(3,Pi-1);e.add(t%3?"skull":"column",Math.cos(i)*s,Math.sin(i)*s,{static:!0,scale:t%3?1.4:.45,rot:Dn(0,6)})}e.add("campfire",0,0,{static:!0}),e.add("woodfire",0,0,{static:!0,scale:.8}),e.decorate(0,0,Pi+3,30,40,["deadtree","pine","boulder","deadtree"]),e.frameOn(0,1.5,12,{instant:!0,yaw:0,pitch:1.1,dist:12.5}),this.me=e.add("soldier",0,2,{scale:1.35}),this.attachGun(),this.joy=null,this.st.input={down:t=>{this.joy={x0:t.x,y0:t.y,x:t.x,y:t.y}},move:t=>{this.joy&&(this.joy.x=t.x,this.joy.y=t.y)},up:()=>{this.joy=null},cancel:()=>{this.joy=null}},this.newGame()}attachGun(){let e=null;if(this.me.root.traverse(r=>{!e&&r.isBone&&/(hand|wrist|palm).*(r|right)$|^(r|right).*(hand|wrist)|Fist\.?R|Hand\.R|HandR/i.test(r.name)&&(e=r)}),!e)return;let t=this.st.add("blaster",0,0);this.st.remove(t);let i=t.root;i.position.set(0,0,0),this.me.root.updateMatrixWorld(!0);let s=new I;e.getWorldScale(s),i.scale.setScalar(.5/s.x),i.rotation.set(0,Math.PI/2,0),e.add(i)}newGame(){for(let i of this.zs||[])this.st.remove(i.t);for(let i of this.shots||[])this.st.remove(i.t);for(let i of this.loot||[])this.st.remove(i.t);let e={wave:1,level:1,xp:0,score:0,hp:10,maxHp:10,power:4,speed:5,fireDelay:.45},t=this.call("newRun",()=>e);(!t||typeof t!="object")&&this.bad("newRun",`newRun should give an object, got ${JSON.stringify(t)}`),this.S={...e,...t},this.zs=[],this.shots=[],this.loot=[],this.pos={x:0,z:2},this.cool=0,this.hurtT=0,this.over=!1,this.dead=!1,this.paused=!1,this.me.play("idle"),this.startWave()}startWave(){let e=this.S,t=Math.max(1,Math.min(60,Math.floor(this.call("waveSize",()=>5,e.wave)))),i=this.call("isBossWave",()=>!1,e.wave);this.queue=[];for(let s=0;s<t;s++){let r=Math.random();this.queue.push(e.wave>=3&&r<.25?"skeleton":r<.55?"grunt":"zombie")}i&&this.queue.splice(Math.floor(t/2),0,"boss"),this.spawnI=0,this.spawnN=this.queue.length,this.spawnT=1.5,this.banner(i?`Wave ${e.wave}: a Grave Brute rises!`:`Wave ${e.wave}`),me(i?"bigkill":"bell",.6)}banner(e){let t=this.hud.querySelector(".gbanner");t||(t=document.createElement("div"),t.className="gbanner",this.hud.appendChild(t)),t.textContent=e,t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}spawn(e){let t=hw[e],i=this.call("spawnSpot",()=>({x:0,z:-Pi}),this.spawnI,this.spawnN,Pi-.5);(!i||typeof i.x!="number"||typeof i.z!="number")&&this.bad("spawnSpot",`spawnSpot should give { x, z }, got ${JSON.stringify(i)}`);let s=this.st.add(t.kind||e,i.x+Dn(-.3,.3),i.z+Dn(-.3,.3),{y:-1,scale:(t.scale||1)*1.3});e==="boss"&&s.tint(5933626,.55),s.play("walk"),this.zs.push({t:s,type:e,x:s.root.position.x,z:s.root.position.z,hp:t.hp+this.S.wave*(e==="boss"?10:1),max:t.hp,rise:0,hit:0,...t})}tick(e){if(this.over||this.paused)return;let t=this.S,i=0,s=0;if(this.joy){let h=this.joy.x-this.joy.x0,d=this.joy.y-this.joy.y0,f=Math.hypot(h,d);f>8&&(i=h/Math.max(f,50),s=d/Math.max(f,50))}(this.keys.ArrowLeft||this.keys.a)&&(i-=1),(this.keys.ArrowRight||this.keys.d)&&(i+=1),(this.keys.ArrowUp||this.keys.w)&&(s-=1),(this.keys.ArrowDown||this.keys.s)&&(s+=1);let r=Math.hypot(i,s);if(r>1&&(i/=r,s/=r),r>.05){this.pos.x+=i*t.speed*e,this.pos.z+=s*t.speed*e;let h=Math.hypot(this.pos.x,this.pos.z);h>Pi-.6&&(this.pos.x*=(Pi-.6)/h,this.pos.z*=(Pi-.6)/h),this.me.play("run")}else this.me.play(this.target?"shoot":"idle");this.me.root.position.set(this.pos.x,0,this.pos.z);{let h=this.st.cam.target,d=Math.min(1,e*4);h.x+=(this.pos.x*.8-h.x)*d,h.z+=(this.pos.z*.8+1.2-h.z)*d}this.spawnI<this.queue.length&&(this.spawnT-=e,this.spawnT<=0&&(this.spawn(this.queue[this.spawnI]),this.spawnI++,this.spawnT=Math.max(.25,1.1-t.wave*.06)));for(let h of this.zs){if(h.dying!==void 0){h.dying+=e,h.dying>1.4&&(h.t.root.position.y-=e*.8);continue}if(h.rise<1&&(h.rise=Math.min(1,h.rise+e*1.2),h.t.root.position.y=-1+h.rise,h.rise<1))continue;let d=this.call("stepToward",b=>({x:b.x,z:b.z}),{x:h.x,z:h.z},{...this.pos},h.speed,e);(!d||typeof d.x!="number"||typeof d.z!="number"||isNaN(d.x))&&this.bad("stepToward",`stepToward should give { x, z }, got ${JSON.stringify(d)}`);for(let b of this.zs)if(b!==h&&b.dying===void 0){let m=d.x-b.x,p=d.z-b.z,w=Math.hypot(m,p);w>0&&w<.7&&(d.x+=m/w*(.7-w)*.5,d.z+=p/w*(.7-w)*.5)}h.x=d.x,h.z=d.z,h.t.root.position.x=h.x,h.t.root.position.z=h.z;let f=this.call("angleTo",()=>null,{x:h.x,z:h.z},{...this.pos});if(typeof f=="number"&&!isNaN(f)&&(h.t.root.rotation.y=f),h.hit>0&&(h.hit-=e),Math.hypot(h.x-this.pos.x,h.z-this.pos.z)<(h.type==="boss"?1.4:.85)&&this.hurtT<=0&&(t.hp-=h.type==="boss"?3:1,this.hurtT=.9,me("hurt",.7),h.t.play("attack",{once:!0,then:"walk"}),this.me.play("hit",{once:!0}),t.hp<=0))return this.end(!1)}this.hurtT-=e;let a=this.zs.filter(h=>h.dying===void 0&&h.rise>=1),o=this.call("nearest",(h,d)=>d[0]||null,{...this.pos},a.map(h=>({x:h.x,z:h.z,id:this.zs.indexOf(h)}))),c=o&&typeof o.id=="number"?this.zs[o.id]:null;if(c&&!this.call("inRange",()=>!0,{...this.pos},{x:c.x,z:c.z},8)&&(c=null),this.target=c,this.cool-=e,c){let d=Math.atan2(c.x-this.pos.x,c.z-this.pos.z)-this.me.root.rotation.y;if(d=Math.atan2(Math.sin(d),Math.cos(d)),this.me.root.rotation.y+=d*Math.min(1,e*15),this.cool<=0){this.cool=Math.max(.08,t.fireDelay);let f=this.st.add("pebble",this.pos.x,this.pos.z,{y:.75,scale:.6});f.glow(16769126,1.5);let g=c.x-this.pos.x,b=c.z-this.pos.z,m=Math.hypot(g,b)||1;this.shots.push({t:f,x:this.pos.x,z:this.pos.z,vx:g/m*18,vz:b/m*18,life:.7}),me("shoot",.25)}}else r>.05&&(this.me.root.rotation.y=Math.atan2(i,s));for(let h of[...this.shots]){h.x+=h.vx*e,h.z+=h.vz*e,h.life-=e,h.t.root.position.set(h.x,.75,h.z);let d=null;for(let f of this.zs)if(f.dying===void 0&&f.rise>=1&&Math.hypot(f.x-h.x,f.z-h.z)<(f.type==="boss"?1.1:.55)){d=f;break}if(d){let f=this.call("damage",g=>g,t.power,d.armor);(typeof f!="number"||isNaN(f))&&this.bad("damage",`damage should give a number, got ${JSON.stringify(f)}`),d.hp-=f,me("hit",.4),d.hp<=0?this.kill(d):d.hit<=0&&(d.t.play("hit",{once:!0,then:"walk"}),d.hit=.4)}(d||h.life<=0)&&(this.st.remove(h.t),this.shots.splice(this.shots.indexOf(h),1))}for(let h of[...this.loot])h.t.root.rotation.y+=e*3,h.life-=e,Math.hypot(h.x-this.pos.x,h.z-this.pos.z)<.9?(h.kind==="heart"?(t.hp=Math.min(t.maxHp,t.hp+3),me("revive",.6)):(t.score+=25,me("coins",.6)),this.st.remove(h.t),this.loot.splice(this.loot.indexOf(h),1)):h.life<=0&&(this.st.remove(h.t),this.loot.splice(this.loot.indexOf(h),1));if(this.spawnI>=this.queue.length&&!this.zs.some(h=>h.dying===void 0)){for(let h of this.zs)this.st.remove(h.t);if(this.zs=[],t.wave>=10)return this.end(!0);t.wave++,t.score+=50,this.startWave()}for(let h of[...this.zs])h.dying>2.4&&(this.st.remove(h.t),this.zs.splice(this.zs.indexOf(h),1));let l=this.call("xpNeeded",()=>1/0,t.level);typeof l=="number"&&t.xp>=l&&(t.xp-=l,t.level++,this.levelUp());let u=Math.max(0,t.hp/t.maxHp*100);this.bar(`<span>\u{1F319} Wave ${t.wave}/10</span><span>\u2764\uFE0F <i class="hpb"><b style="width:${u}%"></b></i> ${Math.max(0,Math.ceil(t.hp))}</span><span>Lv ${t.level} <i class="xpb"><b style="width:${typeof l=="number"&&isFinite(l)?Math.min(100,t.xp/l*100):0}%"></b></i></span><span>\u2B50 ${t.score}</span>`+(t.wave===1&&this.spawnI<3?'<div class="gnote">Drag anywhere to move. Your blaster fires by itself.</div>':"")+this.notBuilt({angleTo:"zombies facing you",stepToward:"zombies chasing",inRange:"blaster range",nearest:"smart aim",damage:"armor",waveSize:"growing waves",spawnSpot:"grave ring",isBossWave:"boss waves",xpNeeded:"level ups",upgrade:"upgrades",drops:"loot",newRun:"restart stats"}))}kill(e){let t=this.S;if(e.dying=0,e.t.play("die",{once:!0}),t.xp+=e.xp,t.score+=e.type==="boss"?500:10,me(e.type==="boss"?"bigkill":"die",.5),this.call("drops",()=>!1,Math.random(),0)){let i=Math.random()<.4?"heart":"coin",s=this.st.add(i,e.x,e.z,{y:.4,scale:i==="coin"?1.4:1.2});s.glow(i==="coin"?16763955:16729190,.6),this.loot.push({t:s,x:e.x,z:e.z,kind:i,life:12})}}levelUp(){if(!this.fns.upgrade){me("level",.6),this.banner(`Level ${this.S.level}!`);return}this.paused=!0,me("level",.7);let t=[["power","\u{1F4A5} Power","+3 damage"],["rate","\u26A1 Fire rate","shoot 20% faster"],["speed","\u{1F45F} Speed","run faster"],["heal","\u2764\uFE0F Heal","full health"]].sort(()=>Math.random()-.5).slice(0,3);this.panel(`<h2>Level ${this.S.level}!</h2><p>Pick an upgrade</p><div class="ups">${t.map(([s,r,a])=>`<button class="btn up" data-id="${s}"><b>${r}</b><small>${a}</small></button>`).join("")}</div>`).querySelectorAll(".up").forEach(s=>s.onclick=()=>{let r=this.call("upgrade",a=>a,{...this.S},s.dataset.id);if(!r||typeof r!="object"){this.bad("upgrade",`upgrade should give back the stats object, got ${JSON.stringify(r)}`);return}this.S={...this.S,...r},this.panel(""),this.paused=!1,me("confirm",.6)})}end(e){this.over=!0,this.me.play(e?"cheer":"die",{once:!e});let t=this.S,i=Math.max(this.ctx.save.record||0,t.score);this.ctx.save.record=i,this.ctx.persist(),e&&me("holy",.8);let s=this.panel(`<h2>${e?"You survived the night!":"The horde got you"}</h2><p>${e?"All 10 waves cleared.":`You fell on wave ${t.wave}.`}</p><p>Score: <b>${t.score}</b> \xB7 Best: <b>${i}</b> \xB7 Level ${t.level}</p><button class="btn gold again">New run</button>`);s.querySelector(".again").onclick=()=>{this.panel(""),this.newGame()}}},cm={smack:Pu,parade:Lu,smash:Nu,dash:Du,shift:Fu};var Ou=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function fc(n){let e=/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|`(?:[^`\\]|\\.)*`?)|\b(\d+(?:\.\d+)?)\b|\b(let|const|var|function|return|if|else|for|while|do|of|in|new|class|this|true|false|null|undefined|break|continue|try|catch|finally|throw|typeof|constructor)\b|\b(hero|console|Math|spawn|onFrame|onTap|random|sky|JSON)\b|(\w+)(?=\s*\()/g,t="",i=0,s;for(;s=e.exec(n);){t+=Ou(n.slice(i,s.index));let r=Ou(s[0]);t+=s[1]?`<i class="c">${r}</i>`:s[2]?`<i class="s">${r}</i>`:s[3]?`<i class="n">${r}</i>`:s[4]?`<i class="k">${r}</i>`:s[5]?`<i class="o">${r}</i>`:`<i class="f">${r}</i>`,i=s.index+s[0].length}return t+Ou(n.slice(i))+`
`}var dc=class{constructor(e){e.innerHTML='<div class="ed"><div class="gut"></div><div class="edin"><pre class="hl" aria-hidden="true"></pre><div class="lineHi"></div><div class="errHi"></div><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" inputmode="text"></textarea></div></div>',this.el=e.querySelector(".ed"),this.ta=e.querySelector("textarea"),this.hl=e.querySelector(".hl"),this.gut=e.querySelector(".gut"),this.lineHi=e.querySelector(".lineHi"),this.errHi=e.querySelector(".errHi"),this.history=[],this.onChange=null,this.ta.addEventListener("input",()=>{this.render(),this.clearMarks(),this.onChange&&this.onChange()}),this.ta.addEventListener("scroll",()=>this.sync()),this.ta.addEventListener("keydown",t=>this.key(t)),this.ta.addEventListener("beforeinput",()=>this.snap())}snap(){let e=this.ta.value;this.history[this.history.length-1]!==e&&(this.history.push(e),this.history.length>80&&this.history.shift())}undo(){if(!this.history.length)return;let e=this.history.pop();e===this.ta.value&&this.history.length&&(e=this.history.pop()),this.set(e,!0)}get value(){return this.ta.value}set(e,t){t||(this.history=[]),this.ta.value=e,this.render(),this.clearMarks()}render(){this.hl.innerHTML=fc(this.ta.value);let e=this.ta.value.split(`
`).length,t="";for(let i=1;i<=e;i++)t+=i+`
`;this.gut.textContent=t,this.sync()}sync(){this.hl.style.transform=`translate(${-this.ta.scrollLeft}px, ${-this.ta.scrollTop}px)`,this.gut.style.transform=`translateY(${-this.ta.scrollTop}px)`,this.lineHi.style.transform=this.errHi.style.transform=`translateY(${-this.ta.scrollTop}px)`}lh(){return parseFloat(getComputedStyle(this.ta).lineHeight)||24}showLine(e){if(!e){this.lineHi.style.display="none";return}this.lineHi.style.display="block",this.lineHi.style.top=8+(e-1)*this.lh()+"px",this.scrollTo(e)}showError(e){if(!e){this.errHi.style.display="none";return}this.errHi.style.display="block",this.errHi.style.top=8+(e-1)*this.lh()+"px",this.scrollTo(e)}scrollTo(e){let t=(e-1)*this.lh(),i=this.ta.clientHeight;(t<this.ta.scrollTop||t>this.ta.scrollTop+i-2*this.lh())&&(this.ta.scrollTop=Math.max(0,t-i/3),this.sync())}clearMarks(){this.showLine(0),this.showError(0)}insert(e){this.snap();let t=this.ta,i=t.selectionStart,s=t.selectionEnd,r=t.value,a=r.lastIndexOf(`
`,i-1)+1,o=(r.slice(a,i).match(/^\s*/)||[""])[0],c=e,l=c.includes(`
`);l&&(c=c.replace(/\n/g,`
`+o));let u=/^\s*$/.test(r.slice(a,i)),h=/;$|\}$/.test(e.trim())||l,d="";h&&!u&&(d=`
`+o);let f="";h&&r[s]!==`
`&&r.slice(s).trim()&&(f=`
`+o);let g=d+c+f;t.value=r.slice(0,i)+g+r.slice(s);let b=i+g.length-f.length,m=g.search(/\(\)(?=\s*\{)|\(\s*\)$|\(\);?$/);if(/^(if|while|else if| else if)/.test(e.trim())||/^\s*else if/.test(e)){let p=g.indexOf("()");p>=0&&(b=i+p+1)}else if(l){let p=g.indexOf(`
`+o+`  
`);p>=0&&(b=i+p+o.length+3)}else if(/\(\);?$/.test(e)&&/say|log|walk/.test(e)){let p=g.lastIndexOf("()");b=i+p+1}t.setSelectionRange(b,b),this.render(),this.clearMarks(),this.onChange&&this.onChange()}key(e){let t=this.ta,i=t.selectionStart,s=t.value;if(e.key==="Tab"){e.preventDefault(),this.insertRaw("  ");return}if(e.key==="Enter"){e.preventDefault();let r=s.lastIndexOf(`
`,i-1)+1,a=(s.slice(r,i).match(/^\s*/)||[""])[0];if(s[i-1]==="{"){if(s[t.selectionEnd]==="}"){this.insertRaw(`
`+a+`  
`+a,a.length+3);return}a+="  "}this.insertRaw(`
`+a);return}if(e.key==="}"){let r=s.lastIndexOf(`
`,i-1)+1;/^\s+$/.test(s.slice(r,i))&&s.slice(r,i).length>=2&&(e.preventDefault(),this.snap(),t.value=s.slice(0,i-2)+"}"+s.slice(t.selectionEnd),t.setSelectionRange(i-1,i-1),this.render(),this.onChange&&this.onChange())}}insertRaw(e,t){this.snap();let i=this.ta,s=i.selectionStart,r=i.selectionEnd;i.value=i.value.slice(0,s)+e+i.value.slice(r);let a=s+(t??e.length);i.setSelectionRange(a,a),this.render(),this.clearMarks(),this.onChange&&this.onChange()}nudge(){let e=this.ta;if(document.activeElement!==e)return;let t=e.selectionStart,i=e.selectionEnd,s=e.scrollTop,r=e.scrollLeft,a=e.selectionDirection;try{e.setSelectionRange(t===0?1:t-1,t===0?1:t-1),e.setSelectionRange(t,i,a)}catch{}e.scrollTop=s,e.scrollLeft=r,this.sync()}focus(){this.ta.focus()}};var lm="runecode.v1",Uu=()=>{let n=new Date;return`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`},pc=n=>{let[e,t,i]=n.split("-").map(Number);return Math.round(new Date(e,t-1,i).getTime()/864e5)},hm=["Apprentice","Rune Reader","Spell Scribe","Code Adept","Loop Weaver","Logic Mage","Function Sage","Array Warden","Object Seer","Archmage","Grand Archmage"],Aa=n=>150+(n-1)*120,gc=[{id:"hero",name:"Adventurer",cost:0},{id:"rogue",name:"Rogue",cost:60},{id:"ranger",name:"Ranger",cost:120},{id:"worker",name:"Builder",cost:180},{id:"pirate",name:"Pirate",cost:260},{id:"soldier",name:"Soldier",cost:340},{id:"king",name:"King",cost:500}],bc=[{id:"first",name:"First Spell",desc:"Finish your first lesson",test:n=>n.done>=1},{id:"ten",name:"Ten Down",desc:"Finish 10 lessons",test:n=>n.done>=10},{id:"fifty",name:"Half Century",desc:"Finish 50 lessons",test:n=>n.done>=50},{id:"perfect",name:"Flawless",desc:"Get 3 stars on a lesson",test:n=>Object.values(n.stars).some(e=>e>=3)},{id:"loops",name:"Loop Weaver",desc:"Finish the Loop Spells chapter",test:n=>n.chapters.includes("p2")},{id:"ifs",name:"Decider",desc:"Finish the Choice Spells chapter",test:n=>n.chapters.includes("p3")},{id:"funcs",name:"Spellbinder",desc:"Finish the Spellbooks chapter",test:n=>n.chapters.includes("p5")},{id:"path",name:"Pathfinder",desc:"Finish all of Hero Path",test:n=>n.chapters.includes("p7")},{id:"lab",name:"Lab Rat",desc:"Finish a Code Lab chapter",test:n=>n.chapters.some(e=>e[0]==="b")},{id:"artist",name:"World Painter",desc:"Finish a Scene Magic chapter",test:n=>n.chapters.some(e=>e[0]==="m")},{id:"duel",name:"Duelist",desc:"Win a Rune Duel",test:n=>Object.keys(n.duels).length>=1},{id:"duel5",name:"Champion",desc:"Win 5 different duels",test:n=>Object.keys(n.duels).length>=5},{id:"build",name:"Game Maker",desc:"Finish building a game",test:n=>n.builds.length>=1},{id:"build3",name:"Studio Boss",desc:"Finish building 3 games",test:n=>n.builds.length>=3},{id:"streak3",name:"On Fire",desc:"A 3 day streak",test:n=>n.best>=3},{id:"streak7",name:"Unstoppable",desc:"A 7 day streak",test:n=>n.best>=7},{id:"combo5",name:"Combo x5",desc:"Solve 5 lessons in a row on the first try",test:n=>n.bestCombo>=5},{id:"rich",name:"Gem Hoard",desc:"Hold 300 gems",test:n=>n.gems>=300}],uw=()=>({xp:0,lvl:1,gems:20,stars:{},done:0,chapters:[],duels:{},builds:[],code:{},skin:"hero",skins:["hero"],badges:[],streak:0,best:0,last:null,dayXp:0,day:Uu(),goal:300,combo:0,bestCombo:0,hints:{},sound:!0,speed:1,seenIntro:{}}),mc=class{constructor(){let e=null;try{e=JSON.parse(localStorage.getItem(lm))}catch{}this.d=Object.assign(uw(),e||{}),this.rollDay()}save(){try{localStorage.setItem(lm,JSON.stringify(this.d))}catch{}}rollDay(){let e=Uu();this.d.day!==e&&(this.d.day=e,this.d.dayXp=0),this.d.last&&pc(e)-pc(this.d.last)>1&&(this.d.streak=0)}get title(){return hm[Math.min(hm.length-1,Math.floor((this.d.lvl-1)/2))]}finish(e,t,{firstTry:i=!1,kind:s="lesson"}={}){let r=this.d;this.rollDay();let a=r.stars[e]||0,o=!a,c=Math.max(0,t-a);r.stars[e]=Math.max(a,t),o&&r.done++,r.combo=i?r.combo+1:0,r.bestCombo=Math.max(r.bestCombo,r.combo);let l=1+Math.min(r.combo,10)*.1,u=Math.round(((o?60:15)+c*20+(s==="boss"?40:0))*l),h=(o?5:0)+c*5+(i&&o?5:0),d=r.streak,f=Uu();r.last!==f&&(r.streak=r.last&&pc(f)-pc(r.last)===1?r.streak+1:1,r.last=f,r.best=Math.max(r.best,r.streak));let g=this.addXp(u);r.gems+=h,r.dayXp+=u;let b=this.checkBadges();return this.save(),{xp:u,gems:h,stars:t,prev:a,levelUps:g,combo:r.combo,comboMul:l,streak:r.streak,streakUp:r.streak>d,badges:b}}addXp(e){let t=this.d;t.xp+=e;let i=0;for(;t.xp>=Aa(t.lvl);)t.xp-=Aa(t.lvl),t.lvl++,i++,t.gems+=25;return i}chapterDone(e){return this.d.chapters.includes(e)?!1:(this.d.chapters.push(e),this.save(),!0)}checkBadges(){let e=[];for(let t of bc)!this.d.badges.includes(t.id)&&t.test(this.d)&&(this.d.badges.push(t.id),e.push(t),this.d.gems+=20);return e}spend(e){return this.d.gems<e?!1:(this.d.gems-=e,this.save(),!0)}};var ae=n=>document.querySelector(n),ee=new mc;Ru(ee.d.sound);var bm=new URLSearchParams(location.search),Ca=()=>ee.d.openAll||bm.has("all"),ft=n=>String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),Hu=n=>"\u2605".repeat(n)+`<i>${"\u2605".repeat(3-n)}</i>`,Ta=[{id:"path",name:"Hero Path",desc:"The basics: commands, loops, if/else, while, functions, variables",icon:"hero",chapters:Cs},{id:"lab",name:"Code Lab",desc:"Core JavaScript: values, functions, arrays, objects, map/filter",icon:"chest",chapters:_a,needs:"p1",needsName:"First Spells"},{id:"magic",name:"Scene Magic",desc:"Code a 3D world: spawn models, use math, animate, react to taps",icon:"crystal",chapters:hc,needs:"p2",needsName:"Loop Spells"},{id:"duel",name:"Rune Duels",desc:"Quick-fire quiz battles. Answer right to strike the monster",icon:"yeti"},{id:"build",name:"Build a Classic",desc:"Make 5 complete games step by step, from a whack game to a zombie shooter",icon:"windmill",needs:"b3",needsName:"Code Lab: Functions"}];for(let n of[Cs,_a,hc])for(let e of n)for(let t of e.lessons)t.kind=n===Cs?"path":n===_a?"lab":"magic";var ie,Jt,it,Bu={},dw=ae("#stageHost");async function fw(){em(),mw();try{ie=new $o(dw)}catch{ae("#load small").textContent="This device could not start 3D graphics.";return}ie.onError=e=>console.warn(e);let n=await sp(e=>{ae("#load .bar b").style.width=Math.round(e*100)+"%"});n.length&&console.warn("missing models",n),Jt=new lc(ie),Jt.bubble=xm,it=new dc(ae("#edHost")),it.onChange=()=>{U&&U.L&&(ee.d.code[U.codeKey]=it.value,pw())},Bu=gw(),ae("#load").classList.add("hidden"),Aw(),Ni(),bm.has("debug")&&(window.__rc={stage:ie,P:ee,grid:Jt,editor:it,openLesson:xc,CATS:Ta,BUILDS:Rr,openStep:Ra,playBuild:wc,startDuel:yc,DUELS:is,get cur(){return U},get game(){return kr},home:Ni}),requestAnimationFrame(vm)}var um=0;function pw(){clearTimeout(um),um=setTimeout(()=>ee.save(),400)}function mw(){let n=window.visualViewport,e=()=>document.activeElement&&document.activeElement.tagName==="TEXTAREA",t=matchMedia("(pointer: coarse)").matches,i=()=>{let s=n?n.height:innerHeight;document.documentElement.style.setProperty("--vh",s+"px"),e()||document.documentElement.style.setProperty("--fullH",innerHeight+"px"),(window.scrollY||window.scrollX)&&window.scrollTo(0,0),e()&&it&&it.nudge()};n&&(n.addEventListener("resize",i),n.addEventListener("scroll",i)),addEventListener("resize",i),addEventListener("focusin",s=>{s.target.tagName==="TEXTAREA"&&t&&!document.body.classList.contains("kb")&&(document.body.classList.add("kb"),ie&&ie.resize(),it&&(it.nudge(),setTimeout(()=>it.nudge(),120),setTimeout(()=>it.nudge(),450))),setTimeout(i,60)}),addEventListener("focusout",()=>setTimeout(()=>{!e()&&document.body.classList.contains("kb")&&(document.body.classList.remove("kb"),ie&&ie.resize()),i()},80)),i()}function gw(){let n={},e=new fr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(192,192),e.outputColorSpace=Mt,e.toneMapping=ca;let t=new pr;t.add(new vr(16777215,5588070,1.6));let i=new Ki(16777215,2.2);i.position.set(2,4,3),t.add(i);let s=new It(30,1,.05,100),r=["hero","chest","crystal","yeti","windmill","slime","king","meteor","stag","zombie","imp","crab","bee","blob","dragon","skeleton","orc",...gc.map(a=>a.id)];for(let a of[...new Set(r)])try{let o=new wr(a);o.update(.3),t.add(o.root),o.root.rotation.y=.5,o.root.updateMatrixWorld(!0);let c=new jt().setFromObject(o.root,!0),l=c.getCenter(new I),u=c.getSize(new I),h=Math.max(u.x,u.y,u.z)*2.1;s.position.set(l.x+h*.35,l.y+h*.25,l.z+h),s.lookAt(l),e.render(t,s),n[a]=e.domElement.toDataURL(),t.remove(o.root),o.dispose()}catch(o){console.warn("icon",a,o)}return e.dispose(),e.forceContextLoss&&e.forceContextLoss(),n}var as=n=>Bu[n]?`<img src="${Bu[n]}" alt="">`:"",ks=[];function xm(n){let e=document.createElement("div");e.className="bubble",e.textContent=n,ae("#labels").appendChild(e);let t=Jt.hero&&Jt.hero.root;ks.push({el:e,obj:t,t:1.6,y:1.35}),Sn(n,"say")}function bw(n,e,t=1.4){let i=document.createElement("div");i.className="bubble",i.textContent=e,ae("#labels").appendChild(i),ks.push({el:i,obj:n,t:2.5,y:t})}var dm=performance.now();function vm(n){requestAnimationFrame(vm);let e=(n-dm)/1e3;if(dm=n,!ie)return;let t=ie.canvas.getBoundingClientRect();for(let i of[...ks]){if(i.t-=e,i.t<=0||!i.obj){i.el.remove(),ks.splice(ks.indexOf(i),1);continue}let s=new I;i.obj.getWorldPosition(s),s.y+=i.y*(i.obj.scale.y||1),s.project(ie.camera),i.el.style.left=t.left+(s.x+1)/2*t.width+"px",i.el.style.top=t.top+(1-s.y)/2*t.height+"px",i.el.style.display=s.z<1?"":"none"}}function Ir(){for(let n of ks)n.el.remove();ks.length=0}var xw=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;function un(n){let e=document.body.classList.contains("kb");document.body.className=n+(xw?" ios":"")+(ee.d.plainCode?" plain":"")+(e&&n==="lesson"?" kb":""),ie&&ie.resize(),requestAnimationFrame(()=>ie&&ie.resize())}function Fn(n,e=2200){let t=ae("#toast");t.innerHTML=n,t.classList.add("on"),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove("on"),e)}function Ps(n){let e=ae("#modal");return e.innerHTML=`<div class="mbox">${n}</div>`,e.classList.add("on"),e.firstChild}function Vt(){ae("#modal").classList.remove("on"),ae("#modal").innerHTML=""}var Li=n=>(ee.d.stars[n]||0)>0,ym=n=>n.lessons.every(e=>Li(e.id)),zu=n=>Ca()||!n.needs||ee.d.chapters.includes(n.needs);function vw(n){if(n.id==="duel")return[Object.keys(ee.d.duels).length,is.length];if(n.id==="build"){let i=0,s=0;for(let r of Rr)for(let a of r.steps)s++,Li(a.id)&&i++;return[i,s]}let e=0,t=0;for(let i of n.chapters)for(let s of i.lessons)t++,Li(s.id)&&e++;return[e,t]}function Gu(n,e){return Ca()?!0:zu(n)?e===0||ym(n.chapters[e-1]):!1}function fm(n,e,t){if(Ca())return!0;if(!Gu(n,e))return!1;let i=n.chapters[e];return t===0||Li(i.lessons[t-1].id)}var yw=null;function _c(){ri(),Ir(),ie.newScene(["meadow","sunset","night"][new Date().getHours()<7||new Date().getHours()>19?2:new Date().getHours()>16?1:0]),ie.input=null,ie.cam.mode="fixed",ie.ground.position.y=-.01;let n=ie.add(ee.d.skin,0,0);n.play("idle");let e=[["slime",-2.2,-1.2],["imp",2.3,-1.6],["dragon",1.4,-3.4],["deer",-3.2,-3.5]].map(([r,a,o])=>{let c=ie.add(r,a,o);return c.root.rotation.y=Math.atan2(-a,-o),r==="dragon"&&(c.root.position.y=1.2),c}),t=[0,1,2,3,4].map(r=>{let a=r/5*6.28,o=ie.add("crystal",Math.cos(a)*1.4,Math.sin(a)*1.4,{y:1.6});return o.glow(5953791,.8),o});ie.decorate(0,0,5,26,70,["tree","tree2","tree3","pine","bush","boulder","tree4","windmill","tower"],11),ie.add("arch",0,-5,{static:!0}),ie.add("statue",-4,-6,{static:!0}),ie.add("statue",4,-6,{static:!0,rot:Math.PI}),ie.frameOn(0,-1,6,{instant:!0,yaw:.2,pitch:.32,dist:9,y:1});let i=0,s=r=>{i+=r,ie.cam.yaw=.2+Math.sin(i*.12)*.5,t.forEach((a,o)=>{let c=i*.8+o/5*6.28;a.root.position.set(Math.cos(c)*1.3,1.7+Math.sin(i*2+o)*.12,Math.sin(c)*1.3),a.root.rotation.y+=r*2}),Math.random()<r*.3&&e[Math.random()*e.length|0].play("cheer",{once:!0,then:"idle"}),Math.random()<r*.25&&n.play("cheer",{once:!0,then:"idle"})};ie.updaters.add(s),yw={hero:n}}function os(){let n=ee.d;return`<div class="top"><div class="lvl"><div class="ring" style="--p:${Math.round(n.xp/Aa(n.lvl)*100)}"><b>${n.lvl}</b></div><div class="t"><b>${ee.title}</b><small>${n.xp} / ${Aa(n.lvl)} XP</small></div></div><span class="stat">\u{1F48E} ${n.gems}</span><span class="stat" title="Day streak">\u{1F525} ${n.streak}</span></div>`}function Ni(){un("menu"),_c(),U=null;let n=ee.d,e=Math.min(100,Math.round(n.dayXp/n.goal*100));ae("#screen").innerHTML=os()+`<div class="logo">RUNECODE</div><div class="sub">Learn real JavaScript by casting spells that move a 3D world.</div>
  <div class="daily"><span>\u{1F3AF}</span><div style="flex:1"><div style="font-size:12.5px;font-weight:800;margin-bottom:4px">Daily goal: ${n.dayXp} / ${n.goal} XP ${e>=100?"\u2714":""}</div><div class="bar"><b style="width:${e}%"></b></div></div>${n.combo>1?`<span class="combo">Combo \xD7${n.combo}</span>`:""}</div>
  <div class="cats">${Ta.map(t=>{let[i,s]=vw(t),r=zu(t);return`<button class="cat ${r?"":"lock"}" data-cat="${t.id}">${as(t.icon)}<div style="flex:1;min-width:0"><b>${t.name}</b><small>${t.desc}</small>${r?`<div class="pbar"><i style="width:${s?i/s*100:0}%"></i></div><small style="margin:4px 0 0">${i} / ${s}</small>`:`<div class="lk">\u{1F512} Finish ${t.needsName} to open</div>`}</div></button>`}).join("")}</div>
  <div class="menuRow"><button class="btn" id="mHeroes">\u{1F9D9} Heroes</button><button class="btn" id="mBadges">\u{1F3C5} Badges</button><button class="btn" id="mSet">\u2699\uFE0F Settings</button></div>`,ae("#screen").scrollTop=0,document.querySelectorAll("[data-cat]").forEach(t=>t.onclick=()=>{me("click",.5);let i=Ta.find(s=>s.id===t.dataset.cat);if(!zu(i))return Fn(`\u{1F512} Finish <b>${i.needsName}</b> first`);_m(i)}),ae("#mHeroes").onclick=wm,ae("#mBadges").onclick=_w,ae("#mSet").onclick=Ea}function _m(n){if(n.id==="duel")return vc();if(n.id==="build")return Xu();un("menu"),ae("#screen").innerHTML=os()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${as(n.icon).replace("<img",'<img style="width:44px;height:44px"')}${n.name}</h2>`+n.chapters.map((t,i)=>{let s=Gu(n,i),r=t.lessons.filter(a=>Li(a.id)).length;return`<div class="chap ${s?"":"lock"}"><h3>${i+1}. ${t.title} <small>${r}/${t.lessons.length} \xB7 ${t.blurb}</small></h3><div class="nodes">${t.lessons.map((a,o)=>{let c=fm(n,i,o),l=ee.d.stars[a.id]||0;return`<button class="node ${l?"done":""} ${c&&!l?"next":""} ${c?"":"lock"} ${a.boss?"boss":""}" data-l="${i},${o}"><span class="c">${l?"\u2713":c?a.boss?"\u2694":o+1:"\u{1F512}"}</span><span class="stars">${l?Hu(l):""}</span><small>${a.title}</small></button>`}).join("")}</div></div>`}).join(""),ae("#back").onclick=()=>{me("click",.4),Ni()},document.querySelectorAll("[data-l]").forEach(t=>t.onclick=()=>{let[i,s]=t.dataset.l.split(",").map(Number);if(!fm(n,i,s))return Fn("\u{1F512} Finish the lesson before it first");me("confirm",.5),xc(n,i,s)});let e=ae(".node.next");e&&setTimeout(()=>e.scrollIntoView({block:"center",behavior:"smooth"}),50)}function wm(){un("menu"),ae("#screen").innerHTML=os()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>Heroes</h2><p class="sub">Spend gems to unlock heroes. Your hero walks the boards and stars on the home screen.</p><div class="grid2">${gc.map(n=>{let e=ee.d.skins.includes(n.id);return`<button class="card ${ee.d.skin===n.id?"on":""} ${e?"":"lock"}" data-s="${n.id}">${as(n.id)}<b>${n.name}</b><small>${ee.d.skin===n.id?"Chosen":e?"Tap to choose":"\u{1F48E} "+n.cost}</small></button>`}).join("")}</div>`,ae("#back").onclick=Ni,document.querySelectorAll("[data-s]").forEach(n=>n.onclick=()=>{let e=gc.find(t=>t.id===n.dataset.s);if(!ee.d.skins.includes(e.id)){if(!ee.spend(e.cost))return Fn(`You need \u{1F48E} ${e.cost}. Earn gems by finishing lessons.`);ee.d.skins.push(e.id),me("coins",.7),Fn(`Unlocked ${e.name}!`)}ee.d.skin=e.id,ee.save(),_c(),wm()})}function _w(){un("menu"),ae("#screen").innerHTML=os()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>Badges ${ee.d.badges.length}/${bc.length}</h2><div class="grid2">${bc.map(n=>`<div class="card badge ${ee.d.badges.includes(n.id)?"got":""}"><span class="medal">${ee.d.badges.includes(n.id)?"\u{1F3C5}":"\u{1F512}"}</span><b>${n.name}</b><small>${n.desc}</small></div>`).join("")}</div><p class="sub" style="margin-top:14px">Best streak: ${ee.d.best} days \xB7 Best combo: \xD7${ee.d.bestCombo} \xB7 Lessons done: ${ee.d.done}</p>`,ae("#back").onclick=Ni}function Ea(){un("menu");let n=ee.d;ae("#screen").innerHTML=os()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>Settings</h2><div class="chap"><div class="mrow" style="justify-content:flex-start;flex-direction:column;align-items:stretch;gap:10px">
  <button class="btn" id="sSound">Sound: ${n.sound?"On":"Off"}</button>
  <button class="btn" id="sGoal">Daily goal: ${n.goal} XP</button>
  <button class="btn" id="sOpen">Open every lesson: ${n.openAll?"On":"Off"}</button>
  <button class="btn" id="sPlain">Code colours: ${n.plainCode?"Off (plain text)":"On"}</button>
  <button class="btn ghost" id="sReset" style="border-color:#7a3040;color:#ffb0b0">Reset all progress</button></div>
  <p class="sub" style="margin-top:12px;text-align:left">Models: Quaternius and Kenney (CC0). Sounds: CC0 packs. The language you learn here is real JavaScript, the language of the web.</p></div>`,ae("#back").onclick=Ni,ae("#sSound").onclick=()=>{n.sound=!n.sound,Ru(n.sound),ee.save(),Ea()},ae("#sGoal").onclick=()=>{let e=[150,300,500,800];n.goal=e[(e.indexOf(n.goal)+1)%e.length],ee.save(),Ea()},ae("#sOpen").onclick=()=>{n.openAll=!n.openAll,ee.save(),Ea()},ae("#sPlain").onclick=()=>{n.plainCode=!n.plainCode,ee.save(),Ea()},ae("#sReset").onclick=()=>{let e=Ps('<h2>Reset everything?</h2><p>This clears your XP, gems, stars, heroes and saved code on this device.</p><div class="mrow"><button class="btn" id="no">Keep it</button><button class="btn" id="yes" style="background:#7a2030">Reset</button></div>');e.querySelector("#no").onclick=Vt,e.querySelector("#yes").onclick=()=>{localStorage.removeItem("runecode.v1"),location.reload()}}}var U=null,ww=["{","}","(",")",";",'"',"=","+","-","<",">","!","[","]",".",",","&&","||","===","=>","\u21E5"];function xc(n,e,t){let i=n.chapters[e].lessons[t];Vt(),Ir(),ri(),U={c:n,ci:e,li:t,L:i,kind:i.kind,runs:0,fails:0,hints:ee.d.hints[i.id]||0,attempt:0,codeKey:i.id},Sm(i.title,i.goal,ee.d.code[i.id]??i.starter,i.chips,i.concept),U.kind==="path"?Wu():U.kind==="lab"?Tm(i.tests.length):U.kind==="magic"&&Cm()}function Sm(n,e,t,i,s){un("lesson"),ae("#vTitle").textContent=n,ae("#goalBar .gt").innerHTML=`<b>Goal:</b> ${e}`,it.set(t||""),Sw(i),ae("#console").innerHTML='<span class="dim">Press \u25B6 Run to cast your code.</span>',ae("#vSpeed").textContent=(ee.d.speed||1)+"\xD7",ae("#playBtn").classList.toggle("hidden",!U.build),ae("#runBtn").disabled=!1,ae("#boardTag").classList.remove("on"),ae("#coord").style.display="none",ae("#hintBtn").classList.remove("pulse"),s&&(!ee.d.seenIntro[U.codeKey]||!s.text)&&s.text&&Mm(s)}function Sw(n){let e=(n&&n.length?n:U.kind==="magic"?['spawn("tree", 0, 0);',`for (let i = 0; i < 5; i++) {
  
}`,`onFrame((dt, time) => {
  
});`,"random(-5, 5)","Math.cos()","Math.sin()","console.log();"]:["console.log();",`function name() {
  
}`,"return ",`if () {
  
}`,` else {
  
}`,`for (let i = 0; i < 3; i++) {
  
}`,"let ","const "]).map(t=>`<button class="chip" data-t="${ft(t)}">${ft(t.split(`
`)[0].replace(/\s+$/,"")+(t.includes(`
`)?" \u2026 }":""))}</button>`).join("");ae("#chips").innerHTML=e+ww.map(t=>`<button class="chip sym" data-t="${ft(t)}">${ft(t)}</button>`).join(""),ae("#chips").querySelectorAll(".chip").forEach(t=>{t.onpointerdown=i=>i.preventDefault(),t.onclick=()=>{let i=t.dataset.t;me("click",.25),i==="\u21E5"?it.insertRaw("  "):t.classList.contains("sym")?it.insertRaw(i):it.insert(i)}})}function Mm(n){ee.d.seenIntro[U.codeKey]=1,ee.save();let e=Ps(`<div class="kicker">${U.L&&U.L.boss?"Trial":"New spell"}</div><h2>${n.title}</h2><p>${n.text}</p>${n.example?`<pre>${fc(n.example)}</pre>`:""}<div class="mrow"><button class="btn gold" id="go">Let's go!</button></div>`);e.querySelector("#go").onclick=()=>{me("confirm",.5),Vt()}}function Sn(n,e=""){let t=ae("#console");t.querySelector(".dim")&&t.children.length===1&&(t.innerHTML="");let i=document.createElement("div");i.className=e,i.innerHTML=n,t.appendChild(i),t.scrollTop=1e6}function Mw(){ae("#console").innerHTML=""}function Aw(){ae("#runBtn").onclick=()=>{U&&(me("spell",.4),it.ta.blur(),Tw())},ae("#hintBtn").onclick=()=>U&&Em(),ae("#undoBtn").onclick=()=>it.undo(),ae("#resetBtn").onclick=()=>{if(!U)return;let e=Ps('<h2>Start this code over?</h2><p>Your code goes back to how the lesson started.</p><div class="mrow"><button class="btn" id="no">Cancel</button><button class="btn gold" id="yes">Start over</button></div>');e.querySelector("#no").onclick=Vt,e.querySelector("#yes").onclick=()=>{Vt(),it.set(U.build?ju(U.B,U.si,!0):U.L.starter||""),ee.d.code[U.codeKey]=it.value,ee.save(),U.kind==="path"&&Wu(),U.kind==="magic"&&Cm()}},ae("#infoBtn").onclick=()=>U&&U.L&&U.L.concept&&Mm(U.L.concept),ae("#playBtn").onclick=()=>U&&U.build&&wc(),ae("#vBack").onclick=()=>{me("click",.4),Am()},ae("#vSpeed").onclick=()=>{let e=[1,2,4];ee.d.speed=e[(e.indexOf(ee.d.speed||1)+1)%e.length],ae("#vSpeed").textContent=ee.d.speed+"\xD7",Jt.speed=ee.d.speed,ee.save()},ae("#vCam").onclick=()=>{U&&U.kind==="path"&&Jt.m?ie.frameOn(Jt.cx,Jt.cz,Math.max(Jt.m.w,Jt.m.h)*hn,{yaw:.35,pitch:.95}):U&&U.kind==="magic"&&ie.frameOn(0,0,18,{yaw:.5,pitch:.85})},ae("#vZin").onclick=()=>ie.zoom(.85),ae("#vZout").onclick=()=>ie.zoom(1.18);let n=null;ie.canvas.addEventListener("pointerdown",e=>{n={x:e.clientX,y:e.clientY,t:performance.now()}}),ie.canvas.addEventListener("pointerup",e=>{if(!(!n||!U||U.kind!=="magic")){if(Math.hypot(e.clientX-n.x,e.clientY-n.y)<8&&performance.now()-n.t<400){let t=ie.toWorld(e.clientX,e.clientY);if(t){let i=Math.round(t.x*10)/10,s=Math.round(t.z*10)/10,r=ae("#coord");r.style.display="block",r.textContent=`x: ${i}  z: ${s}`,U.world&&!U.world.error&&(U.world.tap(i,s),U.world.error&&ss(U.world.error))}}n=null}})}function Am(){if(document.body.classList.contains("game")){ri(),U&&U.build?(un("lesson"),Ra(U.B,U.si,!0)):Xu();return}if(U&&U.duel)return Vu(),vc();if(U&&U.build)return ri(),Im(U.B);if(U&&U.c){let n=U.c;return ri(),_m(n)}Ni()}function Em(){let n=U.L,e=U.hints,t=(n.hints||[]).filter(Boolean),i=e===0?0:e===1?5:10,s=U.fails>=3,r=t.slice(0,e).map((c,l)=>`<div class="hint"><b>Hint ${l+1}:</b> ${ft(c)}</div>`).join(""),a=e<t.length,o=Ps(`<h2>\u{1F4A1} Hints</h2>${r||"<p>Stuck? A hint costs a little and makes this lesson a 2-star max.</p>"}<div class="mrow">${a?`<button class="btn gold" id="next">Show hint ${e+1}${i?` \xB7 \u{1F48E} ${i}`:" (free)"}</button>`:""}<button class="btn" id="sol">Show a solution${s?" (free)":" \xB7 \u{1F48E} 15"}</button><button class="btn ghost" id="close">Close</button></div>`);o.querySelector("#close").onclick=Vt,a&&(o.querySelector("#next").onclick=()=>{if(i&&!ee.spend(i))return Fn(`You need \u{1F48E} ${i}`);U.hints++,ee.d.hints[n.id]=U.hints,ee.save(),me("click",.5),Em()}),o.querySelector("#sol").onclick=()=>{if(!s&&!ee.spend(15))return Fn("You need \u{1F48E} 15");U.hints=Math.max(U.hints,3),ee.d.hints[n.id]=U.hints,ee.save(),it.set(U.build?Nw():n.solution),ee.d.code[U.codeKey]=it.value,Vt(),Fn("Here is one way to do it. Read it, then press Run!")}}function ss(n,e){Sn(`\u26A0\uFE0F ${ft(n.message)}${n.line?` <span class="dim">(line ${n.line})</span>`:""}`,"err"),n.line&&it.showError(n.line),me("impact",.4)}function Is(){U.fails++,U.firstTry=!1,U.fails>=2&&ae("#hintBtn").classList.add("pulse"),ae("#runBtn").disabled=!1}function Ew(n={}){let e=1,t=U.L;return U.kind==="path"?(!t.par||ac(it.value)<=t.par+1)&&e++:U.runs<=3&&e++,U.hints===0&&e++,Math.min(3,e)}function Wu(n){let e=U.L,t=n||(e.maps?e.maps(U.attempt)[0]:e.map);Jt.build(t,{theme:U.c.chapters[U.ci].theme,rules:e.rules,skin:ee.d.skin,keepCam:!!n}),Jt.speed=ee.d.speed||1,Jt.bubble=xm;let i=ae("#boardTag");e.maps&&(i.textContent="Random boards: your code is tested on 3",i.classList.add("on"))}function Tw(){if(U.runs++,it.clearMarks(),Mw(),Ir(),U.kind==="path")return Cw();if(U.kind==="lab"||U.build)return kw();if(U.kind==="magic")return Pw()}function Cw(){let n=U.L,e=n.maps?{...n,maps:()=>n.maps(U.attempt)}:n,t=Zp(e,it.value);U.attempt++;let i=t.show;if(i.result&&i.result.kind==="syntax")return ss({message:i.result.msg,line:i.result.line}),Is();if(ae("#runBtn").disabled=!0,Wu(i.rows),Jt.speed=ee.d.speed||1,n.maps){let s=t.sims.indexOf(i);ae("#boardTag").textContent=t.ok?`Board 1 of ${t.total}: your code passed all ${t.total}`:`Board ${s+1} of ${t.total}`}Jt.play(i.log,s=>it.showLine(s),()=>{if(it.showLine(0),ae("#runBtn").disabled=!1,t.ok){qu();return}let s=i.result||{msg:"Something went wrong."};if(t.soft){Sn(`\u{1F31F} ${ft(t.soft)}`,"ok"),me("bell",.4),Is();return}Sn(`\u274C ${ft(s.msg)}`,"bad"),s.line&&it.showError(s.line),n.maps&&t.passed&&Sn(`<span class="dim">Passed ${t.passed} of ${t.total} boards.</span>`),me("lose",.35),Is()})}var rs=null;function Tm(n){ie.newScene("dungeon"),ie.input=null,ie.cam.mode="orbit",ie.ground.position.y=-.01,ie.cam.minD=4,ie.cam.maxD=24;for(let c=-4;c<=4;c++)for(let l=-3;l<=2;l++)ie.add("floor",c,l,{static:!0,rot:(c+l&1)*Math.PI/2});for(let c=-4;c<=4;c+=2)ie.add("column",c,-3.6,{static:!0,scale:.8});ie.add("torch",-4.5,-1,{static:!0}),ie.add("torch",4.5,-1,{static:!0});let e=ie.add(ee.d.skin,0,1.6);e.root.rotation.y=Math.PI;let t=ie.add("chest",0,-2.4,{scale:1.6}),i=null;t.root.traverse(c=>{/Top/i.test(c.name)&&(i=c)});let s=[],r=Math.min(7,n*1.3);for(let c=0;c<n;c++){let l=n===1?0:-r/2+c*(r/(n-1));ie.add("pedestal",l,-.6,{static:!0});let u=ie.add("crystal",l,-.6,{y:.62});u.glow(5921418,.2),s.push(u)}ie.frameOn(0,-.5,9,{instant:!0,yaw:0,pitch:.75,dist:9});let a=0,o=c=>{a+=c,s.forEach((l,u)=>{l.root.rotation.y+=c*(l.lit?3:.5),l.root.position.y=.62+(l.lit?Math.sin(a*3+u)*.06:0)}),rs&&rs.open&&i&&(i.rotation.x=Math.max(i.rotation.x-c*3,-1.9))};ie.updaters.add(o),rs={hero:e,chest:t,lid:i,crystals:s,open:!1}}function Rw(n,e){let{crystals:t,hero:i}=rs,s=0;t.forEach(a=>{a.lit=!1,a.root.traverse(o=>{o.isMesh&&(o.material.emissive.set(5921418),o.material.emissiveIntensity=.2)})});let r=()=>{if(!U||!rs||rs.crystals!==t)return;if(s>=n.length)return e();let a=n[s],o=t[s];o&&(o.lit=a.ok,o.root.traverse(c=>{c.isMesh&&(c.material.emissive.set(a.ok?4915104:16726586),c.material.emissiveIntensity=a.ok?1.1:.8)})),me(a.ok?"coin":"impact",.45,1+s*.06),a.ok||i.play("hit",{once:!0,then:"idle"}),s++,setTimeout(r,280/Math.max(1,(ee.d.speed||1)*.7))};r()}function kw(){let n=U.build?U.step:U.L,e=im(n,it.value);if(e.error){ss(e.error);for(let t of e.out||[])Sn(ft(typeof t=="string"?t:JSON.stringify(t)));return Is()}for(let t of e.out)Sn(ft(typeof t=="string"?t:JSON.stringify(t)),"say");ae("#runBtn").disabled=!0,Rw(e.results,()=>{ae("#runBtn").disabled=!1;for(let t of e.results)Sn(`${t.ok?"\u2705":"\u274C"} ${ft(t.label)}${t.ok?"":` <span class="dim">\u2192 got ${ft(String(t.got))}</span>`}`,t.ok?"ok":"bad");if(e.ok){rs.open=!0,rs.hero.play("cheer"),me("holy",.6),setTimeout(()=>qu(),700);return}e.soft&&Sn(`\u{1F31F} ${ft(e.soft)}`,"ok"),me("lose",.3),Is()})}function Cm(){ie.newScene("meadow"),ie.input=null,ie.cam.mode="orbit",ie.ground.position.y=-.01,ie.cam.minD=5,ie.cam.maxD=45,ie.decorate(0,0,16,40,60,["tree","tree2","pine","bush","boulder","tree4"],5),ie.add("pedestal",0,0,{static:!0,scale:.4}),ie.frameOn(0,0,18,{instant:!0,yaw:.5,pitch:.85}),U.world=null,U.models=new Map,U.magicTick&&ie.updaters.delete(U.magicTick),U.magicTick=n=>{let e=U&&U.world;e&&(e.error||(e.step(n),e.error&&ss(e.error)),Iw(e))},ie.updaters.add(U.magicTick)}function Iw(n){n.skyName&&n._sky!==n.skyName&&(n._sky=n.skyName,ie.setSky(n.skyName)||Sn(`\u26A0\uFE0F sky("${ft(n.skyName)}") isn't a sky I know. Try meadow, sunset, night, snow or desert.`,"err"));for(let e of n.things){let t=U.models.get(e);if(e.gone){t&&(ie.remove(t),U.models.delete(e));continue}t||(t=ie.add(pa(e.kind),e.x,e.z),(e.kind==="crystal"||e.kind==="gem")&&t.glow(5953791,.6),U.models.set(e,t),t.lastAnim=null),t.root.position.set(+e.x||0,+e.y||0,+e.z||0),t.root.rotation.y=(+e.turn||0)*Math.PI/180;let i=Math.max(.05,Math.min(20,+e.size||1));t.root.scale.setScalar(i),t.lastAnim!==e.anim&&(t.lastAnim=e.anim,t.play(e.anim)),e.speech&&e.speechT>2.4&&e._said!==e.speechT&&(e._said=e.speechT,bw(t.root,e.speech,t.h*1.1+.2))}}function Pw(){let n=U.L,e=sm(n,it.value);for(let i of U.models.values())ie.remove(i);U.models.clear(),ie.setSky("meadow");let t=new wa().run(it.value);if(U.world=t,t.error||e.error)return ss(t.error||e.error),Is();for(let i of t.out)Sn(ft(i),"say");ae("#runBtn").disabled=!0,setTimeout(()=>{if(!(!U||U.world!==t)){ae("#runBtn").disabled=!1;for(let i of t.out.slice(0));for(let i of e.results)Sn(`${i.ok?"\u2705":"\u274C"} ${ft(i.label)}`,i.ok?"ok":"bad");if(e.ok){me("holy",.5),qu();return}e.soft&&Sn(`\u{1F31F} ${ft(e.soft)}`,"ok"),me("lose",.3),Is()}},Math.min(3500,n.simSecs?Math.min(n.simSecs,3)*1e3:900))}function qu(){let n=Ew(),e=U.fails===0,t=U.build?U.step.id:U.L.id,i=ee.finish(t,n,{firstTry:e,kind:U.L&&U.L.boss?"boss":"lesson"}),s="";if(U.c){let u=U.c.chapters[U.ci];ym(u)&&ee.chapterDone(u.id)&&(s=`<div class="lvup">\u{1F3C6} Chapter complete: ${ft(u.title)}!</div>`,ee.checkBadges(),ee.save())}U.build&&U.si===U.B.steps.length-1&&!ee.d.builds.includes(U.B.id)&&(ee.d.builds.push(U.B.id),ee.checkBadges(),ee.save(),s=`<div class="lvup">\u{1F3AE} You built ${ft(U.B.title)}!</div>`),me(i.levelUps?"level":"cheer",.6);let r=!!pm(),a=Ps(`<div class="kicker">${U.L&&U.L.boss?"Trial cleared":"Spell cast!"}</div><h2>${ft(U.build?U.step.title:U.L.title)}</h2>
    <div class="bigstars">${[0,1,2].map(u=>`<i class="${u<n?"on":""}" style="animation-delay:${.15+u*.2}s">\u2605</i>`).join("")}</div>
    <p style="text-align:center;font-size:13px;color:var(--dim);margin:0">\u2605 solved \xB7 \u2605 ${U.kind==="path"&&U.L.par?`${U.L.par} lines or fewer`:"3 runs or fewer"} \xB7 \u2605 no hints</p>
    <div class="gains"><span>+${i.xp} XP</span>${i.gems?`<span>+${i.gems} \u{1F48E}</span>`:""}${i.combo>1?`<span class="combo">Combo \xD7${i.combo}</span>`:""}${i.streakUp?`<span>\u{1F525} ${i.streak} day streak</span>`:""}</div>
    ${i.levelUps?`<div class="lvup">\u2B06\uFE0F Level ${ee.d.lvl}! You are now a ${ee.title}. +25 \u{1F48E}</div>`:""}${s}
    ${i.badges.map(u=>`<div class="lvup" style="color:var(--gold)">\u{1F3C5} New badge: ${ft(u.name)}</div>`).join("")}
    <div class="mrow"><button class="btn" id="again">Replay</button>${U.build?'<button class="btn mint" id="play">\u{1F3AE} Play game</button>':""}${r?'<button class="btn gold" id="next">Next \u203A</button>':'<button class="btn gold" id="map">Map</button>'}</div>`);a.querySelector("#again").onclick=()=>{Vt(),U.runs=0,U.fails=0};let o=a.querySelector("#next");o&&(o.onclick=()=>{Vt(),pm()()});let c=a.querySelector("#map");c&&(c.onclick=()=>{Vt(),Am()});let l=a.querySelector("#play");l&&(l.onclick=()=>{Vt(),wc()})}function pm(){if(U.build){let s=U.B,r=U.si+1;return r<s.steps.length?()=>Ra(s,r):null}let{c:n,ci:e,li:t}=U,i=n.chapters[e];return t+1<i.lessons.length?()=>xc(n,e,t+1):e+1<n.chapters.length&&Gu(n,e+1)?()=>xc(n,e+1,0):null}function vc(){un("menu"),ri(),_c();let n=Ta[3],e=t=>Ca()||!t.after||ee.d.chapters.includes(t.after)||ee.d.duels[t.after]||t.after==="p2"&&ee.d.chapters.includes("p2");ae("#screen").innerHTML=os()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${as(n.icon).replace("<img",'<img style="width:44px;height:44px"')}Rune Duels</h2><p class="sub">Answer right to strike. Wrong answers or running out of time let the monster hit back. You have 3 hearts.</p><div class="grid2">${is.map(t=>{let i=e(t),s=ee.d.duels[t.id];return`<button class="card ${i?"":"lock"}" data-d="${t.id}">${as(t.foe)}<b>${t.title}</b><small>${t.topic}</small><span class="stars">${s?Hu(s):""}</span><small>${i?s?"Won \xB7 fight again":"Fight!":"\u{1F512} "+mm(t.after)}</small></button>`}).join("")}</div>`,ae("#back").onclick=Ni,document.querySelectorAll("[data-d]").forEach(t=>t.onclick=()=>{let i=is.find(s=>s.id===t.dataset.d);if(!e(i))return Fn("\u{1F512} Learn that topic first: "+mm(i.after));me("confirm",.5),yc(i)})}function mm(n){for(let t of[Cs,_a])for(let i of t)if(i.id===n)return"finish "+i.title;let e=is.find(t=>t.id===n);return e?"beat "+e.title:""}var Kt=null;function yc(n){Vt(),Ir(),U={duel:!0,D:n},un("duel"),ae("#vTitle").textContent=n.title,ie.newScene("dungeon"),ie.input=null,ie.cam.mode="orbit",ie.ground.position.y=-.01;for(let r=-3;r<=3;r++)for(let a=-3;a<=3;a++)ie.add("floor",r,a,{static:!0,rot:(r+a&1)*Math.PI/2});for(let[r,a]of[[-3.6,-3.6],[3.6,-3.6],[-3.6,3.6],[3.6,3.6]])ie.add("column",r,a,{static:!0}),ie.add("torch",r*.9,a*.9,{static:!0});ie.decorate(0,0,7,22,26,["boulder","spire","ore"],9);let e=ie.add(ee.d.skin,0,1.8);e.root.rotation.y=Math.PI;let t=ie.add(n.foe,0,-1.6,{scale:n.boss?1.5:1.6});(n.foe==="dragon"||n.foe==="bee")&&(t.root.position.y=.5),ie.frameOn(0,0,6,{instant:!0,yaw:.9,pitch:.4,dist:8,y:.8});let i=n.qs.slice().sort(()=>Math.random()-.5),s=n.hp||6;Kt={D:n,hero:e,foe:t,pool:i,i:0,hp:s,max:s,hearts:3,combo:0,t:0,limit:25,locked:!1,wrongs:0},U.duelTick&&ie.updaters.delete(U.duelTick),U.duelTick=r=>Lw(r),ie.updaters.add(U.duelTick),Rm()}function Vu(){U&&U.duelTick&&ie.updaters.delete(U.duelTick),Kt=null}function Lw(n){if(!Kt||Kt.locked||ae("#modal").classList.contains("on"))return;Kt.t+=n;let e=ae("#duelPanel .timer b");e&&(e.style.width=Math.max(0,100-Kt.t/Kt.limit*100)+"%"),Kt.t>=Kt.limit&&km(-1)}function Rm(){let n=Kt;if(!n)return;n.i>=n.pool.length&&(n.pool=n.pool.concat(n.D.qs.slice().sort(()=>Math.random()-.5)));let e=n.pool[n.i];n.cur=e,n.t=0,n.locked=!1;let t=e.opts.map((i,s)=>s).sort(()=>Math.random()-.5);n.order=t,ae("#duelPanel").innerHTML=`<div class="dtop"><span class="hearts">${"\u2665".repeat(n.hearts)}<span style="color:#3a2f63">${"\u2665".repeat(3-n.hearts)}</span></span><div class="foeHp"><b style="width:${n.hp/n.max*100}%"></b></div><span>${n.combo>1?`<span class="combo">\xD7${n.combo}</span>`:""}</span></div><div class="timer"><b style="width:100%"></b></div>
  <div class="qcard"><div class="q">${ft(e.q)}</div>${e.code?`<pre>${fc(e.code)}</pre>`:""}</div><div class="opts">${t.map(i=>`<button class="opt" data-i="${i}">${ft(e.opts[i])}</button>`).join("")}</div><div id="why" style="min-height:20px;font-size:13.5px;color:var(--dim)"></div>`,document.querySelectorAll(".opt").forEach(i=>i.onclick=()=>km(+i.dataset.i))}function km(n){let e=Kt;if(!e||e.locked)return;e.locked=!0;let t=e.cur,i=n===t.a;document.querySelectorAll(".opt").forEach(s=>{let r=+s.dataset.i;r===t.a?s.classList.add("right"):r===n&&s.classList.add("wrong"),s.disabled=!0}),ae("#why").innerHTML=(i?"\u2705 ":n<0?"\u231B Too slow! ":"\u274C ")+ft(t.why),i?(e.combo++,e.hp-=e.combo>=3?2:1,e.hero.play("attack",{once:!0,then:"idle"}),me("swing",.6),setTimeout(()=>{Kt&&(e.foe.play("hit",{once:!0,then:"idle"}),me("hit",.7))},350),e.combo>=3&&Fn(`Combo \xD7${e.combo}: double damage!`,1200)):(e.combo=0,e.hearts--,e.wrongs++,e.foe.play("attack",{once:!0,then:"idle"}),me("swing",.5),setTimeout(()=>{Kt&&(e.hero.play("hit",{once:!0,then:"idle"}),me("hurt",.7))},350)),e.i++,setTimeout(()=>{if(!(!Kt||Kt!==e)){if(e.hp<=0)return gm(!0);if(e.hearts<=0)return gm(!1);Rm()}},i?1300:2600)}function gm(n){let e=Kt;if(e.locked=!0,n){e.foe.play("die",{once:!0}),e.hero.play("cheer"),me("bigkill",.6);let t=e.hearts,i=ee.d.duels[e.D.id]||0;ee.d.duels[e.D.id]=Math.max(i,t);let s=ee.finish(e.D.id,t,{firstTry:e.wrongs===0,kind:e.D.boss?"boss":"lesson"}),r=Ps(`<div class="kicker">Victory</div><h2>${ft(e.D.title)} defeated!</h2><div class="bigstars">${[0,1,2].map(a=>`<i class="${a<t?"on":""}" style="animation-delay:${.15+a*.2}s">\u2605</i>`).join("")}</div><p style="text-align:center;font-size:13px;color:var(--dim);margin:0">One star for each heart left</p><div class="gains"><span>+${s.xp} XP</span>${s.gems?`<span>+${s.gems} \u{1F48E}</span>`:""}${s.streakUp?`<span>\u{1F525} ${s.streak}</span>`:""}</div>${s.levelUps?`<div class="lvup">\u2B06\uFE0F Level ${ee.d.lvl}!</div>`:""}${s.badges.map(a=>`<div class="lvup" style="color:var(--gold)">\u{1F3C5} ${ft(a.name)}</div>`).join("")}<div class="mrow"><button class="btn" id="again">Fight again</button><button class="btn gold" id="list">Duels</button></div>`);r.querySelector("#again").onclick=()=>{Vt(),yc(e.D)},r.querySelector("#list").onclick=()=>{Vt(),Vu(),vc()}}else{e.hero.play("die",{once:!0}),me("lose",.6);let t=Ps(`<h2>Defeated\u2026</h2><p>The ${ft(e.D.title)} wins this time. Each wrong answer showed why; read them, then try again. Leaving a duel never costs you anything.</p><div class="mrow"><button class="btn gold" id="again">Try again</button><button class="btn" id="list">Duels</button></div>`);t.querySelector("#again").onclick=()=>{Vt(),yc(e.D)},t.querySelector("#list").onclick=()=>{Vt(),Vu(),vc()}}}function Xu(){un("menu"),ri(),_c();let n=Ta[4];ae("#screen").innerHTML=os()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${as(n.icon).replace("<img",'<img style="width:44px;height:44px"')}Build a Classic</h2><p class="sub">Each game is built one function at a time. Play it after every step and watch it come alive. These are original games in famous genres.</p><div class="grid2">${Rr.map(e=>{let t=e.steps.filter(i=>Li(i.id)).length;return`<button class="card" data-b="${e.id}">${as(e.icon)}<b>${e.title}</b><small>${e.genre} \xB7 ${t}/${e.steps.length} steps</small><small>${ee.d.builds.includes(e.id)?"\u2705 Built!":""}</small></button>`}).join("")}</div>`,ae("#back").onclick=Ni,document.querySelectorAll("[data-b]").forEach(e=>e.onclick=()=>{me("confirm",.5),Im(Rr.find(t=>t.id===e.dataset.b))})}function Im(n){un("menu"),ri(),U=null;let e="",t=i=>Ca()||i===0||Li(n.steps[i-1].id);ae("#screen").innerHTML=os()+`<h2 class="hd"><button class="btn" id="back">\u2039</button>${as(n.icon).replace("<img",'<img style="width:44px;height:44px"')}${n.title}</h2><p class="sub">${ft(n.blurb)}</p><div class="menuRow" style="margin:0 auto 12px"><button class="btn mint" id="playNow">\u{1F3AE} Play what you've built</button></div><div class="chap"><div class="nodes">${n.steps.map((i,s)=>{let r=t(s),a=ee.d.stars[i.id]||0;return(i.section&&i.section!==e?(e=i.section,`<div style="flex-basis:100%;font-weight:900;color:var(--gold);margin-top:6px">${ft(i.section)}</div>`):"")+`<button class="node ${a?"done":""} ${r&&!a?"next":""} ${r?"":"lock"}" data-i="${s}"><span class="c">${a?"\u2713":r?s+1:"\u{1F512}"}</span><span class="stars">${a?Hu(a):""}</span><small>${ft(i.title)}</small></button>`}).join("")}</div></div>`,ae("#back").onclick=Xu,ae("#playNow").onclick=()=>{U={build:!0,B:n,si:Math.max(0,n.steps.findIndex(i=>!Li(i.id)))},U.si<0&&(U.si=n.steps.length-1),U.fromMenu=!0,wc()},document.querySelectorAll("[data-i]").forEach(i=>i.onclick=()=>{let s=+i.dataset.i;if(!t(s))return Fn("\u{1F512} Finish the step before it first");me("confirm",.5),Ra(n,s)})}function ju(n,e,t){let i="build:"+n.id,s=n.steps[e],r=ee.d.code[i],a=()=>n.steps.slice(0,e).map(c=>c.solution).join(`

`)+(e?`

`:"");r==null&&(r=a());let o=new RegExp("function\\s+"+s.fn+"\\s*\\([^]*?\\n\\}\\n?");return t?(r=o.test(r)?r.replace(o,s.code):a()+s.code,r):(s.fn&&!new RegExp("function\\s+"+s.fn+"\\s*\\(").test(r)&&(r+=(r&&!r.endsWith(`

`)?r.endsWith(`
`)?`
`:`

`:"")+s.code),r)}function Nw(){let n=U.B,e=U.si,t=n.steps[e],i=it.value,s=new RegExp("function\\s+"+t.fn+"\\s*\\([^]*?\\n\\}\\n?");return s.test(i)?i.replace(s,t.solution+`
`):i+`
`+t.solution+`
`}function Ra(n,e,t){Vt(),Ir(),ri();let i=n.steps[e];U={build:!0,B:n,si:e,step:i,L:{title:i.title,concept:i.concept,hints:i.hints,solution:i.solution,starter:i.code},kind:"lab",runs:0,fails:0,hints:ee.d.hints[i.id]||0,codeKey:"build:"+n.id};let s=ju(n,e);ee.d.code[U.codeKey]=s,ee.save(),Sm(`${n.title}: ${i.title}`,i.goal,s,[`function ${i.fn}() {
  
}`,"return ",`if () {
  
}`,"Math.floor()","Math.max()","Math.min()","Math.abs()","Math.hypot()","const "],i.concept),Tm(i.tests.length),setTimeout(()=>{let r=it.value.lastIndexOf("function "+i.fn);if(r>=0){let a=it.value.slice(0,r).split(`
`).length;it.scrollTo(a+3)}},60)}var kr=null;function wc(){let n=U.B,e=ee.d.code["build:"+n.id]??ju(n,U.si),i=`
;return {${n.steps.map(l=>l.fn).map(l=>`${JSON.stringify(l)}: (typeof ${l} === "undefined" ? undefined : ${l})`).join(",")}};`,s=ns(e+i,["console","print"]),r={log(){},info(){},warn(){},error(){}};if(s.error)return un("lesson"),ss(s.error);let a;try{a=s.run([r,()=>{}])||{}}catch(l){U.fromMenu?Fn("Your code has an error. Open a step to fix it."):(un("lesson"),ss(l));return}for(let l of n.steps)!Li(l.id)&&l!==U.step&&(a[l.fn]=void 0);Vt(),Ir(),un("game"),ae("#vTitle").textContent=n.title,ae("#gameHud").innerHTML="";let o=(ee.d.gameSave=ee.d.gameSave||{})[n.id]=ee.d.gameSave[n.id]||{},c=cm[n.engine];kr=new c({stage:ie,hud:ae("#gameHud"),fns:a,G:s.G,save:o,persist:()=>ee.save(),onError:l=>{Fn("Your code hit a problem. Opening the code\u2026",2600),setTimeout(()=>{ri();let u=n.steps.findIndex(h=>l.message.includes(h.fn+"()"));Ra(n,u>=0?u:U.si),ss(l)},900)}}),kr.start(),me("confirm",.5)}function ri(){kr&&(kr.stop(),kr=null),ae("#gameHud").innerHTML="",ie&&(ie.input=null)}fw();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
