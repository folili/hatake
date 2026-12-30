/* three.js (c) 2010-2026 three.js authors, MIT License. 元のコードは walk/walk.mjs。node walk/build.cjs で作る。 */
var HatakeWalk=(()=>{var Tl=Object.defineProperty;var Hp=Object.getOwnPropertyDescriptor;var Wp=Object.getOwnPropertyNames;var Xp=Object.prototype.hasOwnProperty;var Al=(i,t)=>{for(var e in t)Tl(i,e,{get:t[e],enumerable:!0})},qp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wp(t))!Xp.call(i,s)&&s!==e&&Tl(i,s,{get:()=>t[s],enumerable:!(n=Hp(t,s))||n.enumerable});return i};var Yp=i=>qp(Tl({},"__esModule",{value:!0}),i);var My={};Al(My,{open:()=>_y});var pf=0,hh=1,mf=2;var Rs=1,gf=2,fr=3,cs=0,kn=1,Re=2,Cs=0,dr=1,uh=2,fh=3,dh=4,xf=5;var Is=100,_f=101,Mf=102,yf=103,vf=104,Sf=200,bf=201,wf=202,Ef=203,ph=204,mh=205,Tf=206,Af=207,Rf=208,Cf=209,If=210,Pf=211,Lf=212,Df=213,Nf=214,Co=0,Io=1,Po=2,nr=3,Lo=4,Do=5,No=6,Uo=7,ga=0,Uf=1,Of=2,Ci=0,gh=1,xh=2,_h=3,Mh=4,yh=5,vh=6,xa=7;var Sh=300,Ps=301,pr=302,pc=303,mc=304,ir=1e3,Ei=1001,Oo=1002,Mn=1003,Ff=1004;var _a=1005;var bn=1006,gc=1007;var _i=1008;var qn=1009,bh=1010,wh=1011,mr=1012,xc=1013,Mi=1014,ci=1015,yi=1016,_c=1017,Mc=1018,Ls=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,ti=1023,Hi=1026,Xi=1027,yc=1028,vc=1029,ls=1030,Sc=1031;var bc=1033,Ma=33776,ya=33777,va=33778,Sa=33779,wc=35840,Ec=35841,Tc=35842,Ac=35843,Rc=36196,Cc=37492,Ic=37496,Pc=37488,Lc=37489,ba=37490,Dc=37491,Nc=37808,Uc=37809,Oc=37810,Fc=37811,Bc=37812,zc=37813,kc=37814,Vc=37815,Gc=37816,Hc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,Zc=36492,Jc=36494,$c=36495,Kc=36283,jc=36284,wa=36285,Qc=36286;var kr=2300,Fo=2301,Ao=2302,th=2303,eh=2400,nh=2401,ih=2402;var Bf=3200;var Ea=0,zf=1,qi="",On="srgb",Vr="srgb-linear",Gr="linear",qe="srgb";var Ro=7680;var Ch=7682;var Ih=514;var kf=519,Vf=512,Gf=513,Hf=514,Ph=515,Wf=516,Xf=517,Lh=518,Dh=519,qf=35044;var Nh="300 es",si=2e3,sr=2001;function Zp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){let i=Hr("canvas");return i.style.display="block",i}var Pu={},rr=null;function Uh(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function Zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xe(...i){i=Zf(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=Zf(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fr(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,xe(...i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $f={[Co]:Co,[Po]:No,[Lo]:Lo,[nr]:Do,[Io]:Io,[No]:Po,[Uo]:Uo,[Do]:nr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Bo=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function $p(i,t){return(i%t+t)%t}function Cl(i,t,e){return(1-e)*i+e*t}function Kf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jp(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gh=class Gh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gh.prototype.isVector2=!0;var se=Gh,Bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||h!==f||c!==d||l!==m){let p=h*f+c*d+l*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,h=h*g+f*o,c=c*g+d*o,l=l*g+m*o,u=u*g+x*o}else{h=h*g+f*o,c=c*g+d*o,l=l*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=_,c*=_,l*=_,u*=_}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],c=n[s+2],l=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+l*u+h*d-c*f,t[e+1]=h*m+l*f+c*u-o*d,t[e+2]=c*m+l*d+o*f-h*u,t[e+3]=l*m-o*u-h*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(s/2),u=o(r/2),f=h(n/2),d=h(s/2),m=h(r/2);switch(a){case"XYZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"YXZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"ZXY":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"ZYX":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"YZX":this._x=f*l*u+c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u-f*d*m;break;case"XZY":this._x=f*l*u-c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u+f*d*m;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],l=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+l)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,l=e._w;return this._x=n*l+a*o+s*c-r*h,this._y=s*l+a*h+r*o-n*c,this._z=r*l+a*c+n*h-s*o,this._w=a*l-n*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-e;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);h=Math.sin(h*c)/l,e=Math.sin(e*c)/l,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*n),l=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+h*c+a*u-o*l,this.y=n+h*l+o*c-r*u,this.z=s+h*u+r*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var rt=Hh,Il=new rt,Lu=new Bn,Wh=class Wh{constructor(t,e,n,s,r,a,o,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c)}set(t,e,n,s,r,a,o,h,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],y=s[4],M=s[7],b=s[2],v=s[5],S=s[8];return r[0]=a*x+o*_+h*b,r[3]=a*p+o*y+h*v,r[6]=a*g+o*M+h*S,r[1]=c*x+l*_+u*b,r[4]=c*p+l*y+u*v,r[7]=c*g+l*M+u*S,r[2]=f*x+d*_+m*b,r[5]=f*p+d*y+m*v,r[8]=f*g+d*M+m*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-n*r*l+n*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],u=l*a-o*c,f=o*h-l*r,d=c*r-a*h,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-l*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(l*e-s*h)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*h-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var Se=Wh,Pl=new Se,Du=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:qe,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var ze=Qp();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=Hr("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ll(s[a].image)):r.push(Ll(s[a]))}else r=Ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var e0=0,Dl=new rt,Hn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=bn,a=_i,o=ti,h=qn,c=i.DEFAULT_ANISOTROPY,l=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=gr(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Sh;Hn.DEFAULT_ANISOTROPY=1;var Xh=class Xh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],l=h[4],u=h[8],f=h[1],d=h[5],m=h[9],x=h[2],p=h[6],g=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,b=(g+1)/2,v=(l+f)/4,S=(u+x)/4,w=(m+p)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=S/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=S/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(f-l)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Be(this.x,t.x,e.x),this.y=Be(this.y,t.y,e.y),this.z=Be(this.z,t.z,e.z),this.w=Be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Be(this.x,t,e),this.y=Be(this.y,t,e),this.z=Be(this.z,t,e),this.w=Be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xh.prototype.isVector4=!0;var en=Xh,ko=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var dc=class dc{constructor(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p)}set(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=h,g[2]=c,g[6]=l,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*l,d=a*u,m=o*l,x=o*u;e[0]=h*l,e[4]=-h*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*h,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*h}else if(t.order==="YXZ"){let f=h*l,d=h*u,m=c*l,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*l,d=h*u,m=c*l,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*l,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*l,d=a*u,m=o*l,x=o*u;e[0]=h*l,e[4]=m*c-d,e[8]=f*c+x,e[1]=h*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,d=a*c,m=o*h,x=o*c;e[0]=h*l,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*h,d=a*c,m=o*h,x=o*c;e[0]=h*l,e[4]=-u,e[8]=c*l,e[1]=f*u+x,e[5]=a*l,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ji.crossVectors(n,Jn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ji.crossVectors(n,Jn)),ji.normalize(),eo.crossVectors(Jn,ji),s[0]=ji.x,s[4]=eo.x,s[8]=Jn.x,s[1]=ji.y,s[5]=eo.y,s[9]=Jn.y,s[2]=ji.z,s[6]=eo.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],y=n[7],M=n[11],b=n[15],v=s[0],S=s[4],w=s[8],E=s[12],T=s[1],I=s[5],P=s[9],R=s[13],A=s[2],B=s[6],z=s[10],V=s[14],U=s[3],O=s[7],G=s[11],D=s[15];return r[0]=a*v+o*T+h*A+c*U,r[4]=a*S+o*I+h*B+c*O,r[8]=a*w+o*P+h*z+c*G,r[12]=a*E+o*R+h*V+c*D,r[1]=l*v+u*T+f*A+d*U,r[5]=l*S+u*I+f*B+d*O,r[9]=l*w+u*P+f*z+d*G,r[13]=l*E+u*R+f*V+d*D,r[2]=m*v+x*T+p*A+g*U,r[6]=m*S+x*I+p*B+g*O,r[10]=m*w+x*P+p*z+g*G,r[14]=m*E+x*R+p*V+g*D,r[3]=_*v+y*T+M*A+b*U,r[7]=_*S+y*I+M*B+b*O,r[11]=_*w+y*P+M*z+b*G,r[15]=_*E+y*R+M*V+b*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],l=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=h*d-c*f,y=o*d-c*u,M=o*f-h*u,b=a*d-c*l,v=a*f-h*l,S=a*u-o*l;return e*(x*_-p*y+g*M)-n*(m*_-p*b+g*v)+s*(m*y-x*b+g*S)-r*(m*M-x*v+p*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],h=t[2],c=t[6],l=t[10];return e*(a*l-o*c)-n*(r*l-o*h)+s*(r*c-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,y=e*h-s*a,M=e*c-r*a,b=n*h-s*o,v=n*c-r*o,S=s*c-r*h,w=l*x-u*m,E=l*p-f*m,T=l*g-d*m,I=u*p-f*x,P=u*g-d*x,R=f*g-d*p,A=_*R-y*P+M*I+b*T-v*E+S*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/A;return t[0]=(o*R-h*P+c*I)*B,t[1]=(s*P-n*R-r*I)*B,t[2]=(x*S-p*v+g*b)*B,t[3]=(f*v-u*S-d*b)*B,t[4]=(h*T-a*R-c*E)*B,t[5]=(e*R-s*T+r*E)*B,t[6]=(p*M-m*S-g*y)*B,t[7]=(l*S-f*M+d*y)*B,t[8]=(a*P-o*T+c*w)*B,t[9]=(n*T-e*P-r*w)*B,t[10]=(m*v-x*M+g*_)*B,t[11]=(u*M-l*v-d*_)*B,t[12]=(o*E-a*I-h*w)*B,t[13]=(e*I-n*E+s*w)*B,t[14]=(x*y-m*b-p*_)*B,t[15]=(l*b-u*y+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,c=r*a,l=r*o;return this.set(c*a+n,c*o-s*h,c*h+s*o,0,c*o+s*h,l*o+n,l*h-s*a,0,c*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,l=a+a,u=o+o,f=r*c,d=r*l,m=r*u,x=a*l,p=a*u,g=o*u,_=h*c,y=h*l,M=h*u,b=n.x,v=n.y,S=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+M)*b,s[2]=(m-y)*b,s[3]=0,s[4]=(d-M)*v,s[5]=(1-(f+g))*v,s[6]=(p+_)*v,s[7]=0,s[8]=(m+y)*S,s[9]=(p-_)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),h=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,l=1/o,u=1/h;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=l,fi.elements[5]*=l,fi.elements[6]*=l,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=h,this}makePerspective(t,e,n,s,r,a,o=si,h=!1){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(h)m=r/(a-r),x=a*r/(a-r);else if(o===si)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=si,h=!1){let c=this.elements,l=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(h)m=1/(a-r),x=a/(a-r);else if(o===si)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===sr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};dc.prototype.isMatrix4=!0;var Ne=dc,Vs=new rt,fi=new Ne,n0=new rt(0,0,0),i0=new rt(1,1,1),ji=new rt,eo=new rt,Jn=new rt,Uu=new Ne,Ou=new Bn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s0=0,Fu=new rt,Gs=new Bn,Fi=new Ne,no=new rt,Cr=new rt,r0=new rt,a0=new Bn,Bu=new rt(1,0,0),zu=new rt(0,1,0),ku=new rt(0,0,1),Vu={type:"added"},o0={type:"removed"},Hs={type:"childadded",child:null},Nl={type:"childremoved",child:null},wn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Wn,n=new Bn,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Se}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Cr,no,this.up):Fi.lookAt(no,Cr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let u=h[c];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),l=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new rt(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},io={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=$p(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return ze.workingToColorSpace(Pn.copy(this),t),Math.round(Be(Pn.r*255,0,255))*65536+Math.round(Be(Pn.g*255,0,255))*256+Math.round(Be(Pn.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=On){ze.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(io);let n=Cl(Qi.h,io.h,e),s=Cl(Qi.s,io.s,e),r=Cl(Qi.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new xt;xt.NAMES=jf;var qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yr=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new rt,Bi=new rt,Ol=new rt,zi=new rt,Ws=new rt,Xs=new rt,Gu=new rt,Fl=new rt,Bl=new rt,zl=new rt,kl=new en,Vl=new en,Gl=new en,is=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Bi.subVectors(n,e),Ol.subVectors(t,e);let a=di.dot(di),o=di.dot(Bi),h=di.dot(Ol),c=Bi.dot(Bi),l=Bi.dot(Ol),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*h-o*l)*f,m=(a*l-o*h)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,zi.x),h.addScaledVector(a,zi.y),h.addScaledVector(o,zi.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return kl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),kl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Bi.subVectors(t,e),di.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),di.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),Fl.subVectors(t,n);let h=Ws.dot(Fl),c=Xs.dot(Fl);if(h<=0&&c<=0)return e.copy(n);Bl.subVectors(t,s);let l=Ws.dot(Bl),u=Xs.dot(Bl);if(l>=0&&u<=l)return e.copy(s);let f=h*u-l*c;if(f<=0&&h>=0&&l<=0&&h-l>0)return a=h/(h-l),e.copy(n).addScaledVector(Ws,a);zl.subVectors(t,r);let d=Ws.dot(zl),m=Xs.dot(zl);if(m>=0&&d<=m)return e.copy(r);let x=d*c-h*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Xs,o);let p=l*m-d*u;if(p<=0&&u-l>=0&&d-m>=0)return Gu.subVectors(r,s),o=(u-l)/(u-l+(d-m)),e.copy(s).addScaledVector(Gu,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),ro.subVectors(this.max,Ir),qs.subVectors(t.a,Ir),Ys.subVectors(t.b,Ir),Zs.subVectors(t.c,Ir),ts.subVectors(Ys,qs),es.subVectors(Zs,Ys),_s.subVectors(qs,Zs);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-_s.z,_s.y,ts.z,0,-ts.x,es.z,0,-es.x,_s.z,0,-_s.x,-ts.y,ts.x,0,-es.y,es.x,0,-_s.y,_s.x,0];return!Hl(e,qs,Ys,Zs,ro)||(e=[1,0,0,0,1,0,0,0,1],!Hl(e,qs,Ys,Zs,ro))?!1:(ao.crossVectors(ts,es),e=[ao.x,ao.y,ao.z],Hl(e,qs,Ys,Zs,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],pi=new rt,so=new Ai,qs=new rt,Ys=new rt,Zs=new rt,ts=new rt,es=new rt,_s=new rt,Ir=new rt,ro=new rt,ao=new rt,Ms=new rt;function Hl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),h=t.dot(Ms),c=e.dot(Ms),l=n.dot(Ms);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var cn=new rt,oo=new se,l0=0,Je=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.array)}};var Zr=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ln=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},h0=new Ai,Pr=new rt,Wl=new rt,gi=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):h0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Wl)),this.expandByPoint(Pr.copy(t.center).sub(Wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},u0=0,ii=new Ne,Xl=new wn,Js=new rt,$n=new Ai,Lr=new Ai,xn=new rt,nn=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?Jr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors($n.min,Lr.min),$n.expandByPoint(xn),xn.addVectors($n.max,Lr.max),$n.expandByPoint(xn)):($n.expandByPoint(Lr.min),$n.expandByPoint(Lr.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)xn.fromBufferAttribute(o,c),h&&(Js.fromBufferAttribute(t,c),xn.add(Js)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new rt,h[E]=new rt;let l=new rt,u=new rt,f=new rt,d=new se,m=new se,x=new se,p=new rt,g=new rt;function _(E,T,I){c[E]=c[T]=c[I]=1,l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),u.sub(l),f.sub(l),m.sub(d),x.sub(d);let P=1/(m.x*x.y-x.x*m.y);isFinite(P)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(P),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(P),o[E].add(p),o[T].add(p),o[I].add(p),h[E].add(g),h[T].add(g),h[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,T=y.length;E<T;++E){let I=y[E],P=I.start,R=I.count;for(let A=P,B=P+R;A<B;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new rt,b=new rt,v=new rt,S=new rt;function w(E){v.fromBufferAttribute(s,E),S.copy(v);let T=o[E];M.copy(T),M.sub(v.multiplyScalar(v.dot(T))).normalize(),b.crossVectors(S,T);let P=b.dot(h[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,P)}for(let E=0,T=n.count;E<T;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new rt,r=new rt,a=new rt,o=new rt,h=new rt,c=new rt,l=new rt,u=new rt;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(l),h.add(l),c.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,h){let c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(h.length*l),d=0,m=0;for(let x=0,p=h.length;x<p;x++){o.isInterleavedBufferAttribute?d=h[x]*o.data.stride+o.offset:d=h[x]*l;for(let g=0;g<l;g++)f[m++]=c[d++]}return new Je(f,l,u)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let l=0,u=c.length;l<u;l++){let f=c[l],d=t(f,n);h.push(d)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];l.push(d.toJSON(t.data))}l.length>0&&(s[h]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],u=r[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ql=new rt,f0=new rt,d0=new Se,mi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ql.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d0.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},p0=0,ri=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=dr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new rt,Yl=new rt,co=new rt,lo=new rt,$r=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yl.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),lo.copy(this.origin).sub(Yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=lo.dot(this.direction),h=-lo.dot(co),c=lo.lengthSq(),l=Math.abs(1-a*a),u,f,d,m;if(l>0)if(u=a*h-o,f=a*o-h,m=r*l,u>=0)if(f>=-m)if(f<=m){let x=1/l;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*h)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Yl).addScaledVector(co,f),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),l>=0?(r=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,h=o.x,c=o.y,l=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(h),b=Math.abs(c),v=Math.abs(l),S,w,E,T,I,P,R,A,B,z,V,U;if(M>=b&&M>=v?(E=h,P=u,B=m,U=g,h>=0?(S=c,w=l,T=f,I=d,R=x,A=p,z=_,V=y):(S=l,w=c,T=d,I=f,R=p,A=x,z=y,V=_)):b>=v?(E=c,P=f,B=x,U=_,c>=0?(S=l,w=h,T=d,I=u,R=p,A=m,z=y,V=g):(S=h,w=l,T=u,I=d,R=m,A=p,z=g,V=y)):(E=l,P=d,B=p,U=y,l>=0?(S=h,w=c,T=u,I=f,R=m,A=x,z=g,V=_):(S=c,w=h,T=f,I=u,R=x,A=m,z=_,V=g)),E===0)return null;let O=S/E,G=w/E,D=1/E,k=T-O*P,q=I-G*P,X=R-O*B,H=A-G*B,K=z-O*U,ot=V-G*U,et=K*H-ot*X,lt=k*ot-q*K,gt=X*q-H*k;if(s){if(et<0||lt<0||gt<0)return null}else if((et<0||lt<0||gt<0)&&(et>0||lt>0||gt>0))return null;let ht=et+lt+gt;if(ht===0)return null;let j=D*(et*P+lt*B+gt*U);return(ht>0?j<0:j>0)?null:this.at(j/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new Ne,ys=new $r,ho=new gi,Wu=new rt,uo=new rt,fo=new rt,po=new rt,Zl=new rt,mo=new rt,Xu=new rt,go=new rt,de=class extends wn{constructor(t=new nn,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){mo.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let l=o[h],u=r[h];l!==0&&(Zl.fromBufferAttribute(u,t),a?mo.addScaledVector(Zl,l):mo.addScaledVector(Zl.sub(e),l))}e.add(mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(ho.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ho,Wu)===null||ys.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){let v=o.getX(M),S=o.getX(M+1),w=o.getX(M+2);s=xo(this,g,t,n,c,l,u,v,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=xo(this,a,t,n,c,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(h.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){let v=M,S=M+1,w=M+2;s=xo(this,g,t,n,c,l,u,v,S,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(h.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,y=p+1,M=p+2;s=xo(this,a,t,n,c,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function m0(i,t,e,n,s,r,a,o){let h;if(t.side===kn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===cs,o),h===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,h,c){i.getVertexPosition(o,uo),i.getVertexPosition(h,fo),i.getVertexPosition(c,po);let l=m0(i,t,e,n,uo,fo,po,Xu);if(l){let u=new rt;is.getBarycoord(Xu,uo,fo,po,u),s&&(l.uv=is.getInterpolatedAttribute(s,o,h,c,u,new se)),r&&(l.uv1=is.getInterpolatedAttribute(r,o,h,c,u,new se)),a&&(l.normal=is.getInterpolatedAttribute(a,o,h,c,u,new rt),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:h,c,normal:new rt,materialIndex:0};is.getNormal(uo,fo,po,f.normal),l.face=f,l.barycoord=u}return l}var Ss=class extends Hn{constructor(t=null,e=1,n=1,s,r,a,o,h,c=Mn,l=Mn,u,f){super(null,a,o,h,c,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Ne,qu=new Ne,_o=[],Yu=new Ai,g0=new Ne,Dr=new de,Nr=new gi,ws=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,g0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Yu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Nr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),qu.multiplyMatrices(n,$s),Dr.matrixWorld=qu,Dr.raycast(t,_o);for(let a=0,o=_o.length;a<o;a++){let h=_o[a];h.instanceId=r,h.object=this,e.push(h)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(s*this.count),s,this.count,yc,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=o,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new gi,x0=new se(.5,.5),Mo=new rt,Ri=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],c=r[3],l=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,d-l,g-m,b-_).normalize(),s[1].setComponents(c+a,d+l,g+m,b+_).normalize(),s[2].setComponents(c+o,d+u,g+x,b+y).normalize(),s[3].setComponents(c-o,d-u,g-x,b-y).normalize(),n)s[4].setComponents(h,f,p,M).normalize(),s[5].setComponents(c-h,d-f,g-p,b-M).normalize();else if(s[4].setComponents(c-h,d-f,g-p,b-M).normalize(),e===si)s[5].setComponents(c+h,d+f,g+p,b+M).normalize();else if(e===sr)s[5].setComponents(h,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=x0.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new Ne,Go=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oi=class extends ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ho=new rt,Wo=new rt,Ju=new Ne,Ur=new $r,yo=new gi,Jl=new rt,$u=new rt,Xo=class extends wn{constructor(t=new nn,e=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ho.fromBufferAttribute(e,s-1),Wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Wo);t.setAttribute("lineDistance",new ln(n,1))}else xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Ju.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(Ju);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=l.getX(x),_=l.getX(x+1),y=vo(this,t,Ur,h,g,_,x);y&&e.push(y)}if(this.isLineLoop){let x=l.getX(m-1),p=l.getX(d),g=vo(this,t,Ur,h,x,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=vo(this,t,Ur,h,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=vo(this,t,Ur,h,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ho.fromBufferAttribute(o,s),Wo.fromBufferAttribute(o,r),e.distanceSqToSegment(Ho,Wo,Jl,$u)>n)return;Jl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jl);if(!(c<t.near||c>t.far))return{distance:c,point:$u.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ku=new rt,ju=new rt,xi=class extends Xo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ku.fromBufferAttribute(e,s),ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ku.distanceTo(ju);t.setAttribute("lineDistance",new ln(n,1))}else xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends Hn{constructor(t=[],e=Ps,n,s,r,a,o,h,c,l){super(t,e,n,s,r,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Wi=class extends Hn{constructor(t,e,n=Mi,s,r,a,o=Mn,h=Mn,c,l=Hi,u=1){if(l!==Hi&&l!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends Wi{constructor(t,e=Mi,n=Ps,s,r,a=Mn,o=Mn,h,c=Hi){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,n,s,r,a,o,h,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cr=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],l=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(l,3)),this.setAttribute("uv",new ln(u,2));function m(x,p,g,_,y,M,b,v,S,w,E){let T=M/S,I=b/w,P=M/2,R=b/2,A=v/2,B=S+1,z=w+1,V=0,U=0,O=new rt;for(let G=0;G<z;G++){let D=G*I-R;for(let k=0;k<B;k++){let q=k*T-P;O[x]=q*_,O[p]=D*y,O[g]=A,c.push(O.x,O.y,O.z),O[x]=0,O[p]=0,O[g]=v>0?1:-1,l.push(O.x,O.y,O.z),u.push(k/S),u.push(1-G/w),V+=1}}for(let G=0;G<w;G++)for(let D=0;D<S;D++){let k=f+D+B*G,q=f+D+B*(G+1),X=f+(D+1)+B*(G+1),H=f+(D+1)+B*G;h.push(k,q,H),h.push(q,X,H),U+=6}o.addGroup(d,U,E),d+=U,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,h=r-1,c;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let l=n[s],f=n[s+1]-l,d=(a-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=e||(a.isVector2?new se:new rt);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new rt,s=[],r=[],a=[],o=new rt,h=new Ne;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new rt)}r[0]=new rt,a[0]=new rt;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new se){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,d=c-this.aY;h=f*l-d*u+this.aX,c=f*u+d*l+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qo=class extends lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,h){i=r,t=o,e=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,c){s(a,o,c*(o-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,c,l,u){let f=(a-r)/c-(o-r)/(c+l)+(o-a)/l,d=(o-a)/l-(h-a)/(l+u)+(h-o)/u;f*=l,d*=l,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qu=new rt,tf=new rt,$l=new Fh,Kl=new Fh,jl=new Fh,Yo=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new rt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let c,l;this.closed||o>0?c=s[(o-1)%r]:(tf.subVectors(s[0],s[1]).add(s[0]),c=tf);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Qu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(l),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),$l.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,m,x,p),Kl.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,m,x,p),jl.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,m,x,p)}else this.curveType==="catmullrom"&&($l.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),Kl.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),jl.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return n.set($l.calc(h),Kl.calc(h),jl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ef(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,h=i*o;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*o+r*i+e}function _0(i,t){let e=1-i;return e*e*t}function M0(i,t){return 2*(1-i)*i*t}function y0(i,t){return i*i*t}function Br(i,t,e,n){return _0(i,t)+M0(i,e)+y0(i,n)}function v0(i,t){let e=1-i;return e*e*e*t}function S0(i,t){let e=1-i;return 3*e*e*i*t}function b0(i,t){return 3*(1-i)*i*i*t}function w0(i,t){return i*i*i*t}function zr(i,t,e,n,s){return v0(i,t)+S0(i,e)+b0(i,n)+w0(i,s)}var ta=class extends jn{constructor(t=new se,e=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new se){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends jn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y),zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends jn{constructor(t=new se,e=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new se){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new se){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends jn{constructor(t=new rt,e=new rt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends jn{constructor(t=new se,e=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new se){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends jn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y),Br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new se){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],c=s[a],l=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ef(o,h.x,c.x,l.x,u.x),ef(o,h.y,c.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new se().fromArray(s))}return this}},nf=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:Yo,CubicBezierCurve:ta,CubicBezierCurve3:Zo,EllipseCurve:lr,LineCurve:ea,LineCurve3:Jo,QuadraticBezierCurve:na,QuadraticBezierCurve3:$o,SplineCurve:ia}),Ko=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),c=h===0?0:1-a/h;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let c=0;c<h.length;c++){let l=h[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},sa=class extends Ko{constructor(t){super(),this.type="Path",this.currentPoint=new se,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ea(this.currentPoint.clone(),new se(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new na(this.currentPoint.clone(),new se(t,e),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ta(this.currentPoint.clone(),new se(t,e),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,h){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,s,r,a,o,h),this}absellipse(t,e,n,s,r,a,o,h){let c=new lr(t,e,n,s,r,a,o,h);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ss=class extends sa{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new sa().fromJSON(s))}return this}};function E0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,c;if(n&&(r=I0(i,t,r,e)),i.length>80*e){o=i[0],h=i[1];let l=o,u=h;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<h&&(h=m),d>l&&(l=d),m>u&&(u=m)}c=Math.max(l-o,u-h),c=c!==0?32767/c:0}return ra(r,a,e,o,h,c,0),a}function Qf(i,t,e,n,s){let r;if(s===V0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=sf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=sf(a/n|0,i[a],i[a+1],r);return r&&hr(r,r.next)&&(oa(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(hr(e,e.next)||rn(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,s,r,a){if(!i)return;!a&&r&&U0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let h=i.prev,c=i.next;if(r?A0(i,n,s,r):T0(i)){t.push(h.i,i.i,c.i),oa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=R0(Es(i),t),ra(i,t,e,n,s,r,2)):a===2&&C0(i,t,e,n,s,r):ra(Es(i),t,e,n,s,r,1);break}}}function T0(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,h=e.y,c=n.y,l=Math.min(s,r,a),u=Math.min(o,h,c),f=Math.max(s,r,a),d=Math.max(o,h,c),m=n.next;for(;m!==t;){if(m.x>=l&&m.x<=f&&m.y>=u&&m.y<=d&&Or(s,o,r,h,a,c,m.x,m.y)&&rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function A0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(rn(s,r,a)>=0)return!1;let o=s.x,h=r.x,c=a.x,l=s.y,u=r.y,f=a.y,d=Math.min(o,h,c),m=Math.min(l,u,f),x=Math.max(o,h,c),p=Math.max(l,u,f),g=sh(d,m,t,e,n),_=sh(x,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Or(o,l,h,u,c,f,y.x,y.y)&&rn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Or(o,l,h,u,c,f,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Or(o,l,h,u,c,f,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Or(o,l,h,u,c,f,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function R0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!hr(n,s)&&ed(n,e,e.next,s)&&aa(n,s)&&aa(s,n)&&(t.push(n.i,e.i,s.i),oa(e),oa(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function C0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B0(a,o)){let h=nd(a,o);a=Es(a,a.next),h=Es(h,h.next),ra(a,t,e,n,s,r,0),ra(h,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function I0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,h=r<a-1?t[r+1]*n:i.length,c=Qf(i,o,h,n,!1);c===c.next&&(c.steiner=!0),s.push(F0(c))}s.sort(P0);for(let r=0;r<s.length;r++)e=L0(s[r],e);return e}function P0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function L0(i,t){let e=D0(i,t);if(!e)return t;let n=nd(e,i);return Es(n,n.next),Es(e,e.next)}function D0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(hr(i,e))return e;do{if(hr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,h=a.x,c=a.y,l=1/0;e=a;do{if(n>=e.x&&e.x>=h&&n!==e.x&&td(s<c?n:r,s,h,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);aa(e,i)&&(u<l||u===l&&(e.x>a.x||e.x===a.x&&N0(a,e)))&&(a=e,l=u)}e=e.next}while(e!==o);return a}function N0(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function U0(i,t,e,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,O0(s)}function O0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let h=e;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function F0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function td(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Or(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&td(i,t,e,n,s,r,a,o)}function B0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!z0(i,t)&&(aa(i,t)&&aa(t,i)&&k0(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||hr(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function hr(i,t){return i.x===t.x&&i.y===t.y}function ed(i,t,e,n){let s=bo(rn(i,t,e)),r=bo(rn(i,t,n)),a=bo(rn(e,n,i)),o=bo(rn(e,n,t));return!!(s!==r&&a!==o||s===0&&So(i,e,t)||r===0&&So(i,n,t)||a===0&&So(e,i,n)||o===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bo(i){return i>0?1:i<0?-1:0}function z0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function k0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nd(i,t){let e=rh(i.i,i.x,i.y),n=rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sf(i,t,e,n){let s=rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ah=class{static triangulate(t,e,n=2){return E0(t,e,n)}},er=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rf(t),af(n,t);let a=t.length;e.forEach(rf);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,af(n,e[h]);let o=ah.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function rf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function af(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ca=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),c=o+1,l=h+1,u=t/o,f=e/h,d=[],m=[],x=[],p=[];for(let g=0;g<l;g++){let _=g*f-a;for(let y=0;y<c;y++){let M=y*u-r;m.push(M,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-g/h)}}for(let g=0;g<h;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),b=_+1+c*(g+1),v=_+1+c*g;d.push(y,M,v),d.push(M,b,v)}this.setIndex(d),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ts=class i extends nn{constructor(t=new ss([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,h=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(o,h,l),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new ln(s,3)),this.setAttribute("normal",new ln(r,3)),this.setAttribute("uv",new ln(a,2));function c(l){let u=s.length/3,f=l.extractPoints(e),d=f.shape,m=f.holes;er.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];er.isClockWise(_)===!0&&(m[p]=_.reverse())}let x=er.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){let _=x[p],y=_[0]+u,M=_[1]+u,b=_[2]+u;n.push(y,M,b),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return G0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function G0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var As=class i extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],u=new rt,f=new rt,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=a+y*o,b=t*Math.cos(M),v=Math.sqrt(t*t-b*b),S=0;g===0&&a===0?S=.5/e:g===n&&h===Math.PI&&(S=-.5/e);for(let w=0;w<=e;w++){let E=w/e,T=s+E*r;u.x=-v*Math.cos(T),u.y=b,u.z=v*Math.sin(T),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(E+S,1-y),_.push(c++)}l.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=l[g][_+1],M=l[g][_],b=l[g+1][_],v=l[g+1][_+1];(g!==0||a>0)&&d.push(y,M,v),(g!==n-1||h<Math.PI)&&d.push(M,b,v)}this.setIndex(d),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(of(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(of(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var id={clone:Ds,merge:Ln},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jo=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zn=class extends ri{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xt(16777215),this.specular=new xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var De=class extends ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=t,o=2*e-n;break;case ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case nh:a=t,h=2*n-e;break;case ih:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let b=0;b!==o;++b)r[b]=g*a[l+b]+_*a[c+b]+y*a[h+b]+M*a[u+b];return r}},nc=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[h+f]*l;return r}},ic=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends rs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[h+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[h+m],g=d*f+m*2,_=u[g],y=u[g+1],M=t*f+m*2,b=l[M],v=l[M+1],S=Y0(n,e,_,b,s);r[m]=sd(S,x,y,v,p)}return r}};function sd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function q0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Y0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=sd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let h=q0(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wo(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case Ao:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wo(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wo(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){ye("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){ye("KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Jp(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(s)h=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,c=0;c!==n;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Fo;var as=class extends Qn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=kr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="color";var ac=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="number";var oc=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),c=t*o;for(let l=c+o;c!==l;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,h);return r}},la=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Qn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=kr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new lc,hc=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ql=new Ne,hf=new rt,uf=new rt,uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new rt,To=new Bn,wi=new rt,fa=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,To,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Eo,To,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new rt,ff=new se,df=new se,Fn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,ff,df),e.subVectors(df,ff)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var da=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends uc{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ma=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var js=-90,Qs=1,ur=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(js,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Fn(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new Fn(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new Fn(js,Qs,t,e);o.layers=this.layers,this.add(o);let h=new Fn(js,Qs,t,e);h.layers=this.layers,this.add(h);let c=new Fn(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fc=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",Z0=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",J0="[^"+zh.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",kh),K0=/(WCOD+)?/.source.replace("WCOD",J0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),tm=new RegExp("^"+$0+K0+j0+Q0+"$"),em=["material","materials","bones","map"],ch=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=tm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);em.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=ch;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var qh=class qh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};qh.prototype.isMatrix2=!0;var lh=qh;function Vh(i,t,e,n){let s=nm(n);switch(e){case Ah:return i*t;case yc:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case Ma:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Ac:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Tc:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Cc:case Pc:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:case ba:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Jc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(i){switch(i){case qn:case bh:return{byteLength:1,components:1};case mr:case wh:case yi:return{byteLength:2,components:1};case _c:case Mc:return{byteLength:2,components:4};case Mi:case xc:case ci:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ad(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sm(i){let t=new WeakMap;function e(o,h){let c=o.array,l=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:s,remove:r,update:a}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,$m=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,n1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,i1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p1=`#if defined( USE_POINTS_UV )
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
#endif`,m1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`#ifdef USE_MORPHTARGETS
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
#endif`,v1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,b1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A1=`#ifdef USE_NORMALMAP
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
#endif`,R1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,N1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,H1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,W1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Ig=`#define TOON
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
}`,Pg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Og=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:cm,alphatest_fragment:lm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:_m,bumpmap_pars_fragment:Mm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:bm,color_fragment:wm,color_pars_fragment:Em,color_pars_vertex:Tm,color_vertex:Am,common:Rm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Im,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Nm,colorspace_pars_fragment:Um,envmap_fragment:Om,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Bm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:$m,envmap_vertex:km,fog_vertex:Vm,fog_pars_vertex:Gm,fog_fragment:Hm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:qm,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:Zm,lights_pars_begin:Jm,lights_toon_fragment:Km,lights_toon_pars_fragment:jm,lights_phong_fragment:Qm,lights_phong_pars_fragment:t1,lights_physical_fragment:e1,lights_physical_pars_fragment:n1,lights_fragment_begin:i1,lights_fragment_maps:s1,lights_fragment_end:r1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:o1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:l1,logdepthbuf_vertex:h1,map_fragment:u1,map_pars_fragment:f1,map_particle_fragment:d1,map_particle_pars_fragment:p1,metalnessmap_fragment:m1,metalnessmap_pars_fragment:g1,morphinstance_vertex:x1,morphcolor_vertex:_1,morphnormal_vertex:M1,morphtarget_pars_vertex:y1,morphtarget_vertex:v1,normal_fragment_begin:S1,normal_fragment_maps:b1,normal_pars_fragment:w1,normal_pars_vertex:E1,normal_vertex:T1,normalmap_pars_fragment:A1,clearcoat_normal_fragment_begin:R1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:P1,opaque_fragment:L1,packing:D1,premultiplied_alpha_fragment:N1,project_vertex:U1,dithering_fragment:O1,dithering_pars_fragment:F1,roughnessmap_fragment:B1,roughnessmap_pars_fragment:z1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:V1,shadowmap_vertex:G1,shadowmask_pars_fragment:H1,skinbase_vertex:W1,skinning_pars_vertex:X1,skinning_vertex:q1,skinnormal_vertex:Y1,specularmap_fragment:Z1,specularmap_pars_fragment:J1,tonemapping_fragment:$1,tonemapping_pars_fragment:K1,transmission_fragment:j1,transmission_pars_fragment:Q1,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:cg,cube_frag:lg,depth_vert:hg,depth_frag:ug,distance_vert:fg,distance_frag:dg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:_g,meshbasic_frag:Mg,meshlambert_vert:yg,meshlambert_frag:vg,meshmatcap_vert:Sg,meshmatcap_frag:bg,meshnormal_vert:wg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Ig,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ng,shadow_frag:Ug,sprite_vert:Og,sprite_frag:Fg},jt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Pi={basic:{uniforms:Ln([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Ln([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Ln([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Ln([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Ln([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new xt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Ln([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Ln([jt.points,jt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Ln([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Ln([jt.common,jt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Ln([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Ln([jt.sprite,jt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:Ln([jt.common,jt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:Ln([jt.lights,jt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Pi.physical={uniforms:Ln([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var tl={r:0,b:0,g:0},Bg=new Ne,Rd=new Se;Rd.set(-1,0,0,0,1,0,0,0,1);function zg(i,t,e,n,s,r){let a=new xt(0),o=s===!0?0:1,h,c,l=null,u=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function m(_){let y=!1,M=d(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new de(new cr(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Ds(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,v,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=ze.getTransfer(M.colorSpace)!==qe,(l!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new de(new ca(2,2),new Xn({name:"BackgroundMaterial",uniforms:Ds(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=ze.getTransfer(M.colorSpace)!==qe,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||u!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,l=M,u=M.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function p(_,y){_.getRGB(tl,Bh(i)),e.buffers.color.setClear(tl.r,tl.g,tl.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:x,dispose:g}}function kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,P,R,A,B){let z=!1,V=u(I,A,R,P);r!==V&&(r=V,c(r.object)),z=d(I,A,R,B),z&&m(I,A,R,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(I,P,R,A),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function h(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function l(I){return i.deleteVertexArray(I)}function u(I,P,R,A){let B=A.wireframe===!0,z=n[P.id];z===void 0&&(z={},n[P.id]=z);let V=I.isInstancedMesh===!0?I.id:0,U=z[V];U===void 0&&(U={},z[V]=U);let O=U[R.id];O===void 0&&(O={},U[R.id]=O);let G=O[B];return G===void 0&&(G=f(h()),O[B]=G),G}function f(I){let P=[],R=[],A=[];for(let B=0;B<e;B++)P[B]=0,R[B]=0,A[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:A,object:I,attributes:{},index:null}}function d(I,P,R,A){let B=r.attributes,z=P.attributes,V=0,U=R.getAttributes();for(let O in U)if(U[O].location>=0){let D=B[O],k=z[O];if(k===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),D===void 0||D.attribute!==k||k&&D.data!==k.data)return!0;V++}return r.attributesNum!==V||r.index!==A}function m(I,P,R,A){let B={},z=P.attributes,V=0,U=R.getAttributes();for(let O in U)if(U[O].location>=0){let D=z[O];D===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(D=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(D=I.instanceColor));let k={};k.attribute=D,D&&D.data&&(k.data=D.data),B[O]=k,V++}r.attributes=B,r.attributesNum=V,r.index=A}function x(){let I=r.newAttributes;for(let P=0,R=I.length;P<R;P++)I[P]=0}function p(I){g(I,0)}function g(I,P){let R=r.newAttributes,A=r.enabledAttributes,B=r.attributeDivisors;R[I]=1,A[I]===0&&(i.enableVertexAttribArray(I),A[I]=1),B[I]!==P&&(i.vertexAttribDivisor(I,P),B[I]=P)}function _(){let I=r.newAttributes,P=r.enabledAttributes;for(let R=0,A=P.length;R<A;R++)P[R]!==I[R]&&(i.disableVertexAttribArray(R),P[R]=0)}function y(I,P,R,A,B,z,V){V===!0?i.vertexAttribIPointer(I,P,R,B,z):i.vertexAttribPointer(I,P,R,A,B,z)}function M(I,P,R,A){x();let B=A.attributes,z=R.getAttributes(),V=P.defaultAttributeValues;for(let U in z){let O=z[U];if(O.location>=0){let G=B[U];if(G===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let D=G.normalized,k=G.itemSize,q=t.get(G);if(q===void 0)continue;let X=q.buffer,H=q.type,K=q.bytesPerElement,ot=H===i.INT||H===i.UNSIGNED_INT||G.gpuType===xc;if(G.isInterleavedBufferAttribute){let et=G.data,lt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,gt=G.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let ht=0;ht<O.locationSize;ht++)g(O.location+ht,et.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ht=0;ht<O.locationSize;ht++)y(O.location+ht,k/O.locationSize,H,D,lt*K,(gt+k/O.locationSize*ht)*K,ot)}else{if(G.isInstancedBufferAttribute){for(let et=0;et<O.locationSize;et++)g(O.location+et,G.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let et=0;et<O.locationSize;et++)p(O.location+et);i.bindBuffer(i.ARRAY_BUFFER,X);for(let et=0;et<O.locationSize;et++)y(O.location+et,k/O.locationSize,H,D,k*K,k/O.locationSize*et*K,ot)}}else if(V!==void 0){let D=V[U];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(O.location,D);break;case 3:i.vertexAttrib3fv(O.location,D);break;case 4:i.vertexAttrib4fv(O.location,D);break;default:i.vertexAttrib1fv(O.location,D)}}}}_()}function b(){E();for(let I in n){let P=n[I];for(let R in P){let A=P[R];for(let B in A){let z=A[B];for(let V in z)l(z[V].object),delete z[V];delete A[B]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let R in P){let A=P[R];for(let B in A){let z=A[B];for(let V in z)l(z[V].object),delete z[V];delete A[B]}}delete n[I.id]}function S(I){for(let P in n){let R=n[P];for(let A in R){let B=R[A];if(B[I.id]===void 0)continue;let z=B[I.id];for(let V in z)l(z[V].object),delete z[V];delete B[I.id]}}}function w(I){for(let P in n){let R=n[P],A=I.isInstancedMesh===!0?I.id:0,B=R[A];if(B!==void 0){for(let z in B){let V=B[z];for(let U in V)l(V[U].object),delete V[U];delete B[z]}delete R[A],Object.keys(R).length===0&&delete n[P]}}}function E(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Vg(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,l){l!==0&&(i.drawArraysInstanced(n,h,c,l),e.update(c,n,l))}function o(h,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,l);let f=0;for(let d=0;d<l;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==ti&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let w=S===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==qn&&S!==ci&&!w&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=h(c);l!==c&&(xe("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:v}}function Hg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new Se,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?l(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;h.value=M,M=l(m,f,y,d);for(let b=0;b!==y;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=h.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}h.value=p,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Ra=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cr(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:Cs});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=bn),new ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ad=256,Wg=3,Xg=20,Cd=256,Id=16,qg=3,Yg=new rt,Zg=new xt,nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ur(1,10,null),this._boxMesh=new de(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yg}=r,h=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,f=h.autoClearColor,d=h.autoClearDepth,m=h.autoClearStencil,x=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,x===null&&(t.background=h.getClearColor(Zg));let p=new ur(n,s,l);return p.position.copy(o),p.update(h,t),h.autoClear=u,h.autoClearColor=f,h.autoClearDepth=d,h.autoClearStencil=m,t.background=x,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ad,Kf(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===pr?this._setSize(t.image.length===0?ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=od(t,!1,!1),n=Math.log2(t)-Wg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=od(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ps||t.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=$g());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Id);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let h=o>0?Math.log2(e)+.5*Math.log2(6/(Cd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function od(i,t,e){return new Ra(i,{minFilter:_i,generateMipmaps:t,type:yi,colorSpace:Vr,depthBuffer:e})}function Ca(i,t,e){return new Xn({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:kn,blending:Cs,depthTest:!1,depthWrite:!1})}function Jg(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $g(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kg(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cd(){return Ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ld(){return Ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===pc||d===mc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Ra(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===pc||d===mc,x=d===Ps||d===pr;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new nl(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&h(_)?(n===null&&(n=new nl(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",l),p.texture):null}}}return f}function o(f,d){return d===pc?f.mapping=Ps:d===mc&&(f.mapping=pr),f}function h(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Qg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fr("WebGLRenderer: "+n+" extension not supported."),s}}}function t2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){h(m.target)}function h(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function l(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Jr:Zr,M=new y(Math.ceil(_/3)*6,1),b=M.array;if(x!==null){let S=x.array;g=x.version;for(let w=0,E=0;w<_;w+=3){let T=S[w+0],I=S[w+1],P=S[w+2];b[E++]=T,b[E++]=I,b[E++]=I,b[E++]=P,b[E++]=P,b[E++]=T}}else{g=p.version;for(let S=0,w=0;S<_;S+=3){let E=S+0,T=S+1,I=S+2;b[w++]=E,b[w++]=T,b[w++]=T,b[w++]=I,b[w++]=I,b[w++]=E}}M.version=g;let v=r.get(m);v&&t.remove(v),r.set(m,M)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&h(x)}}return{get:c,update:l,getWireframeAttribute:f,dispose:d}}function e2(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function h(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function l(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l}function n2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i2(i,t,e){let n=new WeakMap,s=new en;function r(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*b*4*u),S=new Wr(v,M,b,u);S.type=ci,S.needsUpdate=!0;let w=y*4;for(let T=0;T<u;T++){let I=p[T],P=g[T],R=_[T],A=M*b*4*T;for(let B=0;B<I.count;B++){let z=B*w;d===!0&&(s.fromBufferAttribute(I,B),v[A+z+0]=s.x,v[A+z+1]=s.y,v[A+z+2]=s.z,v[A+z+3]=0),m===!0&&(s.fromBufferAttribute(P,B),v[A+z+4]=s.x,v[A+z+5]=s.y,v[A+z+6]=s.z,v[A+z+7]=0),x===!0&&(s.fromBufferAttribute(R,B),v[A+z+8]=s.x,v[A+z+9]=s.y,v[A+z+10]=s.z,v[A+z+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new se(M,b)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s2(i,t,e,n,s){let r=new WeakMap;function a(c){let l=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function h(c){let l=c.target;l.removeEventListener("dispose",h),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var r2={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[xa]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function a2(i,t,e,n,s,r){let a=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,c=null,l=new nn;l.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ln([0,2,0,0,2,0],2));let u=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new de(l,u),d=new da(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,y=[],M=!1;this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),h!==null&&h.setSize(b,v);for(let S=0;S<y.length;S++){let w=y[S];w.setSize&&w.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,S=a.height;y.length>0&&o===null&&(o=new Kn(v,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}),h=new Kn(v,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(E=>E.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Wi(v,S),r===!0&&(c.format=Xi,c.type=Ls)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let E=0;E<y.length;E++){let T=y[E];T.setSize&&T.setSize(v,S),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===Ci&&y.length===0)return!1;if(_=v,v!==null){let S=v.width,w=v.height;(a.width!==S||a.height!==w)&&this.setSize(S,w)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ci,!0},this.hasRenderPass=function(){return M},this.end=function(b,v){b.toneMapping=g,p=!0;let S=a,w=o;for(let E=0;E<y.length;E++){let T=y[E];T.enabled!==!1&&(T.render(b,w,S,v),T.needsSwap!==!1&&(S=w,w=w===o?h:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},ze.getTransfer(m)===qe&&(u.defines.SRGB_TRANSFER="");let E=r2[x];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l.dispose(),u.dispose()}}var Pd=new Hn,Ld=new Wi(1,1),Dd=new jr(1),Nd=new Wr,Ud=new Vo,Od=new Kr,hd=[],ud=[],fd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function l2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function u2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),dn(e,n)}}function f2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),dn(e,n)}}function d2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),dn(e,n)}}function p2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function g2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function x2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function _2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function v2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function rl(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function S2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(Ld):r=Pd,e.setTexture2D(t||r,s)}function b2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ud,s)}function w2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(Dd):r=Od,e.setTextureCube(t||r,s)}function E2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nd,s)}function T2(i){switch(i){case 5126:return o2;case 35664:return c2;case 35665:return l2;case 35666:return h2;case 35674:return u2;case 35675:return f2;case 35676:return d2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return x2;case 5125:return _2;case 36294:return M2;case 36295:return y2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return E2}}function A2(i,t){i.uniform1fv(this.addr,t)}function R2(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function C2(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function I2(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function P2(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L2(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D2(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N2(i,t){i.uniform1iv(this.addr,t)}function U2(i,t){i.uniform2iv(this.addr,t)}function O2(i,t){i.uniform3iv(this.addr,t)}function F2(i,t){i.uniform4iv(this.addr,t)}function B2(i,t){i.uniform1uiv(this.addr,t)}function z2(i,t){i.uniform2uiv(this.addr,t)}function k2(i,t){i.uniform3uiv(this.addr,t)}function V2(i,t){i.uniform4uiv(this.addr,t)}function G2(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(Ld):a=Pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function H2(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ud,r[a])}function W2(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(Dd):a=Od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function X2(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function q2(i){switch(i){case 5126:return A2;case 35664:return R2;case 35665:return C2;case 35666:return I2;case 35674:return P2;case 35675:return L2;case 35676:return D2;case 5124:case 35670:return N2;case 35667:case 35671:return U2;case 35668:case 35672:return O2;case 35669:case 35673:return F2;case 5125:return B2;case 36294:return z2;case 36295:return k2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return H2;case 35680:case 36300:case 36308:case 36293:return W2;case 36289:case 36303:case 36311:case 36292:return X2}}var Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T2(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q2(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function md(i,t){i.seq.push(t),i.map[t.id]=t}function Y2(i,t,e){let n=i.name,s=n.length;for(Yh.lastIndex=0;;){let r=Yh.exec(n),a=Yh.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){md(e,c===void 0?new Jh(o,i,t):new $h(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Kh(o),md(e,u)),e=u}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),h=t.getUniformLocation(e,o.name);Y2(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Z2=37297,J2=0;function $2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xd=new Se;function K2(i){ze._getMatrix(xd,ze.workingColorSpace,i);let t=`mat3( ${xd.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _d(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$2(i.getShaderSource(t),o)}else return r}function j2(i,t){let e=K2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q2={[gh]:"Linear",[xh]:"Reinhard",[_h]:"Cineon",[Mh]:"ACESFilmic",[vh]:"AgX",[xa]:"Neutral",[yh]:"Custom"};function tx(i,t){let e=Q2[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var el=new rt;function ex(){ze.getLuminanceCoefficients(el);let i=el.x.toFixed(4),t=el.y.toFixed(4),e=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Aa(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(rx,ax)}function ax(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(ox,cx)}function cx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var lx={[Rs]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function hx(i){return lx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ux={[pr]:"ENVMAP_MODE_REFRACTION"};function fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dx={[ga]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dx[i.combine]||"ENVMAP_BLENDING_NONE"}function mx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=hx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=fx(e),u=px(e),f=nx(e),d=ix(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(x=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[Sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?we.tonemapping_pars_fragment:"",e.toneMapping!==Ci?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,j2("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=jh(a),a=Md(a,e),a=yd(a,e),o=jh(o),o=Md(o,e),o=yd(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,y=g+p+o,M=gd(s,s.VERTEX_SHADER,_),b=gd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(b)||"",A=I.trim(),B=P.trim(),z=R.trim(),V=!0,U=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{let O=_d(s,M,"vertex"),G=_d(s,b,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+O+`
`+G)}else A!==""?xe("WebGLProgram: Program Info Log:",A):(B===""||z==="")&&(U=!1);U&&(T.diagnostics={runnable:V,programLog:A,vertexShader:{log:B,prefix:x},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(b),S=new xr(s,m),w=sx(s,m)}let S;this.getUniforms=function(){return S===void 0&&v(this),S};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,Z2)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var gx=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function xx(i){return i===ls||i===ba||i===wa}function _x(i,t,e,n,s,r){let a=new Xr,o=new Qh,h=new Set,c=[],l=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,w,E,T,I,P){let R=T.fog,A=I.geometry,B=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?T.environment:null,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,V=t.get(S.envMap||B,z),U=f[S.type],O=n.precision;S.precision!==null&&(O=n.getMaxPrecision(S.precision),O!==S.precision&&xe("WebGLProgram.getParameters:",S.precision,"not supported, using",O,"instead."));let G=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,D=G!==void 0?G.length:0,k=0;A.morphAttributes.position!==void 0&&(k=1),A.morphAttributes.normal!==void 0&&(k=2),A.morphAttributes.color!==void 0&&(k=3);let q,X,H,K;if(U){let $t=Pi[U];q=$t.vertexShader,X=$t.fragmentShader}else{q=S.vertexShader,X=S.fragmentShader;let $t=o.getVertexShaderStage(S),He=o.getFragmentShaderStage(S);o.update(S,$t,He),H=$t.id,K=He.id}let ot=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),lt=I.isInstancedMesh===!0,gt=I.isBatchedMesh===!0,ht=!!S.map,j=!!S.matcap,it=!!V,dt=it&&V.isPMREMTexture===!0,at=!!S.aoMap,ct=!!S.lightMap,Tt=!!S.bumpMap&&S.wireframe===!1,Lt=!!S.normalMap,Vt=!!S.displacementMap,Ct=!!S.emissiveMap,Et=!!S.metalnessMap,Bt=!!S.roughnessMap,Wt=S.anisotropy>0,Y=S.clearcoat>0,Qt=S.diffuseRoughness>0,ie=S.dispersion>0,he=S.retroreflectivity>0,At=S.iridescence>0,le=S.sheen>0,Dt=S.transmission>0,Jt=Wt&&!!S.anisotropyMap,W=Y&&!!S.clearcoatMap,C=Y&&!!S.clearcoatNormalMap,st=Y&&!!S.clearcoatRoughnessMap,It=Qt&&!!S.diffuseRoughnessMap,vt=At&&!!S.iridescenceMap,Ht=At&&!!S.iridescenceThicknessMap,qt=le&&!!S.sheenColorMap,_t=le&&!!S.sheenRoughnessMap,St=!!S.specularMap,Xt=!!S.specularColorMap,J=!!S.specularIntensityMap,bt=Dt&&!!S.transmissionMap,Mt=Dt&&!!S.thicknessMap,Yt=!!S.gradientMap,Ft=!!S.alphaMap,Gt=S.alphaTest>0,ce=!!S.alphaHash,Me=!!S.extensions,Ot=Ci;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let ue=dt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ve={shaderID:U,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:X,defines:S.defines,customVertexShaderID:H,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:O,batching:gt,batchingColor:gt&&I._colorsTexture!==null,instancing:lt,instancingColor:lt&&I.instanceColor!==null,instancingMorph:lt&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ht,matcap:j,envMap:it,envMapMode:it&&V.mapping,envMapPMREM:dt,envMapMaxLod:dt?ue.length-1:null,envMapSize:dt?ue[0].width:null,aoMap:at,lightMap:ct,bumpMap:Tt,normalMap:Lt,displacementMap:Vt,emissiveMap:Ct,normalMapObjectSpace:Lt&&S.normalMapType===zf,normalMapTangentSpace:Lt&&S.normalMapType===Ea,packedNormalMap:Lt&&S.normalMapType===Ea&&xx(S.normalMap.format),metalnessMap:Et,roughnessMap:Bt,anisotropy:Wt,anisotropyMap:Jt,clearcoat:Y,clearcoatMap:W,clearcoatNormalMap:C,clearcoatRoughnessMap:st,diffuseRoughness:Qt,diffuseRoughnessMap:It,dispersion:ie,retroreflection:he,iridescence:At,iridescenceMap:vt,iridescenceThicknessMap:Ht,sheen:le,sheenColorMap:qt,sheenRoughnessMap:_t,specularMap:St,specularColorMap:Xt,specularIntensityMap:J,transmission:Dt,transmissionMap:bt,thicknessMap:Mt,gradientMap:Yt,opaque:S.transparent===!1&&S.blending===dr&&S.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Gt,alphaHash:ce,combine:S.combine,mapUv:ht&&d(S.map.channel),aoMapUv:at&&d(S.aoMap.channel),lightMapUv:ct&&d(S.lightMap.channel),bumpMapUv:Tt&&d(S.bumpMap.channel),normalMapUv:Lt&&d(S.normalMap.channel),displacementMapUv:Vt&&d(S.displacementMap.channel),emissiveMapUv:Ct&&d(S.emissiveMap.channel),metalnessMapUv:Et&&d(S.metalnessMap.channel),roughnessMapUv:Bt&&d(S.roughnessMap.channel),anisotropyMapUv:Jt&&d(S.anisotropyMap.channel),clearcoatMapUv:W&&d(S.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&d(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&d(S.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&d(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&d(S.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&d(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&d(S.sheenRoughnessMap.channel),specularMapUv:St&&d(S.specularMap.channel),specularColorMapUv:Xt&&d(S.specularColorMap.channel),specularIntensityMapUv:J&&d(S.specularIntensityMap.channel),transmissionMapUv:bt&&d(S.transmissionMap.channel),thicknessMapUv:Mt&&d(S.thicknessMap.channel),alphaMapUv:Ft&&d(S.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Lt||Wt),vertexNormals:!!A.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(ht||Ft),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||A.attributes.normal===void 0&&Lt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:k,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:P.filter($t=>$t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:ht&&S.map.isVideoTexture===!0&&ze.getTransfer(S.map.colorSpace)===qe,decodeVideoTextureEmissive:Ct&&S.emissiveMap.isVideoTexture===!0&&ze.getTransfer(S.emissiveMap.colorSpace)===qe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Re,flipSided:S.side===kn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Me&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&S.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=h.has(1),ve.vertexUv2s=h.has(2),ve.vertexUv3s=h.has(3),h.clear(),ve}function x(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)w.push(E),w.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(p(w,S),g(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function p(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapPMREM),S.push(w.envMapMaxLod),S.push(w.envMapSize),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.diffuseRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.numSunLights),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numSunLightShadows),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.numLightProbeGrids),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function g(S,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function _(S){let w=f[S.type],E;if(w){let T=Pi[w];E=id.clone(T.uniforms)}else E=S.uniforms;return E}function y(S,w){let E=l.get(w);return E!==void 0?++E.usedTimes:(E=new mx(i,w,S,s),c.push(E),l.set(w,E)),E}function M(S){if(--S.usedTimes===0){let w=c.indexOf(S);c[w]=c[c.length-1],c.pop(),l.delete(S.cacheKey),S.destroy()}}function b(S){o.remove(S)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:v}}function Mx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function h(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let y=o(f,d,m,x,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(f,d,m,x,p,g){let _=o(f,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function l(f,d){e.length>1&&e.sort(f||yx),n.length>1&&n.sort(d||bd),s.length>1&&s.sort(d||bd)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:u,sort:l}}function vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wd,i.set(n,[a])):s>=r.length?(a=new wd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new xt};break;case"SpotLight":e={position:new rt,direction:new rt,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wx=0;function Ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tx(i){let t=new Sx,e=bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new rt);let s=new rt,r=new Ne,a=new Ne;function o(c){let l=0,u=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,_=0,y=0,M=0,b=0,v=0,S=0,w=0,E=0,T=0;c.sort(Ex);for(let P=0,R=c.length;P<R;P++){let A=c[P],B=A.color,z=A.intensity,V=A.distance,U=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ls?U=A.shadow.map.texture:U=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)l+=B.r*z,u+=B.g*z,f+=B.b*z;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],z);T++}else if(A.isSunLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=D,n.sunShadowMap[m]=U;let k=G.getViewportCount();for(let q=0;q<k;q++)n.sunShadowMatrix[x+q]=G.getMatrix(q),n.sunShadowCascade[x+q]=G._cascadeData[q];x+=k,m++}n.sun[d]=O,d++}else if(A.isDirectionalLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=A.shadow.matrix,b++}n.directional[p]=O,p++}else if(A.isSpotLight){let O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(B).multiplyScalar(z),O.distance=V,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[_]=O;let G=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,G.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[_]=G.matrix,A.castShadow){let D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=U,S++}_++}else if(A.isRectAreaLight){let O=t.get(A);O.color.copy(B).multiplyScalar(z),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[y]=O,y++}else if(A.isPointLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=O,g++}else if(A.isHemisphereLight){let O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(z),O.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[M]=O,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==y||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==S||I.numSpotMaps!==w||I.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=y,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=S,I.numSpotMaps=w,I.numLightProbes=T,n.version=wx++)}function h(c,l){let u=0,f=0,d=0,m=0,x=0,p=0,g=l.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:h,state:n}}function Ed(i){let t=new Tx(i),e=[],n=[],s=[];function r(u){l.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function h(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o}}function Ax(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ed(i),t.set(s,[o])):r>=a.length?(o=new Ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ix=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],Px=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],Td=new Ne,Ta=new rt,Zh=new rt;function Lx(i,t,e){let n=new Ri,s=new se,r=new se,a=new en,o=new Qo,h=new tc,c={},l=e.maxTextureSize,u={[cs]:kn,[kn]:cs,[Re]:Re},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new nn;m.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(v,S,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===gf&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Cs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=g!==this.type;R&&S.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(B=>B.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,B=v.length;A<B;A++){let z=v[A],V=z.shadow;if(V===void 0){xe("WebGLShadowMap:",z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let U=V.getFrameExtents();s.multiply(U),r.copy(V.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/U.x),s.x=r.x*U.x,V.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/U.y),s.y=r.y*U.y,V.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=O,V.map===null||R===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===fr){if(z.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Kn(s.x,s.y,{format:ls,type:yi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),V.map.texture.name=z.name+".shadowMap",V.map.depthTexture=new Wi(s.x,s.y,ci),V.map.depthTexture.name=z.name+".shadowMapDepth",V.map.depthTexture.format=Hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Mn,V.map.depthTexture.magFilter=Mn}else z.isPointLight?(V.map=new Ra(s.x),V.map.depthTexture=new jr(s.x,Mi)):(V.map=new Kn(s.x,s.y),V.map.depthTexture=new Wi(s.x,s.y,Mi)),V.map.depthTexture.name=z.name+".shadowMap",V.map.depthTexture.format=Hi,this.type===Rs?(V.map.depthTexture.compareFunction=O?Lh:Ph,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Mn,V.map.depthTexture.magFilter=Mn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let G=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();z.isPointLight!==!0&&V.updateMatrices(z,w);let D=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let k=0;k<G;k++){let q=V.getCamera(k);if(z.isPointLight){let X=V.camera,H=V.matrix,K=z.distance||X.far;K!==X.far&&(X.far=K,X.updateProjectionMatrix()),Ta.setFromMatrixPosition(z.matrixWorld),X.position.copy(Ta),Zh.copy(X.position),Zh.add(Ix[k]),X.up.copy(Px[k]),X.lookAt(Zh),X.updateMatrixWorld(),H.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Td.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Td,X.coordinateSystem,X.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,k),i.clear();else{k===0&&(i.setRenderTarget(V.map),i.clear());let X=V.getViewport(k);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(a)}n=V.getFrustum(k),M(S,w,q,z,D,this.type)}V.isPointLightShadow!==!0&&this.type===fr&&_(V,w),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,T,I)};function _(v,S){let w=t.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Kn(s.x,s.y,{format:ls,type:yi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(S,null,w,f,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(S,null,w,d,x,null)}function y(v,S,w,E){let T=null,I=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)T=I;else if(T=w.isPointLight===!0?h:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=T.uuid,R=S.uuid,A=c[P];A===void 0&&(A={},c[P]=A);let B=A[R];B===void 0&&(B=T.clone(),A[R]=B,S.addEventListener("dispose",b)),T=B}if(T.visible=S.visible,T.wireframe=S.wireframe,E===fr?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:u[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=w}return T}function M(v,S,w,E,T,I){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===fr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let A=t.update(v),B=v.material;if(Array.isArray(B)){let z=A.groups;for(let V=0,U=z.length;V<U;V++){let O=z[V],G=B[O.materialIndex];if(G&&G.visible){let D=y(v,G,E,I);v.onBeforeShadow(i,v,S,w,A,D,O),i.renderBufferDirect(w,null,A,D,v,O),v.onAfterShadow(i,v,S,w,A,D,O)}}}else if(B.visible){let z=y(v,B,E,I);v.onBeforeShadow(i,v,S,w,A,z,null),i.renderBufferDirect(w,null,A,z,v,null),v.onAfterShadow(i,v,S,w,A,z,null)}}let R=v.children;for(let A=0,B=R.length;A<B;A++)M(R[A],S,w,E,T,I)}function b(v){v.target.removeEventListener("dispose",b);for(let w in c){let E=c[w],T=v.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Dx(i,t){function e(){let J=!1,bt=new en,Mt=null,Yt=new en(0,0,0,0);return{setMask:function(Ft){Mt!==Ft&&!J&&(i.colorMask(Ft,Ft,Ft,Ft),Mt=Ft)},setLocked:function(Ft){J=Ft},setClear:function(Ft,Gt,ce,Me,Ot){Ot===!0&&(Ft*=Me,Gt*=Me,ce*=Me),bt.set(Ft,Gt,ce,Me),Yt.equals(bt)===!1&&(i.clearColor(Ft,Gt,ce,Me),Yt.copy(bt))},reset:function(){J=!1,Mt=null,Yt.set(-1,0,0,0)}}}function n(){let J=!1,bt=!1,Mt=null,Yt=null,Ft=null;return{setReversed:function(Gt){if(bt!==Gt){let ce=t.get("EXT_clip_control");Gt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),bt=Gt;let Me=Ft;Ft=null,this.setClear(Me)}},getReversed:function(){return bt},setTest:function(Gt){Gt?et(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Gt){Mt!==Gt&&!J&&(i.depthMask(Gt),Mt=Gt)},setFunc:function(Gt){if(bt&&(Gt=$f[Gt]),Yt!==Gt){switch(Gt){case Co:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Yt=Gt}},setLocked:function(Gt){J=Gt},setClear:function(Gt){Ft!==Gt&&(Ft=Gt,bt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){J=!1,Mt=null,Yt=null,Ft=null,bt=!1}}}function s(){let J=!1,bt=null,Mt=null,Yt=null,Ft=null,Gt=null,ce=null,Me=null,Ot=null;return{setTest:function(ue){J||(ue?et(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ue){bt!==ue&&!J&&(i.stencilMask(ue),bt=ue)},setFunc:function(ue,ve,$t){(Mt!==ue||Yt!==ve||Ft!==$t)&&(i.stencilFunc(ue,ve,$t),Mt=ue,Yt=ve,Ft=$t)},setOp:function(ue,ve,$t){(Gt!==ue||ce!==ve||Me!==$t)&&(i.stencilOp(ue,ve,$t),Gt=ue,ce=ve,Me=$t)},setLocked:function(ue){J=ue},setClear:function(ue){Ot!==ue&&(i.clearStencil(ue),Ot=ue)},reset:function(){J=!1,bt=null,Mt=null,Yt=null,Ft=null,Gt=null,ce=null,Me=null,Ot=null}}}let r=new e,a=new n,o=new s,h={},c=new WeakMap,l={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,b=null,v=null,S=null,w=new xt(0,0,0),E=0,T=!1,I=null,P=null,R=null,A=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,U=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=U>=2);let G=null,D={},k=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),X=new en().fromArray(k),H=new en().fromArray(q);function K(J,bt,Mt,Yt){let Ft=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(J,Gt),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<Mt;ce++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(bt+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Gt}let ot={};ot[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(nr),Tt(!1),Lt(hh),et(i.CULL_FACE),at(Cs);function et(J){l[J]!==!0&&(i.enable(J),l[J]=!0)}function lt(J){l[J]!==!1&&(i.disable(J),l[J]=!1)}function gt(J,bt){return f[J]!==bt?(i.bindFramebuffer(J,bt),f[J]=bt,J===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=bt),J===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function ht(J,bt){let Mt=m,Yt=!1;if(J){Mt=d.get(bt),Mt===void 0&&(Mt=[],d.set(bt,Mt));let Ft=J.textures;if(Mt.length!==Ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,ce=Ft.length;Gt<ce;Gt++)Mt[Gt]=i.COLOR_ATTACHMENT0+Gt;Mt.length=Ft.length,Yt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Yt=!0);Yt&&i.drawBuffers(Mt)}function j(J){return x!==J?(i.useProgram(J),x=J,!0):!1}let it={[Is]:i.FUNC_ADD,[_f]:i.FUNC_SUBTRACT,[Mf]:i.FUNC_REVERSE_SUBTRACT};it[yf]=i.MIN,it[vf]=i.MAX;let dt={[Sf]:i.ZERO,[bf]:i.ONE,[wf]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[If]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[Ef]:i.ONE_MINUS_SRC_COLOR,[mh]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Df]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function at(J,bt,Mt,Yt,Ft,Gt,ce,Me,Ot,ue){if(J===Cs){p===!0&&(lt(i.BLEND),p=!1);return}if(p===!1&&(et(i.BLEND),p=!0),J!==xf){if(J!==g||ue!==T){if((_!==Is||b!==Is)&&(i.blendEquation(i.FUNC_ADD),_=Is,b=Is),ue)switch(J){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",J);break}else switch(J){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",J);break}y=null,M=null,v=null,S=null,w.set(0,0,0),E=0,g=J,T=ue}return}Ft=Ft||bt,Gt=Gt||Mt,ce=ce||Yt,(bt!==_||Ft!==b)&&(i.blendEquationSeparate(it[bt],it[Ft]),_=bt,b=Ft),(Mt!==y||Yt!==M||Gt!==v||ce!==S)&&(i.blendFuncSeparate(dt[Mt],dt[Yt],dt[Gt],dt[ce]),y=Mt,M=Yt,v=Gt,S=ce),(Me.equals(w)===!1||Ot!==E)&&(i.blendColor(Me.r,Me.g,Me.b,Ot),w.copy(Me),E=Ot),g=J,T=!1}function ct(J,bt){J.side===Re?lt(i.CULL_FACE):et(i.CULL_FACE);let Mt=J.side===kn;bt&&(Mt=!Mt),Tt(Mt),J.blending===dr&&J.transparent===!1?at(Cs):at(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let Yt=J.stencilWrite;o.setTest(Yt),Yt&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ct(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(J){I!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),I=J)}function Lt(J){J!==pf?(et(i.CULL_FACE),J!==P&&(J===hh?i.cullFace(i.BACK):J===mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),P=J}function Vt(J){J!==R&&(V&&i.lineWidth(J),R=J)}function Ct(J,bt,Mt){J?(et(i.POLYGON_OFFSET_FILL),(A!==bt||B!==Mt)&&(A=bt,B=Mt,a.getReversed()&&(bt=-bt,Mt=-Mt),i.polygonOffset(bt,Mt))):lt(i.POLYGON_OFFSET_FILL)}function Et(J){J?et(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Bt(J){J===void 0&&(J=i.TEXTURE0+z-1),G!==J&&(i.activeTexture(J),G=J)}function Wt(J,bt,Mt){Mt===void 0&&(G===null?Mt=i.TEXTURE0+z-1:Mt=G);let Yt=D[Mt];Yt===void 0&&(Yt={type:void 0,texture:void 0},D[Mt]=Yt),(Yt.type!==J||Yt.texture!==bt)&&(G!==Mt&&(i.activeTexture(Mt),G=Mt),i.bindTexture(J,bt||ot[J]),Yt.type=J,Yt.texture=bt)}function Y(){let J=D[G];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function he(){try{i.texSubImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function At(){try{i.texSubImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function Jt(){try{i.texStorage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function W(){try{i.texStorage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function C(){try{i.texImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function st(){try{i.texImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function It(J){return u[J]!==void 0?u[J]:i.getParameter(J)}function vt(J,bt){u[J]!==bt&&(i.pixelStorei(J,bt),u[J]=bt)}function Ht(J){X.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),X.copy(J))}function qt(J){H.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),H.copy(J))}function _t(J,bt){let Mt=c.get(bt);Mt===void 0&&(Mt=new WeakMap,c.set(bt,Mt));let Yt=Mt.get(J);Yt===void 0&&(Yt=i.getUniformBlockIndex(bt,J.name),i.uniformBlockBinding(bt,Yt,Yt),Mt.set(J,Yt))}function St(J,bt,Mt){let Ft=c.get(bt).get(J);h[Ft]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,Mt),h[Ft]=Mt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},u={},G=null,D={},f={},h={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,b=null,v=null,S=null,w=new xt(0,0,0),E=0,T=!1,I=null,P=null,R=null,A=null,B=null,X.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:lt,bindFramebuffer:gt,drawBuffers:ht,useProgram:j,setBlending:at,setMaterial:ct,setFlipSided:Tt,setCullFace:Lt,setLineWidth:Vt,setPolygonOffset:Ct,setScissorTest:Et,activeTexture:Bt,bindTexture:Wt,unbindTexture:Y,compressedTexImage2D:Qt,compressedTexImage3D:ie,texImage2D:C,texImage3D:st,pixelStorei:vt,getParameter:It,updateUBOMapping:_t,uniformBlockBinding:St,texStorage2D:Jt,texStorage3D:W,texSubImage2D:he,texSubImage3D:At,compressedTexSubImage2D:le,compressedTexSubImage3D:Dt,scissor:Ht,viewport:qt,reset:Xt}}function Nx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,l=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(W=>m.delete(W)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(W,C){return p?new OffscreenCanvas(W,C):Hr("canvas")}function _(W,C,st){let It=1,vt=Jt(W);if((vt.width>st||vt.height>st)&&(It=st/Math.max(vt.width,vt.height)),It<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Ht=Math.floor(It*vt.width),qt=Math.floor(It*vt.height);f===void 0&&(f=g(Ht,qt));let _t=C?g(Ht,qt):f;return _t.width=Ht,_t.height=qt,_t.getContext("2d").drawImage(W,0,0,Ht,qt),xe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Ht+"x"+qt+")."),_t}else return"data"in W&&xe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),W;return W}function y(W){return W.generateMipmaps}function M(W){i.generateMipmap(W)}function b(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(W,C,st,It,vt,Ht=!1){if(W!==null){if(i[W]!==void 0)return i[W];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let qt;It&&(qt=t.get("EXT_texture_norm16"),qt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=C;if(C===i.RED&&(st===i.FLOAT&&(_t=i.R32F),st===i.HALF_FLOAT&&(_t=i.R16F),st===i.UNSIGNED_BYTE&&(_t=i.R8),st===i.UNSIGNED_SHORT&&qt&&(_t=qt.R16_EXT),st===i.SHORT&&qt&&(_t=qt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.R8UI),st===i.UNSIGNED_SHORT&&(_t=i.R16UI),st===i.UNSIGNED_INT&&(_t=i.R32UI),st===i.BYTE&&(_t=i.R8I),st===i.SHORT&&(_t=i.R16I),st===i.INT&&(_t=i.R32I)),C===i.RG&&(st===i.FLOAT&&(_t=i.RG32F),st===i.HALF_FLOAT&&(_t=i.RG16F),st===i.UNSIGNED_BYTE&&(_t=i.RG8),st===i.UNSIGNED_SHORT&&qt&&(_t=qt.RG16_EXT),st===i.SHORT&&qt&&(_t=qt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.RG8UI),st===i.UNSIGNED_SHORT&&(_t=i.RG16UI),st===i.UNSIGNED_INT&&(_t=i.RG32UI),st===i.BYTE&&(_t=i.RG8I),st===i.SHORT&&(_t=i.RG16I),st===i.INT&&(_t=i.RG32I)),C===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),st===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),st===i.UNSIGNED_INT&&(_t=i.RGB32UI),st===i.BYTE&&(_t=i.RGB8I),st===i.SHORT&&(_t=i.RGB16I),st===i.INT&&(_t=i.RGB32I)),C===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),st===i.UNSIGNED_INT&&(_t=i.RGBA32UI),st===i.BYTE&&(_t=i.RGBA8I),st===i.SHORT&&(_t=i.RGBA16I),st===i.INT&&(_t=i.RGBA32I)),C===i.RGB&&(st===i.UNSIGNED_SHORT&&qt&&(_t=qt.RGB16_EXT),st===i.SHORT&&qt&&(_t=qt.RGB16_SNORM_EXT),st===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),st===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),C===i.RGBA){let St=Ht?Gr:ze.getTransfer(vt);st===i.FLOAT&&(_t=i.RGBA32F),st===i.HALF_FLOAT&&(_t=i.RGBA16F),st===i.UNSIGNED_BYTE&&(_t=St===qe?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT&&qt&&(_t=qt.RGBA16_EXT),st===i.SHORT&&qt&&(_t=qt.RGBA16_SNORM_EXT),st===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function S(W,C){let st;return W?C===null||C===Mi||C===Ls?st=i.DEPTH24_STENCIL8:C===ci?st=i.DEPTH32F_STENCIL8:C===mr&&(st=i.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Mi||C===Ls?st=i.DEPTH_COMPONENT24:C===ci?st=i.DEPTH_COMPONENT32F:C===mr&&(st=i.DEPTH_COMPONENT16),st}function w(W,C){return y(W)===!0||W.isFramebufferTexture&&W.minFilter!==Mn&&W.minFilter!==bn?Math.log2(Math.max(C.width,C.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?C.mipmaps.length:1}function E(W){let C=new WeakRef(W);n.get(W).__ref=C,m.add(C),x.register(W,C,C)}function T(W){let C=n.get(W).__ref;C!==void 0&&(m.delete(C),x.unregister(C))}function I(W){R(W.target)}function P(W){A(W.target)}function R(W){W.removeEventListener("dispose",I),T(W),z(W),W.isVideoTexture&&l.delete(W),W.isHTMLTexture&&u.delete(W)}function A(W){W.removeEventListener("dispose",P),T(W),U(W)}function B(){for(let W of m){let C=W.deref();C!==void 0&&(C.isRenderTarget===!0?A(C):R(C))}m.clear(),u.clear()}function z(W){let C=n.get(W);if(C.__webglInit===void 0)return;let st=W.source,It=d.get(st);if(It){let vt=It[C.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&V(W),Object.keys(It).length===0&&d.delete(st)}n.remove(W)}function V(W){let C=n.get(W);i.deleteTexture(C.__webglTexture);let st=W.source,It=d.get(st);delete It[C.__cacheKey],a.memory.textures--}function U(W){let C=n.get(W);C.__depthDisposeCallback&&C.__depthDisposeCallback();let st=W.depthTexture;if(st&&st.renderTarget===W&&R(st),W.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(C.__webglFramebuffer[vt]))for(let Ht=0;Ht<C.__webglFramebuffer[vt].length;Ht++)i.deleteFramebuffer(C.__webglFramebuffer[vt][Ht]);else i.deleteFramebuffer(C.__webglFramebuffer[vt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[vt])}else{if(Array.isArray(C.__webglFramebuffer))for(let vt=0;vt<C.__webglFramebuffer.length;vt++)i.deleteFramebuffer(C.__webglFramebuffer[vt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let vt=0;vt<C.__webglColorRenderbuffer.length;vt++)C.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[vt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let It=W.textures;for(let vt=0,Ht=It.length;vt<Ht;vt++){let qt=n.get(It[vt]);qt.__webglTexture&&(i.deleteTexture(qt.__webglTexture),a.memory.textures--),n.remove(It[vt])}n.remove(W)}let O=0;function G(){O=0}function D(){return O}function k(W){O=W}function q(){let W=O;return W>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,W}function X(W){let C=[];return C.push(W.wrapS),C.push(W.wrapT),C.push(W.wrapR||0),C.push(W.magFilter),C.push(W.minFilter),C.push(W.anisotropy),C.push(W.internalFormat),C.push(W.format),C.push(W.type),C.push(W.generateMipmaps),C.push(W.mipmapsAutoUpdate),C.push(W.premultiplyAlpha),C.push(W.flipY),C.push(W.unpackAlignment),C.push(W.colorSpace),C.join()}function H(W,C){let st=n.get(W);if(W.isVideoTexture&&le(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&st.__version!==W.version){let It=W.image;if(It===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(st,W,C);return}}else W.isExternalTexture&&(st.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+C)}function K(W,C){let st=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&st.__version!==W.version){ct(st,W,C);return}else W.isExternalTexture&&(st.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+C)}function ot(W,C){let st=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&st.__version!==W.version){ct(st,W,C);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+C)}function et(W,C){let st=n.get(W);if(W.version>0&&st.__version!==W.version){Tt(st,W,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+C)}let lt={[ir]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},gt={[Mn]:i.NEAREST,[Ff]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[gc]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},ht={[Vf]:i.NEVER,[Dh]:i.ALWAYS,[Gf]:i.LESS,[Ph]:i.LEQUAL,[Hf]:i.EQUAL,[Lh]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function j(W,C){if(C.type===ci&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===bn||C.magFilter===gc||C.magFilter===_a||C.magFilter===_i||C.minFilter===bn||C.minFilter===gc||C.minFilter===_a||C.minFilter===_i)&&xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(W,i.TEXTURE_WRAP_S,lt[C.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,lt[C.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,lt[C.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,gt[C.magFilter]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,gt[C.minFilter]),C.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,ht[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Mn||C.minFilter!==_a&&C.minFilter!==_i||C.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function it(W,C){let st=!1;W.__webglInit===void 0&&(W.__webglInit=!0,C.addEventListener("dispose",I),E(C));let It=C.source,vt=d.get(It);vt===void 0&&(vt={},d.set(It,vt));let Ht=X(C);if(Ht!==W.__cacheKey){vt[Ht]===void 0&&(vt[Ht]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),vt[Ht].usedTimes++;let qt=vt[W.__cacheKey];qt!==void 0&&(vt[W.__cacheKey].usedTimes--,qt.usedTimes===0&&V(C)),W.__cacheKey=Ht,W.__webglTexture=vt[Ht].texture}return st}function dt(W,C,st){return Math.floor(Math.floor(W/st)/C)}function at(W,C,st,It){let Ht=W.updateRanges;if(Ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,st,It,C.data);else{Ht.sort((J,bt)=>J.start-bt.start);let qt=0;for(let J=1;J<Ht.length;J++){let bt=Ht[qt],Mt=Ht[J],Yt=bt.start+bt.count,Ft=dt(Mt.start,C.width,4),Gt=dt(bt.start,C.width,4);Mt.start<=Yt+1&&Ft===Gt&&dt(Mt.start+Mt.count-1,C.width,4)===Ft?bt.count=Math.max(bt.count,Mt.start+Mt.count-bt.start):(++qt,Ht[qt]=Mt)}Ht.length=qt+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),St=e.getParameter(i.UNPACK_SKIP_PIXELS),Xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let J=0,bt=Ht.length;J<bt;J++){let Mt=Ht[J],Yt=Math.floor(Mt.start/4),Ft=Math.ceil(Mt.count/4),Gt=Yt%C.width,ce=Math.floor(Yt/C.width),Me=Ft,Ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ce),e.texSubImage2D(i.TEXTURE_2D,0,Gt,ce,Me,Ot,st,It,C.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt)}}function ct(W,C,st){let It=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(It=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(It=i.TEXTURE_3D);let vt=it(W,C),Ht=C.source;e.bindTexture(It,W.__webglTexture,i.TEXTURE0+st);let qt=n.get(Ht);if(Ht.version!==qt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+st),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Ot=ze.getPrimaries(ze.workingColorSpace),ue=C.colorSpace===qi?null:ze.getPrimaries(C.colorSpace),ve=C.colorSpace===qi||Ot===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let St=_(C.image,!1,s.maxTextureSize);St=Dt(C,St);let Xt=r.convert(C.format,C.colorSpace),J=r.convert(C.type),bt=v(C.internalFormat,Xt,J,C.normalized,C.colorSpace,C.isVideoTexture);j(It,C);let Mt,Yt=C.mipmaps,Ft=C.isVideoTexture!==!0,Gt=qt.__version===void 0||vt===!0,ce=Ht.dataReady,Me=w(C,St);if(C.isDepthTexture)bt=S(C.format===Xi,C.type),Gt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,bt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,bt,St.width,St.height,0,Xt,J,null));else if(C.isDataTexture)if(Yt.length>0){Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,Me,bt,Yt[0].width,Yt[0].height);for(let Ot=0,ue=Yt.length;Ot<ue;Ot++)Mt=Yt[Ot],Ft?ce&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Mt.width,Mt.height,Xt,J,Mt.data):e.texImage2D(i.TEXTURE_2D,Ot,bt,Mt.width,Mt.height,0,Xt,J,Mt.data);C.generateMipmaps=!1}else Ft?(Gt&&e.texStorage2D(i.TEXTURE_2D,Me,bt,St.width,St.height),ce&&at(C,St,Xt,J)):e.texImage2D(i.TEXTURE_2D,0,bt,St.width,St.height,0,Xt,J,St.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ft&&Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,bt,Yt[0].width,Yt[0].height,St.depth);for(let Ot=0,ue=Yt.length;Ot<ue;Ot++)if(Mt=Yt[Ot],C.format!==ti)if(Xt!==null)if(Ft){if(ce)if(C.layerUpdates.size>0){let ve=Vh(Mt.width,Mt.height,C.format,C.type);for(let $t of C.layerUpdates){let He=Mt.data.subarray($t*ve/Mt.data.BYTES_PER_ELEMENT,($t+1)*ve/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,$t,Mt.width,Mt.height,1,Xt,He)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,Mt.width,Mt.height,St.depth,Xt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,bt,Mt.width,Mt.height,St.depth,0,Mt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?ce&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,Mt.width,Mt.height,St.depth,Xt,J,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,bt,Mt.width,Mt.height,St.depth,0,Xt,J,Mt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,Me,bt,Yt[0].width,Yt[0].height);for(let Ot=0,ue=Yt.length;Ot<ue;Ot++)Mt=Yt[Ot],C.format!==ti?Xt!==null?Ft?ce&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,Mt.width,Mt.height,Xt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,bt,Mt.width,Mt.height,0,Mt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?ce&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Mt.width,Mt.height,Xt,J,Mt.data):e.texImage2D(i.TEXTURE_2D,Ot,bt,Mt.width,Mt.height,0,Xt,J,Mt.data)}else if(C.isDataArrayTexture)if(Ft){if(Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,bt,St.width,St.height,St.depth),ce)if(C.layerUpdates.size>0){let Ot=Vh(St.width,St.height,C.format,C.type);for(let ue of C.layerUpdates){let ve=St.data.subarray(ue*Ot/St.data.BYTES_PER_ELEMENT,(ue+1)*Ot/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,St.width,St.height,1,Xt,J,ve)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Xt,J,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,St.width,St.height,St.depth,0,Xt,J,St.data);else if(C.isData3DTexture)Ft?(Gt&&e.texStorage3D(i.TEXTURE_3D,Me,bt,St.width,St.height,St.depth),ce&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Xt,J,St.data)):e.texImage3D(i.TEXTURE_3D,0,bt,St.width,St.height,St.depth,0,Xt,J,St.data);else if(C.isFramebufferTexture){if(Gt)if(Ft)e.texStorage2D(i.TEXTURE_2D,Me,bt,St.width,St.height);else{let Ot=St.width,ue=St.height;for(let ve=0;ve<Me;ve++)e.texImage2D(i.TEXTURE_2D,ve,bt,Ot,ue,0,Xt,J,null),Ot>>=1,ue>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let Ot=i.canvas;if(Ot.hasAttribute("layoutsubtree")||Ot.setAttribute("layoutsubtree","true"),St.parentNode!==Ot){Ot.appendChild(St),u.add(C),Ot.onpaint=ue=>{let ve=ue.changedElements;for(let $t of u)ve.includes($t.image)&&($t.needsUpdate=!0)},Ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,St);else{let ve=i.RGBA,$t=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,$t,He,St)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Yt.length>0){if(Ft&&Gt){let Ot=Jt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Me,bt,Ot.width,Ot.height)}for(let Ot=0,ue=Yt.length;Ot<ue;Ot++)Mt=Yt[Ot],Ft?ce&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Xt,J,Mt):e.texImage2D(i.TEXTURE_2D,Ot,bt,Xt,J,Mt);C.generateMipmaps=!1}else if(Ft){if(Gt){let Ot=Jt(St);e.texStorage2D(i.TEXTURE_2D,Me,bt,Ot.width,Ot.height)}ce&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,J,St)}else e.texImage2D(i.TEXTURE_2D,0,bt,Xt,J,St);y(C)&&C.mipmapsAutoUpdate===!0&&M(It),qt.__version=Ht.version,C.onUpdate&&C.onUpdate(C)}W.__version=C.version}function Tt(W,C,st){if(C.image.length!==6)return;let It=it(W,C),vt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+st);let Ht=n.get(vt);if(vt.version!==Ht.__version||It===!0){e.activeTexture(i.TEXTURE0+st);let qt=ze.getPrimaries(ze.workingColorSpace),_t=C.colorSpace===qi?null:ze.getPrimaries(C.colorSpace),St=C.colorSpace===qi||qt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Xt=C.isCompressedTexture||C.image[0].isCompressedTexture,J=C.image[0]&&C.image[0].isDataTexture,bt=[];for(let $t=0;$t<6;$t++)!Xt&&!J?bt[$t]=_(C.image[$t],!0,s.maxCubemapSize):bt[$t]=J?C.image[$t].image:C.image[$t],bt[$t]=Dt(C,bt[$t]);let Mt=bt[0],Yt=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),Gt=v(C.internalFormat,Yt,Ft,C.normalized,C.colorSpace),ce=C.isVideoTexture!==!0,Me=Ht.__version===void 0||It===!0,Ot=vt.dataReady,ue=w(C,Mt);j(i.TEXTURE_CUBE_MAP,C);let ve;if(C.isDepthTexture){if(Gt=S(C.format===Xi,C.type),Me)if(ce)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Gt,Mt.width,Mt.height);else for(let $t=0;$t<6;$t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,Gt,Mt.width,Mt.height,0,Yt,Ft,null)}else if(Xt){ce&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Gt,Mt.width,Mt.height);for(let $t=0;$t<6;$t++){ve=bt[$t].mipmaps;for(let He=0;He<ve.length;He++){let an=ve[He];C.format!==ti?Yt!==null?ce?Ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He,0,0,an.width,an.height,Yt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He,Gt,an.width,an.height,0,an.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He,0,0,an.width,an.height,Yt,Ft,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He,Gt,an.width,an.height,0,Yt,Ft,an.data)}}}else{if(ve=C.mipmaps,ce&&Me){ve.length>0&&ue++;let $t=Jt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Gt,$t.width,$t.height)}for(let $t=0;$t<6;$t++)if(J){ce?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,0,0,bt[$t].width,bt[$t].height,Yt,Ft,bt[$t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,Gt,bt[$t].width,bt[$t].height,0,Yt,Ft,bt[$t].data);for(let He=0;He<ve.length;He++){let Si=ve[He].image[$t].image;ce?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He+1,0,0,Si.width,Si.height,Yt,Ft,Si.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He+1,Gt,Si.width,Si.height,0,Yt,Ft,Si.data)}}else{ce?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,0,0,Yt,Ft,bt[$t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,Gt,Yt,Ft,bt[$t]);for(let He=0;He<ve.length;He++){let an=ve[He];ce?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He+1,0,0,Yt,Ft,an.image[$t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,He+1,Gt,Yt,Ft,an.image[$t])}}}y(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ht.__version=vt.version,C.onUpdate&&C.onUpdate(C)}W.__version=C.version}function Lt(W,C,st,It,vt,Ht){let qt=r.convert(st.format,st.colorSpace),_t=r.convert(st.type),St=v(st.internalFormat,qt,_t,st.normalized,st.colorSpace),Xt=n.get(C),J=n.get(st);if(J.__renderTarget=C,!Xt.__hasExternalTextures){let bt=Math.max(1,C.width>>Ht),Mt=Math.max(1,C.height>>Ht);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Ht,St,bt,Mt,C.depth,0,qt,_t,null):e.texImage2D(vt,Ht,St,bt,Mt,0,qt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),At(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,vt,J.__webglTexture,0,he(C)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,It,vt,J.__webglTexture,Ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(W,C,st){if(i.bindRenderbuffer(i.RENDERBUFFER,W),C.depthBuffer){let It=C.depthTexture,vt=It&&It.isDepthTexture?It.type:null,Ht=S(C.stencilBuffer,vt),qt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(C),Ht,C.width,C.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(C),Ht,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,W)}else{let It=C.textures;for(let vt=0;vt<It.length;vt++){let Ht=It[vt],qt=r.convert(Ht.format,Ht.colorSpace),_t=r.convert(Ht.type),St=v(Ht.internalFormat,qt,_t,Ht.normalized,Ht.colorSpace);At(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(C),St,C.width,C.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(C),St,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,St,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(W,C,st){let It=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(C.depthTexture);vt.__renderTarget=C;let Ht=It?C.depthTexture.image[0]:C.depthTexture.image;(!vt.__webglTexture||Ht.width!==C.width||Ht.height!==C.height)&&(Ht.width=C.width,Ht.height=C.height,C.depthTexture.needsUpdate=!0),It?et(C.depthTexture,0):H(C.depthTexture,0);let qt=vt.__webglTexture,_t=he(C),St=It?i.TEXTURE_CUBE_MAP_POSITIVE_X+st:i.TEXTURE_2D,Xt=C.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Hi)At(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,St,qt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,St,qt,0);else if(C.depthTexture.format===Xi)At(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,St,qt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,St,qt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(W){let C=n.get(W),st=W.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==W.depthTexture){let It=W.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),It){let vt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,It.removeEventListener("dispose",vt)};It.addEventListener("dispose",vt),C.__depthDisposeCallback=vt}C.__boundDepthTexture=It}if(W.depthTexture&&!C.__autoAllocateDepthBuffer)if(st)for(let It=0;It<6;It++)Ct(C.__webglFramebuffer[It],W,It);else W.texture.mipmaps.length>0?Ct(C.__webglFramebuffer[0],W,0):Ct(C.__webglFramebuffer,W,0);else if(st){C.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[It]),C.__webglDepthbuffer[It]===void 0)C.__webglDepthbuffer[It]=i.createRenderbuffer(),Vt(C.__webglDepthbuffer[It],W,!1);else{let vt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=C.__webglDepthbuffer[It];i.bindRenderbuffer(i.RENDERBUFFER,Ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ht)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Vt(C.__webglDepthbuffer,W,!1);else{let vt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(W,C,st){let It=n.get(W);C!==void 0&&Lt(It.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&Et(W)}function Wt(W){let C=W.texture,st=n.get(W),It=n.get(C);W.addEventListener("dispose",P),E(W);let vt=W.textures,Ht=W.isWebGLCubeRenderTarget===!0,qt=vt.length>1;if(qt||(It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture()),It.__version=C.version,a.memory.textures++),Ht){st.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0){st.__webglFramebuffer[_t]=[];for(let St=0;St<C.mipmaps.length;St++)st.__webglFramebuffer[_t][St]=i.createFramebuffer()}else st.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(C.mipmaps.length>0){st.__webglFramebuffer=[];for(let _t=0;_t<C.mipmaps.length;_t++)st.__webglFramebuffer[_t]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(qt)for(let _t=0,St=vt.length;_t<St;_t++){let Xt=n.get(vt[_t]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(W.samples>0&&At(W)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let _t=0;_t<vt.length;_t++){let St=vt[_t];st.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[_t]);let Xt=r.convert(St.format,St.colorSpace),J=r.convert(St.type),bt=v(St.internalFormat,Xt,J,St.normalized,St.colorSpace,W.isXRRenderTarget===!0),Mt=he(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,bt,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,st.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(st.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ht){e.bindTexture(i.TEXTURE_CUBE_MAP,It.__webglTexture),j(i.TEXTURE_CUBE_MAP,C);for(let _t=0;_t<6;_t++)if(C.mipmaps.length>0)for(let St=0;St<C.mipmaps.length;St++)Lt(st.__webglFramebuffer[_t][St],W,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,St);else Lt(st.__webglFramebuffer[_t],W,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);y(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(qt){for(let _t=0,St=vt.length;_t<St;_t++){let Xt=vt[_t],J=n.get(Xt),bt=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(bt=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,J.__webglTexture),j(bt,Xt),Lt(st.__webglFramebuffer,W,Xt,i.COLOR_ATTACHMENT0+_t,bt,0),y(Xt)&&M(bt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(_t=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,It.__webglTexture),j(_t,C),C.mipmaps.length>0)for(let St=0;St<C.mipmaps.length;St++)Lt(st.__webglFramebuffer[St],W,C,i.COLOR_ATTACHMENT0,_t,St);else Lt(st.__webglFramebuffer,W,C,i.COLOR_ATTACHMENT0,_t,0);y(C)?M(_t):C.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&Et(W)}function Y(W){let C=W.textures;for(let st=0,It=C.length;st<It;st++){let vt=C[st];if(y(vt)&&vt.mipmapsAutoUpdate===!0){let Ht=b(W),qt=n.get(vt).__webglTexture;e.bindTexture(Ht,qt),M(Ht),e.unbindTexture()}}}let Qt=[];function ie(W){if(W.samples>0){if(At(W)===!1){let C=W.textures,st=W.width,It=W.height,vt=i.COLOR_BUFFER_BIT,Ht=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(W),_t=C.length>1;if(_t)for(let Xt=0;Xt<C.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Xt=0;Xt<C.length;Xt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Xt]);let J=n.get(C[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,st,It,0,0,st,It,vt,i.NEAREST),h===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+Xt),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&Qt.push(Ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Xt=0;Xt<C.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Xt]);let J=n.get(C[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&h){let C=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function he(W){return Math.min(s.maxSamples,W.samples)}function At(W){let C=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function le(W){let C=a.render.frame;l.get(W)!==C&&(l.set(W,C),W.update())}function Dt(W,C){let st=W.colorSpace,It=W.format,vt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||st!==Vr&&st!==qi&&(ze.getTransfer(st)===qe?(It!==ti||vt!==qn)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",st)),C}function Jt(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=G,this.getTextureUnits=D,this.setTextureUnits=k,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=ot,this.setTextureCube=et,this.rebindTextures=Bt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=At,this.dispose=B}function Ux(i,t){function e(n,s=qi){let r,a=ze.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===ti)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Ma||n===ya||n===va||n===Sa)if(a===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Ec||n===Tc||n===Ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===ba||n===Dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Cc)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Jc||n===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===jc||n===wa||n===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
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

}`,eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:Ox,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new ca(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new eu,g={},_=e.getContextAttributes(),y=null,M=null,b=[],v=[],S=new se,w=null,E=null,T=new Fn;T.viewport=new en;let I=new Fn;I.viewport=new en;let P=[T,I],R=new fc,A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let H=b[X];return H===void 0&&(H=new or,b[X]=H),H.getTargetRaySpace()},this.getControllerGrip=function(X){let H=b[X];return H===void 0&&(H=new or,b[X]=H),H.getGripSpace()},this.getHand=function(X){let H=b[X];return H===void 0&&(H=new or,b[X]=H),H.getHandSpace()};function z(X){let H=v.indexOf(X.inputSource);if(H===-1)return;let K=b[H];K!==void 0&&(K.update(X.inputSource,X.frame,c||a),K.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",U);for(let X=0;X<b.length;X++){let H=v[X];H!==null&&(v[X]=null,b[X].disconnect(H))}A=null,B=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),E!==null){let X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ot=null,et=null;_.depth&&(et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=_.stencil?Xi:Hi,ot=_.stencil?Ls:Mi);let lt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Kn(f.textureWidth,f.textureHeight,{format:ti,type:qn,depthTexture:new Wi(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Kn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(X){for(let H=0;H<X.removed.length;H++){let K=X.removed[H],ot=v.indexOf(K);ot>=0&&(v[ot]=null,b[ot].disconnect(K))}for(let H=0;H<X.added.length;H++){let K=X.added[H],ot=v.indexOf(K);if(ot===-1){for(let lt=0;lt<b.length;lt++)if(lt>=v.length){v.push(K),ot=lt;break}else if(v[lt]===null){v[lt]=K,ot=lt;break}if(ot===-1)break}let et=b[ot];et&&et.connect(K)}}function O(X,H){H===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(H.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let H=X.near,K=X.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(K=p.depthFar)),R.near=I.near=T.near=H,R.far=I.far=T.far=K,(A!==R.near||B!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,B=R.far),R.layers.mask=X.layers.mask|6,T.layers.mask=R.layers.mask&-5,I.layers.mask=R.layers.mask&-3;let ot=X.parent,et=R.cameras;O(R,ot);for(let lt=0;lt<et.length;lt++)O(et[lt],ot);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),G(X,R,ot)};function G(X,H,K){K===null?X.matrix.copy(H.matrixWorld):(X.matrix.copy(K.matrixWorld),X.matrix.invert(),X.matrix.multiply(H.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(H.projectionMatrix),X.projectionMatrixInverse.copy(H.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(X){h=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(X){return g[X]};let D=null;function k(X,H){if(l=H.getViewerPose(c||a),m=H,l!==null){let K=l.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ot=!1;K.length!==R.cameras.length&&(R.cameras.length=0,ot=!0);for(let ht=0;ht<K.length;ht++){let j=K[ht],it=null;if(d!==null)it=d.getViewport(j);else{let at=u.getViewSubImage(f,j);it=at.viewport,ht===0&&(t.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(M))}let dt=P[ht];dt===void 0&&(dt=new Fn,dt.layers.enable(ht),dt.viewport=new en,P[ht]=dt),dt.matrix.fromArray(j.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(j.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(it.x,it.y,it.width,it.height),ht===0&&(R.matrix.copy(dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ot===!0&&R.cameras.push(dt)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ht=u.getDepthInformation(K[0]);ht&&ht.isValid&&ht.texture&&p.init(ht,s.renderState)}if(et&&et.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let ht=0;ht<K.length;ht++){let j=K[ht].camera;if(j){let it=g[j];it||(it=new Qr,g[j]=it);let dt=u.getCameraImage(j);it.sourceTexture=dt}}}}for(let K=0;K<b.length;K++){let ot=v[K],et=b[K];ot!==null&&et!==void 0&&et.update(ot,H,c||a)}D&&D(X,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let q=new Ad;q.setAnimationLoop(k),this.setAnimationLoop=function(X){D=X},this.dispose=function(){}}},Bx=new Ne,Fd=new Se;Fd.set(-1,0,0,0,1,0,0,0,1);function zx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Bh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),l(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?h(p,g,_,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===kn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===kn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Fd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function h(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(_,b);let v=t.render.frame;r[_.id]!==v&&(c(_),r[_.id]=v)}function h(_){let y=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,S=M.length;v<S;v++){let w=M[v];if(Array.isArray(w))for(let E=0,T=w.length;E<T;E++)l(w[E],v,E,b);else l(w,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(_,y,M,b){if(f(_,y,M,b)===!0){let v=_.__offset,S=_.value;if(Array.isArray(S)){let w=0;for(let E=0;E<S.length;E++){let T=S[E],I=x(T,!0);u(T,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(S,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,b){let v=_.value,S=y+"_"+M;if(Array.isArray(v)){b[S]===void 0&&(b[S]=[]);let w=b[S],E=!1;for(let T=0;T<v.length;T++)d(v[T],w,T)===!0&&(E=!0);return E}return d(v,b,S)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let b=y[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,b=16;for(let S=0,w=y.length;S<w;S++){let E=Array.isArray(y[S])?y[S]:[y[S]];for(let T=0,I=E.length;T<I;T++){let P=E[T],R=Array.isArray(P.value)?P.value:[P.value],A=Array.isArray(y[S])||Array.isArray(P.value),B=M;for(let V=0,U=R.length;V<U;V++){let O=R[V],G=x(O,A),D=M%b,k=D%G.boundary,q=D+k;M+=k,q!==0&&b-q<G.storage&&(M+=b-q),V===0&&(B=M),M+=G.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((M-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let v=M%b;return v>0&&(M+=b-v),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function Gx(){return Ii===null&&(Ii=new Ss(Vx,16,16,ls,yi),Ii.name="DFG_LUT",Ii.minFilter=bn,Ii.magFilter=bn,Ii.wrapS=Ei,Ii.wrapT=Ei,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var il=class{constructor(t={}){let{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([bc,Sc,vc]),g=new Set([qn,Mi,mr,Ls,_c,Mc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,v=null,S=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,P=null,R=null,A=null,B=null;this._outputColorSpace=On;let z=0,V=0,U=null,O=-1,G=null,D=new en,k=new en,q=null,X=new xt(0),H=0,K=e.width,ot=e.height,et=1,lt=null,gt=null,ht=new en(0,0,K,ot),j=new en(0,0,K,ot),it=!1,dt=new Ri,at=new Go,ct=!1,Tt=!1,Lt=new Ne,Vt=new rt,Ct=new en,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Wt(){return U===null?et:1}let Y=n;function Qt(L,Z){return e.getContext(L,Z)}let ie,he,At,le,Dt,Jt,W,C,st,It,vt,Ht,qt,_t,St,Xt,J,bt,Mt,Yt,Ft,Gt,ce;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",$t,!1),Y===null){let Z="webgl2";if(Y=Qt(Z,L),Y===null)throw Qt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(L){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",$t,!1),ye("WebGLRenderer: "+L.message),L}function Me(){ie=new Qg(Y),ie.init(),Ft=new Ux(Y,ie),he=new Gg(Y,ie,t,Ft),At=new Dx(Y,ie),he.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),R=Y.createFramebuffer(),A=Y.createFramebuffer(),B=Y.createFramebuffer(),le=new n2(Y),Dt=new Mx,Jt=new Nx(Y,ie,At,Dt,he,Ft,le),W=new jg(T),C=new sm(Y),Gt=new kg(Y,C),st=new t2(Y,C,le,Gt),It=new s2(Y,st,C,Gt,le),bt=new i2(Y,he,Jt),St=new Hg(Dt),vt=new _x(T,W,ie,he,Gt,St),Ht=new zx(T,Dt),qt=new vx,_t=new Ax(ie),J=new zg(T,W,At,It,m,h),Xt=new Lx(T,It,he),ce=new kx(Y,le,he,At),Mt=new Vg(Y,ie,le),Yt=new e2(Y,ie,le),le.programs=vt.programs,T.capabilities=he,T.extensions=ie,T.properties=Dt,T.renderLists=qt,T.shadowMap=Xt,T.state=At,T.info=le}x!==qn&&(E=new a2(x,e.width,e.height,o,s,r));let Ot=new nu(T,Y);this.xr=Ot,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let L=ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(L){L!==void 0&&(et=L,this.setSize(K,ot,!1))},this.getSize=function(L){return L.set(K,ot)},this.setSize=function(L,Z,ft=!0){if(Ot.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,ot=Z,e.width=Math.floor(L*et),e.height=Math.floor(Z*et),ft===!0&&(e.style.width=L+"px",e.style.height=Z+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(K*et,ot*et).floor()},this.setDrawingBufferSize=function(L,Z,ft){K=L,ot=Z,et=ft,e.width=Math.floor(L*ft),e.height=Math.floor(Z*ft),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(x===qn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(ht)},this.setViewport=function(L,Z,ft,Q){L.isVector4?ht.set(L.x,L.y,L.z,L.w):ht.set(L,Z,ft,Q),At.viewport(D.copy(ht).multiplyScalar(Wt()).round())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,Z,ft,Q){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,Z,ft,Q),At.scissor(k.copy(j).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(L){At.setScissorTest(it=L)},this.setOpaqueSort=function(L){lt=L},this.setTransparentSort=function(L){gt=L},this.getClearColor=function(L){return L.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,ft=!0){let Q=0;if(L){let nt=!1;if(U!==null){let yt=U.texture.format;nt=p.has(yt)}if(nt){let yt=U.texture.type,Ut=g.has(yt),kt=J.getClearColor(),Kt=J.getClearAlpha(),te=kt.r,ge=kt.g,Ae=kt.b;Ut?(_[0]=te,_[1]=ge,_[2]=Ae,_[3]=Kt,Y.clearBufferuiv(Y.COLOR,0,_)):(y[0]=te,y[1]=ge,y[2]=Ae,y[3]=Kt,Y.clearBufferiv(Y.COLOR,0,y))}else Q|=Y.COLOR_BUFFER_BIT}Z&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",$t,!1),J.dispose(),qt.dispose(),_t.dispose(),Jt.dispose(),Dt.dispose(),W.dispose(),It.dispose(),st.dispose(),Gt.dispose(),ce.dispose(),vt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",$a),Ot.removeEventListener("sessionend",Ka),bi.stop()};function ue(L){L.preventDefault(),Uh("WebGLRenderer: Context Lost."),I=!0}function ve(){Uh("WebGLRenderer: Context Restored."),I=!1;let L=le.autoReset,Z=Xt.enabled,ft=Xt.autoUpdate,Q=Xt.needsUpdate,nt=Xt.type;Me(),le.autoReset=L,Xt.enabled=Z,Xt.autoUpdate=ft,Xt.needsUpdate=Q,Xt.type=nt}function $t(L){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function He(L){let Z=L.target;Z.removeEventListener("dispose",He),an(Z)}function an(L){Si(L),Dt.remove(L)}function Si(L){let Z=Dt.get(L).programs;Z!==void 0&&(Z.forEach(function(ft){vt.releaseProgram(ft)}),L.isShaderMaterial&&vt.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ft,Q,nt,yt){Z===null&&(Z=Et);let Ut=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,kt=pe(L,Z,ft,Q,nt);At.setMaterial(Q,Ut);let Kt=ft.index,te=1;if(Q.wireframe===!0){if(Kt=st.getWireframeAttribute(ft),Kt===void 0)return;te=2}let ge=ft.drawRange,Ae=ft.attributes.position,ee=ge.start*te,Pe=(ge.start+ge.count)*te;yt!==null&&(ee=Math.max(ee,yt.start*te),Pe=Math.min(Pe,(yt.start+yt.count)*te)),Kt!==null?(ee=Math.max(ee,0),Pe=Math.min(Pe,Kt.count)):Ae!=null&&(ee=Math.max(ee,0),Pe=Math.min(Pe,Ae.count));let Qe=Pe-ee;if(Qe<0||Qe===1/0)return;Gt.setup(nt,Q,kt,ft,Kt);let Ze,Xe=Mt;if(Kt!==null&&(Ze=C.get(Kt),Xe=Yt,Xe.setIndex(Ze)),nt.isMesh)Q.wireframe===!0?(At.setLineWidth(Q.wireframeLinewidth*Wt()),Xe.setMode(Y.LINES)):Xe.setMode(Y.TRIANGLES);else if(nt.isLine){let Rn=Q.linewidth;Rn===void 0&&(Rn=1),At.setLineWidth(Rn*Wt()),nt.isLineSegments?Xe.setMode(Y.LINES):nt.isLineLoop?Xe.setMode(Y.LINE_LOOP):Xe.setMode(Y.LINE_STRIP)}else nt.isPoints?Xe.setMode(Y.POINTS):nt.isSprite&&Xe.setMode(Y.TRIANGLES);if(nt.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Xe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Rn=nt._multiDrawStarts,ae=nt._multiDrawCounts,Un=nt._multiDrawCount,We=Kt?C.get(Kt).bytesPerElement:1,gs=Dt.get(Q).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)gs.setValue(Y,"_gl_DrawID",Cn),Xe.render(Rn[Cn]/We,ae[Cn])}else if(nt.isInstancedMesh)Xe.renderInstances(ee,Qe,nt.count);else if(ft.isInstancedBufferGeometry){let Rn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,ae=Math.min(ft.instanceCount,Rn);Xe.renderInstances(ee,Qe,ae)}else Xe.render(ee,Qe)};function Ja(L,Z,ft,Q){P!==null&&L.isNodeMaterial&&P.setObject(Q,L),ct===!0&&St.setState(L,ft,!1),L.transparent===!0&&L.side===Re&&L.forceSinglePass===!1?(L.side=kn,L.needsUpdate=!0,zt(L,Z,Q),L.side=cs,L.needsUpdate=!0,zt(L,Z,Q),L.side=Re):zt(L,Z,Q)}this.compile=function(L,Z,ft=null){ft===null&&(ft=L),P!==null&&P.renderStart(L,Z,ft),v=_t.get(ft),v.init(Z),w.push(v),ft.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),L!==ft&&L.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Z.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),v.setupLights(),P!==null&&P.updateLights(v.state.lightsArray),Tt=this.localClippingEnabled,ct=St.init(this.clippingPlanes,Tt),ct===!0&&St.setGlobalState(this.clippingPlanes,Z),P!==null&&Xt.render(v.state.shadowsArray,ft,Z);let Q=new Set;return L.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let yt=nt.material;if(yt)if(Array.isArray(yt))for(let Ut=0;Ut<yt.length;Ut++){let kt=yt[Ut];Ja(kt,ft,Z,nt),Q.add(kt)}else Ja(yt,ft,Z,nt),Q.add(yt)}),v=w.pop(),P!==null&&P.renderEnd(),Q},this.compileAsync=function(L,Z,ft=null){let Q=this.compile(L,Z,ft);return new Promise(nt=>{function yt(){if(Q.forEach(function(Ut){let Kt=Dt.get(Ut).currentProgram;(Kt===void 0||Kt.isReady())&&Q.delete(Ut)}),Q.size===0){nt(L);return}setTimeout(yt,10)}ie.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let zs=null;function Rr(L){zs&&zs(L)}function $a(){bi.stop()}function Ka(){bi.start()}let bi=new Ad;bi.setAnimationLoop(Rr),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(L){zs=L,Ot.setAnimationLoop(L),L===null?bi.stop():bi.start()},Ot.addEventListener("sessionstart",$a),Ot.addEventListener("sessionend",Ka),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(L,Z);let ft=Ot.enabled===!0&&Ot.isPresenting===!0,Q=E!==null&&(U===null||ft)&&E.begin(T,U);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(Z),Z=Ot.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,Z,U),v=_t.get(L,w.length),v.init(Z),v.state.textureUnits=Jt.getTextureUnits(),w.push(v),Lt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?at.setFromArrayCamera(Z):dt.setFromProjectionMatrix(Lt,si,Z.reversedDepth),Tt=this.localClippingEnabled,ct=St.init(this.clippingPlanes,Tt),b=qt.get(L,S.length),b.init(),S.push(b),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let Ut=T.xr.getDepthSensingMesh();Ut!==null&&ms(Ut,Z,-1/0,T.sortObjects)}ms(L,Z,0,T.sortObjects),b.finish(),P!==null&&P.updateLights(v.state.lightsArray),T.sortObjects===!0&&b.sort(lt,gt),Bt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Bt&&J.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),ct===!0&&St.beginShadows();let nt=v.state.shadowsArray;if(Xt.render(nt,L,Z),ct===!0&&St.endShadows(),(Q&&E.hasRenderPass())===!1){let Ut=b.opaque,kt=b.transmissive;if(v.setupLights(),Z.isArrayCamera){let Kt=Z.cameras;if(kt.length>0)for(let te=0,ge=Kt.length;te<ge;te++){let Ae=Kt[te];Qa(Ut,kt,L,Ae)}Bt&&J.render(L);for(let te=0,ge=Kt.length;te<ge;te++){let Ae=Kt[te];ja(b,L,Ae,Ae.viewport)}}else kt.length>0&&Qa(Ut,kt,L,Z),Bt&&J.render(L),ja(b,L,Z)}U!==null&&V===0&&(Jt.updateMultisampleRenderTarget(U),Jt.updateRenderTargetMipmap(U)),Q&&E.end(T),L.isScene===!0&&L.onAfterRender(T,L,Z),Gt.resetDefaultState(),O=-1,G=null,w.pop(),w.length>0?(v=w[w.length-1],Jt.setTextureUnits(v.state.textureUnits),ct===!0&&St.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,P!==null&&P.renderEnd()};function ms(L,Z,ft,Q){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ft=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)v.pushLight(L),L.castShadow&&v.pushShadow(L);else if(L.isSprite){let Ut=Z.isArrayCamera?at:dt;if(!L.frustumCulled||L.intersectsFrustum(Ut)){Q&&Ct.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Lt);let kt=It.update(L),Kt=L.material;Kt.visible&&b.push(L,kt,Kt,ft,Ct.z,null,Z)}}else if(L.isMesh||L.isLine||L.isPoints){let Ut=Z.isArrayCamera?at:dt;if(!L.frustumCulled||L.intersectsFrustum(Ut)){let kt=It.update(L),Kt=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ct.copy(L.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Ct.copy(kt.boundingSphere.center)),Ct.applyMatrix4(L.matrixWorld).applyMatrix4(Lt)),Array.isArray(Kt)){let te=kt.groups;for(let ge=0,Ae=te.length;ge<Ae;ge++){let ee=te[ge],Pe=Kt[ee.materialIndex];Pe&&Pe.visible&&b.push(L,kt,Pe,ft,Ct.z,ee,Z)}}else Kt.visible&&b.push(L,kt,Kt,ft,Ct.z,null,Z)}}}let yt=L.children;for(let Ut=0,kt=yt.length;Ut<kt;Ut++)ms(yt[Ut],Z,ft,Q)}function ja(L,Z,ft,Q){let{opaque:nt,transmissive:yt,transparent:Ut}=L;v.setupLightsView(ft),ct===!0&&St.setGlobalState(T.clippingPlanes,ft),Q&&At.viewport(D.copy(Q)),nt.length>0&&$i(nt,Z,ft),yt.length>0&&$i(yt,Z,ft),Ut.length>0&&$i(Ut,Z,ft),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Qa(L,Z,ft,Q){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let ee=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new Kn(1,1,{generateMipmaps:!0,type:ee?yi:qn,minFilter:_i,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let yt=v.state.transmissionRenderTarget[Q.id],Ut=Q.viewport||D;yt.setSize(Ut.z*T.transmissionResolutionScale,Ut.w*T.transmissionResolutionScale);let kt=T.getRenderTarget(),Kt=T.getActiveCubeFace(),te=T.getActiveMipmapLevel();T.setRenderTarget(yt),T.getClearColor(X),H=T.getClearAlpha(),H<1&&T.setClearColor(16777215,.5),T.clear(),Bt&&J.render(ft);let ge=T.toneMapping;T.toneMapping=Ci;let Ae=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),ct===!0&&St.setGlobalState(T.clippingPlanes,Q),$i(L,ft,Q),Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Pe=0,Qe=Z.length;Pe<Qe;Pe++){let Ze=Z[Pe],{object:Xe,geometry:Rn,material:ae,group:Un}=Ze;if(ae.side===Re&&Xe.layers.test(Q.layers)){let We=ae.side;ae.side=kn,ae.needsUpdate=!0,tt(Xe,ft,Q,Rn,ae,Un),ae.side=We,ae.needsUpdate=!0,ee=!0}}ee===!0&&(Jt.updateMultisampleRenderTarget(yt),Jt.updateRenderTargetMipmap(yt))}T.setRenderTarget(kt,Kt,te),T.setClearColor(X,H),Ae!==void 0&&(Q.viewport=Ae),T.toneMapping=ge}function $i(L,Z,ft){let Q=Z.isScene===!0?Z.overrideMaterial:null;for(let nt=0,yt=L.length;nt<yt;nt++){let Ut=L[nt],{object:kt,geometry:Kt,group:te}=Ut,ge=Ut.material;ge.allowOverride===!0&&Q!==null&&(ge=Q),kt.layers.test(ft.layers)&&tt(kt,Z,ft,Kt,ge,te)}}function tt(L,Z,ft,Q,nt,yt){P!==null&&nt.isNodeMaterial&&P.setObject(L,nt),L.onBeforeRender(T,Z,ft,Q,nt,yt),L.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),nt.onBeforeRender(T,Z,ft,Q,L,yt),nt.transparent===!0&&nt.side===Re&&nt.forceSinglePass===!1?(nt.side=kn,nt.needsUpdate=!0,T.renderBufferDirect(ft,Z,Q,nt,L,yt),nt.side=cs,nt.needsUpdate=!0,T.renderBufferDirect(ft,Z,Q,nt,L,yt),nt.side=Re):T.renderBufferDirect(ft,Z,Q,nt,L,yt),L.onAfterRender(T,Z,ft,Q,nt,yt)}function ut(L){let Z=0;for(let ft of L)ft.texture!==null&&Z++;return Z}function zt(L,Z,ft){Z.isScene!==!0&&(Z=Et);let Q=Dt.get(L),nt=v.state.lights,yt=v.state.shadowsArray,Ut=nt.state.version,kt=vt.getParameters(L,nt.state,yt,Z,ft,v.state.lightProbeGridArray),Kt=vt.getProgramCacheKey(kt),te=Q.programs;Q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;let ge=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Q.envMap=W.get(L.envMap||Q.environment,ge),Q.envMapRotation=Q.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,te===void 0&&(L.addEventListener("dispose",He),te=new Map,Q.programs=te,Q.programVariants=new Map);let Ae=te.get(Kt);if(Ae!==void 0){if(Q.currentProgram===Ae&&Q.lightsStateVersion===Ut)return _e(L,kt),Ae}else kt.uniforms=vt.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,ft,kt),L.onBeforeCompile(kt,T),Ae=vt.acquireProgram(kt,Kt),te.set(Kt,Ae),Q.uniforms=kt.uniforms;let ee=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ee.clippingPlanes=St.uniform),_e(L,kt),Q.needsLights=Fe(L),Q.lightsStateVersion=Ut,Q.needsLights&&(ee.ambientLightColor.value=nt.state.ambient,ee.lightProbe.value=nt.state.probe,ee.sunLights.value=nt.state.sun,ee.sunLightShadows.value=nt.state.sunShadow,ee.directionalLights.value=nt.state.directional,ee.directionalLightShadows.value=nt.state.directionalShadow,ee.spotLights.value=nt.state.spot,ee.spotLightShadows.value=nt.state.spotShadow,ee.rectAreaLights.value=nt.state.rectArea,ee.ltc_1.value=nt.state.rectAreaLTC1,ee.ltc_2.value=nt.state.rectAreaLTC2,ee.pointLights.value=nt.state.point,ee.pointLightShadows.value=nt.state.pointShadow,ee.hemisphereLights.value=nt.state.hemi,ee.sunShadowMatrix.value=nt.state.sunShadowMatrix,ee.sunShadowCascade.value=nt.state.sunShadowCascade,ee.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,ee.spotLightMatrix.value=nt.state.spotLightMatrix,ee.spotLightMap.value=nt.state.spotLightMap,ee.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=ut(v.state.lightProbeGridArray),Q.currentProgram=Ae,Q.uniformsList=null,Ae}function Zt(L,Z,ft,Q,nt){let yt=Dt.get(L),Ut=yt.currentProgram.id+","+Q+","+nt,kt=yt.programVariants.get(Ut);return kt===void 0?(kt=zt(L,Z,ft),yt.programVariants.set(Ut,kt)):(yt.currentProgram=kt,yt.uniformsList=null,yt.outputColorSpace=Q,yt.toneMapping=nt),kt}function re(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=xr.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function _e(L,Z){let ft=Dt.get(L);ft.outputColorSpace=Z.outputColorSpace,ft.batching=Z.batching,ft.batchingColor=Z.batchingColor,ft.instancing=Z.instancing,ft.instancingColor=Z.instancingColor,ft.instancingMorph=Z.instancingMorph,ft.skinning=Z.skinning,ft.morphTargets=Z.morphTargets,ft.morphNormals=Z.morphNormals,ft.morphColors=Z.morphColors,ft.morphTargetsCount=Z.morphTargetsCount,ft.numClippingPlanes=Z.numClippingPlanes,ft.numIntersection=Z.numClipIntersection,ft.vertexAlphas=Z.vertexAlphas,ft.vertexTangents=Z.vertexTangents,ft.toneMapping=Z.toneMapping}function pe(L,Z,ft,Q,nt){Z.isScene!==!0&&(Z=Et),Jt.resetTextureUnits();let yt=Z.fog,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,kt=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ze.workingColorSpace,Kt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,te=W.get(Q.envMap||Ut,Kt),ge=Q.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Ae=!!ft.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ee=!!ft.morphAttributes.position,Pe=!!ft.morphAttributes.normal,Qe=!!ft.morphAttributes.color,Ze=Ci;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ze=T.toneMapping);let Xe=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Rn=Xe!==void 0?Xe.length:0,ae=Dt.get(Q),Un=v.state.lights;if(ct===!0&&(Tt===!0||L!==G)){let sn=L===G&&Q.id===O;St.setState(Q,L,sn)}let We=!1,gs=!1;Q.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==Un.state.version||nt.isBatchedMesh&&ae.batching===!1||!nt.isBatchedMesh&&ae.batching===!0||nt.isBatchedMesh&&ae.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&ae.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&ae.instancing===!1||!nt.isInstancedMesh&&ae.instancing===!0||nt.isSkinnedMesh&&ae.skinning===!1||!nt.isSkinnedMesh&&ae.skinning===!0||nt.isInstancedMesh&&ae.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&ae.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&ae.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&ae.instancingMorph===!1&&nt.morphTexture!==null||ae.envMap!==te||Q.fog===!0&&ae.fog!==yt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==St.numPlanes||ae.numIntersection!==St.numIntersection)||ae.vertexAlphas!==ge||ae.vertexTangents!==Ae||ae.morphTargets!==ee||ae.morphNormals!==Pe||ae.morphColors!==Qe||ae.morphTargetsCount!==Rn||ae.numLightProbeGrids!==ut(v.state.lightProbeGridArray)?We=!0:(ae.outputColorSpace!==kt||ae.toneMapping!==Ze)&&(gs=!0):(We=!0,ae.__version=Q.version);let Cn=ae.currentProgram;(We===!0||gs===!0)&&(Cn=gs===!0?Zt(Q,Z,nt,kt,Ze):zt(Q,Z,nt),P&&Q.isNodeMaterial&&P.onUpdateProgram(Q,Cn,ae));let to=!1,Ki=!1,xs=!1,Ge=Cn.getUniforms(),Sn=ae.uniforms;if(At.useProgram(Cn.program)&&(to=!0,Ki=!0,xs=!0),Q.id!==O&&(O=Q.id,Ki=!0),to||G!==L){At.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ge.setValue(Y,"projectionMatrix",L.projectionMatrix),Ge.setValue(Y,"viewMatrix",L.matrixWorldInverse);let gn=Ge.map.cameraPosition;gn!==void 0&&gn.setValue(Y,Vt.setFromMatrixPosition(L.matrixWorld)),he.logarithmicDepthBuffer&&Ge.setValue(Y,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ge.setValue(Y,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,Ki=!0,xs=!0)}if(ae.needsLights&&(Un.state.sunShadowMap.length>0&&Ge.setValue(Y,"sunShadowMap",Un.state.sunShadowMap,Jt),Un.state.directionalShadowMap.length>0&&Ge.setValue(Y,"directionalShadowMap",Un.state.directionalShadowMap,Jt),Un.state.spotShadowMap.length>0&&Ge.setValue(Y,"spotShadowMap",Un.state.spotShadowMap,Jt),Un.state.pointShadowMap.length>0&&Ge.setValue(Y,"pointShadowMap",Un.state.pointShadowMap,Jt)),nt.isSkinnedMesh){Ge.setOptional(Y,nt,"bindMatrix"),Ge.setOptional(Y,nt,"bindMatrixInverse");let sn=nt.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ge.setValue(Y,"boneTexture",sn.boneTexture,Jt))}nt.isBatchedMesh&&(Ge.setOptional(Y,nt,"batchingTexture"),Ge.setValue(Y,"batchingTexture",nt._matricesTexture,Jt),Ge.setOptional(Y,nt,"batchingIdTexture"),Ge.setValue(Y,"batchingIdTexture",nt._indirectTexture,Jt),Ge.setOptional(Y,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ge.setValue(Y,"batchingColorTexture",nt._colorsTexture,Jt));let ui=ft.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&bt.update(nt,ft,Cn),(Ki||ae.receiveShadow!==nt.receiveShadow)&&(ae.receiveShadow=nt.receiveShadow,Ge.setValue(Y,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(Sn.envMapIntensity.value=Z.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=Gx()),Ki){if(Ge.setValue(Y,"toneMappingExposure",T.toneMappingExposure),ae.needsLights&&fe(Sn,xs),yt&&Q.fog===!0&&Ht.refreshFogUniforms(Sn,yt),Ht.refreshMaterialUniforms(Sn,Q,et,ot,v.state.transmissionRenderTarget[L.id]),ae.needsLights&&ae.numLightProbeGrids>0){let sn=M,gn=0;for(let Oi of v.state.lightProbeGridArray)Oi.texture!==null&&(sn.textures[gn]=Oi.texture,sn.min[gn]=Oi.boundingBox.min,sn.max[gn]=Oi.boundingBox.max,sn.resolution[gn]=Oi.resolution,gn++);for(let Oi in sn)sn[Oi].length=gn;Sn.probesSH.value=sn.textures,Sn.probesMin.value=sn.min,Sn.probesMax.value=sn.max,Sn.probesResolution.value=sn.resolution}xr.upload(Y,re(ae),Sn,Jt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(xr.upload(Y,re(ae),Sn,Jt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ge.setValue(Y,"center",nt.center),Ge.setValue(Y,"modelViewMatrix",nt.modelViewMatrix),Ge.setValue(Y,"normalMatrix",nt.normalMatrix),Ge.setValue(Y,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let sn=Q.uniformsGroups;for(let gn=0,Oi=sn.length;gn<Oi;gn++){let Iu=sn[gn];ce.update(Iu,Cn),ce.bind(Iu,Cn)}}return Cn}function fe(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.sunLights.needsUpdate=Z,L.sunLightShadows.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Fe(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,Z,ft){let Q=Dt.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Dt.get(L.texture).__webglTexture=Z,Dt.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ft,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let ft=Dt.get(L);ft.__webglFramebuffer=Z,ft.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,ft=0){U=L,z=Z,V=ft;let Q=null,nt=!1,yt=!1;if(L){let kt=Dt.get(L);if(kt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(Y.FRAMEBUFFER,kt.__webglFramebuffer),D.copy(L.viewport),k.copy(L.scissor),q=L.scissorTest,At.viewport(D),At.scissor(k),At.setScissorTest(q),O=-1;return}else if(kt.__webglFramebuffer===void 0)Jt.setupRenderTarget(L);else if(kt.__hasExternalTextures)Jt.rebindTextures(L,Dt.get(L.texture).__webglTexture,Dt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ge=L.depthTexture;if(kt.__boundDepthTexture!==ge){if(ge!==null&&Dt.has(ge)&&(L.width!==ge.image.width||L.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(L)}}let Kt=L.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(yt=!0);let te=Dt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(te[Z])?Q=te[Z][ft]:Q=te[Z],nt=!0):L.samples>0&&Jt.useMultisampledRTT(L)===!1?Q=Dt.get(L).__webglMultisampledFramebuffer:Array.isArray(te)?Q=te[ft]:Q=te,D.copy(L.viewport),k.copy(L.scissor),q=L.scissorTest}else D.copy(ht).multiplyScalar(et).floor(),k.copy(j).multiplyScalar(et).floor(),q=it;if(ft!==0&&(Q=R),At.bindFramebuffer(Y.FRAMEBUFFER,Q)&&At.drawBuffers(L,Q),At.viewport(D),At.scissor(k),At.setScissorTest(q),nt){let kt=Dt.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+Z,kt.__webglTexture,ft)}else if(yt){let kt=Z;for(let Kt=0;Kt<L.textures.length;Kt++){let te=Dt.get(L.textures[Kt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Kt,te.__webglTexture,ft,kt)}}else if(L!==null&&ft!==0){let kt=Dt.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,kt.__webglTexture,ft)}O=-1};function Te(L){let Z=Dt.get(L);return(Z.__readFormat!==L.format||Z.__readType!==L.type)&&(Z.__readFormat=L.format,Z.__readType=L.type,Z.__formatReadable=he.textureFormatReadable(L.format),Z.__typeReadable=he.textureTypeReadable(L.type)),Z}this.readRenderTargetPixels=function(L,Z,ft,Q,nt,yt,Ut,kt=0){if(!(L&&L.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Dt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Kt=Kt[Ut],Array.isArray(Kt)&&(Kt=Kt[0])),Kt){At.bindFramebuffer(Y.FRAMEBUFFER,Kt);try{let te=L.textures[kt],ge=te.format,Ae=te.type;L.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+kt);let ee=Te(te);if(ee.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-Q&&ft>=0&&ft<=L.height-nt&&Y.readPixels(Z,ft,Q,nt,Ft.convert(ge),Ft.convert(Ae),yt)}finally{let te=U!==null?Dt.get(U).__webglFramebuffer:null;At.bindFramebuffer(Y.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(L,Z,ft,Q,nt,yt,Ut,kt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Dt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Kt=Kt[Ut],Array.isArray(Kt)&&(Kt=Kt[0])),Kt)if(Z>=0&&Z<=L.width-Q&&ft>=0&&ft<=L.height-nt){At.bindFramebuffer(Y.FRAMEBUFFER,Kt);let te=L.textures[kt],ge=te.format,Ae=te.type;L.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+kt);let ee=Te(te);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Pe),Y.bufferData(Y.PIXEL_PACK_BUFFER,yt.byteLength,Y.STREAM_READ),Y.readPixels(Z,ft,Q,nt,Ft.convert(ge),Ft.convert(Ae),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Qe=U!==null?Dt.get(U).__webglFramebuffer:null;At.bindFramebuffer(Y.FRAMEBUFFER,Qe);let Ze=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Jf(Y,Ze,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Pe),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,yt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Pe),Y.deleteSync(Ze),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,ft=0){let Q=Math.pow(2,-ft),nt=Math.floor(L.image.width*Q),yt=Math.floor(L.image.height*Q),Ut=Z!==null?Z.x:0,kt=Z!==null?Z.y:0;Jt.setTexture2D(L,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ft,0,0,Ut,kt,nt,yt),At.unbindTexture()},this.copyTextureToTexture=function(L,Z,ft=null,Q=null,nt=0,yt=0){let Ut,kt,Kt,te,ge,Ae,ee,Pe,Qe,Ze=L.isCompressedTexture?L.mipmaps[yt]:L.image;if(ft!==null)Ut=ft.max.x-ft.min.x,kt=ft.max.y-ft.min.y,Kt=ft.isBox3?ft.max.z-ft.min.z:1,te=ft.min.x,ge=ft.min.y,Ae=ft.isBox3?ft.min.z:0;else{let Ge=Math.pow(2,-nt);Ut=Math.floor(Ze.width*Ge),kt=Math.floor(Ze.height*Ge),L.isDataArrayTexture?Kt=Ze.depth:L.isData3DTexture?Kt=Math.floor(Ze.depth*Ge):Kt=1,te=0,ge=0,Ae=0}Q!==null?(ee=Q.x,Pe=Q.y,Qe=Q.z):(ee=0,Pe=0,Qe=0);let Xe=Ft.convert(Z.format),Rn=Ft.convert(Z.type),ae;Z.isData3DTexture?(Jt.setTexture3D(Z,0),ae=Y.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Jt.setTexture2DArray(Z,0),ae=Y.TEXTURE_2D_ARRAY):(Jt.setTexture2D(Z,0),ae=Y.TEXTURE_2D),At.activeTexture(Y.TEXTURE0),At.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,Z.flipY),At.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),At.pixelStorei(Y.UNPACK_ALIGNMENT,Z.unpackAlignment);let Un=At.getParameter(Y.UNPACK_ROW_LENGTH),We=At.getParameter(Y.UNPACK_IMAGE_HEIGHT),gs=At.getParameter(Y.UNPACK_SKIP_PIXELS),Cn=At.getParameter(Y.UNPACK_SKIP_ROWS),to=At.getParameter(Y.UNPACK_SKIP_IMAGES);At.pixelStorei(Y.UNPACK_ROW_LENGTH,Ze.width),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ze.height),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,te),At.pixelStorei(Y.UNPACK_SKIP_ROWS,ge),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ae);let Ki=L.isDataArrayTexture||L.isData3DTexture,xs=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let Ge=Dt.get(L),Sn=Dt.get(Z),ui=Dt.get(Ge.__renderTarget),sn=Dt.get(Sn.__renderTarget);At.bindFramebuffer(Y.READ_FRAMEBUFFER,ui.__webglFramebuffer),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let gn=0;gn<Kt;gn++)Ki&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Dt.get(L).__webglTexture,nt,Ae+gn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Dt.get(Z).__webglTexture,yt,Qe+gn)),Y.blitFramebuffer(te,ge,te+Ut,ge+kt,ee,Pe,ee+Ut,Pe+kt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(nt!==0||L.isRenderTargetTexture||Dt.has(L)){let Ge=Dt.get(L),Sn=Dt.get(Z);At.bindFramebuffer(Y.READ_FRAMEBUFFER,A),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,B);for(let ui=0;ui<Kt;ui++)Ki?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ge.__webglTexture,nt,Ae+ui):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ge.__webglTexture,nt),xs?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Sn.__webglTexture,yt,Qe+ui):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Sn.__webglTexture,yt),nt!==0?Y.blitFramebuffer(te,ge,te+Ut,ge+kt,ee,Pe,ee+Ut,Pe+kt,Y.COLOR_BUFFER_BIT,Y.NEAREST):xs?Y.copyTexSubImage3D(ae,yt,ee,Pe,Qe+ui,te,ge,Ut,kt):Y.copyTexSubImage2D(ae,yt,ee,Pe,te,ge,Ut,kt);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else xs?L.isDataTexture||L.isData3DTexture?Y.texSubImage3D(ae,yt,ee,Pe,Qe,Ut,kt,Kt,Xe,Rn,Ze.data):Z.isCompressedArrayTexture?Y.compressedTexSubImage3D(ae,yt,ee,Pe,Qe,Ut,kt,Kt,Xe,Ze.data):Y.texSubImage3D(ae,yt,ee,Pe,Qe,Ut,kt,Kt,Xe,Rn,Ze):L.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,yt,ee,Pe,Ut,kt,Xe,Rn,Ze.data):L.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,yt,ee,Pe,Ze.width,Ze.height,Xe,Ze.data):Y.texSubImage2D(Y.TEXTURE_2D,yt,ee,Pe,Ut,kt,Xe,Rn,Ze);At.pixelStorei(Y.UNPACK_ROW_LENGTH,Un),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,We),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,gs),At.pixelStorei(Y.UNPACK_SKIP_ROWS,Cn),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,to),yt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&Y.generateMipmap(ae),At.unbindTexture()},this.initRenderTarget=function(L){Dt.get(L).__webglFramebuffer===void 0&&Jt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Jt.setTextureCube(L,0):L.isData3DTexture?Jt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Jt.setTexture2DArray(L,0):Jt.setTexture2D(L,0),At.unbindTexture()},this.resetState=function(){z=0,V=0,U=null,At.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var mt=Math.PI*2,N=(i,t,e)=>new rt(i,t,e),pt=(i,t,e)=>i+(t-i)*e,oe=(i,t,e)=>Math.min(e,Math.max(t,i)),Rt=(i,t,e)=>{let n=oe((e-i)/(t-i),0,1);return n*n*(3-2*n)},Le=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Bd=new Map,F=i=>{let t=Bd.get(i);return t||Bd.set(i,t=new xt(i)),t},$=(i,t,e)=>new xt().lerpColors(F(i),F(t),e),je=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[h,c]=i[r];o>e!=c>e&&t<(h-a)*(e-o)/(c-o)+a&&(n=!n)}return n},En=(i,t,e)=>Math.min(...i.map(([n,s],r)=>{let[a,o]=i[(r+1)%i.length],h=a-n,c=o-s,l=oe(((t-n)*h+(e-s)*c)/(h*h+c*c||1),0,1);return Math.hypot(t-n-h*l,e-s-c*l)}));function hn(i){let t=0,e=0;i.forEach(([l,u],f)=>{let[d,m]=i[(f+1)%i.length],x=Math.hypot(d-l,m-u);x>t&&(t=x,e=Math.atan2(m-u,d-l))});let n=[Math.cos(e),Math.sin(e)],s=[-n[1],n[0]],r=i.map(l=>l[0]*n[0]+l[1]*n[1]),a=i.map(l=>l[0]*s[0]+l[1]*s[1]),o=[Math.min(...r),Math.min(...a)],h=[Math.max(...r),Math.max(...a)],c=[(o[0]+h[0])/2,(o[1]+h[1])/2];return{a:e,u:n,v:s,L:h[0]-o[0],W:h[1]-o[1],at:(l,u)=>[n[0]*(c[0]+l)+s[0]*(c[1]+u),n[1]*(c[0]+l)+s[1]*(c[1]+u)],to:(l,u)=>[l*n[0]+u*n[1]-c[0],l*s[0]+u*s[1]-c[1]]}}var me=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}vertex(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.uv.push(n,s),this.c.push(r.r,r.g,r.b),this.p.length/3-1}tube(t,e,n,s=6,r=1){let a=this.p.length/3,o=t.length-1,h=N(1,0,0),c=0;t.forEach((l,u)=>{let f=t[Math.min(u+1,o)].clone().sub(t[Math.max(u-1,0)]).normalize();u&&(c+=l.distanceTo(t[u-1])),Math.abs(f.dot(h))>.95&&(h=Math.abs(f.y)<.9?N(0,1,0):N(0,0,1)),h=h.clone().addScaledVector(f,-h.dot(f)).normalize();let d=f.clone().cross(h),m=typeof e=="function"?e(u/o):e[u],x=n.isColor?n:n(u/o);for(let p=0;p<=s;p++){let g=p/s*mt,_=h.clone().multiplyScalar(Math.cos(g)).addScaledVector(d,Math.sin(g));this.vertex(l.clone().addScaledVector(_,m),_,p/s*r,c*r,x)}});for(let l=0;l<o;l++)for(let u=0;u<s;u++){let f=a+l*(s+1)+u,d=f+s+1;this.i.push(f,f+1,d,d,f+1,d+1)}return this}face(t,e,n=1){let s=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize(),r=this.p.length/3,a=t[1].clone().sub(t[0]).normalize(),o=s.clone().cross(a);t.forEach(h=>{let c=h.clone().sub(t[0]);this.vertex(h,s,c.dot(a)*n,c.dot(o)*n,e)});for(let h=1;h<t.length-1;h++)this.i.push(r,r+h,r+h+1);return this}done(){let t=new nn;return t.setAttribute("position",new Je(new Float32Array(this.p),3)),t.setAttribute("normal",new Je(new Float32Array(this.n),3)),t.setAttribute("uv",new Je(new Float32Array(this.uv),2)),t.setAttribute("color",new Je(new Float32Array(this.c),3)),t.setIndex(this.i),t}};function on(i,t){let e=Le(t),n=i,s=Float32Array.from({length:n*n},e);return(r,a)=>{let o=Math.floor(r),h=Math.floor(a),c=r-o,l=a-h,u=c*c*(3-2*c),f=l*l*(3-2*l),d=(m,x)=>s[(x%n+n)%n*n+(m%n+n)%n];return pt(pt(d(o,h),d(o+1,h),u),pt(d(o,h+1),d(o+1,h+1),u),f)}}var zd=new Map;function Tn(i,t,e,n,s=!0){let r=zd.get(i);if(!r){zd.set(i,r=new Uint8Array(t*e*4));let o=n();for(let h=0;h<e;h++)for(let c=0;c<t;c++){let l=o(c/t,h/e),u=(h*t+c)*4;r[u]=oe(l[0],0,1)*255,r[u+1]=oe(l[1],0,1)*255,r[u+2]=oe(l[2],0,1)*255,r[u+3]=255}}let a=new Ss(r,t,e,ti);return a.colorSpace=On,a.generateMipmaps=!0,a.minFilter=_i,a.magFilter=bn,a.anisotropy=4,s&&(a.wrapS=a.wrapT=ir),a.needsUpdate=!0,a}var Pa=i=>{let t=on(64,3),e=on(64,8),n=512,s=Pa.base??(Pa.base=(()=>{let r=Le(17),a=new Float32Array(n*n*3);for(let o=0;o<n;o++)for(let h=0;h<n;h++){let c=h/n,l=o/n,u=t(c*4,l*4),f=t(c*16,l*16),d=t(c*64,l*64),m=e(c*64+.5,l*64+.5),x=(o*n+h)*3;a[x]=.8+(u-.5)*.14+(f-.5)*.16+(d-.5)*.2+(r()-.5)*.22,a[x+1]=u*.4+f*.3+m*.3,a[x+2]=m}return a})());return Tn("soil"+i,n,n,()=>(r,a)=>{let o=(Math.round(a*n)*n+Math.round(r*n))*3,h=s[o],c=s[o+2],l=Rt(.55-i*.65,1.1-i*.65,s[o+1])*.85;return[pt(.95*h,.74*h+c*.05,l),pt(.86*h,.82*h+c*.06,l),pt(.75*h,.58*h,l)]})},kd=()=>Tn("roof",64,64,()=>(i,t)=>{let e=t*4%1,n=(i*4+Math.floor(t*4)%2*.5)%1,s=.95-Rt(.75,1,e)*.45-Rt(.1,0,Math.min(n,1-n))*.18;return[s,s,s]});function ei(i,{glow:t=0,warm:e=[1,1,1]}={}){return i.onBeforeCompile=n=>{n.uniforms.glow={value:t},n.uniforms.warm={value:new xt(...e)},n.fragmentShader=n.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`#include <lights_lambert_pars_fragment>
      uniform float glow; uniform vec3 warm;
      void RE_Through( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
        float d=dot( geometryNormal, directLight.direction );
        reflectedLight.directDiffuse += ( saturate( d ) + glow * saturate( -d ) * warm ) * directLight.color * BRDF_Lambert( material.diffuseColor );
      }
      #undef RE_Direct
      #define RE_Direct RE_Through`)},i.customProgramCacheKey=()=>"lit"+t+e,i}var Ve=class{constructor(t,e,n,{from:s=0,to:r=1/0,shadow:a=!1,receive:o=!0}={}){Object.assign(this,{scene:t,geometry:e,material:n,from:s,to:r,shadow:a,receive:o,n:0,room:256,m:new Float32Array(4096),c:new Float32Array(768),at:new Float32Array(512)})}add({elements:t},e){if(this.n===this.room){let s=(r,a)=>{let o=new Float32Array(this.room*2*a);return o.set(r),o};this.m=s(this.m,16),this.c=s(this.c,3),this.at=s(this.at,2),this.room*=2}let n=this.n++;this.m.set(t,n*16),this.c[n*3]=e.r,this.c[n*3+1]=e.g,this.c[n*3+2]=e.b,this.at[n*2]=t[12],this.at[n*2+1]=t[14]}ready(){let t=this.n;return this.mesh=new ws(this.geometry,this.material,Math.max(1,t)),this.mesh.setColorAt(0,new xt(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.shadow,this.mesh.receiveShadow=this.receive,this.scene.add(this.mesh),this.fill(this.shadow?null:[]),this}fill(t,[e,n]=[this.from,this.to]){let{m:s,c:r,at:a,mesh:o}=this,h=o.instanceMatrix.array,c=o.instanceColor.array,l=0;for(let u=0;u<this.n;u++){if(t){let f=1/0;for(let d of t)f=Math.min(f,Math.hypot(a[u*2]-d.x,a[u*2+1]-d.z));if(f<e||f>=n)continue}h.set(s.subarray(u*16,u*16+16),l*16),c.set(r.subarray(u*3,u*3+3),l*3),l++}o.count=l,o.visible=l>0;for(let[u,f]of[[o.instanceMatrix,16],[o.instanceColor,3]])u.clearUpdateRanges(),u.addUpdateRange(0,l*f),u.needsUpdate=!0}},Ia={m:new Ne,p:N(0,0,0),q:new Bn,e:new Wn(0,0,0,"YXZ"),s:N(1,1,1)},be=(i,t,e,n,s,r,a,o=a)=>Ia.m.compose(Ia.p.set(i,t,e),Ia.q.setFromEuler(Ia.e.set(n,s,r,"YXZ")),Ia.s.set(a,o,a));function iu(i,t=!1){let e=new me,n=new xt(.4,.42,.34),s=new xt(1,1,1),r=new xt(1.25,1.05,.72),a=(o,h,c,l,u,f,d=s,m=0)=>{let x=Math.cos(o),p=Math.sin(o),g=N(x*.4,1,p*.4).normalize(),_=e.p.length/3;if(t){e.vertex(N(u-p*l,m,f+x*l),g,0,0,n),e.vertex(N(u+p*l,m,f-x*l),g,0,0,n),e.vertex(N(u+x*c*.8,m+h*.95,f+p*c*.8),g,0,0,d),e.i.push(_,_+1,_+2);return}[[0,0,1],[.12,.35,1],[.42,.75,.7],[1,1,0]].forEach(([y,M,b],v)=>{let S=v?v<3?n.clone().lerp(s,.45+v*.25):d:n;e.vertex(N(u+x*c*y-p*l*b,m+h*M*(1-.12*y),f+p*c*y+x*l*b),g,0,0,S),b&&e.vertex(N(u+x*c*y+p*l*b,m+h*M*(1-.12*y),f+p*c*y-x*l*b),g,0,0,S)}),e.i.push(_,_+1,_+2,_+2,_+1,_+3,_+2,_+3,_+4,_+4,_+3,_+5,_+4,_+5,_+6)};if(t){for(let o=0;o<22;o++)a(i()*mt,.45+i()*.55,.15+i()*.4,.026+i()*.016,(i()-.5)*.42,(i()-.5)*.42,o<4?r:s);return e.done()}for(let o=0;o<13;o++)a(i()*mt,.45+i()*.4,.15+i()*.45,.016+i()*.012,(i()-.5)*.35,(i()-.5)*.35);for(let o=0;o<4;o++){let h=i()*mt,c=.85+i()*.35,l=(i()-.5)*.3,u=(i()-.5)*.3,f=.12;a(h,c,f,.006,l,u,r);for(let d=0;d<5;d++)a(h+d*1.3,c*.12,.05,.012,l+Math.cos(h)*f*.9,u+Math.sin(h)*f*.9,r,c*(.72+d*.045))}for(let o=0;o<7;o++)a(i()*mt,.16+i()*.2,.2+i()*.16,.05+i()*.03,(i()-.5)*.3,(i()-.5)*.3);return e.done()}function Vd(i){let t=new me,e=new xt(.42,.44,.38),n=new xt(1,1,1);for(let s=0;s<7;s++){let r=i()*mt,a=.55+i()*.45,o=.15+i()*.5,h=.035,c=(i()-.5)*.35,l=(i()-.5)*.35,u=Math.cos(r),f=Math.sin(r),d=N(u*.3,1,f*.3).normalize(),m=t.p.length/3;t.vertex(N(c-f*h,0,l+u*h),d,0,0,e),t.vertex(N(c+f*h,0,l-u*h),d,0,0,e),t.vertex(N(c+u*o*.4-f*h*.8,a*.6,l+f*o*.4+u*h*.8),d,0,0,n),t.vertex(N(c+u*o*.4+f*h*.8,a*.6,l+f*o*.4-u*h*.8),d,0,0,n),t.vertex(N(c+u*o,a,l+f*o),d,0,0,n),t.i.push(m,m+1,m+2,m+2,m+1,m+3,m+2,m+3,m+4)}return t.done()}var yn=(i,t,e,n=.25)=>{let s=new ss(i.map(([c,l])=>new se(c,l))),r=new Ts(s);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,a.getX(c)*n,a.getZ(c)*n);let h=new de(r,e);return h.position.y=t,h.receiveShadow=!0,h};function al(i,t,e,n){let s=hn(t),r=new me,a=Le(Math.round(s.L*100)),o=(E,T,I)=>{let[P,R]=s.at(E,T);return N(P,I,-R)},h=s.L/2,c=s.W/2;if(e==="house"){let T=z=>{let V=z/10*Math.PI;return[-Math.cos(V)*c,1.15+Math.sin(V)*Math.min(1.7,c*.62)]},I=new xt("#ffffff"),P=new me,R=[[-c,0],...Array.from({length:11},(z,V)=>T(V)),[c,0]];for(let z=0;z<R.length-1;z++)r.face([o(-h,R[z][0],R[z][1]),o(h,R[z][0],R[z][1]),o(h,R[z+1][0],R[z+1][1]),o(-h,R[z+1][0],R[z+1][1])],I);for(let z of[-h,h])for(let V=1;V<R.length-1;V++)r.face([o(z,R[0][0],0),o(z,R[V][0],R[V][1]),o(z,R[V+1][0],R[V+1][1])],I);for(let z=-h;z<=h+.01;z+=h*2/Math.round(h*2/1.5))P.tube(R.map(([V,U])=>o(z,V,U)),()=>.02,new xt("#aab3b6"),4);let A=new de(r.done(),n.film);A.castShadow=!!n.wet,i.add(A);let B=new de(P.done(),n.steel);i.add(B);return}let l=r,u=e==="home",f=u?3.3:2.7,d=u?2.3:1.2,m=u?.7:.4,x=u?new xt("#e9e2d3"):new xt("#b9ab95"),p=new xt("#4c5257"),g=u?new xt("#59646e"):new xt("#8d9296");for(let E=0;E<t.length;E++){let T=t[E],I=t[(E+1)%t.length],P=Math.hypot(I[0]-T[0],I[1]-T[1]);Vn(t)>0||([T,I]=[I,T]);let A=z=>N(pt(T[0],I[0],z),0,-pt(T[1],I[1],z)),B=N(- -(I[1]-T[1]),0,I[0]-T[0]).normalize();r.face([A(0),A(1),A(1).setY(f),A(0).setY(f)],x);for(let z=0;z<Math.floor(P/3);z++){let V=(z+.5)/Math.floor(P/3),U=.85/P,O=z===0&&E%3===0,G=O?.1:.9,D=2.1,k=B.clone().multiplyScalar(.03);if(r.face([A(V-U).setY(G).add(k),A(V+U).setY(G).add(k),A(V+U).setY(D).add(k),A(V-U).setY(D).add(k)],p),n.trim){let q=.05/P,X=k.clone().multiplyScalar(1.8),H=(K,ot,et,lt)=>l.face([A(V+K).setY(et).add(X),A(V+ot).setY(et).add(X),A(V+ot).setY(lt).add(X),A(V+K).setY(lt).add(X)],n.trim);H(-U-q,-U+q,G,D+.05),H(U-q,U+q,G,D+.05),H(-q*.7,q*.7,G,D),H(-U,U,D-.05,D+.05),H(-U-q,U+q,G-.05,G+.05)}}}let _=h+m,y=c+m,M=u?Math.max(.4,h-c):_,b=new me,v=f-.05,S=f+d,w=(E,T,I)=>o(E,T,I);b.face([w(-_,-y,v),w(_,-y,v),w(M,0,S),w(-M,0,S)],g,.8),b.face([w(_,y,v),w(-_,y,v),w(-M,0,S),w(M,0,S)],g,.8),b.face([w(_,-y,v),w(_,y,v),w(M,0,S)],g,.8),b.face([w(-_,y,v),w(-_,-y,v),w(-M,0,S)],g,.8);for(let[E,T]of[[r,n.plain],[b,n.roof]]){let I=new de(E.done(),T);I.castShadow=I.receiveShadow=!0,i.add(I)}}var Vn=i=>i.reduce((t,[e,n],s)=>{let[r,a]=i[(s+1)%i.length];return t+e*a-r*n},0)/2;function Gd(i,t,e,n=190,s=1){let r=new me,a=on(64,21),o=720,h=new xt(t),c=h.clone().lerp(new xt("#ffffff"),.12),l=f=>{let d=f*64/o;return(2+5*Math.pow(a(d,1.5),1.6)+2.6*a(d*4,4.5)+1.6*a(d*11.25,7.5))*s},u=(f,d,m)=>N(e.x+Math.cos(f/o*mt)*m,d,e.z+Math.sin(f/o*mt)*m);for(let f=0;f<o;f++){let d=r.p.length/3,m=N(0,1,0);r.vertex(u(f,-1,n),m,0,0,h),r.vertex(u(f+1,-1,n),m,0,0,h),r.vertex(u(f+1,l((f+1)%o),n),m,0,0,c),r.vertex(u(f,l(f),n),m,0,0,c),r.i.push(d,d+1,d+2,d,d+2,d+3)}i.add(new de(r.done(),new ai({vertexColors:!0,side:Re,fog:!1})))}var su=`uniform vec3 top,low,sun,warm;uniform float cover;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec3 heaven(vec3 v){float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.75,y),.62));
      vec2 p=v.xz/(y+.22)*1.5;float q=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3+9.)*.15+n(p*9.+2.)*.08;c=mix(c,vec3(1.),smoothstep(.50,.78,q)*.62*smoothstep(.02,.22,y)*(1.-cover));
      c=mix(c,mix(low,top,smoothstep(.0,.55,y)*.9)*mix(1.,.80+.44*q,smoothstep(.0,.25,y)),cover);
      float s=max(dot(v,sun),0.);c+=warm*(pow(s,900.)*6.+pow(s,40.)*.22+pow(s,6.)*.08);
      return c;}`,Hd=(i,t,e,n,s=0)=>new de(new nn().copy(Hx()),new Xn({side:Re,depthWrite:!1,fog:!1,uniforms:{top:{value:new xt(i)},low:{value:new xt(t)},sun:{value:e},warm:{value:new xt(n)},cover:{value:s}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;
${su}
    void main(){vec3 c=heaven(normalize(d));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));function Hx(){let i=new me,t=new xt(1,1,1);for(let e=0;e<=12;e++)for(let n=0;n<=24;n++){let s=e/12*Math.PI,r=n/24*mt,a=N(Math.sin(s)*Math.cos(r),Math.cos(s),Math.sin(s)*Math.sin(r)).multiplyScalar(400);i.vertex(a,a,0,0,t)}for(let e=0;e<12;e++)for(let n=0;n<24;n++){let s=e*25+n,r=s+25;i.i.push(s,r,s+1,r,r+1,s+1)}return i.done()}function Wd(i){let t=23.4*Math.sin((i*30.4-96)/365*mt)*Math.PI/180,e=36.3*Math.PI/180,n=-28*Math.PI/180,s=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),r=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return N(r,s,-a).normalize()}var Ua={};Al(Ua,{airs:()=>jx,grow:()=>Na,months:()=>Kx,stageAt:()=>Da,stands:()=>t_});var ol=()=>Tn("leaf",256,256,()=>(i,t)=>{let e=ol.g??(ol.g=on(32,5)),n=Math.abs(i-.5)*2,s=t-Math.pow(n,1.25)*.46+.06,r=(s*6.2%1+1)%1,a=Math.min(r,1-r)/6.2,o=Rt(.03,.006,n),h=Rt(.01,.002,a)*Rt(1.05,.5,n)*.75,c=(s*31%1+1)%1,l=Rt(.12,.02,Math.min(c,1-c))*.1,u=(e(i*31,t*31)-.5)*.09+(e(i*7,t*7)-.5)*.16,f=.05*Math.cos(r*mt),d=.8+u-f*.8+l*.4+Math.max(o,h)*.17;return[d+Math.max(o,h)*.06,d+.01,d-.03]},!1),Wx=()=>{let i=on(32,9);return Tn("bark",128,256,()=>(t,e)=>{let n=i(t*16,e*6)*.5+i(t*32,e*16)*.3+i(t*8,e*32)*.2,s=.55+n*.6-Rt(.62,.72,i(t*16+7,e*5))*.28;return[s,s*.97,s*.93]})};function Yd(i,t){let e=new me,n=new xt(1,1,1),s=N(0,1,0),r=i.length,a=[e.vertex(N(0,-t*.4,-.42),s,.5,.42,n)];i.forEach(([o,h])=>a.push(e.vertex(N(o,t*(o*o*2.2+Math.abs(h+.45)*.25),-h),N(-o*t*3,1,0).normalize(),.5+o*.94,h*.96+.02,n)));for(let o=0;o<r;o++)e.i.push(a[0],a[1+o],a[1+(o+1)%r]);return e.done()}var ru=i=>Array.from({length:i},(t,e)=>{let n=e/i*mt,s=Math.exp(-Math.pow(Math.min(n,mt-n)/.36,2)),r=.52*(1-.44*s-.03*Math.cos(n*2)+.035*Math.exp(-Math.pow((n-Math.PI)/.3,2)));return[-Math.sin(n)*r,.49-Math.cos(n)*r]}),Xx=()=>Yd(ru(14),.22);function qx(){let i=new me,t=26,e=new xt(1,1,1),n=ru(t),s=(o,h,c,l)=>.22*(o*o*2.2+Math.abs(h-.45)*.25)*l+.018*Math.sin(c*7)*l*l-.09*(1-l)*.6,r=[],a=i.vertex(N(0,-.055,-.42),N(0,1,0),.5,.42,e);for(let o of[.55,1])n.forEach(([h,c],l)=>{let u=h*o,f=pt(.42,c,o);r.push(i.vertex(N(u,s(u,f,l/t*mt,o),-f),N(-u*.66,1,(f-.45)*.2).normalize(),.5+u*.94,f*.96+.02,e))});for(let o=0;o<t;o++){let h=(o+1)%t;i.i.push(a,r[o],r[h],r[o],r[t+o],r[t+h],r[o],r[t+h],r[h])}return i.done()}var Yx=()=>Yd(ru(8),.2);function Xd(i,t){let e=new me,n=[],s=new xt(1,1,1),r=new xt(.62,.6,.56);for(let c=0;c<=t;c++){let l=c/t*Math.PI,u=Math.sin(l)*.5,f=-.64+Math.cos(l)*.64;for(let d=0;d<=i;d++){let m=d/i*mt,x=N(Math.cos(m)*Math.sin(l),Math.cos(l)*.8,Math.sin(m)*Math.sin(l)).normalize();n.push(e.vertex(N(Math.cos(m)*u,f,Math.sin(m)*u),x,d/i,c/t,c===t?r:s))}}for(let c=0;c<t;c++)for(let l=0;l<i;l++){let u=n[c*(i+1)+l],f=n[(c+1)*(i+1)+l];e.i.push(u,u+1,f,f,u+1,f+1)}let a=new xt(.55,.52,.36),o=N(0,1,0),h=e.p.length/3;return[[.035,-.02,0],[-.035,-.02,.03],[0,-.02,-.035],[0,1.25,0]].forEach(([c,l,u])=>e.vertex(N(c,l,u),o,0,0,a)),e.i.push(h,h+3,h+1,h+1,h+3,h+2,h+2,h+3,h),e.done()}function qd(i=!0){let t=new me,e=new xt("#fffdf2"),n=new xt("#f0e6bd"),s=new xt("#e2b43a"),r=N(0,-1,0);for(let a=0;a<6;a++){let o=a/6*mt,h=(l,u,f)=>N(Math.cos(o+u)*l,f,Math.sin(o+u)*l),c=t.p.length/3;[[.05,0,0,n],[.34,-.46,-.1,e],[.5,-.26,-.18,e],[.5,.26,-.18,e],[.34,.46,-.1,e]].forEach(([l,u,f,d])=>t.vertex(h(l,u,f),r,0,0,d)),t.i.push(c,c+1,c+2,c,c+2,c+3,c,c+3,c+4)}for(let a=0;i&&a<14;a++){let o=a*2.4,h=.09+.09*(a%3)/2,c=N(Math.cos(o)*h,-.16,Math.sin(o)*h),l=.022,u=t.p.length/3;[[l,0,0],[-l,0,l],[-l,0,-l],[0,-l*2,0]].forEach(([f,d,m])=>t.vertex(N(c.x+f,c.y+d,c.z+m),r,0,0,s)),t.i.push(u,u+1,u+3,u+1,u+2,u+3,u+2,u,u+3)}return t.done()}var ke=1.82,La=[{leaf:0,grass:["#8f8a55","#b5a874",9,.1],soil:.12,floor:"#d6c8b2",dim:1},{leaf:34,size:.095,hue:["#97bd5c","#c0d888"],glow:1.15,grass:["#6b8f4a","#98b56c",24,.17],soil:.72,floor:"#cfcdb2",dim:.95},{leaf:86,size:.18,hue:["#5a8f43","#8fb863"],glow:1,grass:["#5c8a44","#88ac60",24,.2],soil:.8,floor:"#c9cbae",dim:.66,flower:9},{leaf:100,size:.2,hue:["#42743a","#6f9c50"],glow:.85,grass:["#517c3f","#7a9c57",22,.18],soil:.75,floor:"#c2c5a8",dim:.55,fruit:11,ripe:0},{leaf:62,size:.2,hue:["#8c9c58","#d6c076"],glow:1,grass:["#6b8238","#a09f56",16,.15],soil:.5,floor:"#d1c8ab",dim:.72,fruit:12,ripe:1}];function Zx(i,t,e,n,s,r,a={}){let o=a.age==="old",h=a.age==="young",c=o?1.45:h?.5:1,l=Math.min(1,2200/Math.abs(Vn(t)));l<1&&(e={...e,leaf:e.leaf*l,size:e.size/Math.sqrt(l),fruit:e.fruit&&e.fruit*l,flower:e.flower&&e.flower*l,grass:e.grass&&e.grass.map((j,it)=>it===2?j*l:j)});let u=hn(t),f=Le(71+Math.round(u.L*10)),d=Math.max(1,Math.round(u.W/5)),m=u.W/d,x=Math.max(1,Math.round(u.L/6)),p=u.L/x,g=(j,it,dt=0)=>{let[at,ct]=u.at(j,it);return je(t,at,ct)&&(!dt||En(t,at,ct)>dt)},_=(j,it)=>{let[dt,at]=u.at(j,it);return[dt,-at]},y=new xt(o?"#80776f":"#8f8276"),M=new xt(o?"#8d827a":"#a39587"),b=-u.a,v=[],S=new xt(e.ripe?"#8a7a52":"#8ea562"),w=(j,it)=>{let dt=Le(j),at=new me,ct=[],Tt=p/2+.15,Lt=dt()*6;for(let Et=0;Et<=9;Et++)ct.push(N(.05*Math.sin(Et*.9+Lt),-.05+Et*(ke-.1)/9,.05*Math.cos(Et*.7+Lt)));let Vt=Et=>y.clone().lerp(M,Et);at.tube(ct,Et=>c*(.085-.022*Et+.05*Math.exp(-Et*9)),Vt(.05),it?9:6,2);let Ct=[];for(let Et of[-1,1]){let Bt=[];for(let Y=0;Y<=8;Y++){let Qt=Y/8;Bt.push(N(Et*Tt*Qt+ct[9].x*(1-Qt),ke-.13+.15*Rt(0,.25,Qt)+.015*Math.sin(Y*2.1+Lt),ct[9].z*(1-Qt)+.05*Math.sin(Y*1.3+Et+Lt)))}at.tube(Bt,Y=>c*(.052-.026*Y),Vt(.12),it?7:5,2);let Wt=it?9:7;for(let Y=0;Y<Wt;Y++)for(let Qt of[-1,1]){if(n.pruned&&(Y*2+(Qt>0))%5===4||h&&(Y+(Qt>0))%2)continue;let ie=(Y+.35+dt()*.3)/Wt,he=Bt[Math.round(ie*8)].clone(),At=(n.pruned?.84+dt()*.14:.92+dt()*.25)*m/2,le=[],Dt=it?7:4,Jt=dt()*6,W=(dt()-.5)*(n.pruned?.25:.9);he.x=Et*Tt*ie;for(let C=0;C<=Dt;C++){let st=C/Dt;le.push(N(he.x+W*st*st+.025*Math.sin(C*1.4+Jt),ke+.02+.05*Rt(0,.3,st)-(n.pruned?0:.16*st*st*dt())+.02*Math.sin(C*2+Jt),he.z+Qt*At*st))}if(at.tube(le,C=>.0112-.006*C,C=>Vt(.45+.55*C),it?5:3,1),Ct.push(le),it&&e.leaf)for(let C=1;C<=Dt;C++)for(let st of[-1,1]){let It=le[C],vt=(e.size<.12?.3:.36)*(.6+dt()*.6),Ht=st*(.1+dt()*.16),qt=(dt()-.5)*.3;at.tube([It,N(It.x+Ht*.4,It.y+vt*.6,It.z+qt*.4),N(It.x+Ht,It.y+vt,It.z+qt)],[.006,.0045,.002],S,3,1)}if(it&&!e.leaf)for(let C=1;C<=Dt*2;C++){let st=C/(Dt*2),It=le[Math.floor(st*Dt)].clone().lerp(le[Math.min(Dt,Math.floor(st*Dt)+1)],st*Dt%1);at.tube([It,N(It.x+(C%2?.016:-.016),It.y+.018,It.z)],[.009,.003],M,4,1)}}if(!n.pruned&&!e.leaf&&(it||o))for(let Y=0;Y<(o?it?40:16:h?2:5);Y++){let Qt=Bt[Math.min(8,1+Y%6+Math.floor(dt()*2))].clone(),ie=[Qt.clone()],he=.5+dt()*.6,At=(dt()-.5)*.8,le=(dt()-.5)*.9;if(o){Qt.z+=(dt()-.5)*m*.8,ie[0]=Qt.clone();let Dt=dt()*mt,Jt=.6+dt()*1.3,W=.06+dt()*dt()*.62,C=dt()*6,st=it?9:5;for(let It=1;It<=st;It++){let vt=It/st;ie.push(N(Qt.x+Math.cos(Dt+vt*(C-3)*.3)*Jt*vt+.06*Math.sin(vt*5+C),Qt.y+W*Math.sin(vt*2.7)+.035*Math.sin(vt*7+C),Qt.z+Math.sin(Dt+vt*(C-3)*.3)*Jt*vt+.06*Math.cos(vt*5+C)))}}else for(let Dt=1;Dt<=4;Dt++)ie.push(N(Qt.x+At*Dt*Dt/16,Qt.y+he*Dt/4,Qt.z+le*Dt*Dt/16));at.tube(ie,Dt=>(o?.0125:.01)-(o?.008:.005)*Dt,Vt(.8),4,1)}}return at.done()},E=[1,2,3].map(j=>[...r?[new Ve(i,w(j*13,!0),s.bark,{to:9,shadow:!0})]:[],new Ve(i,w(j*13,!1),s.bark,{from:r?9:0})]),T=[],I=new xt(1,1,1),P=a.vines?a.vines.map(([j,it])=>[j,-it]):Array.from({length:d*x},(j,it)=>[-u.L/2+(it%x+.5)*p,-u.W/2+(Math.floor(it/x)+.5)*m]).filter(([j,it])=>g(j,it,.6)).map(([j,it])=>_(j,it)),R=Math.max(1,P.length/(d*x*1.5)),A=R>1?new Ve(i,(()=>{let j=new me;j.tube([N(0,-.05,0),N(.05,ke*.35,.04),N(-.03,ke*.7,.02),N(.02,ke-.1,0)],it=>c*(.08-.022*it),y,8,2);for(let it of[-1,1])j.tube([N(.02,ke-.14,0),N(it*.25,ke-.02,.03),N(it*.8,ke+.02,-.04),N(it*1.6,ke+.03,.05)],dt=>c*(.05-.034*dt),y,6,2);return j.done()})(),s.bark,{shadow:!0}):null;A&&E.push([A]);let B=0;for(let[j,it]of P){if(A&&Math.floor(B++/R)===Math.floor(B/R)){T.push([j,it]),A.add(be(j,0,it,0,f()*mt,0,1),I);continue}let dt=E[Math.floor(f()*3)],at=be(j,0,it,0,-b+(f()<.5?Math.PI:0),0,1);T.push([j,it]),dt.forEach(ct=>ct.add(at,I.clone().multiplyScalar(.86+f()*.22)))}E.flat().forEach(j=>v.push(j));let z=new me,V=new xt(a.post||"#c3c9cb"),U=new xt(a.lean?"#8b9195":"#c3c9cb"),O=[],G=(j,it)=>O.push(j.x,j.y,j.z,it.x,it.y,it.z),D=(j,it,dt)=>z.tube([N(j,-.1,it),N(j,ke,it)],[dt,dt],V,6);for(let j=0;j<d;j++)for(let it=0;it<=x;it++){let dt=-u.L/2+it*p,at=-u.W/2+(j+.5)*m;if(g(dt,at,.5)){let[ct,Tt]=_(dt,at);D(ct,Tt,.021)}}t.forEach(([j,it],dt)=>{let[at,ct]=t[(dt+1)%t.length],Tt=Math.max(1,Math.round(Math.hypot(at-j,ct-it)/3));if(z.tube([N(j,ke,-it),N(at,ke,-ct)],[.024,.024],U,6),!a.lean){for(let Et=0;Et<Tt;Et++)D(pt(j,at,Et/Tt),-pt(it,ct,Et/Tt),.024);return}let Lt=Math.hypot(at-j,ct-it)||1,Vt=Vn(t)>0?1:-1,Ct=[(ct-it)/Lt*Vt,-(at-j)/Lt*Vt];for(let Et=0;Et<Tt;Et++){let Bt=pt(j,at,(Et+.5)/Tt),Wt=pt(it,ct,(Et+.5)/Tt);z.tube([N(Bt-Ct[0]*1,-.1,-(Wt-Ct[1]*1)),N(Bt+Ct[0]*.06,ke+.06,-(Wt+Ct[1]*.06))],[.036,.036],U,8),G(N(Bt,ke,-Wt),N(Bt+Ct[0]*.55,0,-(Wt+Ct[1]*.55)))}});let k=(j,it,dt,at)=>{let ct=null;for(let Tt=j;Tt<=it+1e-6;Tt+=dt){let Lt=Tt<it&&at(Tt);Lt&&ct===null&&(ct=Tt),!Lt&&ct!==null&&(k.out(ct,Tt-dt),ct=null)}ct!==null&&k.out(ct,it)},q=(j,it)=>{k.out=(dt,at)=>{for(let ct=dt;ct<at-.01;ct+=3){let Tt=Math.min(at,ct+3),[Lt,Vt]=it?_(ct,j):_(j,ct),[Ct,Et]=it?_(Tt,j):_(j,Tt);G(N(Lt,ke+.015,Vt),N(Ct,ke+.015,Et))}},it?k(-u.L/2,u.L/2,.5,dt=>g(dt,j)):k(-u.W/2,u.W/2,.5,dt=>g(j,dt))};for(let j=-u.W/2+.3;j<u.W/2;j+=.6)q(j,!0);for(let j=-u.L/2+p/2;j<u.L/2;j+=p/2)q(j,!1);let X=new de(z.done(),s.steel);X.castShadow=!0,i.add(X);let H=new nn;H.setAttribute("position",new Je(new Float32Array(O),3)),i.add(new xi(H,s.wire)),a.net&&Jx(i,t,a.net,s,f);let K=u.L*u.W,ot=(j,it)=>{for(let dt=0;dt<j*K;dt++){let at=(f()-.5)*u.L,ct=(f()-.5)*u.W;g(at,ct)&&it(..._(at,ct),ct)}},et=new xt(1,1,1),lt=ke+.03,gt=r?5:0;if(e.leaf){let j=new Ve(i,s.leafClose,s.leaf(e),{to:1.9}),it=new Ve(i,s.leafNear,s.leaf(e),{from:1.9,to:gt,shadow:!0}),dt=new Ve(i,s.leafFar,s.leaf(e),{from:gt,to:r?14:0}),at=new Ve(i,s.leafFar,s.leaf(e),{from:r?14:0,shadow:!r}),ct=()=>n.sick&&f()<.3?$("#a07a42","#cfae58",f()):$(e.hue[0],e.hue[1],Math.pow(f(),1.3)).multiplyScalar(.88+f()*.24),Tt=e.size<.12,Lt=(Ct,Et,Bt,Wt)=>be(Ct,lt+Wt,Et,(f()-.5)*(Tt?1.6:1)+.12,f()*mt,(f()-.5)*(Tt?1.4:.9),Bt);r&&ot(e.leaf,(Ct,Et)=>{let Bt=Lt(Ct,Et,e.size*(.72+f()*.5),(Tt?.02:.04)+Math.pow(f(),1.7)*(Tt?.34:.42)),Wt=ct();it.add(Bt,Wt),j.add(Bt,Wt)});let Vt=Tt?1.7:2.1;r&&ot(e.leaf/(Vt*Vt)*1.05,(Ct,Et)=>dt.add(Lt(Ct,Et,e.size*Vt*(.8+f()*.4),.05+f()*.32),ct())),ot(e.leaf/(Vt*Vt*3)*1.1,(Ct,Et)=>at.add(Lt(Ct,Et,e.size*Vt*1.73*(.8+f()*.4),.05+f()*.32),ct())),t.forEach(([Ct,Et],Bt)=>{let[Wt,Y]=t[(Bt+1)%t.length],Qt=Math.hypot(Wt-Ct,Y-Et);for(let ie=0;ie<Qt*e.leaf*.16;ie++){let he=f(),At=f()*.55,le=pt(Ct,Wt,he)+(Y-Et)/Qt*At,Dt=-(pt(Et,Y,he)-(Wt-Ct)/Qt*At),Jt=Lt(le,Dt,e.size*(.8+f()*.5),.25-At*.9+f()*.2),W=ct();(r?it:at).add(Jt,W),r&&(j.add(Jt,W),dt.add(Jt,W),f()<.4&&at.add(Jt,W))}}),at.back=!0,v.push(j,it,dt,at)}let ht=(j,it)=>!r||r.every(dt=>Math.hypot(dt.x-j,dt.z-it)>.75);if(e.fruit&&r){let j=new Ve(i,s.fruitNear,s.fruit,{to:5.5,shadow:!0}),it=new Ve(i,s.fruitFar,s.fruit,{from:5.5,to:15}),dt=e.ripe?["#87714f","#a68d66"]:["#8a9458","#a59c6e"],at=e.ripe?.058:.04,ct=n.reaped?.3:1;ot(e.fruit/2.2*ct,(Tt,Lt)=>{if(!ht(Tt,Lt))return;let Vt=1+Math.floor(f()*3.4);for(let Ct=0;Ct<Vt;Ct++){let Et=at*(.88+f()*.24),Bt=be(Tt+(f()-.5)*.13,ke-.02-f()*.13,Lt+(f()-.5)*.13,(f()-.5)*.5,f()*mt,(f()-.5)*.5,Et,Et*1.02),Wt=$(...dt,f());j.add(Bt,Wt),Ct%2===0&&it.add(Bt,Wt)}}),v.push(j,it)}if(e.flower&&r){let j=new Ve(i,s.flowerShape,s.flower,{to:6}),it=new Ve(i,s.flowerFar,s.flower,{from:6,to:18});ot(e.flower,(dt,at)=>{if(ht(dt,at)){let ct=be(dt,ke-.03-f()*.11,at,(f()-.5)*.8,f()*mt,(f()-.5)*.8,.068+f()*.018);j.add(ct,et),f()<.5&&it.add(ct,et)}}),v.push(j,it)}if(r){let[j,it,dt,at]=e.grass,ct=new Ve(i,s.tuft,s.grass,{to:7}),Tt=new Ve(i,s.tuft,s.grass,{from:7,to:18});if(ot(dt,(Lt,Vt)=>ct.add(be(Lt,-.01,Vt,0,f()*mt,0,at*(.7+f()*.7),at*(.6+f()*.8)),$(j,it,f()))),ot(dt/7,(Lt,Vt)=>Tt.add(be(Lt,-.01,Vt,0,f()*mt,0,at*1.9*(.7+f()*.6),at*(.7+f()*.6)),$(j,it,f()))),v.push(ct,Tt),n.weedy){let Lt=!e.leaf||e.ripe,[Vt,Ct]=Lt?["#8d9a56","#c4b27c"]:["#5f9440","#9cc263"],Et=Lt?.62:.92,Bt=new Ve(i,s.weed,s.grass,{to:8,shadow:!0}),Wt=new Ve(i,s.weedFar,s.grass,{from:8,to:24}),Y=on(32,33),Qt=(ie,he)=>.55+.7*Rt(.3,.7,Y(ie*.35+40,he*.35+40));ot(9,(ie,he)=>{let At=Qt(ie,he);f()<At&&r.every(le=>Math.hypot(le.x-ie,le.z-he)>.55)&&Bt.add(be(ie,-.02,he,0,f()*mt,0,Et*(.55+f()*.35),Et*(.45+At*.45)*(.75+f()*.5)),$(Vt,Ct,Math.pow(f(),1.2)))}),ot(3,(ie,he)=>{let At=Qt(ie,he);f()<At&&Wt.add(be(ie,-.02,he,0,f()*mt,0,Et*(.95+f()*.6),Et*(.45+At*.45)*(.75+f()*.5)),$(Vt,Ct,Math.pow(f(),1.2)))}),v.push(Bt,Wt)}if(n.wet){let Lt=new me,Vt=new xt(1,1,1);for(let Et=0;Et<K*.05;Et++){let Bt=(f()-.5)*u.L,Wt=(f()-.5)*u.W,Y=.35+f()*f()*1.5;if(!g(Bt,Wt,Y+.3))continue;let[Qt,ie]=_(Bt,Wt),he=18,At=Lt.vertex(N(Qt,.012,ie),N(0,1,0),0,0,Vt),le=f()*9;for(let Dt=0;Dt<he;Dt++){let Jt=Dt/he*mt,W=Y*(1+.22*Math.sin(Jt*2+le)+.13*Math.sin(Jt*3+le*2)+.07*Math.sin(Jt*7+le));Lt.vertex(N(Qt+Math.cos(Jt)*W*1.35,.012,ie+Math.sin(Jt)*W),N(0,1,0),0,0,Vt)}for(let Dt=0;Dt<he;Dt++)Lt.i.push(At,At+1+(Dt+1)%he,At+1+Dt)}let Ct=new de(Lt.done(),s.water);Ct.renderOrder=1,i.add(Ct)}if(!e.leaf||e.ripe){let Lt=new Ve(i,s.leafFar,s.litter,{to:12});ot(e.leaf?3:o?30:h?1.2:7,(Vt,Ct)=>Lt.add(be(Vt,.012+f()*.02,Ct,(f()-.5)*.5,f()*mt,(f()-.5)*.6,(o?.16:.1)+f()*.08),$(...o?["#a8947f","#d6c4ad"]:["#94785a","#c2a883"],f()))),v.push(Lt)}if(n.cuttings){let Lt=new me;for(let Ct=0;Ct<K*.55;Ct++){let Et=(f()-.5)*u.L,Bt=(f()-.5)*u.W;if(!g(Et,Bt,.4))continue;let[Wt,Y]=_(Et,Bt),Qt=f()*mt,ie=.5+f()*1.1,he=[];for(let At=0;At<=4;At++){let le=At/4-.5;he.push(N(Wt+Math.cos(Qt)*ie*le+.05*Math.sin(At*2+Ct),.03+.05*f(),Y+Math.sin(Qt)*ie*le+.05*Math.cos(At*2+Ct)))}Lt.tube(he,At=>.011-.005*At,y.clone().lerp(M,f()),4)}let Vt=new de(Lt.done(),s.bark);Vt.castShadow=Vt.receiveShadow=!0,i.add(Vt)}e.ripe&&n.reaped&&$x(i,s,r,_,u,f)}return v.forEach(j=>j.ready()),{box:u,group:v,trunks:T,wide:m,long:p,rows:d}}function Jx(i,t,{color:e="#2a66b0",rolled:n=[],down:s=[],full:r=[]},a,o){let h=new me,c=new me;if(t.forEach(([l,u],f)=>{let[d,m]=t[(f+1)%t.length],x=Math.hypot(d-l,m-u),p=Math.max(2,Math.round(x/.45)),g=(M,b,v=0)=>N(pt(l,d,M)+(m-u)/x*v,b,-(pt(u,m,M)-(d-l)/x*v)),_=o()*9,y=M=>.07*Math.abs(Math.sin(M*x/3*Math.PI))+.03*Math.sin(M*x*1.7+_);if(n.includes(f)){h.tube(Array.from({length:p+1},(M,b)=>g(b/p,ke+.14-y(b/p)*1.4,.05*Math.sin(b*1.3+_))),M=>.09+.05*Math.abs(Math.sin(M*x*1.1+_))+.03*Math.sin(M*x*3.1),M=>$(e,"#0f3566",.25+.35*Math.sin(M*x*2.3+_)),7);for(let M=0;M<p;M++)if(o()<.45){let b=M/p,v=(M+1)/p,S=.1+o()*.22;c.face([g(b,ke+.1,.02),g(v,ke+.1,.02),g(v,ke-S*.6,.04),g(b,ke-S,.04)],$(e,"#7fb0e0",o()*.4))}}if(s.includes(f)&&h.tube(Array.from({length:p+1},(M,b)=>{let v=b/p;return g(v,ke-.62+.13*Math.sin(v*x*.9+_)+.05*Math.sin(v*x*2.7),.05)}),M=>.022+.014*Math.sin(M*x*2.1+_),$(e,"#143a66",.4),5),s.includes(f))for(let M=0;M<p;M++){let b=M/p,v=(M+1)/p,S=w=>ke-.62+.13*Math.sin(w*x*.9+_)+.05*Math.sin(w*x*2.7);for(let[w,E]of[[0,.5],[.5,1]])c.face([g(b,pt(ke+.05-y(b),S(b),E),.04+.03*Math.sin(M)),g(v,pt(ke+.05-y(v),S(v),E),.04+.03*Math.sin(M+1)),g(v,pt(ke+.05-y(v),S(v),w),.03),g(b,pt(ke+.05-y(b),S(b),w),.03)],$(e,"#6fa3d8",o()*.35))}if(r.includes(f)){for(let M=0;M<p;M++){let b=M/p,v=(M+1)/p,S=w=>.05+.05*Math.sin(w*x*1.3+_);for(let[w,E]of[[0,.34],[.34,.67],[.67,1]])c.face([g(b,pt(ke+.05-y(b),.12,E),S(b)*(1+E)),g(v,pt(ke+.05-y(v),.12,E),S(v)*(1+E)),g(v,pt(ke+.05-y(v),.12,w),S(v)*(1+w)),g(b,pt(ke+.05-y(b),.12,w),S(b)*(1+w))],$(e,"#6fa3d8",o()*.35))}h.tube(Array.from({length:p+1},(M,b)=>g(b/p,.11,.12)),()=>.02,$(e,"#143a66",.4),4)}}),h.i.length){let l=new de(h.done(),a.plain);l.castShadow=!0,i.add(l)}if(c.i.length){let l=new de(c.done(),new De({vertexColors:!0,side:Re,transparent:!0,opacity:.5,depthWrite:!1}));l.renderOrder=3,i.add(l)}}function $x(i,t,e,n,s,r){let a=new me,o=new xt("#e0ac1f"),h=new Ve(i,t.fruitNear,t.fruit,{}),c=e.reduce((u,f)=>Math.hypot(f.x,f.z)<Math.hypot(u.x,u.z)?f:u);for(let[u,f,d]of[[1.5,-1.4,.2],[2.15,-1.1,-.15],[1.75,-2,1.3]]){let m=N(c.x+u,0,c.z+f),x=.26,p=.18,g=.3,_=(M,b,v)=>N(m.x+M*Math.cos(d)+v*Math.sin(d),b,m.z-M*Math.sin(d)+v*Math.cos(d)),y=(M,b,v,S,w,E)=>{let T=(I,P,R)=>_(I,P,R);a.face([T(M,v,E),T(b,v,E),T(b,S,E),T(M,S,E)],o),a.face([T(b,v,w),T(M,v,w),T(M,S,w),T(b,S,w)],o),a.face([T(b,v,E),T(b,v,w),T(b,S,w),T(b,S,E)],o),a.face([T(M,v,w),T(M,v,E),T(M,S,E),T(M,S,w)],o),a.face([T(M,S,E),T(b,S,E),T(b,S,w),T(M,S,w)],o)};y(-x,x,.02,.04,-p,p);for(let M=0;M<4;M++){let b=.04+M*g/4+.01,v=b+g/4-.02;y(-x,x,b,v,-p,-p+.015),y(-x,x,b,v,p-.015,p),y(-x,-x+.015,b,v,-p,p),y(x-.015,x,b,v,-p,p)}for(let M of[-x,x-.02])for(let b of[-p,p-.02])y(M,M+.02,.02,g+.05,b,b+.02);for(let M=0;M<70;M++){let b=_((r()-.5)*x*1.75,.2+r()*.12,(r()-.5)*p*1.7);h.add(be(b.x,b.y+.05,b.z,r()*3,r()*mt,r()*3,.056),$("#87714f","#a68d66",r()))}}let l=new de(a.done(),t.plain);l.castShadow=l.receiveShadow=!0,i.add(l),h.ready()}var Kx=[1,4,5,8,11],jx=[0,1,2,3,4],Da=i=>i===4?1:i===5?2:i>5&&i<10?3:i===10||i===11?4:0,Qx=i=>{if(i.leafNear)return;let t=Wx(),e=ol(),n=new Map;Object.assign(i,{bark:ei(new De({map:t,vertexColors:!0})),leaf:s=>(n.has(s.glow)||n.set(s.glow,ei(new De({map:e,vertexColors:!0,side:Re}),{glow:s.glow,warm:[1.35,1.4,.75]})),n.get(s.glow)),leafClose:qx(),leafNear:Xx(),leafFar:Yx(),fruitNear:Xd(8,5),fruitFar:Xd(4,2),flowerShape:qd(),flowerFar:qd(!1),fruit:ei(new De({vertexColors:!0}),{glow:.35}),flower:ei(new De({vertexColors:!0,side:Re}),{glow:.8}),litter:new De({vertexColors:!0,side:Re,map:e})})};function Na(i,t,{stage:e,state:n,kit:s,focus:r,own:a}){Qx(s);let o=a?.age&&(!La[e].leaf||La[e].ripe)?{...La[e],...a.age==="old"?{floor:"#e0b893",soil:0}:{soil:.35}}:La[e],h=n.dry?{...o,floor:"#"+$(o.floor,"#efe2c8",.75).getHexString(),soil:o.soil*.5,grass:[...o.grass.slice(0,2).map(l=>"#"+$(l,"#c9b67c",.6).getHexString()),o.grass[2]*.6,o.grass[3]*.8]}:n.wet?{...o,floor:"#"+$(o.floor,"#5a4a3a",.45).getHexString()}:o,c=r?yn(t,0,s.soil(h.soil,h.floor),.5):yn(t,-.01,s.soil(h.soil,h.floor),.32);return o!==La[e]&&a.age==="old"&&c.material.color.set(n.wet?"#6a6260":"#918883"),i.add(c),Zx(i,t,h,n,s,r,a)}function t_(i,t){let e=hn(i),n=Math.max(1,Math.round(e.W/5)),s=e.W/n,r=Math.max(1,Math.round(e.L/3)),a=[-e.L/2-2.6,...Array.from({length:r},(c,l)=>-e.L/2+(l+.5)*e.L/r),e.L/2+2.6],o=[-e.W/2-2.6,...n>1?Array.from({length:n-1},(c,l)=>-e.W/2+(l+1)*s):[s*.32],e.W/2+2.6],h=a.map(c=>o.map((l,u)=>{let[f,d]=e.at(c,l),m=e.at(c,l+(u&&u<o.length-1?.55:0));return t(f,d)?null:{x:m[0],z:-m[1],y:0,within:je(i,f,d)}}));return h.forEach((c,l)=>c.forEach((u,f)=>{u&&(u.links=[[1,0],[-1,0],[0,1],[0,-1]].map(([d,m])=>h[l+d]?.[f+m]).filter(Boolean))})),{box:e,grid:h,pitch:c=>c?.12:.04}}var ll={};Al(ll,{airs:()=>i_,grow:()=>ka,land:()=>r_,months:()=>n_,stands:()=>c_});var Yi=new xt(1,1,1),An=(i,[t,e],n=1)=>$(t,e,Math.pow(i(),n));function Gn(i,t,e,n,s,r,a,o,h,c,l){let u=Math.cos(t),f=Math.sin(t),d=N(u*.45,1,f*.45).normalize(),m=i.p.length/3;for(let x=0;x<l;x++){let p=x/l,g=n*Math.pow(p,1.7),_=e*(p-o*p*p*p),y=s*(1-p*p*.75),M=h.clone().lerp(c,Rt(0,.75,p));i.vertex(N(r+u*g-f*y,_,a+f*g+u*y),d,0,0,M),i.vertex(N(r+u*g+f*y,_,a+f*g-u*y),d,0,0,M)}i.vertex(N(r+u*n,e*(1-o),a+f*n),d,0,0,c);for(let x=0;x<l-1;x++){let p=m+x*2;i.i.push(p,p+1,p+2,p+2,p+1,p+3)}i.i.push(m+l*2-2,m+l*2-1,m+l*2)}function Mr(i,t){let e=Le(i),n=new me,s=N(0,1,0);for(let r=0;r<(t?7:12);r++){let a=e()*mt,o=.05+e()*.12,h=t?.007:.0028,c=(e()-.5)*.55,l=(e()-.5)*.55,u=.006+e()*.02,f=Math.cos(a),d=Math.sin(a),m=n.p.length/3,x=$("#cdb67e","#efe0b0",e());for(let[p,g]of[[-1,-1],[-1,1],[1,-1],[1,1]])n.vertex(N(c+f*o*p-d*h*g,u+p*e()*.008,l+d*o*p+f*h*g),s,0,0,x);n.i.push(m,m+1,m+2,m+2,m+1,m+3)}return n.done()}function ou(i){let t=Le(i),e=new me,n=7,s=.55+t()*.35,r=N((t()-.5)*.5,s,(t()-.5)*.5),a=[],o=[],h=t()*mt;for(let l=0;l<n;l++){let u=h+(l+t()*.7)/n*mt,f=.7+t()*.6;a.push(N(Math.cos(u)*f*.7,s*(.45+t()*.5),Math.sin(u)*f*.7)),o.push(N(Math.cos(u)*f*1.05,-.08,Math.sin(u)*f*1.05))}let c=(l,u,f,d)=>{let m=u.clone().sub(l).cross(f.clone().sub(l)).normalize();m.dot(l.clone().add(u).add(f))<0&&m.negate();let x=new xt(1,1,1).multiplyScalar((.86+t()*.2)*d),p=e.p.length/3;for(let g of[l,u,f])e.vertex(g,m,g.x*.13+i*.1,(g.z+g.y)*.13,g===o[o.indexOf(g)]?x.clone().multiplyScalar(.62):x);e.i.push(p,p+1,p+2)};for(let l=0;l<n;l++){let u=(l+1)%n;c(r,a[u],a[l],1),c(a[l],a[u],o[l],.88),c(o[l],a[u],o[u],.88)}return e.done()}var ne=(i,t,e)=>{let n=Math.imul(i+4096,73856093)^Math.imul(t+4096,19349663)^Math.imul(e+1,83492791);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},au=new WeakMap;function e_(i,t){if(!au.has(i)){let e=Math.ceil(t.L/2),n=Math.ceil(t.W/2),s=new Uint8Array(e*n);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let[o,h]=t.at(-t.L/2+r*2+1,-t.W/2+a*2+1);s[r*n+a]=En(i,o,h)<2.1?2:je(i,o,h)?1:0}au.set(i,{m:n,kind:s,n:e})}return au.get(i)}var hs=class{constructor(t,e,n,{dp:s,dq:r,rows:a=[0],band:o={p0:-n.L/2,p1:n.L/2,q0:-n.W/2,q1:n.W/2},margin:h=.5,jitter:c=.1,wide:l=c*r,seed:u=1,put:f=()=>{},y:d=0,cast:m=!1,soft:x=0,tiers:p}){let g=a.length;Object.assign(this,{box:n,dp:s,dq:r,rows:a,band:o,jitter:c,wide:l,seed:u,put:f,y:d,cast:m,soft:x,tiers:p,n:Math.ceil((o.p1-o.p0)/s-1e-6),m:Math.ceil((o.q1-o.q0)/r-1e-6)*g}),this.on=new Uint8Array(this.n*this.m);let _=0,y=e_(e,n);for(let M=0;M<this.n;M++)for(let b=0;b<this.m;b++){let[v,S]=this.cell(M,b);if(v>o.p1||S>o.q1)continue;let w=y.kind[Math.min(y.n-1,Math.max(0,Math.floor((v+n.L/2)/2)))*y.m+Math.min(y.m-1,Math.max(0,Math.floor((S+n.W/2)/2)))],E=w===1;if(w===2){let[T,I]=n.at(v,S);E=je(e,T,I)&&En(e,T,I)>h}E&&(this.on[M*this.m+b]=1,_++)}for(let M of p){let b=Math.max(1,Math.ceil(Math.min(_,(M.to===1/0||m&&M===p.at(-1)?_:Math.PI*M.to*M.to/(s*r/g))*2.1)/M.shapes.length*1.25)+16);M.meshes=M.shapes.map(v=>{let S=new ws(v,M.material,b);return S.setColorAt(0,Yi),S.frustumCulled=!1,S.count=0,S.visible=!1,S.receiveShadow=!M.plain,S.castShadow=m,t.add(S),S}),M.room=b}this.reach=Math.max(...p.map(M=>M.to))*(1+x/2)}cell(t,e){let n=this.rows.length;return[this.band.p0+(t+.5)*this.dp,this.band.q0+(Math.floor(e/n)+.5)*this.dq+this.rows[e%n]]}ready(){return this.cast&&this.fill(null),this}fill(t){if(!t&&!this.cast)return;let{box:e,band:n,dp:s,dq:r,rows:a,n:o,m:h,on:c,seed:l,reach:u,wide:f}=this,d=a.length,m={s:1,t:1,x:0,z:0,c:Yi},x=this.tiers.map(M=>M.meshes.map(()=>0)),p=e.a,g=this.tiers.length-1,_=t?t.map(M=>[M.x,-M.z,...e.to(M.x,-M.z)]):[[0,0,0,0]],y=!t||u===1/0;_.forEach(([,,M,b],v)=>{let S=(E,T,I)=>Math.max(0,Math.floor((E-u-T)/I)),w=(E,T,I,P)=>Math.min(P-1,Math.ceil((E+u-T)/I));for(let E=y?0:S(M,n.p0,s),T=y?o-1:w(M,n.p0,s,o);E<=T;E++)for(let I=y?0:S(b,n.q0,r)*d,P=y?h-1:(w(b,n.q0,r,h/d)+1)*d-1;I<=P;I++){if(!c[E*h+I])continue;let R=n.p0+(E+.5+(ne(E,I,l)-.5)*this.jitter)*s,A=n.q0+(Math.floor(I/d)+.5)*r+a[I%d]+(ne(E,I,l+1)-.5)*f,B=g;if(t){let K=1/0,ot=0;if(_.forEach(([,,et,lt],gt)=>{let ht=Math.hypot(R-et,A-lt);ht<K-1e-9&&(K=ht,ot=gt)}),ot!==v||(this.soft&&(K*=1+(ne(E,I,l+6)-.5)*this.soft),B=this.tiers.findIndex(et=>K>=et.from&&K<et.to),B<0))continue}m.s=m.t=1,m.c=Yi;let[z,V]=e.at(R,A);if(this.put(E,I,m,z,V)===!1)continue;let U=this.tiers[B],O=Math.floor(ne(E,I,l+2)*U.meshes.length),G=x[B][O];if(G>=U.room)continue;let D=U.aim?p+U.aim(E,I):U.square?p+(ne(E,I,l+3)<.5?Math.PI:0):ne(E,I,l+3)*mt,k=Math.cos(D)*m.s,q=Math.sin(D)*m.s,X=U.meshes[O];X.instanceMatrix.array.set([k,0,-q,0,0,m.t,0,0,q,0,k,0,z,typeof this.y=="function"?this.y(R,A):this.y,-V,1],G*16);let H=X.instanceColor.array;H[G*3]=m.c.r,H[G*3+1]=m.c.g,H[G*3+2]=m.c.b,x[B][O]++}}),this.tiers.forEach((M,b)=>M.meshes.forEach((v,S)=>{v.count=x[b][S],v.visible=v.count>0;for(let[w,E]of[[v.instanceMatrix,16],[v.instanceColor,3]])w.clearUpdateRanges(),w.addUpdateRange(0,v.count*E),w.needsUpdate=!0}))}};function yr(i,t){let e=Vn(i)>0?1:-1,n=i.length,s=r=>{let[a,o]=i[r],[h,c]=i[(r+1)%n],l=Math.hypot(h-a,c-o)||1;return[-(c-o)/l*e,(h-a)/l*e]};return i.map(([r,a],o)=>{let h=s((o+n-1)%n),c=s(o),l=Math.max(.35,1+h[0]*c[0]+h[1]*c[1]);return[r+(h[0]+c[0])*t/l,a+(h[1]+c[1])*t/l]})}var Oa=(i,{dir:t,air:e},n,s)=>new Xn({uniforms:{top:{value:new xt(e.top)},low:{value:new xt(e.low)},sun:{value:t},warm:{value:new xt(e.disc||e.sun)},cover:{value:e.cover||0},trees:{value:new xt(e.trees)},bed:{value:new xt(n)},shade:{value:s}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform vec3 trees,bed;uniform float shade;
    ${su}
    void main(){
      vec3 e=w-cameraPosition;float d=length(e);e/=d;
      float a=.030/(1.+d*.10);vec3 m=normalize(vec3((n(w.xz*3.1)-.5)*a+(n(w.xz*9.)-.5)*a*.5,1.,(n(w.xz*3.1+7.)-.5)*a+(n(w.xz*9.+5.)-.5)*a*.5));
      vec3 v=reflect(e,m);v.y=abs(v.y);
      float band=.012+.020*n(vec2(atan(v.z,v.x)*14.,2.))+.008*n(vec2(atan(v.z,v.x)*60.,5.));
      vec3 far=mix(trees*.8,heaven(v),smoothstep(band-.003,band+.003,v.y));
      vec3 mud=bed*(.30+.16*n(w.xz*1.3)+.10*n(w.xz*11.));
      float f=.035+.965*pow(1.-max(dot(-e,m),0.),4.2);
      vec3 c=mix(mud,far,f)*shade;
      c=mix(c,low,1.-exp(-d*d*.0052*.0052));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),Fa=(i,t,e)=>{let n=new Ts(new ss(i.map(([r,a])=>new se(r,a))));n.rotateX(-Math.PI/2);let s=new de(n,e);return s.position.y=t,s},Zd=()=>Tn("crack",512,512,()=>{let i=Le(23),t=7,e=Array.from({length:t*t},(s,r)=>[(r%t+.15+i()*.7)/t,(Math.floor(r/t)+.15+i()*.7)/t,.9+i()*.14]),n=on(64,4);return(s,r)=>{let a=s+(n(s*16,r*16)-.5)*.022,o=r+(n(s*16+9,r*16)-.5)*.022,h=Math.floor(a*t),c=Math.floor(o*t),l=9,u=9,f=1;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){let p=e[(c+x+t)%t*t+(h+m+t)%t],g=p[0]+Math.floor((h+m)/t)-a,_=p[1]+Math.floor((c+x)/t)-o,y=Math.sqrt(g*g+_*_);y<l?(u=l,l=y,f=p[2]):y<u&&(u=y)}let d=f*(.93+(n(s*64,r*64)-.5)*.16+(n(s*16+3,r*16)-.5)*.14)*pt(.56,1,Rt(.001,.011,u-l+(n(s*32,r*32)-.5)*.006));return[d,d*.985,d*.95]}});function cl(i,t,{edge:e=0,low:n=0,lanes:s=null,across:r=!0,every:a=9}={}){let o=hn(i),h=Math.max(1,Math.round(o.W/a)),c=Math.max(1,Math.round(o.L/6)),l=i.length,u=(b,v,S)=>({x:b,z:-v,y:S?n:e,within:S,links:[],off:t(b,v)}),f=(b,v)=>{b&&v&&b!==v&&!b.off&&!v.off&&!b.links.includes(v)&&(b.links.push(v),v.links.push(b))},d=Array.from({length:h},(b,v)=>-o.W/2+(v+.5)*o.W/h),m=s?.length?[...new Set(d.map(b=>s.reduce((v,S)=>Math.abs(S-b)<Math.abs(v-b)?S:v)))]:d,x=Array.from({length:c},(b,v)=>m.map(S=>{let[w,E]=o.at(-o.L/2+(v+.5)*o.L/c,S);return je(i,w,E)&&En(i,w,E)>1.6?u(w,E,!0):null})),p=i.map(([b,v])=>[[0,u(b,v,!1)]]),g=(b,v,S)=>{let w=null;if(i.forEach(([A,B],z)=>{let[V,U]=i[(z+1)%l],O=V-A,G=U-B,D=v*G-S*O;if(Math.abs(D)<1e-6)return;let k=A-b.x,q=B+b.z,X=(k*G-q*O)/D,H=(k*S-q*v)/D;X>0&&X<12&&H>=0&&H<=1&&(!w||X<w.t)&&(w={t:X,k:H,i:z,l:Math.hypot(O,G)})}),!w)return null;let{k:E,i:T,l:I}=w,P=(1-E)*I<1.5?p[(T+1)%l][0]:p[T].find(([A])=>Math.abs(A-E)*I<1.5);if(P)return P[1];let R=u(pt(i[T][0],i[(T+1)%l][0],E),pt(i[T][1],i[(T+1)%l][1],E),!1);return p[T].push([E,R]),R};x.forEach((b,v)=>b.forEach((S,w)=>{if(S)for(let[E,T]of r?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0]])f(S,x[v+E]?.[w+T]||g(S,o.u[0]*E+o.v[0]*T,o.u[1]*E+o.v[1]*T))}));let _=p.flatMap((b,v)=>{let[S,w]=i[v],[E,T]=i[(v+1)%l],I=Math.hypot(E-S,T-w);return b.sort((P,R)=>P[0]-R[0]),b.flatMap(([P,R],A)=>{let B=b[A+1]?.[0]??1,z=Math.ceil((B-P)*I/7);return[R,...Array.from({length:Math.max(0,z-1)},(V,U)=>{let O=pt(P,B,(U+1)/z);return u(pt(S,E,O),pt(w,T,O),!1)})]})});_.forEach((b,v)=>f(b,_[(v+1)%_.length]));let y=[..._,...x.flat()].filter(b=>b&&!b.off&&b.links.length);return{box:o,spots:y,start:b=>{let v=y.filter(T=>!T.within&&T.links.some(I=>I.within)),S=(v.length?v:y).map(T=>[T,T.x*b[0]-T.z*b[1],Math.abs(-T.x*b[1]-T.z*b[0])]),w=Math.min(...S.map(T=>T[1]));return{spot:S.filter(T=>T[1]<w+o.L*.12).sort((T,I)=>T[2]-I[2])[0][0],yaw:Math.atan2(-b[0],b[1])+.1}},pitch:()=>-.1}}function vr(i,{map:t,color:e,litter:n,lift:s=0,seed:r=0,size:a=1}){let o=new xt,h=u=>(f,d,m)=>{if(ne(f,d,4)<.25)return!1;m.s=u*a*(.5+ne(f,d,5)*.9),m.t=m.s*(.6+ne(f,d,6)*.4);let x=.94+ne(f,d,7)*.26;o.set(e).multiplyScalar(x),m.c=o},c=[1,2,3,4].map(u=>ou(u*7)),l=new De({map:t,vertexColors:!0,side:Re});i({dp:.11,dq:.11,jitter:1,seed:r+1,put:h(.05),y:s,tiers:[{shapes:c,material:l,from:0,to:6}]}),i({dp:.27,dq:.25,jitter:1,seed:r+31,put:h(.095),y:s,tiers:[{shapes:c,material:l,from:0,to:20}]}),i({dp:.62,dq:.55,jitter:1,seed:r+41,put:h(.13),y:s,tiers:[{shapes:c,material:l,from:20,to:55}]}),i({dp:.9,dq:.9,jitter:1,seed:r+51,put:(u,f)=>ne(u,f,4)<.5&&void 0,y:s+.03,tiers:[{shapes:[Mr(3,!1)],material:n,from:0,to:9}]})}var n_=[5,6,8,9,10,11],i_=[2,3,3,4,4,0],s_=[{tall:.17,blades:9,leaf:["#6f9a4c","#a9c77a"],water:!0,bed:"#a08e74",bank:["#6f8f52","#9cb573",.13]},{tall:.54,blades:24,leaf:["#446f3a","#86a65c"],water:!0,bed:"#8c7d66",bank:["#5f8449","#8fab66",.2]},{tall:.95,blades:22,leaf:["#456d3c","#86a35e"],ear:["#93a566","#bfc68f",.3],water:!0,bed:"#847661",bank:["#5c7f48","#8ca664",.2]},{tall:.93,blades:20,leaf:["#71854a","#b3ad6b"],ear:["#b3a262","#d8c88e",.75],bed:"#a6967b",bank:["#688449","#98a566",.17]},{tall:.86,blades:18,leaf:["#9a8a54","#cdb87c"],ear:["#b8924e","#dfc48c",1.1],bed:"#ad9c80",bank:["#7e8a54","#aea872",.16]},{bed:"#d9cab0",bank:["#8f8a5c","#b9ab80",.1]}],r_=[["#b9aa8c",.5],["#a3b487",.9],["#9cad80",.9],["#b9b384",.7],["#c4b283",.5],["#d0c2a4",.3]],Ba=.3,za=.18,Ns=.25;function Qd(i,t,e,n,s,r,a,o,h,c=0){let l=Math.cos(e),u=Math.sin(e),f=.17+t()*.04,d=.05+t()*.05,m=N(l*.3,1,u*.3).normalize(),x=p=>N(s+l*(d+f*(.25+.75*Math.min(1,a))*p),n+f*(.9*p*(1-Math.min(1,a)*.55)-a*.85*p*p),r+u*(d+f*(.25+.75*Math.min(1,a))*p));for(let p=0;p<h;p++){let g=(p+.4)/h,_=x(g),y=x(g+.06),M=y.clone().sub(_).normalize(),b=N(-u,0,l),v=c?1.9:1,S=(p%3-1)*(.0075-.0045*g)*v+(t()-.5)*.003,w=.0105*v,E=.004*v,T=An(t,o).multiplyScalar(.9+t()*.2),I=i.p.length/3;_.addScaledVector(b,S),_.y+=(p%2?.003:-.003)*v;let P=M.clone().addScaledVector(b,Math.sign(S)*.35).normalize(),R=b.clone().multiplyScalar(E);R.y+=(p%2?1:-1)*E*.7;for(let A of[_.clone().addScaledVector(P,-w*.7),_.clone().add(R),_.clone().addScaledVector(P,w),_.clone().sub(R)])i.vertex(A,m,0,0,T);i.i.push(I,I+1,I+2,I,I+2,I+3)}}function Jd(i,t,e){let n=Le(i),s=new me,{tall:r,blades:a,leaf:o,ear:h}=t,c=new xt(o[0]).multiplyScalar(.42),l=r<.3,u=e?Math.round(a*(l?.6:.42)):a,f=e?1.75:1,d=l?.022:.045;for(let m=0;m<u;m++){let x=n()*mt,p=r*(.68+n()*.36);Gn(s,x,p,r*(l?.16+n()*.3:.14+n()*.34),(l?.0032:.0052)*f*(.8+n()*.4),Math.cos(x)*d*n(),Math.sin(x)*d*n(),l?.02:.06+n()*.22,c,An(n,o),e?2:l?3:4)}if(h)for(let m=0;m<(e?4:7);m++){let x=n()*mt,p=r*(.84+n()*.12);e||Gn(s,x,p,.05,.0022,0,0,0,c,An(n,o),2),Qd(s,n,x,p,Math.cos(x)*.02,Math.sin(x)*.02,h[2]*(.8+n()*.4),h,e?8:26,e)}return s.done()}function $d(i,t,e,n,s){let r=Le(i),a=new me,{tall:o,leaf:h,ear:c}=t,l=new xt(h[0]).multiplyScalar(.5),u=o<.3,f=(d,m,x,p,g,_,y,M)=>{let b=a.p.length/3,v=Math.cos(x),S=Math.sin(x),w=N(v*.3,1,S*.3).normalize();a.vertex(N(d-S*g,M?p:0,m+v*g),w,0,0,M?y:l),a.vertex(N(d+S*g,M?p:0,m-v*g),w,0,0,M?y:l),a.vertex(N(d+v*_,M?p-M:p,m+S*_),w,0,0,y),a.i.push(b,b+1,b+2)};for(let d=0;d<s;d++){let m=u?(Math.floor(r()*3)-1)*za+(r()-.5)*.05:(r()-.5)*e,x=u?(r()<.5?-.5:.5)*Ba+(r()-.5)*.05:(r()-.5)*n,p=r()*mt;f(m,x,p,o*(.75+r()*.27),u?.01:.02,o*(.12+r()*.25),An(r,h)),c&&d%2&&f(m,x,p,o*(.9+r()*.1),.014,.13,An(r,c),.03+c[2]*.07)}return a.done()}function Kd(i,t,e){let n=Le(i),s=new me,r=new xt("#4d7030"),a=t?["#7f9c4a","#bccb7e"]:["#83ad4c","#c0da84"],o=["#59483a","#8f7458"];for(let h=0;h<(e?5:9);h++){let c=n()*mt;Gn(s,c,.55+n()*.38,.22+n()*.22,e?.02:.0115,Math.cos(c)*.02,Math.sin(c)*.02,.05+n()*.18,r,An(n,a),e?2:4)}if(t)for(let h=0;h<(e?4:7);h++){let c=n()*mt,l=.8+n()*.16;Gn(s,c,l,.08,e?.006:.003,0,0,0,r,An(n,a),2),Qd(s,n,c,l,Math.cos(c)*.02,Math.sin(c)*.02,.35+n()*.35,o,e?9:24,e)}return s.done()}function jd(i,t,e){let n=Le(i),s=new me,r=new xt("#8c7a58");for(let a=0;a<(e?7:17);a++){let o=n()*mt,h=Math.sqrt(n())*.042;Gn(s,o,.075+n()*.05,.012+n()*.02,(e?.008:.0034)*(.8+n()*.5),Math.cos(o)*h,Math.sin(o)*h,0,r,$("#c9b27c","#e8d8a8",n()),e?1:2)}for(let a=0;a<(e?2:6);a++){let o=n()*mt;Gn(s,o,.1+n()*.1,.05+n()*.06,e?.006:.0036,0,0,.1,r,t?$("#86a84a","#b0c464",n()):$("#b39c66","#cdb984",n()),e?1:3)}return s.done()}function a_(i,t,e,n){let s=new me,r=[[-.6,-.05],[-.27,Ns],[.22,Ns],[.46,-.02]].map(([h,c])=>yr(t,h).map(([l,u])=>N(l,c+n,-u))),a=Vn(t)>0;for(let h=0;h<3;h++)t.forEach((c,l)=>{let u=(l+1)%t.length,f=[r[h][l],r[h][u],r[h+1][u],r[h+1][l]],d=f[1].clone().sub(f[0]).cross(f[3].clone().sub(f[0])).normalize(),m=s.p.length/3;d.y<0&&d.negate(),f.forEach(x=>s.vertex(x,d,x.x*.45,x.z*.45+x.y*.45,Yi)),a?s.i.push(m,m+1,m+2,m,m+2,m+3):s.i.push(m,m+2,m+1,m,m+3,m+2)});let o=new de(s.done(),e);o.castShadow=o.receiveShadow=!0,i.add(o)}function o_(i,t,e){let n=on(64,12),s=t.ear?$(t.leaf[1],t.ear[1],.45):$(t.leaf[0],t.leaf[1],.7),r=Tn("canopy",256,256,()=>(h,c)=>{let l=.74+n(h*64,c*64)*.3+n(h*32+5,c*32)*.14+(n(h*8,c*8)-.5)*.1;return[l,l,l*.96]}),a=ei(new De({map:r,color:s}),{glow:.3}),o=a.onBeforeCompile;return a.onBeforeCompile=h=>{o(h),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`float away=length(vViewPosition);if(away<${e.toFixed(1)}+fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*9.)discard;
#include <map_fragment>`)},a.customProgramCacheKey=()=>"canopy"+e,a}function ka(i,t,{stage:e,state:n={},month:s,kit:r,light:a,focus:o}){let h=s_[e],c=hn(t),l=[],u=Le(41+Math.round(c.L*10)),f=yr(t,.4),d=e===5,m=o?0:-.006,x=!n.dry&&(d?!!n.flooded:h.water&&!n.drained||!!n.wet),p=d&&n.tilled&&!x,g=n.dry||n.drained&&!d,_=on(32,37),y="#"+(p?new xt("#b59c80"):n.dry?$(h.bed,"#e6d9bf",.65):n.wet?$(h.bed,"#6b5946",.5):g?$(h.bed,"#c9b99c",.5):new xt(h.bed)).getHexString(),M=g&&!p?new De({map:Zd(),color:y}):r.soil(0,y);if(i.add(yn(f,m,M,g?.55:p?.7:.4)),a_(i,t,r.soil(d||n.dry?.35:.8,d?"#c2b795":"#a9ad86"),m),x)i.add(Fa(f,.045+m,Oa(r,a,d?"#a58c6c":h.bed,d?1:[1,.62,.5][e]||1)));else if(n.wet){let z=Oa(r,a,"#7d6a52",1);for(let V=0;V<c.L*c.W*.05;V++){let U=(u()-.5)*c.L,O=(u()-.5)*c.W,G=.5+u()*u()*2.6,[D,k]=c.at(U,O),q=u()*9;!je(t,D,k)||En(t,D,k)<G*1.3+.5||i.add(Fa(Array.from({length:26},(X,H)=>{let K=H/26*mt,ot=G*(1+.22*Math.sin(K*2+q)+.13*Math.sin(K*3+q*2)+.07*Math.sin(K*7+q)),[et,lt]=[Math.cos(K)*ot*1.5,Math.sin(K)*ot*.8];return[D+c.u[0]*et+c.v[0]*lt,k+c.u[1]*et+c.v[1]*lt]}),.012+m+V*1e-5,z))}}let b=.62,v=z=>l.push(new hs(i,t,c,{margin:b,...z})),S=new xt,w=(z,V,U,O,G,D=0)=>{let k=.86+ne(z,V,7)*.22+(_(O*.13+50,G*.13+50)-.5)*.16;S.setRGB(k*(1+D*.1),k,k*(1-D*.06)),U.c=S};if(d){if(!x)if(p)vr(v,{map:M.map,color:y,litter:r.grass,lift:m});else{let z=s===10||s===11;v({dp:za,dq:Ba,put:(U,O,G,D,k)=>{if(ne(U,O,4)<.03)return!1;G.s=.9+ne(U,O,5)*.25,G.t=.8+ne(U,O,6)*.4,w(U,O,G,D,k)},y:m,tiers:[{shapes:[1,2,3,4].map(U=>jd(U*11,z,0)),material:r.grass,from:0,to:7},{shapes:[1,2,3].map(U=>jd(U*13,z,1)),material:r.grass,from:7,to:26}]}),v({dp:.5,dq:.5,jitter:1,seed:31,put:(U,O,G,D,k)=>{if(ne(U,O,4)>(n.reaped||s===10||s===11?.92:.55))return!1;w(U,O,G,D,k),!n.reaped&&s!==10&&s!==11&&S.multiplyScalar(.84)},y:m,tiers:[{shapes:[1,2,3].map(U=>Mr(U*5,!1)),material:r.grass,from:0,to:9},{shapes:[1,2].map(U=>Mr(U*7,!0)),material:r.grass,from:9,to:32}]})}}else{let z=(k,q,X,H,K)=>{n.sick&&ne(k,q,9)<Rt(.42,.62,_(H*.3+20,K*.3+20))?S.multiply(e>2?new xt(.78,.58,.48):new xt(1.4,.88,.58)):n.dry&&S.multiply(new xt(1.22,1.02,.72))},V=(k,q,X,H,K)=>{X.s=.92+ne(k,q,5)*.18,X.t=.88+ne(k,q,6)*.2,w(k,q,X,H,K,ne(k,q,8)-.5),z(k,q,X,H,K)},U=h.tall<.3,O=U?5:3.2,G=U?17:10,D=U?46:34;if(o!==void 0&&v({dp:za,dq:Ba,put:V,y:m,tiers:[{shapes:[1,2,3,4].map(k=>Jd(k*17,h,0)),material:r.grass,from:.36,to:O},{shapes:[1,2,3].map(k=>Jd(k*29,h,1)),material:r.grass,from:O,to:G}]}),v({dp:za*3,dq:Ba*2,jitter:U?.02:.4,seed:11,put:V,y:m,tiers:[{shapes:[1,2,3].map(k=>$d(k*31,h,za*3.4,Ba*2.3,U?18:15)),material:r.grass,from:G,to:D,square:U}]}),!U){v({dp:1.5,dq:1.2,jitter:.9,seed:21,put:V,y:m,tiers:[{shapes:[1,2,3].map(q=>$d(q*37,{...h,tall:h.tall*1.02},1.7,1.4,22)),material:r.grass,from:D,to:1/0}]});let k=yn(yr(t,.75),h.tall*(h.ear?.8:.72)+m,o_(r,h,D*.62),.35);k.receiveShadow=!1,i.add(k)}}if(n.weedy)if(d){let z=(V,U,O,G,D)=>{let k=Rt(.25,.65,_(G*.33+10,D*.33+10));if(ne(V,U,4)>.35+k*.65)return!1;O.s=.16+ne(V,U,5)*.12,O.t=(.1+k*.16)*(.7+ne(V,U,6)*.6),S.copy($("#6f9440","#a8b868",ne(V,U,7))),O.c=S};v({dp:.17,dq:.17,jitter:1,seed:61,put:z,y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:8}]}),v({dp:.42,dq:.42,jitter:1,seed:71,put:(V,U,O,G,D)=>{if(z(V,U,O,G,D)===!1)return!1;O.s*=2.1},y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:8,to:40}]})}else{let z=e>1,V=[.36,.86,1.34,1.3,1.22][e],U=(k,q)=>Rt(.32,.62,_(k*.28+10,q*.28+10)),O=(k,q,X,H,K)=>{if(ne(k,q,4)>.38+U(H,K)*.55)return!1;X.s=V*(.85+ne(k,q,5)*.3),X.t=V*(.86+ne(k,q,6)*.26),w(k,q,X,H,K)},G=[1,2,3].map(k=>Kd(k*19,z,0)),D=[1,2].map(k=>Kd(k*23,z,1));v({dp:e?.54:.44,dq:e?.5:.42,jitter:1,seed:61,put:O,y:m,tiers:[{shapes:G,material:r.grass,from:.8,to:7},{shapes:D,material:r.grass,from:7,to:20}]}),v({dp:1.05,dq:1.05,jitter:1,seed:65,put:O,y:m,tiers:[{shapes:D,material:r.grass,from:20,to:90}]}),e<2&&v({dp:.15,dq:.15,jitter:1,seed:81,put:(k,q,X,H,K)=>{let ot=U(H+30,K);if(ne(k,q,4)>.25+ot*.7)return!1;X.s=.1+ne(k,q,5)*.09,X.t=.1+ne(k,q,6)*.1,S.copy($("#5f8a3c","#93b45a",ne(k,q,7))),X.c=S},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:7.5}]}),e<2&&v({dp:.4,dq:.4,jitter:1,seed:91,put:(k,q,X,H,K)=>{let ot=U(H+30,K);if(ne(k,q,4)>.25+ot*.7)return!1;X.s=.34,X.t=.16,S.copy($("#5f8a3c","#93b45a",ne(k,q,7))),X.c=S},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:7.5,to:30}]})}let[E,T,I]=h.bank,P=new Ve(i,r.tuft,r.grass,{to:8}),R=new Ve(i,r.tuft,r.grass,{from:8,to:o?60:1/0}),A=n.weedy?2.1:1,B=(z,V)=>t.forEach(([U,O],G)=>{let[D,k]=t[(G+1)%t.length],q=Math.hypot(D-U,k-O),X=Vn(t)>0?1:-1;for(let H=0;H<q*z;H++){let K=u(),ot=(u()-.5)*1.02-.03,et=pt(U,D,K)-(k-O)/q*ot*X,lt=pt(O,k,K)+(D-U)/q*ot*X,gt=Rt(.28,.1,Math.abs(ot)),ht=ot<-.27?pt(-.05,Ns,(ot+.6)/.33):ot>.22?pt(Ns,-.02,(ot-.22)/.24):Ns;V(et,-lt,oe(ht,-.05,Ns)+m,gt)}});if(o&&B(46,(z,V,U,O)=>{let G=I*(.6+u()*.8)*(1-O*.55);P.add(be(z,U-.012,V,0,u()*mt,0,I*(.7+u()*.6),G*pt(A,1,O)),$(E,T,u()))}),B(o?11:5,(z,V,U,O)=>R.add(be(z,U-.012,V,0,u()*mt,0,I*2*(.7+u()*.6),I*(.7+u()*.7)*(1-O*.5)*pt(A,1,O)),$(E,T,u()))),l.push(P,R),n.weedy&&o){let z=new Ve(i,r.weed,r.grass,{to:9}),V=new Ve(i,r.weedFar,r.grass,{from:9}),U=d?.4:.62;B(4,(O,G,D,k)=>{if(k>.3)return;let q=be(O,D-.02,G,0,u()*mt,0,U*(.5+u()*.3),U*(.6+u()*.6)),X=d?$("#8d9a56","#c4b27c",u()):$("#5f9440","#a5c468",u());z.add(q,X),V.add(q,X)}),l.push(z,V)}return l.forEach(z=>z.ready()),{group:l}}var c_=(i,t)=>cl(i,t,{edge:Ns,low:-.03});var tp=({block:i,disc:t,can:e,wheel:n,crate:s,pane:r,core:a})=>{let o=(h,c,l,u,f,d,m=4)=>h.tube([c(...l),c(...u)],[f,f],d,m);return{sink(h,c,l){let u=F("#a9a294"),f=F("#c0b9aa"),d=F("#8b8578"),m=(b,v,S)=>[[-b,-v],[b,-v],[b,v],[-b,v]].map(([w,E])=>l(w,E,S)),x=m(.5,.25,.46),p=m(.6,.33,.74),g=m(.53,.26,.74),_=m(.42,.19,.56);for(let b=0;b<4;b++){let v=(b+1)%4;c.face([x[b],x[v],p[v],p[b]],u),c.face([p[b],p[v],g[v],g[b]],f),c.face([g[b],g[v],_[v],_[b]],d)}c.face(_,F("#6f6a60"));for(let b of[-.42,.1,.42])i(c,l,b-.05,b+.05,-.24,.24,0,.47,u);let y=-.76,M=-.22;i(c,l,y-.05,y+.05,M-.05,M+.05,0,1.12,F("#cfcabd")),c.tube([l(y,M+.05,1),l(y,M+.16,1.02),l(y+.02,M+.36,.98),l(y+.02,M+.38,.88)],[.018,.018,.015,.02],F("#9da3a6"),6),c.tube([l(y-.05,M+.15,1.08),l(y+.05,M+.15,1.08)],[.014,.014],F("#3f6fa3"),5)},bucket(h,c,l,{color:u="#d9a531",size:f=1}){let d=f,m=F(u);c.tube([l(0,0,0),l(0,0,.27*d)],[.115*d,.155*d],m,14),t(c,l,0,0,.22*d,.142*d,$(u,"#26241f",.62),14),c.tube([l(0,0,.255*d),l(0,0,.28*d)],[.163*d,.163*d],$(u,"#ffffff",.12),14),c.tube(Array.from({length:7},(x,p)=>{let g=p/6*Math.PI;return l(Math.cos(g)*.16*d,.1*d*Math.sin(g)+.02,(.26-.13*Math.sin(g))*d)}),()=>.007,F("#3a3b3d"),3)},reeds(h,c,l,{high:u=2.1,n:f=2},d){for(let m=0;m<f;m++){let x=(m-(f-1)/2)*.24,p=16,g=(_,y,M)=>l(x+Math.cos(_)*M-y*.05*m,.42*(1-y)+Math.sin(_)*M,.02+y*u*(1-.03*m));for(let _=0;_<p;_++){let y=_/p*mt,M=.1+d()*.015;c.tube([g(y,0,M),g(y+.2,1,M*.92)],[.016,.013],$("#7f735b","#b3a382",d()),4)}c.tube([g(0,.985,0),g(0,1,0)],[.09,.09],F("#6f5c3b"),8);for(let _ of[.1,.28,.46,.64,.82,.94])c.tube(Array.from({length:9},(y,M)=>g(M/8*mt,_,.122)),()=>.008,F("#2c2822"),3)}},pump(h,c,l){let u=F("#d9dbd6"),f=F("#8f979a"),d=F("#a7a399");for(let[m,x]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14],[0,0]])i(c,l,m-.19,m+.19,x-.1,x+.1,0,.13,d);c.tube([l(0,0,.13),l(0,0,.17),l(0,0,.36)],[.23,.23,.21],f,16),c.tube([l(0,0,.36),l(0,0,.72),l(0,0,.77)],[.2,.2,.16],u,16),t(c,l,0,0,.77,.16,u,16),i(c,l,-.09,-.01,.19,.225,.46,.56,F("#2c2e30")),c.tube([l(.02,.2,.45),l(.2,.28,.46),l(.3,.28,.42),l(.31,.28,0)],[.035,.045,.05,.05],F("#cfc6b2"),7)},brooms(h,c,l,u,f){let d=F("#4a4d50");for(let m of[-1,1])for(let x of[-.12,.12])c.tube([l(-.3*m,x,0),l(.26*m,x,.62)],[.012,.012],d,4);i(c,l,-.32,.32,-.16,.16,.62,.65,F("#5d6062"));for(let m=0;m<7;m++){let x=-.22+m*.075,p=.7+f()*.18;c.tube([l(x,.05,.04),l(x+.05,-.06,p),l(x+.06,-.07,p+.05)],[.008,.034,.012],$(["#2f3338","#8a8f92","#3c4a66","#6d5b4a"][m%4],"#d8dada",f()*.35),6)}c.tube([l(.44,.12,.32),l(.52,-.1,1.12)],[.012,.012],F("#6fb0b8"),5),c.tube([l(.43,.14,0),l(.44,.12,.34)],[.12,.03],F("#c29a55"),8),c.face([l(.6,.2,.02),l(.92,.2,.02),l(.86,-.02,.34),l(.66,-.02,.34)],F("#a9aeb0")),o(c,l,[.76,-.02,.3],[.78,-.12,.92],.01,F("#9da2a4"))},foam(h,c,l){let u=F("#e9ecec"),f=F("#cfd5d6"),d=(m,x,p,g,_)=>{let y=(M,b,v)=>l(m+M,b*Math.cos(_)+v*Math.sin(_),v*Math.cos(_)-b*Math.sin(_));i(c,y,-x/2,x/2,0,g,.02,p,u),i(c,y,-x/2+.04,x/2-.04,g,g+.004,.06,p-.04,f)};d(-.18,.34,.66,.2,-.35),d(.24,.36,.62,.05,-.62)},stairs(h,c,l,{long:u=2.2,high:f=3,wide:d=.8}){let m=F("#5f564d"),x=F("#7b7064"),p=d/2,g=Math.round(f/.27),_=(y,M,b=0)=>l(M,-u/2+u*y,f*y+b);for(let y of[-p,p])c.face([_(0,y,-.02),_(1,y,-.02),_(1,y,.2),_(0,y,.2)],m),c.face([_(0,y+.03,-.02),_(1,y+.03,-.02),_(1,y+.03,.2),_(0,y+.03,.2)],m),c.face([_(0,y,.2),_(0,y+.03,.2),_(1,y+.03,.2),_(1,y,.2)],x);for(let y=1;y<g;y++){let M=y/g,b=-u/2+u*M;i(c,l,-p,p,b-.11,b+.13,f*M-.015,f*M+.02,x)}for(let y of[-p]){for(let M=0;M<=5;M++){let b=.04+M*.17;c.tube([_(b,y,.15),_(b,y,.9)],[.014,.014],m,5)}c.tube([_(.02,y,.9),_(.92,y,.9)],[.024,.024],m,6),c.tube([_(.02,y,.52),_(.92,y,.52)],[.03,.03],F("#8b7355"),4)}c.tube([_(0,-p,.25),_(.02,-p,.72),_(.05,-p,.95)],[.045,.055,.045],F("#d8d6cd"),8),i(c,l,-p-.75,p,u/2-.02,u/2+.75,f-.05,f,m),i(c,l,-p-.1,-p+.02,u/2-.1,u/2+.02,0,f,m),c.tube([l(-p-.7,u/2+.3,f-.05),l(-p-.04,u/2,f-.95)],[.045,.045],m,4)},matbox(h,c,l,{n:u=5,color:f="#5c8f70"},d){for(let _ of[-.27,.27])for(let y=0;y<u;y++){let M=(d()-.5)*.03;s(c,(b,v,S)=>l(_+b*.98+M,v*1.25,S+y*.3),$(f,"#2f5f45",y%2*.25))}let m=u*.3+.03,x=_=>$("#93886b","#b3a685",_),p=9,g=(_,y)=>{let M=_/p*2-1,b=M*.8,v=Math.max(0,Math.abs(b)-.56);return l(Math.sign(b)*Math.min(Math.abs(b),.56+v*.3),y,m+.018*Math.cos(M*6)-v*1.5)};for(let _=0;_<p;_++){c.face([g(_,-.3),g(_+1,-.3),g(_+1,.34),g(_,.34)],x(.5+.4*Math.sin(_*1.9)));for(let y of[-.3,.34])c.tube([g(_,y),g(_+1,y)],[.014,.014],F("#7d8a52"),4)}},planks(h,c,l,{n:u=4,high:f=1.15},d){for(let m=0;m<u;m++){let x=m*.07,p=f*(1-.05*m)+d()*.05,g=(m-1.5)*.09,_=.26+.03*(m%2),y=(v,S,w)=>l(g+v,.34-x*.9-S*.22+w,.01+S*.975),M=$("#a8967c","#c0ae94",d()),b=[[-_,0],[_,0],[_,p],[-_,p]];c.face(b.map(([v,S])=>y(v,S,.03)),M),c.face(b.map(([v,S])=>y(v,S,0)),M),b.forEach(([v,S],w)=>{let[E,T]=b[(w+1)%4];c.face([y(v,S,0),y(E,T,0),y(E,T,.03),y(v,S,.03)],F("#8f7e67"))});for(let v of[.22,p-.22])i(c,(S,w,E)=>y(S,E,w),-_-.012,-_+.05,.028,.042,v,v+.09,F("#4f5254"))}},chair(h,c,l){let u=F("#2b2d30"),f=F("#85888a");for(let m=0;m<5;m++){let x=m/5*mt;c.tube([l(0,0,.12),l(Math.cos(x)*.28,Math.sin(x)*.28,.06)],[.026,.018],f,5),e(c,l,Math.cos(x)*.28,Math.sin(x)*.28,0,.055,.026,u)}c.tube([l(0,0,.1),l(0,0,.42)],[.028,.028],f,6),i(c,l,-.24,.24,-.22,.24,.42,.51,u);let d=[[-.24,.55,.19],[-.27,.8,.22],[-.3,1.05,.21],[-.31,1.26,.15]];for(let m=0;m<3;m++){let[x,p,g]=d[m],[_,y,M]=d[m+1];for(let b of[0,-.05])c.face([l(-g,x+b,p),l(g,x+b,p),l(M,_+b,y),l(-M,_+b,y)],u)}c.tube([l(0,-.1,.42),l(0,-.3,.5),l(0,-.31,.72)],[.025,.025,.025],u,5);for(let m of[-.27,.27])c.tube([l(m*.9,-.05,.48),l(m,-.08,.68),l(m,.14,.7)],[.016,.016,.024],u,5)},cupboard(h,c,l,{wide:u=1.7,high:f=1.45},d){let m=u/2,x=.38,p=F("#7f705e"),g=F("#4a3d34"),_=F("#6f6152");i(c,l,-m,m,-x,x,.05,f,p);for(let M of[-1,1])for(let b=1;b<6;b++)i(c,l,M*m-.006,M*m+.006,-x,x,b*f/6,b*f/6+.012,g);for(let[M,b]of[[.08,f*.44],[f*.48,f-.03]]){i(c,l,-m+.01,m-.01,x,x+.012,M,b,_);for(let v of[-m+.03,-.01,m-.05])i(c,l,v-.02,v+.04,x+.01,x+.04,M,b,g);for(let v of[M,b-.05])i(c,l,-m,m,x+.01,x+.045,v,v+.055,g)}i(c,l,-m-.03,m+.03,-x-.02,x+.05,f,f+.04,g);let y=-m+.28;for(let[M,b,v,S]of[[0,.24,.2,"#a5825a"],[1,.28,.3,"#b08a5d"],[2,.2,.16,"#c7b089"]])i(c,l,y-b,y+b,-.24,.22,f+.04,f+.04+v,F(S)),y+=b*2+.05;for(let M=0;M<8;M++)for(let[b,v]of[[.1,.06],[.1,.24]])o(c,l,[-m+.1+M*.1,b+.15,f+.02+v],[-m+.1+M*.1,b-.25,f+.02+v],.005,F("#7f8686"),3)},cooktable(h,c,l,{long:u=1.4}){let f=u/2,d=F("#6a5c4e"),m=F("#6d5a4d"),x=F("#b5babb");i(c,l,-.42,.42,-f,f,.7,.735,d);for(let p of[-.36,.36]){i(c,l,p-.03,p+.03,-f+.02,f-.02,.6,.7,m);for(let g of[-f+.08,f-.08])i(c,l,p-.045,p+.045,g-.045,g+.045,0,.7,m)}i(c,l,-.36,.36,-f+.1,f-.1,.18,.21,d),i(c,l,-.24,.24,-.02,.34,.735,.8,F("#3a3b3c"));for(let[p,g,_,y]of[[0,.16,.8,.2],[-.1,-.26,.735,.17],[.22,-.36,.735,.13]])c.tube([l(p,g,_),l(p,g,_+.03),l(p,g,_+.13)],[y*.6,y*.85,y],x,14),t(c,l,p,g,_+.1,y*.93,F("#5c5a55"),14);c.tube([l(.28,.52,.735),l(.28,.52,.88),l(.28,.52,.94)],[.065,.07,.03],F("#c9bfac"),8),i(c,l,-.38,-.02,-f+.03,-f+.3,.735,.9,F("#dfe2e0")),i(c,l,-.4,0,-f+.01,-f+.32,.9,.93,F("#eceeec")),i(c,l,.1,.34,-f+.05,-f+.28,.735,.86,F("#a9cdb4"))},clock(h,c,l,{high:u=1.75}){let f=F("#4a372c"),d=u;i(c,l,-.13,.13,0,.1,d,d+.5,f),i(c,l,-.16,.16,0,.12,d+.48,d+.53,f),c.face(Array.from({length:16},(m,x)=>l(Math.cos(x/16*mt)*.095,.104,d+.35+Math.sin(x/16*mt)*.095)),F("#d9cfae"));for(let m of[1.2,3.5])o(c,l,[0,.108,d+.35],[Math.cos(m)*.065,.108,d+.35+Math.sin(m)*.065],.005,F("#22201c"),3);i(c,l,-.07,.07,.1,.104,d+.06,d+.21,F("#6d5b46")),c.face(Array.from({length:10},(m,x)=>l(Math.cos(x/10*mt)*.032,.108,d+.12+Math.sin(x/10*mt)*.032)),F("#c2a558"))},hangbar(h,c,l,{high:u=1.75}){let f=F("#2d3033");for(let d of[-.34,.34])c.tube([l(d,-.35,.02),l(d,.35,.02)],[.022,.022],f,5),c.tube([l(d,0,.02),l(d,0,u)],[.024,.024],f,6),c.tube([l(d,0,u),l(d*1.25,.12,u+.02),l(d*1.45,.3,u-.05)],[.02,.02,.02],f,5);for(let d of[.05,u*.55,u])c.tube([l(-.34,0,d),l(.34,0,d)],[.02,.02],f,5)},plywood(h,c,l,{long:u=2.7,high:f=3}){let d=Math.max(1,Math.round(u/.91)),m=u/d,x=f*.36;for(let p=0;p<d;p++){let g=-u/2+p*m;c.face([l(g,0,x),l(g+m-.008,0,x),l(g+m-.008,0,f),l(g,0,f)],$("#a8927a","#b8a288",p*.37%1)),c.face([l(g,.006,.02),l(g+m-.008,.006,.02),l(g+m-.008,.006,x-.01),l(g,.006,x-.01)],$("#957d66","#a38b72",p*.61%1))}for(let p=0;p<d*5;p++){let g=-u/2+.12+p*.47%(u-.24),_=x+.15+p*.71%(f-x-.3);c.face(Array.from({length:6},(y,M)=>l(g+Math.cos(M/6*mt)*.022,.004,_+Math.sin(M/6*mt)*.028)),F("#7a6350"))}i(c,l,-u/2-.05,-u/2+.05,-.02,.07,0,f,F("#85694a")),i(c,l,.3,.4,.004,.012,.95,1.1,F("#4f4a42"))},stonewall(h,c,l,{long:u=4.6,high:f=2.5,wide:d=1.8},m){let x=u/2,p=d/2,g=u*.06,_=5,y=f*.56,M=[g-p,g+p],b=F("#5f4d3f");for(let v=0;v<_;v++)for(let S=-x-v%2*.38;S<x;S+=.76){let w=Math.max(S,-x),E=Math.min(S+.75,x);for(let[T,I]of[[w,Math.min(E,M[0])],[Math.max(w,M[1]),E]])I-T>.03&&c.face([l(T,0,v*y/_+.006),l(I,0,v*y/_+.006),l(I,.02*m(),(v+1)*y/_),l(T,.02*m(),(v+1)*y/_)],$("#77705f","#a89f86",m()))}for(let[v,S]of[[-x,M[0]],[M[1],x]])c.face([l(v,.01,y),l(S,.01,y),l(S,.01,f),l(v,.01,f)],F("#9b8a70"));c.face([l(M[0],.01,2.02),l(M[1],.01,2.02),l(M[1],.01,f),l(M[0],.01,f)],F("#9b8a70"));for(let v=0;v<Math.round(d/.15);v++){let S=Math.round(d/.15),w=pt(...M,v/S),E=pt(...M,(v+1)/S);c.face([l(w+.004,.06,.05),l(E-.004,.06,.05),l(E-.004,.06,1.98),l(w+.004,.06,1.98)],$("#5c4a3d","#7b6552",m()))}for(let v of M)i(c,l,v-.05,v+.05,0,.09,0,2.08,b);i(c,l,-x,x,0,.1,2,2.12,b);for(let v=-x;v<=x+.01;v+=u/3)i(c,l,v-.05,v+.05,0,.05,2.1,f,b)},tiller(h,c,l,{long:u=1.7,color:f="#9a4a45"},d){let m=F(f),x=F("#3a3b3d"),p=F("#b9b4a8"),g=u/2;i(c,l,-g,g,-.1,.05,.62,.76,m);for(let _=0;_<7;_++){let y=.2+_*.36,M=y+.36,b=(v,S)=>l(v,-.02+Math.cos(S)*.42,.36+Math.sin(S)*.36);c.face([b(-g+.08,y),b(g-.08,y),b(g-.08,M),b(-g+.08,M)],_>4?$(f,"#3a2624",.4):m)}for(let _ of[-g+.06,g-.06])c.face(Array.from({length:14},(y,M)=>l(_,-.02+Math.cos(M/14*mt)*.4,.36+Math.sin(M/14*mt)*.34)),m);c.tube([l(-g+.1,0,.3),l(g-.1,0,.3)],[.035,.035],x,6);for(let _=0;_<16;_++){let y=-g+.16+_*(u-.32)/15,M=_*2.1;c.tube([l(y,0,.3),l(y+.02,Math.cos(M)*.2,.3+Math.sin(M)*.2),l(y+.08,Math.cos(M+.3)*.25,.3+Math.sin(M+.3)*.25)],[.012,.014,.008],p,3)}for(let _ of[-.32,.32])c.tube([l(_,.05,.72),l(_*.5,.36,1.12)],[.04,.03],m,4);c.tube([l(-.16,.36,1.12),l(.16,.36,1.12)],[.04,.04],m,5),i(c,l,-.14,.14,-.05,.22,.72,.95,x),c.tube([l(0,0,.95),l(.02,-.12,1.3)],[.018,.018],p,5),t(c,(_,y,M)=>l(_+.02,-.12+y*.6,1.3+y*.5+M),0,0,0,.13,x,12),i(c,l,g-.1,g+.02,-.16,.1,.5,.92,x)},spreader(h,c,l){let u=x=>$("#b9b4a4","#dcd8ca",x),f=F("#a83a34"),d=F("#33353a");for(let x of[-.42,.42])c.tube([l(x,-.62,.17),l(x,.62,.17)],[.035,.035],d,4);for(let x of[-.55,.55])c.tube([l(-.42,x,.17),l(.42,x,.17)],[.035,.035],d,4);for(let x of[-.42,.42])for(let p of[-.55,.55])n(c,l,x,p,.065,.022,d,F("#8d9092"));c.tube([l(0,0,.17),l(0,0,.78)],[.09,.12],d,8),i(c,l,-.3,.3,-.3,.3,.62,.74,f),c.tube([l(0,0,.76),l(0,0,.8)],[.66,.66],F("#8a7f6c"),20);let m=12;for(let x=0;x<m;x++){let p=x/m*mt,g=(x+1)/m*mt,_=(p+g)/2,y=(M,b,v)=>l(Math.cos(M)*b,Math.sin(M)*b,v);c.face([y(p,.66,.8),y(g,.66,.8),y(g,.34,1.14),y(p,.34,1.14)],u(x%2)),c.face([y(p+.04,.34,1.12),y(g-.04,.34,1.12),y(g-.02,.46,1.52),y(p+.02,.46,1.52)],u(x*.37%1)),c.face([y(_,.66,.82),y(_,.74,.86),y(_,.42,1.18),y(_,.34,1.14)],u(.3))}t(c,(x,p,g)=>l(x,p,g),0,0,1.3,.4,F("#5a4a40"),14)},seeder(h,c,l,u,f){let d=F("#cfd1cc"),m=F("#9ea3a4"),x=(M,b,v)=>l(M,b,v);for(let M of[-.24,.24]){i(c,x,M-.03,M+.03,-.85,.85,.52,.6,d);for(let b of[-.72,.72])i(c,x,M-.03,M+.03,b-.04,b+.04,.1,.55,d),n(c,x,M,b,.055,.02,F("#33363a"),m)}for(let M=0;M<9;M++)c.tube([x(-.24,-.8+M*.2,.585),x(.24,-.8+M*.2,.585)],[.018,.018],m,5);let p=10,g=[[0,.34,.27],[.3,.36,.29],[.58,.33,.27],[.8,.36,.3]],_=(M,b)=>{let[v,S,w]=g[M],E=b/p*mt,T=1+.07*Math.sin(b*2.7+M*1.9);return x(Math.sign(Math.cos(E))*Math.pow(Math.abs(Math.cos(E)),.6)*S*T,-.28+Math.sign(Math.sin(E))*Math.pow(Math.abs(Math.sin(E)),.6)*w*T,.5+v)};for(let M=0;M<3;M++)for(let b=0;b<p;b++)c.face([_(M,b),_(M,b+1),_(M+1,b+1),_(M+1,b)],$("#b4b0a6","#dcdad2",f()));let y=(M,b)=>x((M-.5)*1.05,-.28+(b-.5)*.74,1.31+.03*Math.sin(M*7)*Math.cos(b*5)-Math.pow(Math.max(0,Math.abs(M-.5)*2-.62),2)*.7);for(let M=0;M<6;M++)for(let b=0;b<4;b++)c.face([y(M/6,b/4),y((M+1)/6,b/4),y((M+1)/6,(b+1)/4),y(M/6,(b+1)/4)],$("#46689a","#5a7fb2",(M*3+b)%4/4));c.tube([x(.24,.35,.6),x(.24,.55,.98)],[.03,.03],d,4),i(c,x,-.1,.26,.42,.66,.94,1.06,d)},poles(h,c,l,{high:u=2.6,n:f=30,color:d="#4f8f63",wide:m=1},x){for(let p=0;p<f;p++){let g=(x()-.5)*1.9*m,_=.5+x()*.45,y=(x()-.5)*.3,M=u*(.9+x()*.16),b=$(d,"#c5cbc6",x()*.35);c.tube([l(Math.sin(g)*_,Math.cos(g)*_,0),l(Math.sin(g)*.16+y*.5,.12+Math.cos(g)*.1,M)],[.013,.012],b,4)}},yatsude(h,c,l,{high:u=1.1,wide:f=.7},d){for(let m=0;m<5;m++){let x=m*1.3;c.tube([l(0,0,0),l(Math.cos(x)*f*.35,Math.sin(x)*f*.35,u*(.45+.1*(m%3)))],[.022,.014],F("#7a7258"),4)}for(let m=0;m<30;m++){let x=m*2.4,p=.25+.75*Math.sqrt((m+.5)/30),g=Math.cos(x)*f*p,_=Math.sin(x)*f*p,y=u*(.98-.66*p*p)+(d()-.5)*.12,M=.17+d()*.08,b=$("#3b5a3a","#6d9155",d()),v=.35+p*.5,S=(w,E,T)=>{let I=x+w;return l(g+Math.cos(I)*E*(w*w>4?1:Math.cos(v*.6)),_+Math.sin(I)*E,y+T-Math.max(0,Math.cos(w))*E*Math.sin(v)*.7)};for(let w=-4;w<=4;w++){let E=w*.62;c.face([S(E,0,.012),S(E-.22,M*.62,.01),S(E,M,-.012),S(E+.22,M*.62,.01)],b.clone().multiplyScalar(.9+.12*(w&1)))}}if(h.month<2||h.month>10)for(let m=0;m<4;m++){let x=(m-1.5)*.14,p=m%2*.12,g=u*1.02;c.tube([l(x*.6,p*.6,g-.35),l(x,p,g+.12)],[.01,.007],F("#c9c79a"),4);for(let _=0;_<8;_++){let y=_*2.4,M=g-.1+_*.035,b=.09*(1-_/10),v=l(x+Math.cos(y)*b,p+Math.sin(y)*b,M);a(c,v.x,v.y,v.z,.026,.026,.026,F("#d9d8b6"),()=>.1)}}},oya(h,c,l,{long:u=4,n:f=2},d){let m=Math.round(u/.56);for(let x=0;x<f;x++)for(let p=0;p<m;p++){if(x&&d()<.25*x)continue;let g=-u/2+(p+.5+x%2*.3)*u/m,_=(d()-.5)*.08,y=.24+d()*.04,M=u/m*.47,b=.2,v=x*.205;i(c,l,_-y*.6,_+y*.6,g-M,g+M,v,v+b,$(x===f-1?"#5f6549":"#5b5a4d","#8b8670",d()))}},hem(h,c,l,{long:u=4,color:f="#dfe3e4"},d){let m=Math.max(4,Math.round(u/.28)),x=d()*9;c.tube(Array.from({length:m+1},(p,g)=>l(.07*Math.sin(g*1.7+x)+.05*Math.sin(g*.6),-u/2+u*g/m,.07+.035*Math.sin(g*2.3+x))),p=>.095+.03*Math.sin(p*m*1.9+x),F(f),6);for(let p=0;p<m/2;p++){let g=-u/2+u*d(),_=(d()-.5)*.3;c.face([l(_-.12,g-.14,.03),l(_+.14,g-.05,.05),l(_+.1,g+.16,.02),l(_-.15,g+.11,.08)],$(f,"#a9adac",d()*.6))}},twigs(h,c,l,{high:u=1.5,wide:f=.6,n:d=20,color:m="#75594f"},x){for(let p=0;p<d;p++){let g=p*2.4+x(),_=f*(.35+x()*.65),y=u*(.65+x()*.4),M=v=>l(Math.cos(g)*_*Math.pow(v,1.3)+.05*Math.sin(v*6+p),Math.sin(g)*_*Math.pow(v,1.3)+.05*Math.cos(v*5+p),y*v),b=$(m,"#a58a7a",x()*.6);c.tube([M(0),M(.35),M(.7),M(1)],[.009,.007,.005,.002],b,3);for(let v=0;v<5;v++){let S=.3+v*.14,w=M(S),E=g+(v%2?1:-1)*(.6+x()*.7),T=(.14+x()*.2)*u*.5;c.tube([w,N(w.x+Math.cos(E)*T*.5,w.y+T*.55,w.z+Math.sin(E)*T*.5),N(w.x+Math.cos(E)*T*.8,w.y+T*1.1,w.z+Math.sin(E)*T*.8)],[.004,.003,.001],b,3)}}},redleaf(h,c,l,{high:u=2.1,wide:f=1},d){let m=l(0,0,0);h.bare(c,m.x,m.z,u,d,{colour:"#6f6056",wide:f,depth:3,leaves:h.month>3&&h.month<11?["#4f6f3a","#8fae58"]:["#6d3c34","#a3604a"]})},persimmon(h,c,l,{high:u=5,wide:f=1.4},d){let m=l(0,0,0),x=h.month,p=x>3&&x<11,g=h.bare(c,m.x,m.z,u,d,{colour:"#57504a",wide:f,depth:4,leaves:p?["#4c7a34","#93b552"]:x===11?["#c0672a","#dba23c"]:null});if(x>8||x<3)for(let _ of g)d()<.62&&c.tube([N(_.x,_.y-.034,_.z),N(_.x,_.y-.014,_.z),N(_.x,_.y+.012,_.z),N(_.x,_.y+.022,_.z)],[.01,.034,.032,.008],F(x>8&&x<12?"#d8762b":"#6d4433"),5)},weeds(h,c,l,{high:u=.45},f){for(let d=0;d<13;d++){let m=l((f()-.5)*.62,(f()-.5)*.62,-.02);h.straw.add(be(m.x,m.y,m.z,(f()-.5)*.5,f()*mt,(f()-.5)*.5,u*(.55+f()*.5)),$("#5a6648","#8a8f68",f()))}for(let d=0;d<16;d++){let m=l((f()-.5)*.6,(f()-.5)*.6,.04+f()*u*.55);h.near.add(be(m.x,m.y,m.z,(f()-.5)*1.2,f()*mt,(f()-.5)*1.2,.07+f()*.05),$("#4f6d38","#8fa55c",f()))}},litter(h,c,l,{wide:u=1.2,n:f=36},d){for(let m=0;m<f;m++){let x=d()*mt,p=Math.sqrt(d())*u,g=l(Math.cos(x)*p,Math.sin(x)*p,.012+d()*.02);h.near.add(be(g.x,g.y,g.z,-1.57+(d()-.5)*.7,d()*mt,(d()-.5)*.7,.07+d()*.06),$("#6b4a35","#b08a5e",d()))}},post(h,c,l,{high:u=3,wide:f=.17}){let d=f/2,m=F("#7d6551");i(c,l,-d*1.7,d*1.7,-d*1.7,d*1.7,0,.07,F("#8f897c")),i(c,l,-d,d,-d,d,.05,u,m)},slab(h,c,l){for(let u of[-.13,.13])i(c,l,-.42,.42,u-.12,u+.12,.1,.17,F("#6c5f53"));for(let u of[-.3,.3])i(c,l,u-.08,u+.08,-.24,.24,0,.1,F("#7f7a70"))},traffic(h,c,l){let u=[[0,.15],[.16,.125],[.17,.122],[.34,.085],[.35,.082],[.52,.045],[.62,.025]];i(c,l,-.18,.18,-.18,.18,0,.035,F("#a4523f"));for(let f=0;f<6;f++)c.tube([l(0,0,u[f][0]+.03),l(0,0,u[f+1][0]+.03)],[u[f][1],u[f+1][1]],F(f%4>1?"#d8d4cc":"#b5533d"),12)},bowl(h,c,l,{color:u="#cfc9bb",wide:f=.34},d){let m=F(u);c.tube([l(0,0,0),l(0,0,.05),l(0,0,.19),l(0,0,.21)],[f*.55,f*.7,f,f*1.06],m,18),t(c,l,0,0,.17,f*.95,F("#5a4b3e"),16);for(let x=0;x<22;x++){let p=d()*mt,g=Math.sqrt(d())*f*.8,_=l(Math.cos(p)*g,Math.sin(p)*g,.16);h.straw.add(be(_.x,_.y,_.z,(d()-.5)*.8,d()*mt,(d()-.5)*.8,.16+d()*.14),$("#8a8a4c","#b39a66",d()))}}}};var Ha=on(32,91),Us=Math.PI/180,l_=()=>Tn("ribs",128,16,()=>i=>{let t=i*8%1,e=.8+.2*Rt(.08,.3,t)*Rt(1,.8,t);return[e,e,e]}),h_=()=>Tn("slats",16,128,()=>(i,t)=>{let e=t*11%1,n=.72+.28*Rt(0,.25,e)-.1*Rt(.6,1,e);return[n,n,n]}),u_=()=>Tn("tiles",128,128,()=>(i,t)=>{let e=t*12,n=e%1,s=(i*3+Math.floor(e)*.37%1)%1,r=.8+.16*Ha(i*24+Math.floor(e)*7,t*60)-.22*Rt(.8,1,n)-.1*Rt(.95,1,s);return[r,r,r]}),f_=()=>Tn("kawara",128,128,()=>(i,t)=>{let e=i*4%1,n=t*4%1,s=Math.pow(Math.abs(Math.cos(e*Math.PI)),.8),r=.5+.42*s-.26*Rt(.8,1,n)+.1*Rt(.25,.05,n)+(Ha(i*8,t*8)-.5)*.12;return[r*.98,r,r*1.03]});function sp(i){if(i.siding)return i;let t={vertexColors:!0,side:Re};return Object.assign(i,{siding:new De({...t,map:l_()}),slats:new De({...t,map:h_()}),tiles:new De({...t,map:u_()}),kawara:new zn({...t,map:f_(),shininess:34,specular:"#59616b"}),tarp:ei(new De(t),{glow:.28}),clear:new De({...t,transparent:!0,opacity:.26,depthWrite:!1}),haze:new De({...t,transparent:!0,opacity:.62,depthWrite:!1}),net:new De({...t,transparent:!0,opacity:.62,depthWrite:!1}),mud:new zn({color:"#665e57",specular:"#4c565c",shininess:60,transparent:!0,opacity:.82}),cable:new oi({color:"#3d454b"})})}var hl=class{constructor(){this.of=new Map}get(t){let e=this.of.get(t);return e||this.of.set(t,e=new me),e}put(t,e,n=0){for(let[s,r]of this.of){if(!r.i.length)continue;let a=new de(r.done(),e[s]),o=e[s].transparent;a.castShadow=!o||s==="haze"||e.wet&&s==="clear",a.receiveShadow=!0,o&&(a.renderOrder=4+n),t.add(a)}}};function ul(i,t,e=!0){e||([i,t]=[t,i]);let n=Math.hypot(t[0]-i[0],t[1]-i[1])||1,s=[(t[0]-i[0])/n,(t[1]-i[1])/n];return Object.assign((r,a,o=0)=>N(i[0]+s[0]*r+s[1]*o,a,-(i[1]+s[1]*r-s[0]*o)),{l:n,to:(Math.atan2(s[1],-s[0])/Us+360)%360})}var $e=(i,t,e,n,s,r,a,o,h=1)=>i.face([t(e,s,a),t(n,s,a),t(n,r,a),t(e,r,a)],o,h);function Ee(i,t,e,n,s,r,a,o,h){$e(i,t,e,n,s,r,o,h),i.face([t(e,s,a),t(e,s,o),t(e,r,o),t(e,r,a)],h),i.face([t(n,s,o),t(n,s,a),t(n,r,a),t(n,r,o)],h),i.face([t(e,r,o),t(n,r,o),t(n,r,a),t(e,r,a)],h),i.face([t(e,s,a),t(n,s,a),t(n,s,o),t(e,s,o)],h)}var Sr=(i,t)=>Math.abs(((i-t)%360+540)%360-180);function d_(i,t,e){let{high:n=3.1,rise:s=2.4,over:r=.9,wall:a="#e8e4d8",base:o="#8d7550",box:h="#7b7f80",sash:c="#8a7350",roof:l="#7a828c",tile:u=!0,floors:f=1,wood:d=u,story:m=2.75,clad:x=!1}=e,p=Vn(t)>0,g=i.get("plain"),_=i.get("slats"),y=F(a),M=F("#40372f"),b=F("#a5a198"),v=F("#2f3539"),S=F("#6a645b");t.forEach((I,P)=>{let R=ul(I,t[(P+1)%t.length],p),A=Math.max(1,Math.round(R.l/3.6)),B=R.l<1.4?[["w",1]]:Array.from({length:A},()=>d?[["b",1],["k",.9],["b",1]]:[["w",1],["k",1],["w",1]]).flat(),z=x?i.get("tiles"):g;for(let V=0;V<f;V++){let U=e.fronts?.find(lt=>lt.edge===P&&(lt.floor===void 0||lt.floor===V)),O=U?.parts?U.parts.split(" ").map(lt=>[lt[0],+lt.slice(1)]):B,G=F(U?.sash||c),D=F(U?.base||o),k=F(U?.box||h),q=O.some(lt=>lt[0]==="o"||lt[0]==="n"),X=R.l/O.reduce((lt,gt)=>lt+gt[1],0),H=V*m,K=V===f-1?n:H+m,ot=Math.min(H+2.62,K-.12),et=0;if(!V)if(!q)Ee(g,R,-.02,R.l+.02,0,U?.base?.12:.36,0,.05,b);else{let lt=0;for(let[gt,ht]of O)gt!=="o"&&gt!=="d"&&gt!=="n"&&Ee(g,R,lt*X,(lt+ht)*X,0,.36,0,.05,b),lt+=ht}$e(z,R,0,R.l,ot,K,0,y),d&&Ee(g,R,0,R.l,ot-.05,ot+.07,0,.05,M),O.forEach(([lt,gt],ht)=>{let j=et+gt*X,it=j-et,dt=H+.36;if(d&&(ht||it>.5)&&Ee(g,R,et-.06,et+.06,dt,K,0,.055,M),(lt==="w"||lt==="k"||lt==="t")&&($e(z,R,et,j,dt,ot,0,y),d&&e.low&&lt!=="t"&&$e(_,R,et,j,dt,H+.95,.012,F(o))),lt==="b"&&$e(U?.base?g:i.get("siding"),R,et,j,U?.base?H+.12:dt,ot,U?.base?.012:0,D),lt==="b"&&U?.base)for(let at=et+.45;at<j-.1;at+=.45)$e(g,R,at-.008,at+.008,H+.12,ot,.016,$(U.base,"#2b241d",.55));if(lt==="o"&&(p_(i,R,et,j,H,U,M),$e(g,R,et,j,ot-.02,K,.03,M)),lt==="t"&&Ee(_,R,et+.05,j-.05,dt,H+2.26,0,.13,k),lt==="s"||lt==="k"){let at=lt==="s"?H+.42:H+1,ct=H+(lt==="s"?2.12:2),Tt=et+(lt==="k"?it*.12:.05),Lt=j-(lt==="k"?it*.12:.05),Vt=Math.max(2,Math.round((Lt-Tt)/.92));$e(g,R,Tt,Lt,at,ct,.03,v);for(let Ct=0;Ct<Vt;Ct++){let Et=Tt+(Lt-Tt)*Ct/Vt,Bt=(Lt-Tt)/Vt;lt==="s"&&Ct%3!==1&&$e(g,R,Et+.04,Et+Bt*(Ct%3?.62:.96),at,ct,.035,S),Ee(g,R,Et-.022,Et+.022,at,ct,.03,.075,G)}for(let Ct of lt==="k"&&!d?[at,ct]:[at,pt(at,ct,.42),ct])Ee(g,R,Tt-.05,Lt+.05,Ct-(Ct===at?.07:.02),Ct+.03,.03,.085,G);if(Ee(g,R,Lt-.03,Lt+.03,at,ct,.03,.085,G),lt==="s"){$e(g,R,Tt,Lt,ct+.08,ot-.07,.03,v);for(let Ct=0;Ct<=Vt;Ct+=2)Ee(g,R,Tt+(Lt-Tt)*Math.min(Ct,Vt)/Vt-.03,Tt+(Lt-Tt)*Math.min(Ct,Vt)/Vt+.03,ct,ot,.03,.07,G)}}if(lt==="d"){$e(g,R,et,j,H+.1,ot,.01,F("#2e3134"));let at=F("#6b7074");for(let ct=et+.08;ct<j-.05;ct+=.115)Ee(g,R,ct,ct+.035,H+.12,H+2.05,.01,.05,at);for(let ct of[.12,1,2.05])Ee(g,R,et+.03,j-.03,H+ct,H+ct+.07,.01,.06,at);if(Ee(g,R,(et+j)/2-.05,(et+j)/2+.05,H+.12,H+2.1,.01,.065,at),!q){let ct=F(l);i.get(u?"kawara":"siding").face([R(et-.5,H+2.5,1.25),R(j+.5,H+2.5,1.25),R(j+.5,H+2.95,.02),R(et-.5,H+2.95,.02)],ct),Ee(g,R,et-.5,j+.5,H+2.4,H+2.49,.02,1.25,M)}}et=j})}});let w=i.get(u?"kawara":"siding"),E=F(l),T=F(u?"#5b626b":l).clone();for(let I of e.parts||[t]){let P=hn(I),R=P.L/2+r,A=P.W/2+r,B=(G,D,k)=>{let[q,X]=P.at(G,D);return N(q,k,-X)},z=n-.1,V=[[-R,-A],[R,-A],[R,A],[-R,A]];if(e.flat){g.face(V.map(([G,D])=>B(G,D,n+.25)),E),V.forEach(([G,D],k)=>{let[q,X]=V[(k+1)%4];g.face([B(G,D,n-.1),B(q,X,n-.1),B(q,X,n+.25),B(G,D,n+.25)],y)});continue}let U=Math.max(.3,R-A),O=z+s;if(w.face([B(-R,-A,z),B(R,-A,z),B(U,0,O),B(-U,0,O)],E),w.face([B(R,A,z),B(-R,A,z),B(-U,0,O),B(U,0,O)],E),w.face([B(R,-A,z),B(R,A,z),B(U,0,O)],E),w.face([B(-R,A,z),B(-R,-A,z),B(-U,0,O)],E),g.face(V.map(([G,D])=>B(G,D,z-.1)),M),V.forEach(([G,D],k)=>{let[q,X]=V[(k+1)%4];g.face([B(G,D,z-.12),B(q,X,z-.12),B(q,X,z+.03),B(G,D,z+.03)],u?T:M)}),!!u){g.tube([B(-U-.15,0,O+.1),B(U+.15,0,O+.1)],[.17,.17],T,6);for(let G of[-1,1]){for(let q of[-1,1])g.tube([B(G*U,0,O+.05),B(G*R,q*A,z+.07)],[.12,.12],T,6);let[D,k]=P.at(G*(U+.2),0);g.tube([N(D,O-.05,-k),N(D,O+.4,-k)],[.17,.11],T,6)}}}}function p_(i,t,e,n,s,{deep:r=3.4,inside:a="#3b342d",nook:o=null,walls:h=null,gap:c=0},l){if(n-e>3)return g_(i,t,e,n,s,r,a,l,c);if(o)return m_(i,t,e,n,s,r,a,l,o,h||[a,a]);let u=i.get("plain"),f=s+2.6,d=F(a),m=$(a,"#2a241e",.45),x=$(a,"#201b17",.62),p=.46;for(let[M,b]of[[e+.02,.02],[n-.02,-.02]]){u.face([t(M,s,0),t(M,s,-r*.45),t(M,f,-r*.45),t(M,f,0)],d),u.face([t(M,s,-r*.45),t(M,s,-r),t(M,f,-r),t(M,f,-r*.45)],m);for(let v=p;v<r;v+=p)u.face([t(M+b*.3,s,-v),t(M+b*.3,s,-v-.03),t(M+b*.3,f,-v-.03),t(M+b*.3,f,-v)],x)}$e(u,t,e,n,s,f,-r,m),u.face([t(e,f,0),t(n,f,0),t(n,f,-r),t(e,f,-r)],F("#241e19")),u.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-r),t(e,s+.05,-r)],F("#8b8172"));for(let M=.25;M<r;M+=.45)Ee(u,t,e,n,f-.1,f-.01,-M-.06,-M,l);let g=Math.min(1.9,(n-e)*.62),_=n-g-.05,y=F("#8a6f45");$e(u,t,_,_+g,s+1.05,s+1.95,-r+.03,F("#59605f"));for(let M of[_,_+g/2,_+g])Ee(u,t,M-.025,M+.025,s+1.02,s+1.98,-r+.03,-r+.07,y);for(let M of[1.02,1.95])Ee(u,t,_,_+g,s+M,s+M+.05,-r+.03,-r+.07,y);for(let M of[e,n])Ee(u,t,M-.06,M+.06,s,f+.1,-.02,.07,l);n-e<3&&u.tube([t(e-.13,s+.05,.12),t(e-.13,f-.25,.12),t(e-.2,f+.05,.3)],[.04,.04,.04],F("#6f8a7d"),7)}function m_(i,t,e,n,s,r,a,o,[h,c],[l,u]){let f=i.get("plain"),d=i.get("tarp"),m=s+2.62,x=n+c,p=F("#5a4f46"),g=$(a,"#4b4138",.55),_=F("#cfc9ba"),y=F("#8d7a60"),M=F("#33373a"),b=F("#8f9a9d"),v=(D,k,q=0)=>t(e+.02+q,k,-D),S=(D,k,q=0)=>t(n-.02-q,k,-D),w=(D,k,q=0)=>t(x-.02-q,k,-D),E=(D,k,q=0)=>t(e+D,k,-r+q),T=(D,k,q=0)=>t(n+D,k,-h-q),I=x-e,P=(D,k,q,X,H,K,ot)=>{d.face([D(k,X),D(q,X),D(q,H),D(k,H)],F(K));for(let et=k+ot;et<q-.05;et+=ot)f.face([D(et-.008,X,.006),D(et+.008,X,.006),D(et+.008,H,.006),D(et-.008,H,.006)],$(K,"#3b332b",.55))},R=(D,k,q)=>{d.face([D(k,s+2.16),D(q,s+2.16),D(q,m),D(k,m)],_),f.face([D(k,s+2.1,.02),D(q,s+2.1,.02),D(q,s+2.17,.02),D(k,s+2.17,.02)],p);for(let X=k+.1;X<=q;X+=1.35)f.face([D(X-.05,s+2.1,.015),D(X+.05,s+2.1,.015),D(X+.05,m,.015),D(X-.05,m,.015)],p)};d.face([v(0,s),v(r,s),v(r,m),v(0,m)],F(l));for(let D=.05;D<=r;D+=.92)f.face([v(D-.055,s,.02),v(D+.055,s,.02),v(D+.055,m,.02),v(D-.055,m,.02)],p);P(S,0,h,s,s+2.12,u,.46),R(S,0,h),P(T,0,c,s,s+2.12,a,.46),R(T,0,c),P(w,h,r,s,s+2.12,a,.42),R(w,h,r),P(E,0,I,s,s+2.12,a,.42),R(E,0,I);let A=(D,k,q,X,H,K)=>{d.face([D(k,X,.03),D(q,X,.03),D(q,H,.03),D(k,H,.03)],K);for(let ot of[k,(k+q)/2,q])f.face([D(ot-.025,X-.03,.05),D(ot+.025,X-.03,.05),D(ot+.025,H+.03,.05),D(ot-.025,H+.03,.05)],y);for(let ot of[X-.05,H])f.face([D(k-.04,ot,.055),D(q+.04,ot,.055),D(q+.04,ot+.05,.055),D(k-.04,ot+.05,.055)],y)};A(E,I-1.95,I-.18,s+.98,s+1.98,b),A(w,r-.98,r-.1,s+1.25,s+1.98,$("#8f9a9d","#5f93b5",.5));let B=h+.18,z=h+1.78;A(w,B,z,s+.1,s+1.66,M),A(w,B,z,s+1.74,s+2.1,M),f.face([w(B,s+.8,.05),w(z,s+.8,.05),w(z,s+.86,.05),w(B,s+.86,.05)],y),d.face([w(r-1.05,s,.02),w(r,s,.02),w(r,s+1,.02),w(r-1.05,s+1,.02)],F("#97958f"));for(let[D,k,q]of[[r-1.15,s+.42,.1],[r-1.2,s+2.02,.15]]){f.face([w(D-q,k-q,.03),w(D+q,k-q,.03),w(D+q,k+q,.03),w(D-q,k+q,.03)],F("#b3b1a6"));for(let X=-2;X<=2;X++)f.face([w(D-q*.8,k+X*q*.32,.034),w(D+q*.8,k+X*q*.32,.034),w(D+q*.8,k+X*q*.32+.02,.034),w(D-q*.8,k+X*q*.32+.02,.034)],F("#6d6b63"))}let V=F("#b4b9bb"),U=r-1.2,O=s+2.02;f.tube([w(U,O,.03),w(U,O+.03,c*.72),w(U,O+.02,c*.98),w(U,O-.12,c*1.04)],[.062,.062,.066,.066],V,9),f.tube([w(U,O-.1,c*1.02),w(U,O+.3,c*1.1),w(U,m,c*1.16)],[.066,.066,.066],V,9),f.face([t(e,m,0),t(x,m,0),t(x,m,-r),t(e,m,-r)],F("#4a4038"));let G=(e+n)/2+.12;i.get("tarp").face([t(G-.05,m-.005,-.9),t(G+.05,m-.005,-.9),t(G+.05,m-.005,-r+.2),t(G-.05,m-.005,-r+.2)],F("#eef3f8"));for(let D=.2;D<r;D+=.36)for(let[k,q,X]of[[e,G-.07,x],[G+.07,D>h?x:n,x]])Ee(f,t,k,q,m-.1,m-.012,-D-.05,-D,F("#6d5f51"));f.tube([t(G+.1,m-.16,.15),t(G+.1,m-.2,-r+.4)],[.055,.055],F("#4d4a46"),7),f.tube([E(I-2.12,m-.15,.1),E(I-2.12,s+.02,.1)],[.04,.04],F("#5b615c"),7),f.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-h),t(e,s+.05,-h)],F("#9b9486")),f.face([t(e,s+.05,-h),t(x,s+.05,-h),t(x,s+.05,-r),t(e,s+.05,-r)],F("#8f897d")),f.face(Array.from({length:16},(D,k)=>{let q=k/16*mt,X=1+.12*Math.sin(q*3+1);return t(e+I*.56+Math.cos(q)*I*.34*X,s+.054,-h-(r-h)*.46+Math.sin(q)*(r-h)*.34*X)}),F("#67635b"));for(let D of[e,n])Ee(f,t,D-.06,D+.06,s,m+.1,-.02,.07,o);f.tube([t(e-.13,s+.05,.12),t(e-.13,m-.25,.12),t(e-.2,m+.05,.3)],[.04,.04,.04],F("#6f8a7d"),7)}function g_(i,t,e,n,s,r,a,o,h=0){let c=i.get("plain"),l=s+3.1,u=F(a),f=F("#4a392c"),d=$(a,"#5d5246",.35),m=(x,p)=>{c.face([x(0,s),x(p,s),x(p,s+.45),x(0,s+.45)],d),c.face([x(0,s+.45),x(p,s+.45),x(p,l),x(0,l)],u);let g=Math.max(1,Math.round(p/1.85));for(let _=0;_<=g;_++){let y=oe(_/g*p,.07,p-.07);c.face([x(y-.07,s,.03),x(y+.07,s,.03),x(y+.07,l,.03),x(y-.07,l,.03)],f)}c.face([x(0,s+.42,.025),x(p,s+.42,.025),x(p,s+.53,.025),x(0,s+.53,.025)],f)};m((x,p,g=0)=>t(e+x,p,-r+g),n-e),m((x,p,g=0)=>t(e+.02+g,p,-h-x),r-h),m((x,p,g=0)=>t(n-.02-g,p,-x),r),c.face([t(e,l,0),t(n,l,0),t(n,l,-r),t(e,l,-r)],F("#3d2e22")),c.face([t(e,s+.012,.1),t(n,s+.012,.1),t(n,s+.012,-r),t(e,s+.012,-r)],F("#6a6157"));for(let x=.3;x<r;x+=.5)Ee(c,t,e,n,l-.12,l-.01,-x-.06,-x,f);for(let x=1;x<=3;x++){let p=pt(e,n,x/4);c.face([t(p-.09,l-.36,0),t(p-.09,l-.36,-r),t(p-.09,l-.1,-r),t(p-.09,l-.1,0)],f),c.face([t(p+.09,l-.36,0),t(p+.09,l-.36,-r),t(p+.09,l-.1,-r),t(p+.09,l-.1,0)],f),c.face([t(p-.09,l-.36,0),t(p+.09,l-.36,0),t(p+.09,l-.36,-r),t(p-.09,l-.36,-r)],o)}for(let x of[e,n])Ee(c,t,x-.06,x+.06,s,l,-.02,.07,o)}function x_(i,t,e){let{high:n=2.8,rise:s=1.1,over:r=.4,wall:a="#b7aa92",roof:o="#878c8f",band:h=null,trim:c="#6e4a38",face:l=null,shutters:u=null,panel:f=.8,across:d=!1,monitor:m=null,holes:x=null}=e,p=i.get("plain"),g=i.get("siding"),_=hn(t),y=(d?_.W:_.L)/2,M=(d?_.L:_.W)/2,b=F(a),v=(H,K)=>d?_.at(K,-H):_.at(H,K),S=(H,K,ot)=>{let[et,lt]=v(H,K);return N(et,ot,-lt)},w=[[-y,-M],[y,-M],[y,M],[-y,M]].map(([H,K])=>v(H,K)),E=w.map((H,K)=>ul(H,w[(K+1)%4],Vn(w)>0)),T=H=>[...E].sort((K,ot)=>Sr(K.to,H)-Sr(ot.to,H))[0],I=l===null?null:T(l),P=n-(h?n*.24:0),R=new Map(E.map(H=>[H,[]]));for(let H of x||[]){let K=T(H.to),ot=oe(H.at,.05,K.l-.1),et=oe(ot+H.wide,ot+.05,K.l-.05);R.get(K).push({kind:"glass",...H,a:ot,e:et,low:Math.min(H.low||0,n-.2),high:Math.min(H.high,E.indexOf(K)%2===1&&H.kind==="glass"?n+s*.62:n)})}let A=(H,K,ot,et)=>{let lt=0;for(let gt of R.get(H).filter(ht=>ht.kind==="open"&&ht.high>K&&ht.low<ot).sort((ht,j)=>ht.a-j.a))gt.a>lt&&et(lt,gt.a,K,ot),gt.low>K&&et(gt.a,gt.e,K,gt.low),gt.high<ot&&et(gt.a,gt.e,gt.high,ot),lt=Math.max(lt,gt.e);lt<H.l&&et(lt,H.l,K,ot)};if(E.forEach((H,K)=>{let ot=K%2===1,et=H===I&&u,lt=F("#4a433c");if(A(H,.25,P,(gt,ht,j,it)=>$e(g,H,gt,ht,j,it,0,b)),A(H,0,.28,(gt,ht)=>Ee(p,H,gt,ht,0,e.base?.52:.28,0,.05,F(e.base||"#aaa69c"))),h&&$e(g,H,0,H.l,P,n,.02,F(h)),ot&&g.face([H(0,n),H(H.l,n),H(H.l/2,n+s)],F(h||a)),x?.some(gt=>gt.kind==="open")&&A(H,.02,n-.03,(gt,ht,j,it)=>$e(p,H,gt,ht,j,it,-.07,lt)),et){let[gt,ht,j,it]=u,dt=ht/j,at=F("#c6c4bb"),ct=F("#5e4a40");$e(g,H,gt-.1,gt+ht+.1,it,n,.03,b);for(let Tt=0;Tt<j;Tt++)$e(i.get("slats"),H,gt+Tt*dt,gt+(Tt+1)*dt,.05,it,.04,at);for(let Tt=0;Tt<=j;Tt++)Ee(p,H,gt+Tt*dt-.06,gt+Tt*dt+.06,0,it,.03,.13,ct);Ee(p,H,gt-.1,gt+ht+.1,it-.06,it+.1,.03,.15,ct),Ee(p,H,gt-.3,gt+ht+.3,-.03,.05,0,1.5,F("#b8b1a2"))}for(let{kind:gt,a:ht,e:j,low:it,high:dt}of R.get(H)){let at=F(gt==="open"?"#6d6558":gt==="door"?"#aeb0ab":"#8d8f8c");if(gt==="glass"){$e(p,H,ht,j,it,dt,.03,F("#5b6466"));for(let ct=1;ct<Math.round((j-ht)/.9);ct++){let Tt=pt(ht,j,ct/Math.round((j-ht)/.9));Ee(p,H,Tt-.025,Tt+.025,it,dt,.03,.07,at)}}if(gt==="slide"){let ct=pt(it,dt,.36);$e(p,H,ht,j,it,ct,.03,F("#8b8f90")),$e(i.get("tarp"),H,ht,j,ct,dt,.03,F("#b9af93")),Ee(p,H,(ht+j)/2-.035,(ht+j)/2+.035,it,dt,.03,.08,at),Ee(p,H,ht,j,ct-.04,ct+.04,.03,.08,at)}gt==="door"&&($e(p,H,ht,j,it,dt,.03,F("#c4c2b8")),Ee(p,H,ht,j,pt(it,dt,.5)-.03,pt(it,dt,.5)+.03,.03,.07,at));for(let ct of[ht,j])Ee(p,H,ct-.04,ct+.04,it,dt,0,.08,at);Ee(p,H,ht-.04,j+.04,dt-.03,dt+.05,0,.08,at)}if(!u&&!x&&H.l>2.5)for(let gt=0;gt<Math.floor(H.l/3.2);gt++){let ht=(gt+.5)*H.l/Math.floor(H.l/3.2),j=!gt&&K%2===0,it=j?.1:1;$e(p,H,ht-f,ht+f,it,2.05,.03,F("#444c50"));for(let dt of[-f,0,f])Ee(p,H,ht+dt-.03,ht+dt+.03,it,2.05,.03,.07,F("#b9b8b0"));for(let dt of[it,2.05])Ee(p,H,ht-f,ht+f,dt-.04,dt+.04,.03,.07,F("#b9b8b0"))}if(!ot){let gt=F(c);Ee(p,H,-r,H.l+r,n-.16,n-.03,r-.02,r+.12,gt);for(let ht of[.06,H.l-.06])p.tube([H(ht,n-.1,r),H(ht,n-.35,.12),H(ht,.1,.12)],[.05,.05,.05],gt,6)}}),x?.some(H=>H.kind==="open"))for(let[H,K]of[[n-.04,"#3b342d"],[.03,"#6f665b"]])p.face([[-y,-M],[y,-M],[y,M],[-y,M]].map(([ot,et])=>S(ot*.99,et*.99,H)),F(K));let B=y+r,z=M+r,V=n+s*(1+r/M)-r*s/M,U=n-r*s/M,O=F(o),G=F(c);g.face([S(-B,-z,U),S(B,-z,U),S(B,0,V),S(-B,0,V)],O),g.face([S(B,z,U),S(-B,z,U),S(-B,0,V),S(B,0,V)],O);for(let H of[-1,1])for(let K of[-1,1])p.face([S(H*B,K*z,U-.1),S(H*B,0,V-.1),S(H*B,0,V+.02),S(H*B,K*z,U+.02)],G);if(!m)return p.tube([S(-B,0,V+.02),S(B,0,V+.02)],[.12,.12],O,6);let D=Math.min(m[0],M*.8),k=m[1],q=H=>V-s*H/M,X=.35;for(let H of[-1,1]){g.face([S(-B,H*(D+X),q(D+X)+k),S(B,H*(D+X),q(D+X)+k),S(B,0,V+k),S(-B,0,V+k)],O),p.face([S(-y,H*D,q(D)),S(y,H*D,q(D)),S(y,H*D,q(D)+k),S(-y,H*D,q(D)+k)],F("#5d574d"));for(let K of[-1,1])g.face([S(K*y,H*D,q(D)-.05),S(K*y,0,V-.05),S(K*y,0,V+k),S(K*y,H*D,q(D)+k)],F(h||a)),p.face([S(K*B,H*(D+X),q(D+X)+k-.1),S(K*B,0,V+k-.1),S(K*B,0,V+k+.02),S(K*B,H*(D+X),q(D+X)+k+.02)],G)}}function __(i,t,{high:e=2.5,rise:n=1.4,over:s=.5,glaze:r="#4b2f28",face:a=90,wall:o="#d9d8d0",roof:h="#c9c6bd",trim:c="#5b4438"}){let l=hn(t),u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([P,R])=>l.at(P*l.L/2,R*l.W/2)),f=u.map((P,R)=>ul(P,u[(R+1)%4],Vn(u)>0)),d=[...f].sort((P,R)=>Sr(P.to,a)-Sr(R.to,a))[0],m=i.get("plain"),x=i.get("haze"),p=F("#33241e"),g=f.indexOf(d),_=Le(77),y=f[(g+1)%4].l,M=e+n,b=P=>M-n*oe(P/y,-.3,1.3),v=i.get("siding");f.forEach((P,R)=>{let A=(R-g+4)%4,B=X=>A===0?M:A===2?e:b(A===1?X*1:P.l-X),z=A===0?[P.l*.17,P.l-.95]:null,V=Math.max(2,Math.round(P.l/.62)),U=P.l/V,O=X=>((A===1||A===3)&&Sr(P.to,a)>80,B(X));for(let X=0;X<V;X++)for(let H=0;H<Math.max(O(X*U),O((X+1)*U));H+=.72){let K=X*U,ot=K+U,et=(K+ot)/2;if(z&&et>z[0]&&et<z[1]&&H<2||z&&et>z[1])continue;let lt=gt=>Math.min(H+.72,O(gt));x.face([P(K,Math.min(H,O(K))),P(ot,Math.min(H,O(ot))),P(ot,lt(ot)),P(K,lt(K))],$(r,"#77605c",_()*.5))}for(let X=0;X<=V;X++)Ee(m,P,X*U-.02,X*U+.02,0,O(oe(X*U,0,P.l)),-.04,0,p);for(let X=.72;X<e;X+=.72)(!z||X>2)&&Ee(m,P,0,P.l,X-.02,X+.02,-.04,0,p);if(Ee(m,P,0,P.l,0,.1,0,.05,F("#a9a59a")),A===1||A===3){let X=A===1?P.l*.3:P.l*.42;$e(m,P,X,X+1.1,.95,2.05,.02,F("#4d565b"));for(let H of[X,X+.55,X+1.1])Ee(m,P,H-.025,H+.025,.92,2.08,.02,.06,p)}if(!z)return;let[G,D]=z,k=(D-G)/4,q=F("#3a2c26");$e(m,P,G,D,.1,2.04,-.03,F("#262322"));for(let X=0;X<4;X++)$e(x,P,G+X*k,G+(X+1)*k,.98,1.98,0,F("#5b5f5f")),$e(m,P,G+X*k,G+(X+1)*k,.12,.94,.005,$("#77776f","#5c5c56",_())),Ee(m,P,G+X*k-.03,G+X*k+.03,.08,2.04,0,.05,q);Ee(m,P,D-.03,D+.03,.08,2.04,0,.05,q);for(let X of[.08,.93,2.02])Ee(m,P,G,D,X,X+.06,0,.05,q);$e(v,P,D+.05,P.l,.1,M-.05,.01,F(o))});let S=P=>[Math.sin(d.to*Us)*P,Math.cos(d.to*Us)*P],w=(P,R,A)=>{let B=d(P,A),[z,V]=S(R);return N(B.x+z,B.y,B.z-V)},E=d.l,T=[[-.25,s],[E+.25,s],[E+.25,-y-.2],[-.25,-y-.2]],I=P=>b(-P);v.face(T.map(([P,R])=>w(P,R,I(R)+.12)),F(h)),m.face(T.map(([P,R])=>w(P,R,I(R)+.02)),F("#8d8a86")),T.forEach(([P,R],A)=>{let[B,z]=T[(A+1)%4];m.face([w(P,R,I(R)-.1),w(B,z,I(z)-.1),w(B,z,I(z)+.15),w(P,R,I(R)+.15)],F(c))}),m.face([[.05,-.05],[E-.05,-.05],[E-.05,-y+.05],[.05,-y+.05]].map(([P,R])=>w(P,R,.04)),F("#5a5048"));for(let[P,R,A,B,z]of[[E*.35,-y*.6,.5,1.25,"#8d8a84"],[E*.52,-y*.75,.35,1.6,"#9b3f36"],[E*.66,-y*.7,.45,1.1,"#b8b5ac"],[E*.2,-y*.5,.4,.8,"#6f6558"]])Pt(m,(U,O,G)=>w(P+U,R+O,G),-A,A,-.25,.25,.04,B,F(z))}function M_(i,t,e,n,s){let r=hn(e),a=n.across?{L:r.W,W:r.L,at:(A,B)=>r.at(B,-A)}:r,o=a.L/2,h=a.W/2,{film:c="clear",high:l=Math.min(3.5,1.5+h*.58),side:u=1.5,ends:f=[],lining:d=null,posts:m=!1,skirt:x=0,tape:p=null}=n,g=(A,B,z)=>{let[V,U]=a.at(A,B);return N(V,z,-U)},_=A=>{let B=oe(1-Math.abs(A)/h,0,1);return u+(l-u)*(.66*Math.pow(Math.sin(B*Math.PI/2),.62)+.34*B)},y=16,M=Array.from({length:y+1},(A,B)=>-h*Math.cos(B/y*Math.PI)),b=t.get("steel"),v=F("#aab0b1"),S=Math.max(2,Math.round(a.L/.9)),w=a.L/S,E=Le(Math.round(a.L*31+a.W*7)),T=(A,B)=>{let z=Rt(.42,.78,Ha(A*.5+9,B*1.4+3))*.75;return c==="white"?$("#e8e9e8","#8b8c84",z):c==="shade"?$("#33363b","#24272b",z):$("#ffffff","#d5d6c8",z)},I=(A,B,z)=>{let V=A.c.length;A.face(B,z[0]),z.forEach((U,O)=>{A.c[V+O*3]=U.r,A.c[V+O*3+1]=U.g,A.c[V+O*3+2]=U.b})},P=t.get(c==="white"?"tarp":c==="shade"?"plain":"clear"),R=t.get(c==="white"?"tarp":"haze");for(let A=0;A<S;A++){let B=-o+A*w,z=B+w;for(let V=0;V<y;V++){let U=M[V],O=M[V+1];I(P,[g(B,U,_(U)),g(z,U,_(U)),g(z,O,_(O)),g(B,O,_(O))],[[B,U],[z,U],[z,O],[B,O]].map(([G,D])=>T(G+D*.3,_(D))))}for(let V of[-1,1])R.face([g(B,V*h,x),g(z,V*h,x),g(z,V*h,u),g(B,V*h,u)],c==="white"?$("#e8e9e8","#bfc0b8",Rt(.4,.8,Ha(B*.4+20,V*2+7))*.6):$("#f3f3ea","#cfcdba",E()*.8)),c==="shade"&&P.face([g(B,V*(h+.02),u-.35),g(z,V*(h+.02),u-.35),g(z,V*h,u),g(B,V*h,u)],T(B,u)),d&&t.get("plain").face([g(B,V*(h-.07),0),g(z,V*(h-.07),0),g(z,V*(h-.07),u),g(B,V*(h-.07),u)],F(d))}for(let A=0;A<=S;A++){let B=-o+A*w;b.tube([g(B,-h+.03,0),...M.filter((z,V)=>V%2===0).map(z=>g(B,z*.99,_(z)-.03)),g(B,h-.03,0)],()=>.019,v,4)}for(let A of[-.98,-.6,0,.6,.98])b.tube([g(-o,A*h,_(A*h)-.05),g(o,A*h,_(A*h)-.05)],[.017,.017],v,4);if(m)for(let A=-o+.25;A<o;A+=Math.max(2.6,a.L/6))t.get("plain").tube([g(A,.05,0),g(A,.05,l-.05)],[.065,.055],F("#796d64"),5);for(let A of[-1,1]){let[B,z]=a.at(A*o,0),[V,U]=a.at(0,0),O=(Math.atan2(B-V,z-U)/Us+360)%360,G=f.find(lt=>Sr(lt.to,O)<60),D=A>0?1:-1,k=G?.gap&&G.gap.map(lt=>lt*h*D).sort((lt,gt)=>lt-gt),q=G?.high??2.3,X=k&&k[0]<=-h&&k[1]>=h&&q>l,H=(lt,gt,ht=0)=>g(A*(o+ht),lt,gt);if(X)continue;let K=[...M,...k||[]].filter(lt=>Math.abs(lt)<=h).sort((lt,gt)=>lt-gt),ot=t.get((G?.film??c)==="white"?"tarp":"haze"),et=()=>c==="white"?$("#ebecea","#c9cac4",E()*.6):$("#f1f2ea","#c9cabb",E());K.slice(1).forEach((lt,gt)=>{let ht=K[gt];if(lt-ht<1e-4)return;let j=k&&(ht+lt)/2>k[0]&&(ht+lt)/2<k[1],it=j?q:0;(_(ht)>it||_(lt)>it)&&ot.face([H(ht,Math.min(it,_(ht))),H(lt,Math.min(it,_(lt))),H(lt,_(lt)),H(ht,_(ht))],et())});for(let lt of[.75,1.5,2.25])if(lt<l-.2){let gt=lt<u?h:h*Math.sqrt(oe(1-(lt-u)/(l-u),0,1))*.98;for(let[ht,j]of k&&lt<q?[[-gt,k[0]],[k[1],gt]]:[[-gt,gt]])j-ht>.1&&b.tube([H(ht,lt,.02),H(j,lt,.02)],[.015,.015],v,4)}for(let lt of k||[-h*.45,0,h*.45])Math.abs(lt)<h*.98&&b.tube([H(lt,0,.02),H(lt,_(lt)-.03,.02)],[.022,.022],v,5);if(k&&b.tube([H(k[0],q,.02),H(k[1],q,.02)],[.022,.022],v,5),p&&t.get("plain").tube(M.map(lt=>H(lt,_(lt)+.01,.02)),()=>.017,F(p),4),G?.door){let lt=G.door>0?k[D>0?1:0]:k[D>0?0:1],gt=Math.min(1.7,k[1]-k[0]),ht=(G.door>0?1:-1)*D,j=lt+ht*gt*.35,it=(dt,at)=>{let ct=dt*gt*.93;return H(pt(lt,j,dt),at,.05+ct)};ot.face([it(0,.05),it(1,.05),it(1,q),it(0,q)],et());for(let[dt,at]of[[[0,.05],[1,.05]],[[0,q],[1,q]],[[0,.05],[0,q]],[[1,.05],[1,q]],[[.5,.05],[.5,q]],[[0,q/2],[1,q/2]]])b.tube([it(...dt),it(...at)],[.02,.02],v,4)}}n.floor!==!1&&i.add(yn(e,-.012,s.soil(0,"#dcc8ae"),.4))}function fl(i,t,e,n,s){sp(s);let r=new hl;e==="house"?M_(i,r,t,n,s):n.glaze?__(r,t,n):e==="shed"?x_(r,t,n):d_(r,t,n),r.put(i,s,e==="house"?1:0)}function cu(i=1){let t=new me,e=Le(5);for(let n=0;n<i;n++){let s=i>1?n*2.4+e()*.5:Math.PI/2,r=i>1?.1+e()*.42:.02,a=i>1?.52+e()*.34:1,o=i>1?(e()-.5)*1.15:0,h=i>1?(e()-.5)*1.15:0,c=new xt(1,1,1).multiplyScalar(i>1?.78+e()*.34:1),l=Math.cos(s),u=Math.sin(s),f=[[0,0],[.21,.45],[0,1],[-.21,.45]].map(([d,m],x)=>t.vertex(N(o+(l*m-u*d)*a,(x===2?r*.7:x?r*.75:0)*a,h+(u*m+l*d)*a),N(l*.35-u*d*.8,1,u*.35+l*d*.8).normalize(),0,0,x?c:c.clone().multiplyScalar(.7)));t.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}return t.done()}var Ga=(i,t,e,n,s,r,a,o,h)=>{let c=i.p.length/3,l=9,u=6,f=h()*9;for(let d=0;d<=u;d++)for(let m=0;m<=l;m++){let x=d/u*Math.PI,p=m/l*mt,g=.86+.16*Math.sin(p*3+f)*Math.sin(x*2)+.08*Math.sin(p*5+f*2),_=N(Math.sin(x)*Math.cos(p),Math.cos(x),Math.sin(x)*Math.sin(p));i.vertex(N(t+_.x*s*g,e+_.y*r*g,n+_.z*a*g),_,0,0,o.clone().multiplyScalar(.72+.36*Math.max(0,_.y)))}for(let d=0;d<u;d++)for(let m=0;m<l;m++){let x=c+d*(l+1)+m,p=x+l+1;i.i.push(x,x+1,p,p,x+1,p+1)}},lu=class{constructor(t,e,n){let s=cu(),r=cu(8),a=cu(4),o=(h,c)=>new Ve(t,h,e.grass,c);Object.assign(this,{kit:e,month:n,pile:new Map,scene:t,near:o(r,{to:10}),far:o(a,{from:10,to:110}),needle:o(e.tuft,{to:9}),brush:o(e.tuft,{from:9,to:110}),dot:o(s,{to:30}),straw:o(e.weedFar,{to:45})})}at(t,e){let n=Math.round(t/40)+","+Math.round(e/40),s=this.pile.get(n);return s||this.pile.set(n,s=new hl),s}crown(t,e,n,s,r,a,o,h,{lo:c,hi:l,size:u=.11,many:f=46,needle:d=!1,dark:m,few:x=3}){Ga(t,e,n,s,r*.8,a*.8,o*.8,F(m||c).clone().multiplyScalar(.6),h);let p=1.35*4*Math.PI*Math.pow((Math.pow(r*a,1.6)+Math.pow(r*o,1.6)+Math.pow(a*o,1.6))/3,1/1.6),g=Math.round(p*f);for(let _=0;_<g;_++){let y=1-2*h(),M=h()*mt,b=Math.sqrt(1-y*y),v=.76+h()*h()*.3,S=[e+b*Math.cos(M)*r*v,n+y*a*v,s+b*Math.sin(M)*o*v];if(S[1]<.02)continue;let w=$(c,l,oe(.4+y*.35+(h()-.5)*.8,0,1)),E=Math.acos(y),T=u*(.7+h()*.6);if(d){let I=be(...S,(1-y)*.8*Math.sin(M),0,-(1-y)*.8*Math.cos(M),T,T);this.needle.add(I,w),_%4===0&&this.brush.add(be(...S,(1-y)*.6*Math.sin(M),0,-(1-y)*.6*Math.cos(M),T*2.4,T*1.7),w)}else{let I=be(...S,E*.85+(h()-.5)*.8,Math.PI/2-M+(h()-.5)*.8,(h()-.5)*.8,T*1.05);this.near.add(I,w),_%x===0&&this.far.add(be(...S,E*.85+(h()-.5)*.6,Math.PI/2-M,(h()-.5)*.6,T*(x>3?3.2:2.3)),w)}}}specks(t,e,n,s,r,a,o,h,c,l,u=-1){for(let f=0;f<o;f++){let d=pt(u,1,l()),m=l()*mt,x=Math.sqrt(1-d*d),p=$(...c,l());for(let g=0;g<3;g++)this.dot.add(be(t+x*Math.cos(m)*s*1.02,e+d*r*1.02,n+x*Math.sin(m)*a*1.02,g*2.1,l()*mt,g,h),p)}}bare(t,e,n,s,r,{colour:a="#6a5d52",depth:o=4,wide:h=1,leaves:c=null}){let l=F(a),u=[],f=(d,m,x,p,g)=>{let _=[d],y=g>2?4:3,M=d,b=m.clone();for(let S=0;S<y;S++)b=b.clone().add(N((r()-.5)*.55,(r()-.25)*.3,(r()-.5)*.55)).normalize(),M=M.clone().addScaledVector(b,x/y),_.push(M);if(t.tube(_,S=>p*(1-.42*S),l.clone().multiplyScalar(.85+r()*.35),g>2?6:g>1?4:3),!g){for(let S=0;S<3;S++){let w=b.clone().multiplyScalar(.7).add(N((r()-.5)*1.5,(r()-.15)*.8,(r()-.5)*1.5)).normalize(),E=x*(.7+r()*.8),T=_[1+S%y].clone();t.tube([T,T.clone().addScaledVector(w,E*.55).add(N((r()-.5)*E*.15,0,(r()-.5)*E*.15)),T.clone().addScaledVector(w,E)],[p*.55,p*.4,p*.2],l,3)}u.push(M);return}let v=g===o?3+Math.floor(r()*2):2+Math.floor(r()*2.4);for(let S=0;S<v;S++){let w=(S+r()*.6)/v*mt,E=g===o?.95*h:.75,T=b.clone().multiplyScalar(1-E*.45).add(N(Math.cos(w)*E,.18,Math.sin(w)*E)).normalize();f(_[S%2&&g<o?y-1:y],T,x*(.62+r()*.22),p*.56,g-1)}};if(f(N(e,-.05,n),N((r()-.5)*.3,1,(r()-.5)*.3),s*.34,s*.032,o),c)for(let d of u)for(let m=0;m<9;m++){let x=[d.x+(r()-.5)*.5,d.y+(r()-.5)*.4,d.z+(r()-.5)*.5],p=$(...c,r());this.near.add(be(...x,r()*2-1,r()*mt,r()-.5,.13+r()*.06),p),m%3===0&&this.far.add(be(...x,r()*2-1,r()*mt,r()-.5,.3),p)}return u}done(){for(let t of this.pile.values())t.put(this.scene,this.kit);return[this.near,this.far,this.needle,this.brush,this.dot,this.straw].map(t=>t.ready())}},Pt=(i,t,e,n,s,r,a,o,h,c=1)=>{let l=(u,f,d)=>t(u,f,d);i.face([l(e,s,a),l(n,s,a),l(n,s,o),l(e,s,o)],h,c),i.face([l(n,r,a),l(e,r,a),l(e,r,o),l(n,r,o)],h,c),i.face([l(n,s,a),l(n,r,a),l(n,r,o),l(n,s,o)],h,c),i.face([l(e,r,a),l(e,s,a),l(e,s,o),l(e,r,o)],h,c),i.face([l(e,s,o),l(n,s,o),l(n,r,o),l(e,r,o)],h,c)},us=(i,t,e,n,s,r,a,o=14)=>i.face(Array.from({length:o},(h,c)=>t(e+Math.cos(c/o*mt)*r,n+Math.sin(c/o*mt)*r,s)),a),Va=(i,t,e,n,s,r,a,o,h=o,c=a)=>{i.tube([t(e,n,s),t(e,n,r)],[a,c],o,14),us(i,t,e,n,r,c,h)},Zi=(i,t,e,n,s,r,a,o)=>{let h=(l,u,f)=>t(e+u,n+Math.cos(l)*f,s+Math.sin(l)*f);for(let l=0;l<16;l++){let u=l/16*mt,f=(l+1)/16*mt;i.face([h(u,-r,s),h(f,-r,s),h(f,r,s),h(u,r,s)],a);for(let d of[-r,r])i.face([h(u,d,s*.55),h(f,d,s*.55),h(f,d,s),h(u,d,s)],a),i.face([t(e+d,n,s),h(u,d,s*.55),h(f,d,s*.55)],o)}};function rp(i,t,e,n=.31){for(let s=0;s<4;s++){let r=.03+s*n/4;for(let[a,o,h,c]of[[-.26,.26,-.18,-.165],[-.26,.26,.165,.18],[-.26,-.245,-.18,.18],[.245,.26,-.18,.18]])Pt(i,t,a,o,h,c,r,r+n/4-.022,e)}for(let s of[-.26,-.02,.24])for(let r of[-.18,.16])Pt(i,t,s,s+.02,r,r+.02,0,n,e);Pt(i,t,-.26,.26,-.18,.18,0,.03,e.clone().multiplyScalar(.62))}var ep=()=>F("#3a3c3f"),hu=(i,t,e,n,s)=>{let r=(a,[o,h])=>t(a*n(h),o,h);for(let a of[-1,1])li(i,(o,h,c)=>r(o,[h,c]),e.map(([o,h])=>[a,o,h]),s);e.forEach((a,o)=>{let h=e[(o+1)%e.length];i.face([r(-1,a),r(1,a),r(1,h),r(-1,h)],s)})},li=(i,t,e,n)=>{let s=e.map(r=>t(...r));i.face(s,n),i.face(s.reverse(),n)};function np(i,t,e,{color:n,long:s,wide:r,floor:a,wheels:o,body:h,cabin:c,roof:l,rear:u,side:f,posts:d,lamp:m,band:x,glow:p}){let g=e(0,0,0),_=i.at(g.x,-g.z).get("steel"),y=F(n),M=F("#1a2025"),b=F("#1b1c1e"),v=r/2,S=c[0][1],w=Math.max(...c.map(U=>U[1])),E=U=>U>S?pt(v*.965,l,(U-S)/(w-S)):U<.55?v*pt(.93,1,(U-a)/(.55-a)):v*pt(1,.965,(U-.55)/(S-.55));hu(_,e,h,E,y),hu(_,e,c,E,y),Pt(t,e,-v*.8,v*.8,-s/2+.25,s/2-.3,a-.06,a+.1,b);let[T,I]=c,P=(U,O)=>{let G=pt(T[0],I[0],U),D=pt(T[1],I[1],U);return[O*E(D)*.86,G-.012,D+.004]};li(_,e,[P(u[0],-1),P(u[0],1),P(u[1],1),P(u[1],-1)],M);for(let U of[-1,1]){li(_,e,f.map(([O,G])=>[U*(E(G)+.008),O,G]),M);for(let O of d)li(_,e,[[U*(E(S+.06)+.013),O-.035,S+.06],[U*(E(S+.06)+.013),O+.035,S+.06],[U*(E(w-.18)+.013),O+.035,w-.18],[U*(E(w-.18)+.013),O-.035,w-.18]],y)}let R=c.at(-1),A=c.at(-2),B=(U,O)=>{let G=pt(R[0],A[0],U),D=pt(R[1],A[1],U);return[O*E(D)*.88,G+.012,D+.004]};li(_,e,[B(.08,-1),B(.08,1),B(.9,1),B(.9,-1)],M);let z=Math.min(...h.map(U=>U[0])),V=z+.03;Pt(t,e,-v*.6,v*.6,z-.012,V,pt(...m,.35),pt(...m,.72),F(x));for(let U of[-1,1])Pt(t,e,U*v*.8-.12,U*v*.8+.12,z-.03,V+.1,m[0],m[1],F(p)),Pt(t,e,U*v*.8-.05,U*v*.8+.05,z-.036,V,m[0]+.02,m[0]+.1,F("#e9e4da"));Pt(t,e,-v*.6,v*.6,z-.016,V,pt(...m,.72),pt(...m,.72)+.02,F("#b9bcbd")),Pt(t,e,-.165,.165,z-.022,V,m[0]-.17,m[0]-.01,F("#e6e6e0")),Pt(_,e,-v*.92,v*.92,z-.05,z+.1,.3,.5,y),Pt(t,e,-v*.6,v*.6,z-.03,z+.05,.24,.31,b);for(let U of[-1,1])Pt(_,e,U*(v+.1)-.07,U*(v+.1)+.07,R[0]-.42,R[0]-.26,S+.02,S+.16,y);for(let U of[-1,1])for(let O of o.slice(0,2)){let G=o[2];Zi(t,e,U*(v-.1),O,G,.105,b,F("#85888a")),t.face(Array.from({length:14},(D,k)=>e(U*(v+.002),O+Math.cos(k/13*Math.PI)*(G+.05),G+Math.sin(k/13*Math.PI)*(G+.05))),b)}}var ap={lamp(i,t,e){let n=F("#6f463b"),s=F("#4d4540");Va(t,e,0,0,0,.12,.24,F("#9c988e")),t.tube([e(0,0,0),e(0,0,2.6),e(.02,.02,4.3)],[.078,.072,.066],s,8),t.tube([e(.02,.02,4.2),e(.03,.02,5.5),e(.03,.1,6.05),e(.03,.38,6.42),e(.03,.85,6.6),e(.03,1.34,6.58)],[.052,.048,.046,.044,.042,.042],n,8),Pt(t,e,-.05,.09,-.1,.02,4.25,4.55,F("#5a5654")),t.tube([e(.03,1.27,6.63),e(.03,1.3,6.51),e(.03,1.31,6.43)],[.05,.1,.06],F("#8f8a80"),9),t.tube([e(.03,1.31,6.45),e(.03,1.31,6.35),e(.03,1.31,6.21),e(.03,1.31,6.15)],[.035,.065,.055,.01],F("#efeee6"),9)},tower(i,t,e,{size:n=1}){let s=F("#c4463a"),r=F("#e9e6e2"),a=60*n;for(let o=0;o<10;o++){let h=o*a/10,c=h+a/10,l=pt(5,1.7,o/10)*n,u=pt(5,1.7,(o+1)/10)*n,f=o%2?r:s;for(let d=0;d<4;d++){let[m,x]=[[1,1],[1,-1],[-1,-1],[-1,1]][d],[p,g]=[[1,-1],[-1,-1],[-1,1],[1,1]][d];t.tube([e(m*l,x*l,h),e(m*u,x*u,c)],[.24,.24],f,4),t.tube([e(m*l,x*l,h),e(p*u,g*u,c)],[.13,.13],f,3),t.tube([e(m*u,x*u,c),e(p*u,g*u,c)],[.14,.14],f,3)}}for(let[o,h]of[[.7,s],[.78,r],[.86,s]])Va(t,e,0,0,a*o,a*o+.5,4.6*n,h),t.tube([e(0,0,a*o+.5),e(0,0,a*o+2)],[4.6*n,4.6*n],h,12);t.tube([e(0,0,a),e(0,0,a*1.12)],[.3,.12],s,5)},tractor(i,t,e){let n=F("#b32a24"),s=F("#2a2b2d"),r=F("#c8bfae"),a=F("#6f6b63");for(let o of[-1,1])Zi(t,e,o*.72,-.95,.66,.17,s,r),Zi(t,e,o*.62,1.05,.42,.13,s,r),Pt(t,e,o*.72-.2,o*.72+.2,-1.5,-.35,1.32,1.42,n);Pt(t,e,-.33,.33,.1,1.75,.62,1.28,n),Pt(t,e,-.3,.3,1.75,1.8,.7,1.2,s);for(let o of[-.2,.2])Pt(t,e,o-.09,o+.09,1.8,1.83,.98,1.12,F("#f3f0dd"));Pt(t,e,-.4,.4,-1.35,.1,.55,.95,s),Pt(t,e,-.25,.25,-1,-.45,.95,1.1,s),Pt(t,e,-.25,.25,-1.1,-1,1.05,1.55,s);for(let o of[-.55,.55])for(let h of[-1.35,-.15])t.tube([e(o,h,1.35),e(o,h,2.25)],[.035,.035],s,5);Pt(t,e,-.68,.68,-1.6,.15,2.25,2.33,F("#34373a"));for(let o of[-.52,.52])t.tube([e(o,-.1,1.25),e(o,1.5,1.45),e(o,2.2,.55),e(o,2.5,.35)],[.07,.07,.07,.06],n,5);t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,2.55,.72),e(-.9,2.55,.72)],a),t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,3.05,.04),e(-.9,3.05,.04)],a);for(let o of[-.9,.9])t.face([e(o,2.45,.08),e(o,3.05,.04),e(o,2.55,.72)],a)},tank(i,t,e,{color:n="#d9c04c"}){let s=F(n),r=12,a=(h,c)=>Array.from({length:r},(l,u)=>{let f=u/r*mt,d=m=>Math.sign(m)*Math.pow(Math.abs(m),.55);return e(d(Math.cos(f))*.42*c,h,.46+d(Math.sin(f))*.44*c)}),o=[[-.62,.82],[-.56,1],[-.22,1],[-.18,.93],[-.12,1],[.12,1],[.18,.93],[.22,1],[.56,1],[.62,.82]].map(h=>a(...h));o.slice(1).forEach((h,c)=>h.forEach((l,u)=>t.face([o[c][u],o[c][(u+1)%r],h[(u+1)%r],l],s))),t.face(o[0],s),t.face(o.at(-1),s),Va(t,e,0,.1,.88,.97,.14,F("#2b2c2e"))},tub(i,t,e,{color:n="#b9d6da"}){let s=F(n),r=F("#7c4a33"),a=F("#dfeeee");Pt(t,e,-.52,.52,-.36,-.34,.06,.6,s),Pt(t,e,-.52,.52,.34,.36,.06,.6,s),Pt(t,e,-.52,-.5,-.36,.36,.06,.6,s),Pt(t,e,.5,.52,-.36,.36,.06,.6,s),Pt(t,e,-.5,.5,-.34,.34,.05,.16,a);for(let[o,h,c,l]of[[-.56,.56,-.4,-.32],[-.56,.56,.32,.4],[-.56,-.48,-.4,.4],[.48,.56,-.4,.4]])Pt(t,e,o,h,c,l,.6,.65,a);for(let o of[-.365,.365])t.face([e(-.1,o,.08),e(.5,o,.08),e(.5,o,.52),e(.12,o,.4),e(-.05,o,.22)],r)},well(i,t,e,{size:n=1,high:s=.86}){let r=(o,h,c)=>e(o*n,h*n,c/.86*s),a=F("#8d8576");t.tube([r(0,0,0),r(0,0,.86)],[.76*n,.76*n],a,20),t.tube([r(0,0,.86),r(0,0,.5)],[.66*n,.66*n],F("#6d675c"),20);for(let o=0;o<20;o++){let h=o/20*mt,c=(o+1)/20*mt,l=(u,f)=>r(Math.cos(u)*f,Math.sin(u)*f,.86);t.face([l(h,.66),l(c,.66),l(c,.76),l(h,.76)],F("#a39b8b"))}us(t,r,0,0,.55,.68,F("#4b463d"),20)},hose(i,t,e,{size:n=1,color:s=null},r){let a=(l,u,f)=>e(l*n,u*n,f*n),o=.016*(n>1?1.4:1),h=s||"#8a8577",c=s||"#6b7880";for(let l=0;l<7;l++){let u=.36+r()*.34,f=(r()-.5)*.25,d=(r()-.5)*.25;t.tube(Array.from({length:19},(m,x)=>{let p=x/18*mt;return a(f+Math.cos(p)*u,d+Math.sin(p)*u*.72,.03+l*.018+.012*Math.sin(p*3+l))}),()=>o,$(h,c,r()),5)}t.tube(Array.from({length:12},(l,u)=>a(.6+u*.17,.2+.22*Math.sin(u*.8),.03)),()=>o,F(h),5)},reel(i,t,e){let n=F("#dcdad1"),s=F("#3b3f42");for(let r of[-.17,.17]){for(let a=0;a<16;a++){let o=a/16*mt,h=(a+1)/16*mt,c=(l,u)=>e(r,Math.cos(l)*u,.38+Math.sin(l)*u);t.face([c(o,.22),c(h,.22),c(h,.3),c(o,.3)],n)}t.tube([e(r,-.28,.02),e(r,0,.38),e(r,.28,.02)],[.022,.022,.022],n,5)}t.tube([e(-.16,0,.38),e(.16,0,.38)],[.24,.24],s,14)},tap(i,t,e){Pt(t,e,-.07,.07,-.07,.07,0,.95,F("#e3dfd2")),t.tube([e(0,.06,.82),e(0,.18,.82),e(0,.2,.74)],[.018,.018,.018],F("#b9a25a"),5),Pt(t,e,-.35,.35,.15,.65,0,.08,F("#a9a397"))},crate(i,t,e,{color:n="#e3961f",n:s=1},r){for(let a=0;a<s;a++){let o=a?(r()-.5)*.05:0;rp(t,(h,c,l)=>e(h+o,c,l+a*.31),a%3===2?$(n,"#8d7a3a",.25):F(n))}},bin(i,t,e,{color:n="#cfcdbb",size:s=1}){let r=F(n),a=s;t.tube([e(0,0,0),e(0,0,.72*a)],[.24*a,.31*a],r,12),us(t,e,0,0,.66*a,.29*a,F("#4d4a43"),12)},compost(i,t,e){let n=F("#5f9f90");t.tube([e(0,0,0),e(0,0,.55),e(0,0,.8)],[.46,.38,.31],n,14),Va(t,e,0,0,.8,.88,.33,n)},pallet(i,t,e,{color:n="#2f62ad"}){let s=F(n);for(let r=0;r<6;r++)Pt(t,e,-.55+r*.19,-.55+r*.19+.15,-.55,.55,.1,.14,s);for(let r of[-.52,-.06,.4])Pt(t,e,-.55,.55,r,r+.12,0,.1,s)},bricks(i,t,e,{long:n=4},s){let r=Math.max(1,Math.round(n/.42));for(let a=0;a<r;a++)for(let o of a%3===2?[0]:[-.16,.16]){let h=-n/2+(a+.5)*n/r,c=2+Math.floor(s()*4);for(let l=0;l<c;l++){let u=(s()-.5)*.05;Pt(t,e,o-.15+u,o+.15+u,h-.19,h+.19,l*.062,l*.062+.056,$("#7d7e7c","#a3a39f",s()))}}},canes(i,t,e,{long:n=2.2,color:s="#3f9a72",n:r=12,tall:a=0},o){for(let h=0;h<r;h++){let c=(o()-.5)*.35,l=(o()-.5)*.35;t.tube(a?[e(c-.1,0,0),e(l*2.2+.25,.2,a)]:[e(c,-n/2,.03+o()*.08),e(l,n/2,.03+o()*.08)],[.011,.011],F(s),4)}},logs(i,t,e,{long:n=2.6},s){for(let r=0;r<26;r++){let a=.1+Math.floor(r/7)*.17,o=(r%7-3)*.2+(s()-.5)*.1,h=(s()-.5)*.6;t.tube([e(o*n/1.6,-.55+h*.4,a),e(o*n/1.6+(s()-.5)*.5,.55+h*.4,a+(s()-.5)*.16)],[.07+s()*.05,.05+s()*.05],$("#4c4238","#7b6c5c",s()),6)}for(let r=0;r<60;r++){let a=e((s()-.5)*n,(s()-.5)*1.1+.5,.35+s()*.35);i.straw.add(be(a.x,a.y,a.z,(s()-.5)*2,s()*mt,(s()-.5)*2,.55+s()*.4),$("#7b7163","#a39a88",s()))}},heap(i,t,e,{long:n=1.6},s){for(let r=0;r<34;r++){let a=s()*mt,o=.5+s()*.8,h=(s()-.5)*n,c=(s()-.5)*n*.6,l=.05+s()*.45;t.tube([e(h-Math.cos(a)*o/2,c-Math.sin(a)*o/2,l*.5),e(h,c,l+.05),e(h+Math.cos(a)*o/2,c+Math.sin(a)*o/2,l*.6)],[.018,.014,.006],$("#6b5442","#957a60",s()),4)}},cover(i,t,e){let n=F("#a9bcc0"),s=F("#80563f");t.face([e(-.85,-.6,.08),e(.85,-.6,.08),e(.72,-.5,.72),e(-.72,-.5,.72)],n),t.face([e(.85,.6,.08),e(-.85,.6,.08),e(-.72,.5,.72),e(.72,.5,.72)],n);for(let r of[-1,1])t.face([e(r*.85,-.6,.08),e(r*.85,.6,.08),e(r*.72,.5,.72),e(r*.72,-.5,.72)],n);Pt(t,e,-.95,.95,-.68,.68,0,.08,F("#c0c8c6"));for(let r of[-1,1])t.face([e(-1,r*.68,.72),e(1,r*.68,.72),e(1,0,.92),e(-1,0,.92)],s)},trays(i,t,e,{n=12,color:s="#2f3133"}){for(let r=0;r<n;r++)Pt(t,e,-.31,.31,-.16,.16,r*.055,r*.055+.045,F(s))},seedlings(i,t,e,{long:n=2.4},s){Pt(t,e,-.35,.35,-n/2,n/2,.02,.08,F("#3a3b3c"));for(let r=0;r<n*70;r++){let a=e((s()-.5)*.62,(s()-.5)*n,.08);i.dot.add(be(a.x,a.y+.05,a.z,-1+s()*2,s()*mt,s(),.07+s()*.04),$("#4d8a3a","#8dbb5a",s()))}},boards(i,t,e,n,s){for(let r=0;r<5;r++){let a=-.5+r*.16;t.face([e(a,-.75,0),e(a,.75,0),e(a-.45,.75,1.75+s()*.15),e(a-.45,-.75,1.75)],$("#64584f","#8f8073",s()))}},shelf(i,t,e,{long:n=2},s){let r=F("#cfd0c8");for(let a of[-.4,.4])for(let o of[-n/2,0,n/2])t.tube([e(a,o,0),e(a,o,1.45)],[.022,.022],r,5);for(let a=0;a<5;a++)for(let o of[-.4,.4])t.tube([e(o,-n/2,.2+a*.29),e(o,n/2,.2+a*.29)],[.018,.018],r,4)},bench(i,t,e,{long:n=2.2},s){Pt(t,e,-.6,.6,-n/2,n/2,.62,.7,F("#36506e"));for(let r of[-.5,.5])for(let a of[-n/2+.1,n/2-.1])Pt(t,e,r-.04,r+.04,a-.04,a+.04,0,.62,F("#3b3f42"));for(let r=0;r<9;r++){let a=(s()-.5)*.8,o=(s()-.5)*(n-.4),h=.12+s()*.14;Pt(t,e,a-h,a+h,o-h,o+h,.7,.8+s()*.35,$("#9a8464","#d8cfb8",s()))}},barrow(i,t,e){let n=F("#4b5a6e");t.face([e(-.3,-.45,.55),e(.3,-.45,.55),e(.24,.3,.35),e(-.24,.3,.35)],n);for(let s of[-1,1])t.face([e(s*.3,-.45,.55),e(s*.24,.3,.35),e(s*.36,.45,.68),e(s*.4,-.5,.75)],n);t.face([e(-.24,.3,.35),e(.24,.3,.35),e(.36,.45,.68),e(-.36,.45,.68)],n);for(let s of[-.25,.25])t.tube([e(s,-1,.62),e(s,-.3,.42),e(s*.4,.55,.2)],[.018,.018,.018],F("#4f6fa0"),5);Zi(t,e,0,.6,.19,.04,F("#2a2b2d"),F("#9a9a94"))},pot(i,t,e,{color:n="#d8577e",size:s=1,tall:r=0},a){let o=s;t.tube([e(0,0,.28*o),e(0,0,.62*o)],[.17*o,.23*o],F(n),12),us(t,e,0,0,.58*o,.21*o,F("#4a3d33"),12);for(let c=0;c<4;c++){let l=c/4*mt;t.tube([e(Math.cos(l)*.17*o,Math.sin(l)*.17*o,.34*o),e(Math.cos(l)*.2*o,Math.sin(l)*.2*o,0)],[.008,.008],F("#35383a"),3)}if(r){for(let c=0;c<7;c++){let l=c*2.4,u=(.12+.3*a())*r,f=[0,.35,.7,1].map(d=>e(Math.cos(l)*u*Math.pow(d,1.2),Math.sin(l)*u*Math.pow(d,1.2),.56*o+r*d*(.62+.38*(c*.37%1))));t.tube(f,[.012,.01,.007,.004],F("#5f6048"),4);for(let d=0;d<13;d++){let m=.25+.75*a(),x=f[0].clone().lerp(f[3],m),p=[x.x+(a()-.5)*.17,x.y+(a()-.5)*.12,x.z+(a()-.5)*.17],g=$("#4a5f3c","#8f9c62",a());i.near.add(be(...p,a()*2-1,a()*mt,a()-.5,.075+a()*.04),g),d%3===0&&i.far.add(be(...p,a()*2-1,a()*mt,a()-.5,.17),g)}}return}let h=e(0,0,1.05*o);t.tube([e(0,0,.55*o),h],[.018,.012],F("#5d5140"),5),i.crown(t,h.x,h.y,h.z,.32*o,.34*o,.32*o,a,{lo:"#566b42",hi:"#98a566",size:.1,many:60,dark:"#455637"})},net(i,t,e,{long:n=2,color:s="#2a66b0"},r){for(let a=0;a<10;a++){let o=(r()-.5)*n;t.tube([e(o-.4,(r()-.5)*.6,.05),e(o,(r()-.5)*.5,.14+r()*.12),e(o+.4,(r()-.5)*.6,.05)],[.03,.08,.03],$(s,"#e8ecec",r()*.5),5)}},sheet(i,t,e,{long:n=1.6,color:s="#eceae4"},r){let h=r()*9,c=(l,u)=>{let f=l/9-.5,d=u/6-.5,m=1-Math.pow(Math.max(Math.abs(f),Math.abs(d))*2,3);return e(f*n*(1+.15*Math.sin(u*2+h)),d*n*.6*(1+.2*Math.sin(l*1.7+h)),.015+m*(.1+.12*Math.abs(Math.sin(l*2.3+h)*Math.cos(u*1.9+h))))};for(let l=0;l<9;l++)for(let u=0;u<6;u++)t.face([c(l,u),c(l+1,u),c(l+1,u+1),c(l,u+1)],$(s,"#8f9088",r()*.4))},panel(i,t,e,{long:n=1,high:s=1.9,color:r="#3f8088"},a){for(let o=0;o<5;o++){let h=-n/2+o*n/5;t.face([e(h,0,.03),e(h+n/5,0,.03),e(h+n/5,.03*(o%2),s-.05*a()),e(h,.03*((o+1)%2),s-.05*a())],$(r,"#26494e",a()*.35))}},ladder(i,t,e,{long:n=2.6,tall:s=0}){let r=F("#b9bcb8");for(let o of[-.24,.24]){let h=(c,l=0)=>s?e(o,c*n*.35,.04+c*s+l):e(o,-n/2+c*n,.12+l);t.tube([h(0),h(1)],[.028,.028],r,4)}let a=Math.round(n/.3);for(let o=1;o<a;o++){let h=o/a;t.tube(s?[e(-.24,h*n*.35,.04+h*s),e(.24,h*n*.35,.04+h*s)]:[e(-.24,-n/2+h*n,.12),e(.24,-n/2+h*n,.12)],[.02,.02],r,4)}},carrier(i,t,e){let n=F("#b2434a"),s=F("#2b2c2e"),r=F("#3a3936");for(let a of[-.42,.42])Pt(t,e,a-.13,a+.13,-1,1,.05,.42,r),Zi(t,e,a,.9,.22,.13,r,F("#77736a")),Zi(t,e,a,-.9,.22,.13,r,F("#77736a"));Pt(t,e,-.55,.55,-1.15,.35,.5,.6,n);for(let a of[-.55,.53])for(let o of[.62,.86,1.1])Pt(t,e,a,a+.03,-1.15,.35,o,o+.06,n);Pt(t,e,-.55,.55,-1.15,-1.12,.6,1.1,n),Pt(t,e,-.34,.34,.72,1.2,.42,.95,n),t.face([e(-.34,1.2,.95),e(.34,1.2,.95),e(.26,.8,1.12),e(-.26,.8,1.12)],n),Pt(t,e,-.52,.52,1.12,1.24,.4,.56,n);for(let a of[-.24,.24])Pt(t,e,a-.07,a+.07,1.2,1.23,.66,.8,F("#efeadb"));Pt(t,e,-.24,.24,.36,.62,.62,.98,s);for(let a of[-.48,.48])t.tube([e(a,.35,.6),e(a,.35,1.62)],[.028,.028],n,5);for(let a of[1.3,1.62])t.tube([e(-.48,.35,a),e(.48,.35,a)],[.028,.028],n,5);t.tube([e(0,.85,1.1),e(0,.72,1.28)],[.02,.02],s,4),us(t,e,0,.72,1.29,.17,s,12)},crawler(i,t,e){let n=F("#b0705a"),s=F("#3a3836");for(let r of[-.38,.38])Pt(t,e,r-.12,r+.12,-.75,.75,.04,.32,s);Pt(t,e,-.42,.42,-.7,.7,.34,.62,n),Pt(t,e,-.4,.02,-.1,.6,.62,1.12,n),Pt(t,e,.1,.4,-.55,.25,.62,.98,n),Pt(t,e,.14,.36,.2,.5,.62,1.2,n),Pt(t,e,.16,.34,.46,.52,1,1.16,F("#ece8da"));for(let r of[-.3,.3])t.tube([e(r,-.6,.6),e(r,-1,1.05)],[.02,.02],s,4)},plow(i,t,e){let n=F("#4c4f52"),s=F("#d8bf3a");Pt(t,e,-.95,.95,-.06,.06,.72,.86,n);for(let r of[-.8,.8])Pt(t,e,r-.12,r+.12,-.12,.12,.7,.98,n),t.tube([e(r,0,.7),e(r*1.02,.12,.3)],[.05,.05],s,5),t.face([e(r-.05,.06,.34),e(r+.05,.06,.34),e(r+.03,.24,.03),e(r-.03,.24,.03)],F("#7a4a34"));for(let r of[-.38,.38])t.tube([e(r,0,.8),e(r*.9,-.1,.05)],[.035,.035],ep(),5),t.tube([e(r*.9,-.35,.04),e(r*.9,.35,.04)],[.03,.03],ep(),5);for(let r of[-.25,.25])t.tube([e(r,0,.86),e(r*.7,-.15,1.15)],[.04,.04],n,5)},van(i,t,e,{color:n="#24395c"}){np(i,t,e,{color:n,long:3.7,wide:1.62,floor:.24,wheels:[-1.22,1.2,.31],body:[[-1.8,.26],[-1.85,.5],[-1.83,1.02],[1.18,1.02],[1.62,.9],[1.82,.62],[1.8,.26]],cabin:[[-1.83,1.02],[-1.72,1.6],[-1.55,1.74],[.35,1.76],[.62,1.68],[1.18,1.02]],roof:.64,rear:[.08,.8],side:[[-1.45,1.08],[-1.42,1.54],[.32,1.6],[.86,1.08]],posts:[-.62,.18],lamp:[.8,1.1],band:"#b9241f",glow:"#e23a30"})},wagon(i,t,e,{color:n="#17191c"}){np(i,t,e,{color:n,long:4.45,wide:1.74,floor:.22,wheels:[-1.28,1.26,.32],body:[[-2.16,.3],[-2.22,.52],[-2.18,.92],[1.05,.92],[1.95,.8],[2.2,.6],[2.18,.24]],cabin:[[-2.18,.92],[-1.78,1.42],[-1.5,1.52],[.1,1.54],[.36,1.48],[1.05,.92]],roof:.62,rear:[.1,.86],side:[[-1.72,.98],[-1.42,1.38],[.12,1.42],[.72,.98]],posts:[-.86,-.06],lamp:[.66,.9],band:"#2a2c30",glow:"#c9302b"})},keitruck(i,t,e,{color:n="#dadad3"}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=F(n),o=F("#26282a"),h=F("#20272b"),c=F("#b52b24");hu(r,e,[[.18,.42],[.18,1.68],[.32,1.77],[1.02,1.77],[1.2,1.68],[1.56,.98],[1.64,.86],[1.64,.36],[1,.34]],l=>l<1?.735:pt(.735,.6,(l-1)/.77),a),li(r,e,[[-.52,.168,1.18],[.52,.168,1.18],[.48,.168,1.56],[-.48,.168,1.56]],h),li(r,e,[[-.62,1.545,1.02],[.62,1.545,1.02],[.56,1.225,1.64],[-.56,1.225,1.64]],h);for(let l of[-1,1])li(r,e,[[l*.742,.42,1.02],[l*.742,1.38,1.02],[l*.655,1.12,1.6],[l*.655,.42,1.6]],h);for(let l of[-1,1]){for(let u of[.34,1.3])li(r,e,[[l*.739,u,.42],[l*.739,u+.012,.42],[l*.739,u+.012,1],[l*.739,u,1]],F("#8f8f88"));li(r,e,[[l*.744,.4,.88],[l*.744,.52,.88],[l*.744,.52,.91],[l*.744,.4,.91]],o)}Pt(r,e,-.71,.71,-1.65,.12,.6,.68,a);for(let l of[-1,1])Pt(r,e,l*.71-.02,l*.71+.02,-1.65,.12,.66,.95,a);Pt(r,e,-.73,.73,-1.68,-1.64,.62,.95,a),Pt(r,e,-.7,.7,-1.62,.1,.68,.69,F("#8d8d86"));for(let l of[.7,.8,.9])Pt(r,e,-.72,.72,-1.7,-1.68,l,l+.012,F("#b5b5ae"));for(let l of[-.55,.55])r.tube([e(l,.1,.68),e(l,.1,1.62)],[.022,.022],a,5);for(let l of[1.15,1.62])r.tube([e(-.55,.1,l),e(.55,.1,l)],[.022,.022],a,5);Pt(t,e,-.4,.4,-1.55,1.4,.34,.58,o),Pt(r,e,-.72,.72,-1.66,-1.6,.44,.58,a);for(let l of[-1,1])Pt(t,e,l*.6-.11,l*.6+.11,-1.7,-1.66,.46,.56,c),Pt(t,e,l*.4-.05,l*.4+.05,-1.7,-1.66,.46,.56,F("#d98a2b")),Pt(t,e,l*.63-.1,l*.63+.1,-1.52,-1.49,.1,.4,o);li(t,e,[[-.165,-1.71,.4],[.165,-1.71,.4],[.165,-1.71,.565],[-.165,-1.71,.565]],F("#d9b52c"));for(let l of[-.62,.62])for(let u of[-1.12,1.02])Zi(t,e,l,u,.27,.07,F("#1d1e20"),F("#8f918f"))},aircon(i,t,e,{high:n=.12}){let s=F("#dcdad0"),r=F("#77797a"),a=n;Pt(t,e,-.4,.4,-.15,.15,a+.06,a+.62,s);for(let o of[-.3,.3])Pt(t,e,o-.03,o+.03,-.17,.17,a,a+.06,F("#8d8f8d"));t.face(Array.from({length:18},(o,h)=>e(-.09+Math.cos(h/18*mt)*.23,.156,a+.34+Math.sin(h/18*mt)*.23)),r);for(let o=1;o<9;o++){let h=a+.11+o*.051,c=Math.sqrt(Math.max(0,.053-(h-a-.34)**2));c>.02&&t.tube([e(-.09-c,.165,h),e(-.09+c,.165,h)],[.006,.006],s,3)}t.tube([e(.36,0,a+.6),e(.36,-.05,a+1.02),e(.3,-.12,a+1.14),e(.05,-.3,a+1.2)],[.035,.035,.035,.035],F("#e4e2d9"),7)},antenna(i,t,e,{high:n=6}){let s=F("#83878a"),r=n;t.tube([e(0,0,r-.6),e(0,0,r+2)],[.028,.022],s,6);let a=(o,h=0,c=0)=>e(h,-.45+o*1.35,r+1.55+o*1+c);t.tube([a(0),a(1)],[.02,.016],s,5);for(let o=0;o<13;o++){let h=o/12;t.tube([a(h,-.26+h*.1),a(h,.26-h*.1)],[.009,.009],s,3)}for(let o of[-.18,.18])t.tube([a(0,-.24,o),a(0,.24,o)],[.009,.009],s,3);t.face(Array.from({length:16},(o,h)=>e(Math.cos(h/16*mt)*.24,.16+Math.sin(h/16*mt)*.05,r+.32+Math.sin(h/16*mt)*.29)),F("#c9ccca")),t.tube([e(0,0,r+.3),e(0,.12,r+.32)],[.03,.03],s,5),t.tube([e(0,.14,r+.05),e(0,.44,r+.22)],[.012,.012],s,4);for(let[o,h]of[[1.9,.9],[-1.9,.9],[1.6,-1.8],[-1.6,-1.8]])t.tube([e(0,0,r+1.3),e(o,h,r-.25)],[.005,.005],s,3)},mailpost(i,t,e,n,s){let r=F("#3a3f44"),a=F("#b3b6b6"),o=F("#8b8f90");Pt(t,e,-.42,.42,-.22,.22,0,.2,F("#6d7275"));for(let c of[-.36,.36])for(let l of[-.13,.13])t.tube([e(c,l,.16),e(c,l,1.22)],[.012,.012],r,4);for(let c of[-.36,.36])for(let l=0;l<7;l++)t.tube([e(c,-.12,.34+l*.12),e(c,0,.42+l*.12),e(c,.12,.34+l*.12)],[.008,.012,.008],r,3);for(let c=0;c<6;c++)t.tube([e(-.36,-.12+c*.048,.66),e(.36,-.12+c*.048,.66)],[.006,.006],r,3);Pt(t,e,-.27,.27,-.15,.15,.92,1.32,a),Pt(t,e,-.28,.28,.15,.165,1.18,1.33,F("#c7cacb")),Pt(t,e,-.27,.27,.15,.158,1.155,1.175,o),Pt(t,e,.02,.2,.158,.162,1.09,1.15,F("#ecebe5")),t.tube([e(-.02,.02,.2),e(-.02,.02,.4)],[.085,.11],F("#c98a5b"),12);let h=e(-.02,.02,.52);i.crown(t,h.x,h.y,h.z,.2,.13,.17,s,{lo:"#3f5a35",hi:"#7d9a55",size:.055,many:240,dark:"#3d5233"});for(let c=0;c<4;c++){let l=e(-.18+c*.12,.06*(c%2),.62+c%3*.05);for(let u=0;u<4;u++)i.dot.add(be(l.x,l.y,l.z,u*1.5,u*2.1,u,.055),$("#d2264a","#ee5f7e",s()))}},tote(i,t,e,{color:n="#d98791"}){let s=F("#7f8284"),r=F(n),a=$(n,"#ffffff",.12),o=(h,c,l,u)=>[e(-l,-u,c),e(l,-u,c),e(l,u,c),e(-l,u,c)][h];for(let h=0;h<4;h++){let c=(h+1)%4;t.face([o(h,0,.19,.3),o(c,0,.19,.3),o(c,.4,.23,.35),o(h,.4,.23,.35)],s),t.face([o(h,.38,.255,.38),o(c,.38,.255,.38),o(c,.46,.245,.37),o(h,.46,.245,.37)],a),t.face([o(h,.46,.235,.36),o(c,.46,.235,.36),o(c,.56,.18,.3),o(h,.56,.18,.3)],r)}t.face([0,1,2,3].map(h=>o(h,.56,.18,.3)),a),Pt(t,e,-.11,.12,-.16,.06,.56,.565,F("#ddd6c4"))},boots(i,t,e){let n=F("#1f2123");for(let s of[-.1,.1])t.tube([e(s,-.03,.06),e(s,-.03,.3)],[.05,.062],n,9),us(t,e,s,-.03,.3,.055,F("#3b3d3f"),9),t.tube([e(s,-.07,.045),e(s,.14,.045)],[.045,.04],n,8)},carton(i,t,e,{size:n=1}){let s=F("#9d8a72"),r=n;Pt(t,e,-.24*r,.24*r,-.18*r,.18*r,0,.4*r,s);for(let a of[-1,1])t.face([e(-.24*r,a*.18*r,.4*r),e(.24*r,a*.18*r,.4*r),e(.24*r,a*.3*r,.5*r),e(-.24*r,a*.3*r,.5*r)],$("#9d8a72","#cdbb9f",.35))},porchlight(i,t,e,{high:n=2.7}){let s=F("#d9d6c8"),r=n;t.tube([e(0,0,r),e(0,.1,r)],[.05,.05],F("#7a3b30"),8),t.tube([e(0,.08,r),e(0,.12,r),e(0,.2,r),e(0,.26,r),e(0,.285,r)],[.06,.1,.115,.08,.01],F("#efeee6"),10);for(let a=0;a<6;a++){let o=a/6*mt,h=c=>e(Math.cos(o)*.125*Math.sin(c),.2-Math.cos(c)*.1,r+Math.sin(o)*.125*Math.sin(c));t.tube([h(.7),h(1.5),h(2.4),h(3.1)],[.007,.007,.007,.007],s,3)}},shrine(i,t,e,n,s){let r=(o=.5)=>$("#5e6058","#8f8d82",o),a=(o,h,c,l,u)=>Pt(t,e,-o,o,-h,h,c,l,r(u),1);a(.62,.55,0,.3,.1),a(.5,.43,.3,.56,.25),a(.36,.32,.56,.66,.6),a(.3,.27,.66,.78,.35),a(.24,.21,.78,1.2,.7),Pt(t,e,-.12,.12,.205,.215,.84,1.14,F("#35352f")),a(.3,.27,1.2,1.27,.5);for(let o of[-1,1])t.face([e(-.46,o*.4,1.27),e(.46,o*.4,1.27),e(.36,0,1.62),e(-.36,0,1.62)],r(.3));for(let o of[-1,1])t.face([e(o*.46,-.4,1.27),e(o*.46,.4,1.27),e(o*.36,0,1.62)],r(.55));t.face([e(-.46,-.4,1.27),e(.46,-.4,1.27),e(.46,.4,1.27),e(-.46,.4,1.27)],r(0)),Pt(t,e,-.4,.4,-.06,.06,1.6,1.72,r(.6));for(let o of[-1,1])t.tube([e(o*.3,0,1.7),e(o*.38,0,1.82),e(o*.44,0,1.96)],[.05,.045,.02],r(.75),5),t.tube([e(o*.12,0,1.7),e(o*.12,0,1.84)],[.045,.045],r(.65),6);Pt(t,e,-.4,.4,.72,1.02,0,.09,r(.5))},statue(i,t,e,n,s){let r=F("#a9a48f"),a=h=>Ga(t,h.x,h.y,h.z,.115,.1,.11,r,()=>.02),o=(h,c,l,u)=>Ga(t,h.x,h.y,h.z,c,l,u,r,()=>.02);t.tube([e(0,0,0),e(0,0,.1),e(0,0,.12)],[.17,.15,.12],F("#7b776a"),10),o(e(0,0,.24),.13,.15,.13);for(let h of[-1,1])o(e(h*.07,.09,.15),.045,.05,.06),t.tube([e(h*.075,-.01,.52),e(h*.1,-.01,.6)],[.045,.008],r,5);o(e(0,.02,.44),.155,.125,.14),a(e(0,.1,.41));for(let h of[-1,1])us(t,(c,l,u)=>e(c,.158,u+l),h*.055,0,.475,.016,F("#3d3b34"),8)},stones(i,t,e,{long:n=3,wide:s=2},r){let a=Math.round((n+s)*2/.34);for(let o=0;o<a;o++){let h=o/a*mt,c=Math.cos(h)*s/2*(.94+r()*.1),l=Math.sin(h)*n/2*(.94+r()*.1),u=e(c,l,.05),f=.12+r()*.1;Ga(t,u.x,u.y,u.z,f,.09+r()*.07,f*(.8+r()*.5),$("#54524a","#8a877b",r()),r)}for(let o=0;o<n*s*46;o++){let h=r()*mt,c=Math.sqrt(r())*.46,l=e(Math.cos(h)*c*s,Math.sin(h)*c*n,.012+r()*.05);i.dot.add(be(l.x,l.y,l.z,(r()-.5)*.9,r()*mt,(r()-.5)*.9,.075+r()*.06),$("#5d4334","#a9805c",r()))}for(let o=0;o<n*s*3;o++){let h=r()*mt,c=Math.sqrt(r())*.42,l=e(Math.cos(h)*c*s,Math.sin(h)*c*n,0);i.straw.add(be(l.x,l.y,l.z,(r()-.5)*2.4,r()*mt,(r()-.5)*2,.25+r()*.25),$("#6b5442","#9a8063",r()))}},laundry(i,t,e,{long:n=2.8}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=F("#a9adad"),o=F("#8f8b80"),h=n/2-.45;for(let c of[-h,h]){for(let l=0;l<4;l++){let u=[[-1,-1],[1,-1],[1,1],[-1,1]],[f,d]=u[l],[m,x]=u[(l+1)%4];t.face([e(f*.27,c+d*.2,0),e(m*.27,c+x*.2,0),e(m*.15,c+x*.11,.12),e(f*.15,c+d*.11,.12)],o)}Pt(t,e,-.15,.15,c-.11,c+.11,.11,.12,o),r.tube([e(-.03,c,.1),e(-.03,c,1.22),e(-.09,c,1.33),e(-.22,c,1.38),e(-.46,c,1.39)],[.022,.022,.022,.022,.022],a,7),r.tube([e(.03,c,.1),e(.03,c,1.48),e(.09,c,1.59),e(.22,c,1.64),e(.5,c,1.65)],[.022,.022,.022,.022,.022],a,7)}for(let[c,l,u,f]of[[-.4,1.425,a,0],[.2,1.685,a,.1],[.44,1.69,F("#8a6b57"),-.15]])r.tube([e(c,-n/2+f,l),e(c,n/2+f,l)],[.017,.017],u,6)},coldroom(i,t,e,{wide:n=2.7,long:s=1.8,high:r=2}){let a=n/2,o=s/2,h=F("#bdb5a0"),c=F("#cfc9b7"),l=F("#9b9382"),u=F("#b9bcbd"),f=F("#4b4e4c");Pt(t,e,-a,a,-o,o,.04,r,h),Pt(t,e,-a-.015,a+.015,-o-.015,o+.015,r-.05,r,c),Pt(t,e,-a-.01,a+.01,-o-.01,o+.01,0,.07,l);for(let p of[-1,1])for(let g=1;g<Math.round(n/.9);g++){let _=-a+g*n/Math.round(n/.9);Pt(t,e,_-.006,_+.006,p*o-.006,p*o+.006,.07,r-.05,l)}for(let p of[-1,1])for(let g=1;g<Math.round(s/.9);g++){let _=-o+g*s/Math.round(s/.9);Pt(t,e,p*a-.006,p*a+.006,_-.006,_+.006,.07,r-.05,l)}let d=-.08*n,m=.42;Pt(t,e,d-m-.05,d+m+.05,o,o+.015,.05,r-.14,l),Pt(t,e,d-m,d+m,o,o+.055,.1,r-.18,F("#c8c0ab")),Pt(t,e,d+m-.02,d+m+.05,o+.05,o+.09,r*.47,r*.47+.07,u),Pt(t,e,d+m-.22,d+m+.02,o+.09,o+.115,r*.47+.015,r*.47+.055,u);for(let p of[.4,r-.5])Pt(t,e,d-m-.07,d-m+.05,o+.04,o+.075,p,p+.1,u);let x=d+m+.24;Pt(t,e,x-.07,x+.07,o,o+.05,r*.7,r*.7+.24,f),Pt(t,e,x-.045,x+.045,o+.05,o+.054,r*.7+.15,r*.7+.2,F("#e0402f")),Pt(t,e,x-.07,x+.07,o,o+.006,r*.7-.17,r*.7-.05,F("#ece8dc")),Pt(t,e,a*.35,a*.85,-o*.55,o*.05,r,r+.36,f);for(let p=0;p<6;p++)Pt(t,e,a*.36,a*.84,o*.05,o*.05+.012,r+.04+p*.05,r+.06+p*.05,F("#8b8f8d"));Pt(t,e,a*.02,a*.28,-o*.5,-o*.1,r,r+.2,F("#3b3e3d")),t.tube([e(a+.02,o*.2,r-.35),e(a+.1,o*.1,r-.42),e(a+.16,-o*.2,r-.95),e(a+.1,-o*.8,.75)],[.018,.018,.018,.018],F("#8c7a58"),5)},tyres(i,t,e,{long:n=2},s){let r=F("#2a2a29"),a=F("#7b7a74"),o=F("#34373a"),h=F("#a5463c"),c=n/2,l=(u,f,d,m,x)=>Zi(t,(p,g,_)=>e(u+p*Math.cos(d)-g*Math.sin(d),m+p*Math.sin(d)+g*Math.cos(d),_+f),0,0,.29,.09,x,a);for(let u of[-c,0,c])for(let f of[-.22,.22]){t.tube([e(u,f,0),e(u,f,1.32)],[.018,.018],o,6);for(let d of[.12,.8])Pt(t,e,u-.03,u+.03,f-.03,f+.03,d-.03,d+.03,h)}for(let u of[.12,.8])for(let f of[-.22,.22])t.tube([e(-c,f,u),e(c,f,u)],[.018,.018],o,6);for(let u of[.13,.81])for(let f=0;f<Math.floor(n/.3);f++)(u<.5||f%4!==3)&&l(-c+.18+f*.29,u,(s()-.5)*.16,0,$("#242423","#3d3b38",s()));for(let u=0;u<4;u++)l(-c-.26-u*.21,0,.1*u,.05,$("#5e5a56","#8a827b",s()))},icebox(i,t,e){let n=F("#e6e6e0");Pt(t,e,-.27,.27,-.28,.28,0,1.3,n),Pt(t,e,-.265,.265,.28,.31,.03,.74,n),Pt(t,e,-.265,.265,.28,.31,.77,1.28,n);for(let s of[.6,.84])Pt(t,e,.18,.22,.31,.335,s,s+.12,F("#a8aaa6"));Pt(t,e,-.24,.22,-.2,.18,1.3,1.56,F("#d4d5cf")),Pt(t,e,-.22,.06,.18,.185,1.33,1.53,F("#2b2e30"))},worktable(i,t,e,{long:n=1.8},s){let r=F("#b08e63"),a=n/2;Pt(t,e,-.45,.45,-a,a,.7,.725,F("#8c7259"));for(let o of[-.38,.38])t.face([e(o,-a,.62),e(o,a,.62),e(o,a,.7),e(o,-a,.7)],r);for(let o of[-.38,.38])for(let h of[-a+.08,a-.08])Pt(t,e,o-.045,o+.045,h-.045,h+.045,0,.7,r);for(let o=0;o<6;o++){let h=(s()-.5)*.6,c=(o/5-.5)*(n-.4),l=.07+s()*.1;Pt(t,e,h-l,h+l,c-l*1.2,c+l*1.2,.725,.75+s()*.1,F(["#c9a878","#dfe3e0","#2f5f9c","#d8b43a","#e2ddd0","#8fa27b"][o]))}},dried(i,t,e,{high:n=3,n:s=80},r){for(let a=0;a<s;a++){let o=r()*mt,h=Math.sqrt(r())*.62,c=Math.cos(o)*h*1.4,l=Math.sin(o)*h,u=.45+r()*.75,f=(r()-.5)*.3;t.tube([e(c*.6,l*.6,n),e(c,l,n-u*.5),e(c+f,l+f*.6,n-u)],[.004,.004,.009],$("#6f6245","#a3956e",r()),3)}},striplight(i,t,e,{high:n=2.6,long:s=1.25}){let r=s/2;Pt(t,e,-.06,.06,-r,r,n,n+.05,F("#d9dad2")),t.tube([e(0,-r+.04,n-.02),e(0,r-.04,n-.02)],[.016,.016],F("#f4f4ec"),6);for(let a of[-r+.1,r-.1])t.tube([e(0,a,n+.05),e(0,a,n+.45)],[.006,.006],F("#6d6a62"),3)},window(i,t,e,{wide:n=1.4,high:s=.95,tall:r=.95}){let a=e(0,0,0),o=i.at(a.x,-a.z).get("tarp"),h=n/2,c=r||.95,l=F("#a9a294");o.face([e(-h,.012,s),e(h,.012,s),e(h,.012,s+c),e(-h,.012,s+c)],F("#dbe5e8")),o.face([e(h,.012,s),e(-h,.012,s),e(-h,.012,s+c),e(h,.012,s+c)],F("#dbe5e8"));for(let u of[-h,0,h])Pt(t,e,u-.025,u+.025,0,.05,s-.03,s+c+.03,l);for(let u of[s-.05,s+c])Pt(t,e,-h-.03,h+.03,0,.06,u,u+.05,l)},deck(i,t,e,{long:n=1.6},s){for(let r=0;r<7;r++){let a=-.36+r*.105;Pt(t,e,a,a+.09,-n/2,n/2,.4,.44,$("#6e685e","#938c80",s()))}for(let r of[-n/2+.18,n/2-.18]){Pt(t,e,-.34,.34,r-.04,r+.04,.32,.4,F("#5d574d"));for(let a of[-.28,.28])Pt(t,e,a-.05,a+.05,r-.05,r+.05,0,.34,F("#5d574d"))}},niwaki(i,t,e,{high:n=3.6,color:s="dark"},r){let a=s==="gold",o=a?{lo:"#75823f",hi:"#c2b95c",dark:"#565f38"}:{lo:"#3d4d3c",hi:"#6f8258",dark:"#333f33"},h=F("#6b5b4c"),c=u=>e(.22*Math.sin(u*4+n),.16*Math.cos(u*5),u*n*.86);t.tube(Array.from({length:7},(u,f)=>c(f/6)),u=>.13*(1-.6*u),h,7);let l=[[0,0,1,.62],...Array.from({length:6},(u,f)=>{let d=.4+f*.09,m=f*2.4+n;return[Math.cos(m)*(1.25-d*.55),Math.sin(m)*(1.25-d*.55),d,.6-.18*d+r()*.12]})];for(let[u,f,d,m]of l){let x=e(u,f,d*n*.95);if(u||f){let p=c(oe(d-.12,0,1));t.tube([p,N(pt(p.x,x.x,.5),pt(p.y,x.y,.35),pt(p.z,x.z,.5)),x],[.06,.05,.03],h,5)}i.crown(t,x.x,x.y+.08,x.z,m,m*.42,m,r,{...o,needle:!0,size:a?.13:.11,many:75})}},camellia(i,t,e,{high:n=2.8,wide:s=1.1,color:r=null},a){let o=e(0,0,n*.56);if(t.tube([e(0,0,0),o],[.07,.05],F("#6f6355"),6),i.crown(t,o.x,o.y,o.z,s,n*.46,s,a,{lo:"#36463a",hi:"#667a57",size:.12,many:48}),i.specks(o.x,o.y,o.z,s,n*.46,s,!r&&(i.month<5||i.month>10)?22:0,.09,["#b3202c","#e0485a"],a,-.35),r&&(i.month<5||i.month>10))for(let h=0;h<52;h++){let c=pt(-.8,.95,a()),l=a()*mt,u=Math.sqrt(1-c*c),f=$(r,"#f3c4c8",a()*.55),d=o.x+u*Math.cos(l)*s*1.02,m=o.y+c*n*.47,x=o.z+u*Math.sin(l)*s*1.02;t.tube([N(d,m-.034,x),N(d,m-.012,x),N(d,m+.02,x),N(d,m+.036,x)],[.012,.04,.034,.006],f,5);for(let p=0;p<3;p++)i.dot.add(be(d,m,x,p*2.1,a()*mt,p,.062),f)}},citrus(i,t,e,{high:n=2.2,wide:s=1},r){if(s>n*.6){for(let[o,h,c,l]of[[-.52,.05,.46,.62],[.05,.12,.56,.66],[.58,-.02,.44,.58]]){let u=e(o*s,h*s,c*n);t.tube([e(o*.2,0,0),u],[.05,.03],F("#6f6355"),5),i.crown(t,u.x,u.y,u.z,s*l,n*.42,s*l*.8,r,{lo:"#46603c",hi:"#93a85e",size:.11,many:46}),i.specks(u.x,u.y,u.z,s*l,n*.4,s*l*.8,i.month<3||i.month>9?3:0,.1,["#ee8a1c","#f6a93a"],r,-.6)}return}let a=e(0,0,n*.54);t.tube([e(0,0,0),a],[.06,.045],F("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#46603c",hi:"#86a05c",size:.12,many:46}),i.specks(a.x,a.y-.1,a.z,s,n*.42,s,i.month<3||i.month>9?18:0,.1,["#ee8a1c","#f6a93a"],r,-.35)},evergreen(i,t,e,{high:n=5,wide:s=1.8},r){t.tube([e(0,0,0),e(.1,0,n*.5)],[.14,.09],F("#5d5145"),7);for(let[a,o,h,c]of[[0,0,.66,.86],[.5,.3,.48,.8],[-.5,-.2,.52,.78],[.1,-.5,.42,.7]]){let l=e(a*s*.7,o*s*.7,h*n);i.crown(t,l.x,l.y,l.z,s*c*.8,n*.3*c*1.1,s*c*.8,r,{lo:"#33433a",hi:"#617556",size:.17,many:24})}},bush(i,t,e,{high:n=.9,wide:s=.8,long:r=0,color:a="#5e7d3c"},o){let h=e(0,0,n*.42),c=e(1,0,0).sub(e(0,0,0)),l=r?Math.max(1,Math.round(r/s/1.1)):1;for(let u=0;u<l;u++){let f=l>1?(u/(l-1)-.5)*(r-s*1.6):0,d=$(a,"#34382f",.5),m=$(a,"#c9c795",.16);i.crown(t,h.x+c.x*f,h.y,h.z+c.z*f,s*(.95+o()*.1),n*.58*(.92+o()*.16),s*.95,o,{lo:"#"+d.getHexString(),hi:"#"+m.getHexString(),size:.078,many:84})}},mahonia(i,t,e,{high:n=1.6},s){for(let r=0;r<7;r++){let a=r*2.4,o=.15+s()*.45,h=e(Math.cos(a)*o,Math.sin(a)*o,n*(.5+s()*.42));if(t.tube([e(Math.cos(a)*o*.3,Math.sin(a)*o*.3,0),h],[.025,.018],F("#7b6a50"),4),i.crown(t,h.x,h.y-.12,h.z,.42,.34,.42,s,{lo:"#415a44",hi:"#86a067",size:.17,many:34}),i.month<4||i.month>10)for(let c=0;c<7;c++){let l=c*.9;for(let u=0;u<7;u++)i.dot.add(be(h.x+Math.cos(l)*(.05+u*.03),h.y+.2+u*.035,h.z+Math.sin(l)*(.05+u*.03),s()*3,s()*mt,s()*3,.055),$("#e3c21e","#f3e068",s()))}}},bare(i,t,e,{high:n=4,wide:s=1,color:r="#6a5d52"},a){let o=e(0,0,0),h=i.month;i.bare(t,o.x,o.z,n,a,{colour:r,wide:s,depth:n>3?4:3,leaves:h>3&&h<11?["#4c7a34","#93b552"]:h===11?["#c0672a","#dba23c"]:null})},fern(i,t,e,{high:n=1.6},s){for(let r=0;r<26;r++){let a=e((s()-.5)*1.1,(s()-.5)*1.1,-.02);i.straw.add(be(a.x,a.y,a.z,(s()-.5)*.3,s()*mt,(s()-.5)*.3,n*(.7+s()*.4)),$("#7f9a3a","#d0a83e",s()))}}};Object.assign(ap,tp({block:Pt,disc:us,can:Va,wheel:Zi,crate:rp,pane:li,core:Ga}));var ip={concrete:["#c3bcae",0,()=>"#a9a398"],leaf:["#9c7d62",.1],lawn:["#cdb78c",.25,i=>i>4&&i<11?"#93a066":"#b5a68e"],moss:["#a6a588",.5],gravel:["#ded7c8",0],soil:["#d9c6ae",0],green:["#a3aa90",.8],leafy:["#97a492",1]};function op(i,t,e,n){if(!t?.length)return[];sp(e);let s=new lu(i,e,n),r=[],a=0;if(t.forEach((o,h)=>{if(o.kind==="patch"&&o.tone==="puddle"){let p=hn(o.ring).at(0,0),g=o.ring.length,_=yn(Array.from({length:g*7},(y,M)=>{let b=Math.floor(M/7),v=M%7/7,[S,w,E,T]=[-1,0,1,2].map(R=>o.ring[(b+R+g)%g]),I=R=>.5*(2*w[R]+(E[R]-S[R])*v+(2*S[R]-5*w[R]+4*E[R]-T[R])*v*v+(3*w[R]-S[R]-3*E[R]+T[R])*v*v*v),P=.86+.3*Ha(M*.6+3,g);return[0,1].map(R=>p[R]+(I(R)-p[R])*P)}),-.008,e.mud,1);_.renderOrder=2,i.add(_);return}if(o.kind==="patch"){let[p,g,_]=ip[o.tone]||ip.soil,y=yn(o.ring,-.034+Math.min(a++,24)*.0011,e.soil(g,p),.3);_&&y.material.color.set(_(n)),y.material.polygonOffset=!0,y.material.polygonOffsetFactor=y.material.polygonOffsetUnits=-.5,i.add(y);return}if(o.kind==="hedge"){let{high:p=.85,wide:g=.9,color:_="#5c7440"}=o,y=Le(900+h*13),M=$(_,"#34402f",.5),b=$(_,"#a3a869",.36);o.line.slice(1).forEach(([v,S],w)=>{let[E,T]=o.line[w],I=Math.hypot(v-E,S-T),P=oe(Math.round(I/Math.max(.8,g*.7)),1,200);for(let R=0;R<P;R++){let A=(R+.5)/P,B=pt(E,v,A)+(y()-.5)*.16,z=pt(T,S,A)+(y()-.5)*.16,V=.88+y()*.26;s.crown(s.at(B,z).get("plain"),B,p*.44*V,-z,g*.56*V,p*.54*V,g*.56*V,y,{lo:"#"+M.getHexString(),hi:"#"+b.getHexString(),size:.088,many:Math.min(32,64/(g*g+p*p)),few:5})}});return}if(o.kind==="fence"){let{high:p=1.6,color:g="#cfd2d0"}=o;o.line.slice(1).forEach((_,y)=>{let M=o.line[y],b=ul(M,_),v=s.at(...M),S=F(g);$e(v.get("siding"),b,0,b.l,.05,p,0,S,1.6);for(let w=0;w<=b.l+.01;w+=b.l/oe(Math.round(b.l/2),1,300))Ee(v.get("plain"),b,w-.03,w+.03,0,p+.04,-.03,.03,F("#a7aaa8"));Ee(v.get("plain"),b,0,b.l,p-.03,p+.04,-.03,.03,F("#a7aaa8"))});return}if(o.kind==="canopy"){let{high:p=2.4,tall:g=2.9,color:_="#c9ccca",turn:y=0,n:M=1}=o,b=[Math.sin(y*Us),Math.cos(y*Us)],v=o.ring.map(([A,B])=>A*b[0]+B*b[1]),S=Math.min(...v),w=Math.max(...v),E=A=>pt(g||p,p,(v[A]-S)/(w-S||1)),T=s.at(...o.ring[0]),I=F(M?"#5a4c40":"#8b9092"),P=o.ring.map(([A,B],z)=>N(A,E(z),-B)),R=o.ring.map(([A,B],z)=>N(A,E(z)-.09,-B));T.get("siding").face(P,F(_)),T.get("plain").face(R,F("#5e5650"));{let A=[b[1],-b[0]],B=o.ring.map(([k,q])=>k*A[0]+q*A[1]),z=Math.min(...B),V=Math.max(...B),U=(k,q,X)=>{let H=k.flatMap((K,ot)=>{let et=(ot+1)%k.length;return(K-X)*(k[et]-X)<0?[pt(q[ot],q[et],(X-K)/(k[et]-K))]:[]});return H.length?[Math.min(...H),Math.max(...H)]:null},O=(k,q,X)=>N(A[0]*k+b[0]*q,pt(g||p,p,(q-S)/(w-S||1))-X,-(A[1]*k+b[1]*q)),G=F("#7a6c5e"),D=.035;if(w-S>1.2)for(let k=z+.3;k<V;k+=.62){let q=U(B,v,k);q&&q[1]-q[0]>.3&&T.get("plain").tube([O(k,q[0]+.05,.13),O(k,q[1]-.05,.13)],[D,D],G,4)}for(let k of[.28,.72]){let q=U(v,B,pt(S,w,k));q&&w-S>1.2&&T.get("plain").tube([O(q[0]+.05,pt(S,w,k),.24),O(q[1]-.05,pt(S,w,k),.24)],[.075,.07],F("#85776a"),6)}}o.ring.forEach((A,B)=>{let z=(B+1)%o.ring.length;if(T.get("plain").face([R[B],R[z],P[z],P[B]],I),!M||(v[B]+v[z])/2<pt(S,w,.8))return;let V=o.ring[z],U=Math.hypot(V[0]-A[0],V[1]-A[1]),O=M>1?Math.round(M):oe(Math.round(U/3.4),1,40);for(let G=0;G<=O;G++){let D=pt(.03,.97,G/O),k=pt(A[0],V[0],D)-b[0]*.35,q=pt(A[1],V[1],D)-b[1]*.35;T.get("plain").tube([N(k,0,-q),N(k,p-.05,-q)],[.075,.07],F("#8d857b"),6)}});return}if(o.kind==="wire"){let p=F("#a7a9a6"),g=11,_=o.line.map(([y,M],b)=>{let[v,S]=o.line[b+1]?[o.line[b],o.line[b+1]]:[o.line[b-1]||[y-1,M],o.line[b]],w=Math.hypot(S[0]-v[0],S[1]-v[1])||1,E=[-(S[1]-v[1])/w,(S[0]-v[0])/w],T=s.at(y,M).get("plain"),I=(P,R)=>N(y+E[0]*P,R,-(M+E[1]*P));T.tube([I(0,0),I(0,g)],[.17,.11],p,8);for(let P of[g-.5,g-1.5])T.tube([I(-.9,P),I(.9,P)],[.05,.05],F("#7d8280"),4);return b%2&&T.tube([I(.42,g-3.1),I(.42,g-2.2)],[.24,.24],F("#b9bdbb"),10),[I(-.8,g-.45),I(0,g-.45),I(.8,g-.45),I(-.7,g-1.45),I(.7,g-1.45),I(.1,g-3.6),I(.1,g-4.2)]});_.slice(1).forEach((y,M)=>y.forEach((b,v)=>{let S=_[M][v],w=10,E=S.distanceTo(b)*.022;for(let T=0;T<w;T++)for(let I of[T/w,(T+1)/w])r.push(pt(S.x,b.x,I),pt(S.y,b.y,I)-E*4*I*(1-I),pt(S.z,b.z,I))}));return}let c=ap[o.kind];if(!c)return;let[l,u]=o.at,f=(o.turn||0)*Us,d=Math.sin(f),m=Math.cos(f),x=(p,g,_)=>N(l+g*d+p*m,_,-(u+g*m-p*d));c(s,s.at(l,u).get("plain"),x,o,Le(1e3+h*37+Math.round(l*10)))}),r.length){let o=new nn;o.setAttribute("position",new Je(new Float32Array(r),3));let h=new xi(o,e.cable);h.frustumCulled=!1,i.add(h)}return s.done()}var Ke=N(0,1,0),Ce=(i,t)=>i.clone().multiplyScalar(t),Ie=(i,t,e,n,s,r,a=1)=>{let o=[i.clone()],h=i.clone();for(let c=0;c<r;c++){let l=e+(n-e)*Math.pow((c+.5)/r,a);h.add(N(Math.sin(l)*Math.cos(t),Math.cos(l),Math.sin(l)*Math.sin(t)).multiplyScalar(s/r)),o.push(h.clone())}return o},hi=(i,t,e=.5)=>n=>(i+(1-i)*Rt(.02,t,n))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(n-t)/(1.0001-t)),2.4)),e);function vn(i,t,e,n,s,r,{rib:a=null,cup:o=.2,cols:h=1,wave:c=0,seed:l=0,soft:u=.3,ts:f=null}={}){let d=t.length-1,m=N(-Math.sin(e),0,Math.cos(e)),x=i.p.length/3,p=h===2?[-1,0,1]:[-1,1],g=p.length;t.forEach((_,y)=>{let M=f?f[y]:y/d,b=t[Math.min(y+1,d)].clone().sub(t[Math.max(y-1,0)]).normalize(),v=m.clone().cross(b),S=n(M)*(1+c*.45*Math.sin(M*23+l*2)),w=s.clone().lerp(r,Rt(0,.6,M));p.forEach(E=>i.vertex(_.clone().addScaledVector(m,E*S).addScaledVector(v,Math.abs(E)*S*(o+c*Math.sin(M*9+l+E*1.7))),v.clone().addScaledVector(m,-E*(o+.12)).lerp(Ke,u).normalize(),0,0,E||!a?w:w.clone().lerp(a,.42*(1-M*.6))))});for(let _=0;_<d;_++)for(let y=0;y<g-1;y++){let M=x+_*g+y;i.i.push(M,M+1,M+g,M+g,M+1,M+g+1)}}function wr(i,t,e,{n,L:s,W:r,tilt:a,prof:o,colors:h,rib:c,cup:l=.25,wave:u=.1,bend:f=1.3,y:d=0,foot:m=.03,inner:x=.7,fade:p=null}){let g=e?e>1?.45:.75:1,_=Math.max(3,Math.round(n*g)),y=e?e>1?1.55:1.18:1;for(let M=0;M<_;M++){let b=M/Math.max(1,_-1),v=M*2.4+(t()-.5)*.44,S=s*(1-(1-x)*b)*(.92+t()*.14),w=a[0]+(a[1]-a[0])*b+(t()-.5)*.12,E=An(t,h).lerp(wt(h[1]),b*.55);p&&b<p[1]&&E.lerp(wt(p[0]),.3+t()*.5);let T=N(Math.cos(v)*m,d,Math.sin(v)*m),I=Ce(E,pt(.4,.72,b)),P=e?null:Ie(T,v,w*.55,w*f,S,20,1.2),R=P?cp.map(A=>P[Math.round(A*20)]):Ie(T,v,w*.55,w*f,S,e>1?2:3,1.2);vn(i,R,v,A=>S*r*y*(e>1?[.35,1,.12][Math.round(A*2)]:o(A)),c?I.lerp(wt(c),.16):I,E,{rib:c&&!e?wt(c):null,cup:l,cols:e?1:2,wave:e?0:u,seed:t()*9,ts:e?null:cp})}}var cp=[0,.2,.4,.55,.7,.8,.9,.95,1],wt=i=>i.isColor?i.clone():$(i,i,0);function un(i,t,e,n,s=N(0,0,0),r=null){let a=i.p.length/3,o=t.length-1;t.forEach(([h,c],l)=>{let[u,f]=t[Math.max(0,l-1)],[d,m]=t[Math.min(o,l+1)],x=Math.hypot(d-u,m-f)||1,p=(m-f)/x,g=-(d-u)/x;for(let _=0;_<=e;_++){let y=_/e*mt,M=N(Math.cos(y)*h,c,Math.sin(y)*h),b=N(Math.cos(y)*p,g,Math.sin(y)*p);r&&(M.applyAxisAngle(r[0],r[1]),b.applyAxisAngle(r[0],r[1])),i.vertex(M.add(s),b,0,0,n(l/o,y))}});for(let h=0;h<o;h++)for(let c=0;c<e;c++){let l=a+h*(e+1)+c,u=l+e+1;i.i.push(l,u,l+1,l+1,u,u+1)}}var vi=(i,t,e,n,s,r)=>{let a=r?r>1?3:4:6;un(i,Array.from({length:a+1},(o,h)=>[t*Math.sin(Math.PI*h/a),-t*e*Math.cos(Math.PI*h/a)]),r?r>1?5:7:10,s,n)};function uu(i,t,e,n,s,r,a,o,{span:h=1.25,low:c=2.5,high:l=.1,off:u=.03}={}){let f=i.p.length/3,d=4;for(let m=0;m<=d;m++)for(let x=0;x<=d;x++){let p=m/d,g=x/d*2-1,_=c+(l-c)*p,y=h*(.5+.5*Rt(0,.4,p))*(1-.3*Rt(.75,1,p))/Math.pow(Math.max(.42,Math.sin(_)),.6),M=Math.max(Math.abs(g),Rt(.55,1,p)),b=e*(1+u+.1*M*M*M),v=r+g*y,S=N(Math.sin(_)*Math.cos(v),Math.cos(_)*n,Math.sin(_)*Math.sin(v));i.vertex(N(S.x*b,s+S.y*b,S.z*b),S.clone().addScaledVector(N(-Math.sin(v),0,Math.cos(v)),-g*.35).normalize(),0,0,a.clone().lerp(o,g===0?.42*(1-p*.5):.22*M).multiplyScalar(pt(.62,1,Rt(0,.55,p))))}for(let m=0;m<d;m++)for(let x=0;x<d;x++){let p=f+m*(d+1)+x;i.i.push(p,p+1,p+d+1,p+d+1,p+1,p+d+2)}}function Ye(i,t,e,n,s,r,a,o,h=.2,c=Ke,l=!1){let u=i.p.length/3,f=t.clone().addScaledVector(e,s*.42),d=n.clone().multiplyScalar(.35);if(l){i.vertex(t,c,0,0,a);for(let m of[1,-1])for(let[x,p]of[[.3,.92],[.68,.8]])i.vertex(t.clone().addScaledVector(e,s*x).addScaledVector(n,r*p*m).addScaledVector(Ke,-h*s*x*x),c.clone().addScaledVector(d,m).normalize(),0,0,o);i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Ke,-h*s),c,0,0,o),i.i.push(u,u+1,u+3,u+1,u+2,u+3,u+3,u+2,u+4,u+2,u+5,u+4);return}i.vertex(t,c,0,0,a),i.vertex(f.clone().addScaledVector(n,r),c.clone().add(d).normalize(),0,0,o),i.vertex(t.clone().addScaledVector(e,s).addScaledVector(Ke,-h*s),c,0,0,o),i.vertex(f.clone().addScaledVector(n,-r),c.clone().sub(d).normalize(),0,0,o),i.i.push(u,u+1,u+2,u,u+2,u+3)}function Er(i,t,e,{pairs:n,size:s,slim:r=.42,start:a=.3,tip:o=1.4,thick:h=.003,c,stalk:l,droop:u=.25,ends:f=.45,tube:d=!0}){let m=e.length-1,x=e.slice(1).reduce((g,_,y)=>g+_.distanceTo(e[y]),0),p=Ce(c,.62);d&&i.tube(e,g=>h*(1-.65*g),g=>l.clone().lerp(c,g*.5),3);for(let g=0;g<=n;g++){let _=g===n,y=_?.97:a+(1-a)*(g+.3)/n,M=Math.min(m-1,Math.floor(y*m)),b=e[M].clone().lerp(e[M+1],y*m-M),v=e[M+1].clone().sub(e[M]).normalize(),S=v.clone().cross(Ke);S.length()<.05&&S.set(1,0,0),S.normalize();let w=S.clone().cross(v).normalize().lerp(Ke,.35).normalize(),E=x*s*(_?o:f+(1-f)*Math.sin(Math.PI*(.25+.6*g/Math.max(1,n-1))))*(.88+t()*.22);for(let T of _?[0]:[-1,1]){let I=v.clone().multiplyScalar(T?.5:1).addScaledVector(S,T).addScaledVector(Ke,(t()-.4)*.2).normalize();Ye(i,b,I,I.clone().cross(w).normalize(),E,E*r,p,c.clone().lerp(wt("#9dbd68"),t()*.3),u,w,!0)}}}function Os(i,t,e,n,s,r,a,o,h,c=.3,l=2){let u=N(Math.cos(e)*Math.cos(n),-Math.sin(n),Math.sin(e)*Math.cos(n)),f=N(-Math.sin(e),0,Math.cos(e)),d=f.clone().cross(u),m=i.p.length/3,x=(p,g,_)=>{let y=-c*Math.max(0,p)*Math.max(0,p)+.12*g*g-.1*Math.max(0,-p),M=d.clone().addScaledVector(u,2*c*Math.max(0,p)*.6).addScaledVector(f,-.3*g).lerp(Ke,.2).normalize();i.vertex(t.clone().addScaledVector(u,p*s).addScaledVector(d,y*s).addScaledVector(f,g*s),M,0,0,_)};x(0,0,h);for(let p=1;p<=l;p++)for(let g=0;g<a;g++){let _=g/a*mt,y=_<Math.PI?_:_-mt,M=r(y)*p/l,b=g%2?0:.12;x(Math.cos(y)*M,Math.sin(y)*M,h.clone().lerp(o,oe(.35+p/l*.65-b*2,0,1)))}for(let p=0;p<a;p++)i.i.push(m,m+1+p,m+1+(p+1)%a);for(let p=0;p<l-1;p++)for(let g=0;g<a;g++){let _=m+1+p*a+g,y=m+1+p*a+(g+1)%a;i.i.push(_,_+a,y,y,_+a,y+a)}}function Yn(i,t,e,n,s,r,a=5){let o=t()*mt,h=N((t()-.5)*.8,1,(t()-.5)*.8).normalize(),c=N(1,0,0).addScaledVector(h,-h.x).normalize(),l=h.clone().cross(c);for(let u=0;u<a;u++){let f=o+u/a*mt,d=c.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)),m=c.clone().multiplyScalar(-Math.sin(f)).addScaledVector(l,Math.cos(f)),x=i.p.length/3;i.vertex(e,h,0,0,r),i.vertex(e.clone().addScaledVector(d,n*.7).addScaledVector(m,n*.42),h,0,0,s),i.vertex(e.clone().addScaledVector(d,n),h,0,0,s),i.vertex(e.clone().addScaledVector(d,n*.7).addScaledVector(m,-n*.42),h,0,0,s),i.i.push(x,x+1,x+2,x,x+2,x+3)}}function br(i,t,{n:e,long:n,wide:s,tall:r,w:a,lean:o,low:h,high:c},l=1){a*=l;for(let u=0;u<e;u++){let f=(t()-.5)*n,d=(t()-.5)*s,m=t()*mt,x=Math.cos(m),p=Math.sin(m),g=N(x*.3,1,p*.3).normalize(),_=i.p.length/3,y=r*(.72+t()*.3),M=An(t,c);i.vertex(N(f-p*a,0,d+x*a),g,0,0,h),i.vertex(N(f+p*a,0,d-x*a),g,0,0,h),i.vertex(N(f+x*o,y,d+p*o),g,0,0,M),i.i.push(_,_+1,_+2)}}var Zn=(i,t)=>un(i,[[t,-.004],[t*.8,.008],[0,.012]],8,()=>$("#6b5541","#6b5541",0)),Nt=(i,t)=>i[t],Oe=(i,t,e)=>n=>e*(1-Rt(i,t,Math.abs(n))),y_=i=>t=>(t=Math.abs(t),i===0?.23*Rt(.075,.21,t)-.055*Rt(.32,.49,t):i===1?.17*Rt(.075,.21,t)-.055*Rt(.32,.49,t):i===2?.03+.025*Rt(.04,.25,t)-.015*Rt(.35,.5,t):i===3?.255*(1-Rt(.075,.43,t)):.36*(1-Rt(.075,.43,t)));function v_(i,t,e,n){let s=Nt([.165,.34,.42,.47,.52],e),r=Nt([.0026,.005,.0075,.01,.0118],e),a=Nt([2,4,5,6,6],e),o=Nt([.02,.035,.04,.045,.055],e),h=t()*mt;n||i.tube([N(0,-.02,0),N(0,o*1.2,0)],()=>r*1.05,c=>$("#e3e8c4","#9dbb7e",c),5);for(let c=0;c<a;c++){let l=c/Math.max(1,a-1),u=h+(c%2?0:Math.PI)+(t()-.5)*.8,f=(s-o)*(.8+.28*Math.sin(l*2.4))*(.92+t()*.16),d=(.52-.36*l)*(.8+t()*.4),m=$("#4a8655","#5f9c74",t()),x=Ce($("#a8c088","#4f8c66",.55),n?.52:.66),p=m.clone().lerp(wt("#86b070"),n?.15:.4).multiplyScalar(n?.88:1),g=e>1&&t()<.2?.55:0;n?Gn(i,u,f*Math.cos(d*.8)+o,f*Math.sin(d)*1.05,r*1.5,0,0,g*.3,x,p,2):i.tube(Ie(N(Math.cos(u)*r*.3,o*(.6+.4*l),Math.sin(u)*r*.3),u,d*.35,d*1.25+g,f,4,1.5),[r*.72,r*1.05,r*1.02,r*.72,r*.06],_=>_<.5?x.clone().lerp(m,_*2):m.clone().lerp(p,_*2-1),3)}}function S_(i,t,e,n){let s=Nt([.032,.125,.25,.39,.44],e),r=Nt([2,3,6,9,10],e);if(!e){for(let o of[0,Math.PI])Gn(i,o+.2,.012,s,.003,0,0,0,wt("#6da23d"),wt("#8fbf58"),1);return}!n&&e>2&&un(i,[[.018,-.01],[.016,.012],[.006,.022]],6,o=>$("#e58a3c","#8aa04a",o));let a=n?Math.round(r*1.5):r;for(let o=0;o<a;o++){let h=o/Math.max(1,a-1),c=o*2.4+(t()-.5)*.6,l=.88-.62*h+(t()-.5)*.16,u=s*(.78+.26*Math.sin(h*2.6))*(.9+t()*.18),f=$("#48852f","#86b651",(n?.12:.18)+.5*h*t()+t()*.2),d=Ce(f,n?.6:.5),m=Ie(N(0,0,0),c,l*.35,l*1.7+.15,u,n?2:4,1.3);if(vn(i,m,c,x=>n?u*[.015,.075,.01][Math.round(x*2)]:.0022*(1-x*.6),d,f,{cup:.1}),!n)for(let x=0;x<5;x++){let p=.38+x*.145,g=Math.min(3,Math.floor(p*4)),_=m[g].clone().lerp(m[g+1],p*4-g),y=m[g+1].clone().sub(m[g]).normalize(),M=N(-Math.sin(c),0,Math.cos(c)),b=u*.26*Math.pow(Math.sin(Math.PI*(.24+.15*x)),.8);for(let v of[-1,1]){let S=y.clone().multiplyScalar(.6).addScaledVector(M,v*.85).addScaledVector(Ke,(t()-.4)*.3).normalize(),w=f.clone().lerp(wt("#93bd5c"),t()*.5);Ye(i,_,S,S.clone().cross(Ke).normalize(),b,b*.13,d,w,.12);for(let E of[-.7,.7]){let T=S.clone().addScaledVector(S.clone().cross(Ke).normalize(),E).normalize();Ye(i,_.clone().addScaledVector(S,b*.35),T,T.clone().cross(Ke).normalize(),b*.6,b*.1,d,w,.12)}}}}}function b_(i,t,e,n){let s=Nt([.17,.23,.46,.66,.6],e),r=Nt([.0022,.004,.0075,.0095,.008],e),a=Nt([3,4,7,9,8],e),o=Nt([0,0,.014,.034,.043],e),h=e===4&&t()<.8,c=t()*mt,l=e===4?.35+t()*.4:e===3?.04:0;n<2&&Zn(i,Math.max(.034,o*1.15)),o&&n<2&&vi(i,o,.9,N(0,o*.35,0),(f,d)=>$("#c79a62","#e6d3aa",Rt(.4,1,f)*.6+.2*Math.abs(Math.sin(d*5))),n);let u=o?o*1.15:.01;for(let f=0;f<a;f++){let d=f/Math.max(1,a-1),m=(s-u)*(.7+.34*Math.sin(d*2.7))*(.9+t()*.18),x=$("#4a8138","#5a9163",t()).lerp(wt("#c9b06a"),l*(.5+t()*.6)),p=Ce($("#a9c26c","#5a9163",.6),.7),g=x.clone().lerp(wt("#c3b56e"),e>3?.5:e>2?.2:.12);if(h){let M=c+(t()-.5)*.8,b=Ie(N(0,u,0),M,.5,1.75,m,4,.5);b.forEach(v=>{v.y=Math.max(v.y,.012+.012*d)}),n?vn(i,[b[0],b[2],b[4]],M,v=>r*1.5*(1-v*.8),p,g,{cup:.1}):i.tube(b,[r*.8,r*1,r*.9,r*.6,r*.05],v=>x.clone().lerp(g,v),3);continue}let _=c+(f%2?0:Math.PI)+(t()-.5)*1.5,y=(.72-.55*d)*(e===1?1.25:1);n?Gn(i,_,m*Math.cos(y*.8)+u,m*Math.sin(y),r*1.5,0,0,.06,p,g,2):i.tube(Ie(N(0,u*.8,0),_,y*.4,y*1.35+(t()<.25&&e>1?.8:0),m,4,1.6),[r*.72,r*1.1,r*1,r*.68,r*.05],M=>M<.4?p.clone().lerp(x,M*2.5):x.clone().lerp(g,(M-.4)*1.6),3)}}function w_(i,t,e,n){let s=Nt([0,0,0,.066,.097],e),r=Nt([.1,.2,.3,.31,.31],e),a=Nt([5,9,14,14,13],e);if(wr(i,t,n,{n:a,L:r,W:.45,tilt:Nt([[1,.35],[1.25,.3],[1.42,.22],[1.55,1],[1.6,1.25]],e),prof:hi(.3,.56),colors:["#4f8162","#7da67f"],rib:"#d3dfc2",cup:.24,wave:.13,bend:e<3?1.1:1,y:.015,foot:.01+.005*e,inner:e<3?.62:.74,fade:e===4?["#a8a95e",.12]:null}),!s)return;let o=.016+s*.74;if(vi(i,s*.98,.76,N(0,o,0),h=>$("#658c66","#8db58a",Rt(.2,.8,h)),n),!n)for(let h=0;h<5;h++)uu(i,t,s,.76,o,h*2.4+(t()-.5)*.4,$("#77a57a","#94bb90",t()),wt("#c3d8b8"),{off:.02+.014*(5-h),high:-.42+.1*h,low:2.6})}function E_(i,t,e,n){let[s,r]=Nt([[0,0],[0,0],[0,0],[1.5,.078],[1.7,.1]],e),a=Nt([.11,.23,.34,.36,.37],e),o=Nt([5,11,17,16,16],e);if(wr(i,t,n,{n:o,L:a,W:.31,tilt:Nt([[.95,.3],[1.1,.25],[1.05,.12],[1.18,.34],[1.3,.4]],e),prof:hi(.42,.66),colors:["#467f34","#7bad50"],rib:"#f1f2df",cup:.3,wave:.2,bend:1.2,y:.01,foot:.006+.0035*e,inner:.7,fade:e===4?["#b4ad62",.16]:null}),!r)return;let h=.01+r*s*.95;if(vi(i,r*.97,s,N(0,h,0),c=>$("#a7bd7e","#7fa856",Rt(.2,.9,c)),n),!n)for(let c=0;c<6;c++)uu(i,t,r,s,h,c*2.4+(t()-.5)*.4,$("#689a46","#8ab463",t()),wt("#d3dcb0"),{span:.95,low:2.75,high:-.3+.12*(c%3),off:.02+.012*(6-c)})}function T_(i,t,e,n){let s=Nt([0,0,0,.062,.084],e),r=Nt([.085,.145,.195,.205,.21],e),a=Nt([5,10,16,14,12],e);if(n<2&&Zn(i,.042),wr(i,t,n,{n:a,L:r,W:.5,tilt:Nt([[1,.3],[1.15,.2],[1.25,.15],[1.4,.7],[1.48,.95]],e),prof:hi(.25,.66,.42),colors:["#5d9340","#8bb95c"],rib:"#e3ebc3",cup:.26,wave:.34,bend:1.15,y:.008,foot:.004+.002*e,inner:.65}),!s)return;let o=.008+s*.74;if(vi(i,s*.97,.75,N(0,o,0),h=>$("#b4cc84","#9ac468",h),n),!n)for(let h=0;h<6;h++)uu(i,t,s,.75,o,h*2.4+(t()-.5)*.4,$("#8bbb54","#b0d27c",t()),wt("#d3e1a8"),{off:.03+.014*(6-h),high:-.25+.12*(h%3),low:2.6})}function A_(i,t,e,n){let s=Nt([.04,.07,.14,.26,.33],e),r=Nt([.12,.26,.44,.53,.55],e),a=Nt([0,0,0,.04,.074],e),o=Nt([5,9,14,15,15],e),h=n?n>1?6:10:o,c=.009+.0035*e;n<2&&i.tube([N(0,-.01,0),N(0,s*.55,0),N(0,s+.02,0)],()=>c,f=>$("#8fae7d","#a9c49a",f),n?4:6);let l=f=>f<.3?.12+.08*Math.abs(Math.sin(f*22)):.2+.8*Rt(.3,.55,f)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(f-.6)/.4001),2.3)))-.19*Rt(.8,1,f);for(let f=0;f<h;f++){let d=f/Math.max(1,h-1),m=f*2.4+(t()-.5)*.4,x=r*(.8+.25*Math.sin(d*2.6))*(1-(e<3?.3:.42)*d),p=1.15-(e<3?.8:e===3?.5:.32)*d+(t()-.5)*.14,g=$("#46785f","#6f9a80",t()),_=Ie(N(Math.cos(m)*.01,s*(.25+.72*d),Math.sin(m)*.01),m,p*.7,p*1.25+.15,x,n?n>1?2:3:6,1.4);vn(i,_,m,y=>x*.24*(n>1?[.25,1.35,.2][Math.round(y*2)]:l(y)*(n?1.2:1)),Ce($("#a8bd98","#5b866a",.75),pt(.5,.85,d)),g,{rib:n?null:wt("#c3d2ba"),cup:.2,cols:n?1:2,wave:n?0:.18,seed:t()*9})}if(!a)return;let u=s+a*.75;if(n)return vi(i,a,.8,N(0,u,0),f=>$("#33573a","#557f50",f),n);for(let f=0,d=e===4?15:9;f<d;f++){let m=Math.sqrt((f+.5)/d),x=f*2.4,p=m*1.35,g=N(Math.sin(p)*Math.cos(x),Math.cos(p)*.8,Math.sin(p)*Math.sin(x)),_=a*(e===4?.36:.42);un(i,Array.from({length:5},(y,M)=>[_*Math.sin(Math.PI*M/4)*(1+.1*(M%2)),-_*Math.cos(Math.PI*M/4)]),6,(y,M)=>$("#3b6643","#6d9763",y*.6+.25*Math.abs(Math.sin(M*3+f))),g.multiplyScalar(a-_*.55).add(N(0,u,0)))}}function R_(i,t,e,n){let s=Nt([.03,.075,.14,.22,.27],e),r=Nt([2,4,7,10,12],e);if(!e){for(let h of[0,Math.PI])Gn(i,h+t()*.4,.012,s,.0028,0,0,0,wt("#79b04c"),wt("#9cc76a"),1);return}let a=n?Math.ceil(r*.5):r,o=Nt([0,[1,.3],[1,.2],[.95,.12],[.9,.1]],e);for(let h=0;h<a;h++){let c=h/Math.max(1,a-1),l=h*2.4+(t()-.5)*.44,u=s*(1-.25*c)*(.92+t()*.14),f=o[0]+(o[1]-o[0])*c,d=$("#3b7a3a","#5f9f4c",t()),m=Ie(N(0,.003,0),l,f*.55,f*1.35,u,n?2:4,1.2);vn(i,m,l,x=>u*.25*(n?[.12,1.05,.25][Math.round(x*2)]:[.07,.09,.85,1,.1][Math.round(x*4)]),Ce($("#8fbf62","#4f9440",.3),pt(.45,.8,c)),d,{cup:.16})}}function C_(i,t,e,n){let s=Nt([.035,.15,.28,.38,.41],e),r=Nt([2,5,9,14,17],e),a=Nt([0,0,.006,.05,.11],e),o=Nt([0,.003,.009,.028,.04],e);if(!e){for(let c of[0,Math.PI])Ye(i,N(0,.012,0),N(Math.cos(c+.3),.35,Math.sin(c+.3)).normalize(),N(-Math.sin(c+.3),0,Math.cos(c+.3)),s,s*.45,wt("#6aa53e"),wt("#92c25c"),.2);return}a>.02&&un(i,[[o,-.03],[o*.99,a*.55],[o*.88,a*.92],[o*.4,a+.004]],n?n>1?5:7:12,c=>$("#f0efe2","#a9c67c",Rt(.35,.95,c)*.75));let h=n?n>1?6:Math.round(r*.65):r;for(let c=0;c<h;c++){let l=c/Math.max(1,h-1),u=c*2.4+(t()-.5)*.5,f=1-.72*l+(t()-.5)*.16,d=s*(.8+.28*Math.sin(l*2.5))*(.9+t()*.16),m=$("#41803a","#6ba548",t()),x=Ie(N(Math.cos(u)*o*.3,a,Math.sin(u)*o*.3),u,f*.5,f*1.35+.1,d,n?n>1?2:3:6,1.3);n?vn(i,x,u,p=>d*.17*(n>1?[.2,1,.3][Math.round(p*2)]:[.15,.7,1.05,.35][Math.round(p*3)]),Ce(m,.5),m,{cup:.12}):Er(i,t,x,{pairs:e===1?3:6,size:e>1?.18:.22,slim:.3,start:.2,tip:1.7,thick:.0012*(1+e*.55),c:m,stalk:wt("#a9c77c"),droop:.12})}}function I_(i,t,e,n){let s=Nt([.035,.13,.29,.52,.42],e),r=Nt([1,3,4,5,4],e),a=Nt([2,5,8,10,9],e),o=e===4?.75:0;for(let h=0;h<(n>1?Math.min(3,r):r);h++){let c=mt*h/r+(t()-.5)*.8,l=(.12+t()*.28)*(e===4?2.4:1),u=Ie(N(Math.cos(c)*.012*(r>1),-.01,Math.sin(c)*.012*(r>1)),c,l*.5,l*1.3,s*(.88+t()*.2)+.01,4,1.4),f=$("#7ea257","#b9a566",o);n<2&&i.tube(u,m=>(.003+.0012*e)*(1-.5*m),()=>f,3);let d=n?n>1?3:Math.ceil(a*.6):a;for(let m=0;m<d;m++){let x=.22+.76*(m+.5)/d,p=Math.min(3,Math.floor(x*4)),g=u[p].clone().lerp(u[p+1],x*4-p),_=c+m*2.4,y=Math.min(.26,.055+s*.42)*(.75+.4*Math.sin(x*2.6))*(.85+t()*.25),M=1.05-.45*x+o*.8,b=$("#45803d","#73a955",t()).lerp(wt("#ab9a58"),o*(.3+t()*.8)).multiplyScalar(pt(.72,1,x));if(n){let v=N(Math.sin(M*1.1)*Math.cos(_),Math.cos(M*1.1),Math.sin(M*1.1)*Math.sin(_));Ye(i,g,v,N(-Math.sin(_),0,Math.cos(_)),y*(n>1?1.5:1.1),y*(n>1?.62:.42),Ce(b,.6),b,.3)}else Er(i,t,Ie(g,_,M*.7,M*1.4+.2,y,3,1.2),{pairs:2,size:.34,slim:.36,start:.35,tip:1.2,thick:.0022,c:b,stalk:wt("#8fae62"),droop:.2,ends:.7,tube:!1})}if(e===3&&n<2)for(let m=0;m<(n?1:4);m++){let x=u[4].clone().add(N((t()-.5)*.08,.02+t()*.05,(t()-.5)*.08));Yn(i,t,x,n?.03:.018,wt("#f3eef8"),wt("#e8c04a"),n?3:5)}}}function P_(i,t,e,n){let s=Nt([.06,.26,.56,1.3,.95],e),r=Nt([1,3,5,7,5],e),a=Nt([.035,.13,.23,.34,.28],e),o=e===4,h=c=>.62+.3*Math.exp(-((c/.38)**2))+.16*Math.cos(c)**2+.07*Math.exp(-(((Math.abs(c)-2.45)/.4)**2))-.5*Math.exp(-(((Math.abs(c)-Math.PI)/.2)**2));for(let c=0;c<r;c++){let l=c/Math.max(1,r-1),u=c*2.4+(t()-.5),f=(.42-.34*l)*(o?1.5:1),d=s*(.72+.32*Math.sin(.6+l*1.6))*(.92+t()*.14),m=Ie(N(Math.cos(u)*.012,-.01,Math.sin(u)*.012),u,f*.3,f*1.5,d,n?2:5,1.3),x=.004+.0032*(e+1),p=o?$("#7f9650","#bfa964",t()*.95):$("#4b9144","#80b862",t());i.tube(m,g=>x*(1.35-.95*g),g=>$("#b7c98a","#7fa65a",Rt(.05,.5,g)).multiplyScalar(pt(.6,1,g)),n?3:5),Os(i,m.at(-1),u+(t()-.5)*.5,.55+(t()-.4)*.4+(o?.3:0),a*(.85+t()*.23)*(.8+.3*Math.sin(.5+2.2*l)),h,n?n>1?7:9:16,p,Ce(p,.92).lerp(wt("#cfe0ac"),.35),.32,n?1:2)}}function pl(i,t,e,n,s,r,a,o,h=.012){let c=t()*9,l=Array.from({length:s+1},(u,f)=>N(h*Math.sin(f*1.1+c)*(f?1:0),e*f/s,h*Math.cos(f*1.3+c)*(f?1:0)));return r<2&&i.tube(l,u=>n*(1.1-.6*u),u=>$(a,o,u),r?3:5),u=>{let f=Math.min(s-1,Math.floor(u*s));return l[f].clone().lerp(l[f+1],u*s-f)}}function L_(i,t,e,n){let s=Nt([.22,.55,1,1.5,1.75],e);n<2&&Zn(i,.05);let r=pl(i,t,s,.004+.0022*e,n?5:12,n,"#7e9a55","#8fb560"),a=Nt([0,0,0,.12,.24],e),o=Math.max(5,Math.round(s/.078)),h=n?Math.max(4,Math.round(o*(n>1?.6:.8))):o;for(let c=0;c<h;c++){let l=(c+.7)/h;if(l<a)continue;let u=c*2.4+(t()-.5)*.6,f=Math.min(.4,.11+s*.36)*(.6+.5*Math.sin(Math.PI*Math.min(1,.28+.62*(1-l))))*(.88+t()*.22),d=$("#356b34","#5c8f45",t()*.8+l*.2).multiplyScalar(pt(.75,1,l)),m=Ie(r(l),u,1+(t()-.5)*.3,1.95,f,n?2:5,1.2);n?vn(i,m,u,x=>f*(n>1?.34:.26)*[.25,1,.3][Math.round(x*2)],Ce(d,.65),d,{cup:.05}):Er(i,t,m,{pairs:4,size:.36,slim:.38,start:.2,tip:1.15,thick:.0032,c:d,stalk:wt("#7f9f56"),droop:.15,ends:.6})}for(let c=0;c<Nt([0,1,3,5,6],e);c++){let l=.34+c*.255;if(l>s-.06)continue;let u=(t()<.5?0:Math.PI)+Math.PI/2+(t()-.5)*1.4,f=r(l/s).add(N(Math.cos(u)*.075,-.035,Math.sin(u)*.075)),d=Nt([0,0,1.1-c,3-c,5.2-c],e);for(let m=0;m<(n?2:4);m++){let x=u+(m-1.5)*1.5,p=f.clone().add(N(Math.cos(x)*.035,-.028*m,Math.sin(x)*.035));if(d<=0){n<2&&Yn(i,t,p,n?.03:.02,wt("#f0d24a"),wt("#e0b030"),n?3:5);continue}let g=Math.min(.045,.022+.009*d)*(n?1.25:1),_=e===3?0:d>3.4?2:d>2.6&&m<2?1:0,y=["#a9c670","#dd8c42","#d23a26"][_];(n<2||_)&&vi(i,g,.84,p.add(N(0,-g,0)),M=>$(y,_?"#a8542c":"#8fae45",Rt(.75,1,M)*.6),n?2:1)}}}function D_(i,t,e,n){let s=Nt([.16,.6,1.1,1.6,1.8],e);n<2&&Zn(i,.05);let r=.21,a=m=>(m.z-=m.y*r,m),o=pl(i,t,.001,.001,1,2),h=26,c=t()*9,l=m=>a(N(.03*Math.sin(m*h*.55+c)*Math.min(1,m*4),m*s,0));n<2&&i.tube(Array.from({length:n?5:11},(m,x)=>l(x/(n?4:10))),m=>.0055*(1.1-.5*m),()=>wt("#7ea257"),n?3:4);let u=Math.max(4,Math.round(s/.068)),f=n?Math.max(4,Math.round(u*(n>1?.55:.8))):u,d=m=>.78+.16*Math.cos(m*5)*(Math.abs(m)<2.3?1:.3)+.1*Math.cos(m)-.62*Math.exp(-(((Math.abs(m)-Math.PI)/.28)**2));for(let m=0;m<f;m++){let x=(m+.8)/f;if(e===4&&x<.14)continue;let p=l(Math.min(1,x)),g=Math.PI/2+(m%2?1.15:-1.15)*(.5+t()*.75),_=Nt([.075,.1,.122,.122,.122],e)*(.55+.5*Rt(0,.3,1-x))*(.85+t()*.25)*(n>1?1.35:1),y=$("#4a8a40","#7bb258",t()).multiplyScalar(pt(.8,1,x)),M=p.clone().add(N(Math.cos(g)*_*.7,_*.1,Math.sin(g)*_*.7));if(Os(i,M,g,.5+(t()-.4)*.5,_,d,n?n>1?5:8:15,y,Ce(y,.8).lerp(wt("#b3cc85"),.3),.22,1),!(n>1)&&(e>1&&t()<(n?.25:.42)&&Yn(i,t,p.clone().add(N((t()-.5)*.06,-.01,.05)),.028,wt("#f2cf38"),wt("#e09a22"),n?3:5),e>2&&x<(e===3?.5:.85)&&t()<(e===3?.3:.45))){let b=p.clone().add(N((t()-.5)*.07,.01,.1)),v=t()<.3?.6+t()*.4:1.1;i.tube([b,b.clone().add(N(.004,-.07*v,.004)),b.clone().add(N(.01,-.15*v,.01)),b.clone().add(N(.018,-.21*v,.016))],[.007*v,.016*v,.0165*v,.006*v],S=>$("#2f6934","#6f9f52",Rt(.6,1,S)*.6),n?4:7)}}}function lp(i,t,e,n,s){let r=s.H[e],a=Math.min(r*.55,s.fork),o=s.trunk*(.6+.4*(e+1));Zn(i,.05),i.tube([N(0,-.01,0),N(.004,a*.5,.003),N(0,a,0)],c=>o*(1.15-.25*c),()=>wt(s.bark),n?3:6);let h=(c,l,u,f)=>{let d=An(t,s.leaf).multiplyScalar(pt(.72,1,f)),m=.95+(t()-.5)*.5;if(n>1)return Ye(i,c,N(Math.sin(1.3)*Math.cos(l),Math.cos(1.3),Math.sin(1.3)*Math.sin(l)),N(-Math.sin(l),0,Math.cos(l)),u*1.25,u*s.W*1.3,Ce(d,.65),d,.35);let x=Ie(c,l,m*.9,m+1,u,n?2:4,1.2);vn(i,x,l,p=>u*s.W*(n?[.15,1.1,.25][Math.round(p*2)]:[.05,.8,1.02,.66,.05][Math.round(p*4)]),Ce(d,.62),d,{rib:n?null:wt(s.vein),cols:n?1:2,cup:.12,wave:n?0:.14,seed:t()*9})};if(e<2)for(let c=0,l=s.young[e];c<l;c++)h(N(0,a*(.25+.75*c/l),0),c*2.4+(t()-.5)*.6,s.size[e]*(.75+.3*c/l),.6+.4*c/l);for(let[c,l]of e?s.arms:[[t()*mt,.05]]){let u=c+(t()-.5)*.3,f=Ie(N(0,a,0),u,l*.9,l,r-a,6),d=(x,p)=>{let g=x.length-1,_=Math.min(g-1,Math.floor(p*g));return x[_].clone().lerp(x[_+1],p*g-_)},m=[];if(n<2&&i.tube(f,x=>o*.8*(1-.68*x),x=>$(s.bark,s.shoot,x),n?3:4),e>1)for(let x=0;x<(n>1?2:5);x++){let p=(x+1)/6,g=Ie(d(f,p),u+(x%2?1:-1)*(.9+t()*.8),.75,1.05,s.side[e]*(.7+t()*.4)*(1.1-p*.5),3);n<1&&i.tube(g,_=>o*.42*(1-.6*_),()=>wt(s.shoot),3),m.push(g)}[f,...m].forEach((x,p)=>{let g=p?s.side[e]:r-a,_=Math.max(n>1?2:3,Math.round(g/(s.gap*(p?1.1:1))*(n?n>1?.45:.7:1)));for(let y=0;y<_;y++){let M=(y+.6)/_,b=d(x,M),v=y*2.4+(t()-.5)*.8+p;h(b,v,s.size[e]*(.75+t()*.35)*(1-.35*M)*(n>1?1.25:1),p?1:.8),n<2&&e&&t()<s.bloom*(e===1?3:1)&&Yn(i,t,b.clone().add(N(Math.cos(v+1.6)*.03,-.012,Math.sin(v+1.6)*.03)),s.flower[1],wt(s.flower[0]),wt(s.flower[2]),n?3:5),e>2&&M<.8&&n<2&&t()<s.fruit[e]&&s.hang(i,t,b.clone().add(N(Math.cos(v+1.9)*s.out,-.02,Math.sin(v+1.9)*s.out)),n)}})}}var hp={out:.06,trunk:.0042,young:[5,6],H:[.27,.52,.8,1.15,1.45],fork:.26,arms:[[Math.PI,.52],[0,.52],[-Math.PI/2,.16]],side:[0,0,.16,.24,.3],gap:.062,size:[.16,.24,.29,.31,.31],W:.31,bloom:.09,fruit:[0,0,0,.18,.26],bark:"#5a4550",shoot:"#6a4a72",vein:"#8a8e8c",leaf:["#3c6e40","#669653"],flower:["#a582c8",.024,"#eec23a"],hang:(i,t,e,n)=>{let s=.7+t()*.4;i.tube([e,e.clone().add(N(0,-.02*s,0)),e.clone().add(N(.004,-.07*s,.003)),e.clone().add(N(.012,-.13*s,.008)),e.clone().add(N(.02,-.165*s,.012))],[.006,.019*s,.026*s,.031*s,.008*s],r=>$("#4b3a5c","#2c1a3c",Rt(0,.25,r)),n?5:9)}},N_={out:.085,trunk:.0032,young:[7,7],H:[.26,.4,.58,.78,1],fork:.19,arms:[[.2,.5],[Math.PI+.2,.5],[Math.PI/2,.42],[-Math.PI/2,.42]],side:[0,0,.12,.2,.25],gap:.042,size:[.11,.14,.17,.18,.18],W:.28,bloom:.12,fruit:[0,0,0,.09,.15],bark:"#6d8a4a",shoot:"#7ea257",vein:"#a5c57e",leaf:["#33743a","#5b9f4b"],flower:["#f6f5ec",.016,"#c9c7a8"],hang:(i,t,e,n)=>{let s=.8+t()*.35,r=$("#3f8a38","#5da844",t()*.7);un(i,n?[[.012,.004],[.026*s,-.02],[.004,-.086*s]]:[[.003,.008],[.012,.001],[.0235*s,-.012],[.0235*s,-.032*s],[.017*s,-.068*s],[.004,-.086*s]],n?5:9,(a,o)=>Ce(r,.82+.18*Math.abs(Math.cos(o*1.5))),e)}},U_=(i,t,e,n)=>lp(i,t,e,n,hp),O_=(i,t,e,n)=>lp(i,t,e,n,N_),F_=()=>wt("#4f8a64"),Ji=(i,t,e,n=.0055)=>i.tube([t,e],()=>n,F_,4),dl={tomato:(i,t)=>Ji(i,N(.016,-.02,0),N(.016,t?1.9:.5,0)),cucumber:i=>Ji(i,N(.1,-.05,.04),N(.1,1.95,-.43)),nasu:(i,t)=>{if(!t)return Ji(i,N(.018,-.02,0),N(.018,.34,0),.005);for(let[e,n]of hp.arms){let s=N(Math.sin(n)*Math.cos(e),Math.cos(n),Math.sin(n)*Math.sin(e)),r=N(0,.27,0);Ji(i,r.clone().addScaledVector(s,-.27/s.y),r.clone().addScaledVector(s,1.34/s.y),.005)}},piman:(i,t)=>Ji(i,N(.018,-.02,0),N(.018,t?1.05:.34,0),.005)},Ue=(...i)=>i;var up={negi:{shape:v_,pitch:1,rows:Ue(0),step:()=>.05,bed:y_,lod:[2.6,8.5],k:14,far:(i,t,e,n,s)=>br(i,t,{n:22,long:n,wide:.06,tall:Nt([.165,.34,.42,.47,.52],e),w:Nt([.006,.01,.014,.017,.019],e),lean:Nt([.03,.06,.09,.11,.13],e),low:Ce(wt("#4f8c66"),.5),high:["#477f55","#6b9c6b"]},s)},carrot:{shape:S_,pitch:.6,rows:Ue(-.05,.05),step:i=>Nt([.025,.05,.1,.1,.1],i),bed:i=>Oe(.115,.27,Nt([.085,.09,.115,.12,.115],i)),lod:[1.9,6],k:i=>Nt([24,12,8,7,7],i),cover:3,far:(i,t,e,n,s)=>br(i,t,{n:Nt([16,20,26,32,34],e),long:n,wide:.05+Nt([0,.06,.15,.27,.31],e),tall:Nt([.02,.11,.21,.32,.36],e),w:Nt([.004,.012,.018,.024,.026],e),lean:Nt([.015,.05,.09,.13,.15],e),low:Ce(wt("#4a8436"),.7),high:["#5f9448","#86b063"]},s)},onion:{shape:b_,pitch:1.5,rows:Ue(-.36,-.12,.12,.36),step:()=>.15,bed:()=>Oe(.5,.63,.1),film:.56,lod:[2.4,8],k:4,far:(i,t,e,n,s)=>br(i,t,e===4?{n:26,long:n,wide:.26,tall:.2,w:.011,lean:.3,low:wt("#8f8f52"),high:["#9aa85a","#c9bb74"]}:{n:14,long:n,wide:.05,tall:Nt([.16,.22,.44,.62,0],e),w:Nt([.004,.007,.011,.014,0],e),lean:Nt([.05,.08,.13,.16,0],e),low:Ce(wt("#4f8a48"),.55),high:["#548a48","#93ad6c"]},s)},hakusai:{shape:E_,pitch:.6,rows:Ue(0),step:()=>.42,bed:i=>Oe(.125,.275,i?.115:.1),lod:[3.6,10],k:2,cover:3},cabbage:{shape:w_,pitch:.6,rows:Ue(0),step:()=>.36,bed:i=>Oe(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:3},broccoli:{shape:A_,pitch:.6,rows:Ue(0),step:()=>.4,bed:i=>Oe(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:2},lettuce:{shape:T_,pitch:1.31,rows:Ue(-.3,0,.3),step:()=>.3,bed:()=>Oe(.4,.52,.1),film:.46,lod:[3,9],k:2},spinach:{shape:R_,pitch:1.43,rows:Ue(-.4,-.24,-.08,.08,.24,.4),step:i=>Nt([.025,.04,.06,.06,.06],i),bed:()=>Oe(.47,.6,.055),lod:[2,5.5],k:i=>Nt([24,16,10,10,10],i),cover:3,far:(i,t,e,n,s)=>br(i,t,{n:Nt([12,12,12,14,14],e),long:n,wide:.04+Nt([0,.03,.06,.09,.11],e),tall:Nt([.02,.06,.12,.18,.22],e),w:Nt([.004,.018,.032,.045,.052],e),lean:Nt([.01,.03,.05,.08,.09],e),low:Ce(wt("#3f7d3c"),.7),high:["#4f8d47","#79b362"]},s)},daikon:{shape:C_,pitch:.6,rows:Ue(0),step:i=>Nt([.09,.135,.27,.27,.27],i),bed:i=>Oe(.11,.26,Nt([.1,.105,.125,.135,.135],i)),lod:[2.5,8],k:i=>i<2?4:2,cover:3},potato:{shape:I_,pitch:.7,rows:Ue(0),step:()=>.3,bed:i=>Oe(.07,.31,Nt([.075,.09,.17,.21,.195],i)),lod:[3.4,9],k:2,cover:3},satoimo:{shape:P_,pitch:1,rows:Ue(0),step:()=>.45,bed:i=>Oe(.09,.4,Nt([.07,.08,.16,.22,.21],i)),lod:[4.5,12],k:1,cover:3,wall:3,clear:.75},tomato:{shape:L_,clear:.68,pitch:1.75,rows:Ue(-.29,.29),step:()=>.49,bed:()=>Oe(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:1,pole:dl.tomato,stay:!0,bar:i=>i?[[-.29,1.84],[.29,1.84]]:[]},cucumber:{shape:D_,clear:.55,pitch:1.85,rows:Ue(-.43,.43),step:()=>.49,bed:()=>Oe(.5,.62,.15),film:.57,lod:[3.8,11],k:1,wall:0,pole:dl.cucumber,stay:!0,face:!0,bar:()=>[[0,1.92]],net:.4},nasu:{shape:U_,clear:.55,pitch:1.7,rows:Ue(0),step:()=>.6,bed:()=>Oe(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:2,pole:dl.nasu,stay:!0,along:!0},piman:{shape:O_,clear:.55,pitch:1.35,rows:Ue(0),step:()=>.49,bed:()=>Oe(.32,.44,.15),film:.39,lod:[2.7,8],k:1,wall:3,pole:dl.piman,stay:!0}};var Li=(i,t)=>{let e=i.length-1,n=Math.min(e-1,Math.max(0,Math.floor(t*e)));return i[n].clone().lerp(i[n+1],t*e-n)},pn=(i,t)=>N(Math.sin(t)*Math.cos(i),Math.cos(t),Math.sin(t)*Math.sin(i));var fu=(i,t,e,n,s,r,a,o,h,c,l)=>i.tube(Ie(t,e,n,s,r,l?2:c?c*2:5),u=>Math.max(8e-4,a*Math.pow(Math.sin(Math.PI*oe(.06+.9*u,0,1)),.45)*(c&&!l?.8+.2*Math.abs(Math.sin(Math.PI*c*u)):1)),u=>$(o,h,u),l?4:5),Di=!1,du=i=>{Di=i},ml=i=>i.filter((t,e)=>e%2===0||e===i.length-1);function dp(i,t,e,n,s,r,a,{n:o=3,W:h=.32,low:c,high:l,rib:u,wave:f=0,cup:d=.14,prof:m=hi(.25,.42,.8)}){if(a>1)return Ye(i,e,pn(n,s),N(-Math.sin(n),0,Math.cos(n)),r*1.7,r*h*2.4,c,l,.3);for(let[x,p,g]of o===4?[[.42,1,.3],[-.42,1,.3],[1.5,.92,0],[-1.5,.92,0]]:[[0,1.08,.28],[1.35,.95,0],[-1.35,.95,0]]){let _=n+x+(t()-.5)*.2,y=e.clone().addScaledVector(pn(n,s),r*g),M=r*p*(.92+t()*.14),b=l.clone().multiplyScalar(.93+t()*.12);if(a){Ye(i,y,pn(_,s+.1),N(-Math.sin(_),0,Math.cos(_)),M,M*h*1.15,c,b,.25,Ke,!0);continue}vn(i,Ie(y,_,s*.9,s+.55,M,Di?2:4),_,v=>M*h*m(v),c,b,{rib:u,cup:d,cols:2,wave:f,seed:t()*9,soft:.4})}}function pu(i,t,e,n,s){let r=s.H[e],a=e===4&&s.dry||0,o=f=>$(s.leaf[0],s.leaf[1],f).lerp(wt("#b9a950"),a*(.4+t()*.9)),h=$(s.stem[0],s.stem[1],a);if(s.hole&&n<2&&Zn(i,.045),!e){i.tube([N(0,-.01,0),N(.002,r*.7,0)],()=>.0022,()=>h,4);for(let f of[.3,.3+Math.PI])Ye(i,N(0,r*.62,0),pn(f,1.25),N(-Math.sin(f),0,Math.cos(f)),r*.42,r*.17,wt("#86a94c"),wt("#a7c766"),.1,Ke,!0);for(let f of[1.9,1.9+Math.PI])Ye(i,N(0,r*.72,0),pn(f,1),N(-Math.sin(f),0,Math.cos(f)),r*.62,r*.26,wt(s.leaf[0]),wt(s.leaf[1]),.25,Ke,!0);return}let c=Ie(N(0,-.01,0),t()*mt,.02,.12,r*.96,6),l=[[c,1,0]],u=s.arms[e];for(let f=0;f<u;f++){let d=f*2.4+t()*.7,m=(s.fork||.08)+.42*f/u,x=r*(s.flat?1:(1-m)*(.78+t()*.2))/Math.cos(Math.min(1.1,s.open*.8));l.push([Ie(Li(c,m),d,s.open*.75,s.open*(s.flat?1.45:.8),x,5),.62,d])}l.forEach(([f,d,m],x)=>{n<2&&i.tube(n||Di?ml(f):f,_=>s.rad*(.45+.14*e)*d*(1.1-.65*_),()=>h,n||Di?3:5);let p=Math.max(2,Math.round(s.nodes[e]*(x?.62:1)*(n?n>1?.55:.52:1))),g=n===1?1.2:1;for(let _=0;_<p;_++){let y=.12+.88*(_+.7)/p,M=Li(f,Math.min(1,y)),b=m+(_%2?Math.PI:0)+(t()-.5)*1.7+(x?Math.PI/2:0),v=s.size[e]*g*(.72+.42*Math.sin(Math.PI*(.12+.62*y)))*(.86+t()*.26),S=(s.flat?.55:.95)-.35*y+t()*.3,w=M.clone().addScaledVector(pn(b,S),v*s.stalk),E=e===4&&s.bare&&y<s.bare&&t()<.7;n<1&&!E&&i.tube([M,w],()=>.0013,()=>h,3);let T=o(.2+.6*y*t()+t()*.25).multiplyScalar(pt(.74,1,y));if(E||dp(i,t,w,b,(s.flat?.95:1.15)+(t()-.4)*.5,v,n,{...s,low:Ce(T,.66),high:T,rib:wt(s.rib)}),n<2&&(e===3||s.long&&e===4)&&t()<s.bloom&&Yn(i,t,M.clone().add(N(Math.cos(b)*.012,.008,Math.sin(b)*.012)),s.flower[1]*(n?1.5:1),wt(s.flower[0]),wt(s.flower[2]),n?3:5),n<2&&e===4&&s.hang&&y>.1&&t()<s.fruit)for(let I=0;I<(n?1:s.bunch);I++)s.hang(i,t,M.clone(),b+1.6+I*.7+(t()-.5)*.5,n)}})}var B_=(i,t,e,n)=>pu(i,t,e,n,{hole:!0,H:[.05,.17,.42,.58,.7],arms:[0,0,3,5,5],nodes:[2,4,8,11,12],open:.52,size:[.03,.06,.088,.1,.1],stalk:.95,W:.33,rad:.0062,leaf:["#4b8a3a","#86b75a"],rib:"#b4cf8a",stem:["#86a85a","#a8a45c"],dry:.12,bloom:.3,flower:["#e6dcf0",.011,"#b58cc4"],fruit:.75,bunch:2,bare:.62,hang:(s,r,a,o,h)=>fu(s,a,o,1.5,2.75,.052*(.85+r()*.25),.0074,"#a3c765","#bcd97f",3,h)}),z_=(i,t,e,n)=>pu(i,t,e,n,{hole:!0,H:[.05,.13,.28,.4,.44],arms:[0,0,3,5,5],nodes:[2,3,6,8,9],open:.6,size:[.035,.075,.105,.118,.118],stalk:.85,W:.42,rad:.0055,leaf:["#4a8c3c","#82b856"],rib:"#b2d08a",stem:["#8bb062","#9db068"],dry:.05,bloom:.34,flower:["#f7f4ee",.014,"#e9dfb8"],fruit:.72,bunch:2,bare:.5,hang:(s,r,a,o,h)=>fu(s,a,o,1.6,3,.135*(.8+r()*.3),.0046,"#6fa548","#8cbf5c",0,h)}),k_=(i,t,e,n)=>pu(i,t,e,n,{n:4,flat:!0,H:[.035,.1,.21,.29,.29],arms:[0,2,6,9,9],nodes:[2,4,8,10,10],open:.92,fork:.02,size:[.02,.032,.041,.045,.045],stalk:1,W:.33,rad:.005,leaf:["#4a8a3e","#86b75c"],rib:"#a9c987",stem:["#8fae60","#a59c5c"],dry:.42,bloom:.42,flower:["#f0b428",.012,"#e07f1e"]});function V_(i,t,e,n){let s=Nt([.1,.15,.52,.95,1.02],e),r=Nt([1,3,6,7,7],e),a=Nt([3,4,8,12,12],e),o=Nt([.035,.042,.062,.072,.072],e);for(let h=0;h<r;h++){let c=h*2.4+t()*.5,l=Ie(N(Math.cos(c)*.02*(r>1),-.01,Math.sin(c)*.02*(r>1)),c,e===1?.5:.13,e===1?.95:.18+t()*.1,s*(.86+t()*.16),5),u=$("#8fa672","#a6b57e",t());n<2&&i.tube(n?ml(l):l,m=>(.0022+.0011*e)*(1.1-.4*m),()=>u,n?3:4);let f=n?Math.max(3,Math.round(a*(n>1?.45:.55))):a,d=e>2?.1:0;for(let m=0;m<f;m++){let x=d+(1-d)*(m+.8)/f,p=Li(l,Math.min(1,x)),g=c+m*2.6+(t()-.5)*.7,_=$("#5d8f68","#93b98a",t()*.7+.25*x),y=o*(.78+.4*Math.sin(Math.PI*(.15+.6*x)))*2.1*(n?1.2:1);if(n>1?Ye(i,p,pn(g,1.05),N(-Math.sin(g),0,Math.cos(g)),y,y*.42,Ce(_,.68),_,.2):Er(i,t,Ie(p,g,.75,1.35,y,3),{pairs:n?1:2,size:.48,slim:.36,start:.18,tip:.95,thick:.0016,c:_,stalk:u,droop:.12,ends:.85,tube:!n}),e===3&&x>.25&&x<.85&&n<2)for(let M=0;M<(n?1:3);M++){let b=g+Math.PI+(M-1)*.6;Yn(i,t,p.clone().add(N(Math.cos(b)*.018,.012,Math.sin(b)*.018)),.017,wt("#f1ecee"),wt("#3a2b40"),n?3:4)}if(e===4&&x>.2&&x<.72&&n<2&&t()<.5)for(let M=0;M<(n?1:2);M++)fu(i,p,g+Math.PI*.8+M*.5,.7,.28,.125*(.8+t()*.35),.0118,"#6fa04a","#8fbd62",4,n)}}}function pp(i,t,e,n,s){let r=s.H[e];s.hole&&n<2&&Zn(i,.05);for(let a=0,o=s.stems[e];a<o;a++){let h=t()*9,c=(a-(o-1)/2)*s.spread,l=d=>N(c*Rt(0,.35,d)*1+s.sway*Math.sin(d*8+h)*Math.min(1,d*3),d*r*(1-.12*(a%2)),.022*Math.sin(d*17+h)*Math.min(1,d*5));n<2&&i.tube(Array.from({length:n?6:Di?9:13},(d,m)=>l(m/(n?5:Di?8:12))),d=>s.rad*(1.1-.5*d),()=>wt(s.stem),n?3:4);let u=Math.max(3,Math.round(r/s.gap)),f=n?Math.max(3,Math.round(u*(n>1?.55:.6))):u;for(let d=0;d<f;d++){let m=(d+.8)/f,x=l(Math.min(1,m)),p=(d+a)%2?1:-1,g=p*Math.PI/2+(t()-.5)*1.7,_=s.size[e]*(.62+.5*Rt(0,.3,1-m))*(.84+t()*.28)*(n?n>1?1.35:1.22:1),y=An(t,s.leaf).multiplyScalar(pt(.8,1.02,m));if(s.put(i,t,x,g,_,y,n),n>1)continue;let M=x.clone().add(N((t()-.5)*.05,0,p*.05));e>=s.from&&m>.25&&t()<s.bloom*(n?.7:1)*(e===4?.6:1)&&s.flower(i,t,M,n),e>2&&s.hang&&m>.12&&m<(e===3?.55:.9)&&t()<s.fruit[e]&&s.hang(i,t,M,p*Math.PI/2+(t()-.5),n,e===3?.45:.75+t()*.35)}}}var G_=(i,t,e,n)=>pp(i,t,e,n,{H:[.05,.13,.75,1.45,1.55],stems:[1,3,3,3,3],spread:.09,sway:.03,rad:.0026,gap:.062,size:[.022,.03,.05,.056,.056],stem:"#93b777",leaf:["#6a9d5c","#9cc288"],from:3,bloom:.55,fruit:[0,0,0,0,.62],put(s,r,a,o,h,c,l){if(l>1)return Ye(s,a,pn(o,1.1),N(-Math.sin(o),0,Math.cos(o)),h*1.9,h*.95,Ce(c,.7),c,.2);for(let f of[.7,-.7])Ye(s,a,pn(o+f,1),N(-Math.sin(o+f),0,Math.cos(o+f)),h*.85,h*.36,Ce(c,.72),c,.1,Ke,!0);let u=Ie(a,o,.8,1.3,h*2,3);l||s.tube(u,()=>.001,()=>Ce(c,.95),3);for(let f of l?[.75]:[.5,.9])for(let d of[1.15,-1.15])Ye(s,Li(u,f),pn(o+d,1.2),N(-Math.sin(o+d),0,Math.cos(o+d)),h*.8,h*.3,Ce(c,.72),c,.1,Ke,!0);l||s.tube(Array.from({length:7},(f,d)=>u[3].clone().add(N(Math.cos(o)*.008*d+Math.cos(d*1.5)*.004*(d>2),.006*d,Math.sin(o)*.008*d+Math.sin(d*1.5)*.004*(d>2)))),()=>6e-4,()=>wt("#b4cf98"),3)},flower:(s,r,a,o)=>{for(let h of[0,1.2,-1.2]){let c=h+r()*.4;Ye(s,a,pn(Math.PI/2*(a.z>0?1:-1)+c,.5),N(1,0,0),.019,.0105,wt("#eef0e2"),wt("#fdfcf6"),-.1,Ke,!0)}},hang:(s,r,a,o,h,c)=>{let l=.064*c*1.1,u=o+(r()-.5)*.6,f=Ie(a,u,2.5,2.95,l,h?2:6);vn(s,f,u,d=>.0072*Math.pow(Math.sin(Math.PI*oe(.05+.92*d,0,1)),.5),wt("#7fb052"),wt("#a3cb74"),{cup:.35,cols:2})}}),H_=i=>.5+.46*Math.pow(Math.abs(Math.cos(i*2.5)),.8)*(Math.abs(i)<2.4?1:.35)-.4*Math.exp(-(((Math.abs(i)-Math.PI)/.26)**2)),W_=(i,t,e,n)=>pp(i,t,e,n,{hole:!0,H:[.13,.55,1.25,1.72,1.75],stems:[1,2,4,5,5],spread:.22,sway:.05,rad:.0036,gap:.066,size:[.045,.068,.094,.1,.1],stem:"#86ad5e",leaf:["#4f963f","#8cc65c"],from:2,bloom:.3,fruit:[0,0,0,.13,.17],put:(s,r,a,o,h,c,l)=>Os(s,a.clone().add(N(Math.cos(o)*h*.75,h*.15,Math.sin(o)*h*.75)),o,.55+(r()-.4)*.6,h,H_,l?l>1?6:10:20,c,Ce(c,.78).lerp(wt("#bcd98c"),.25),.25,1),flower:(s,r,a,o)=>Yn(s,r,a,.021,wt("#f3cf35"),wt("#e8a41f"),o?3:5),hang:(s,r,a,o,h,c)=>{let l=.2*c,u=a.clone().add(N(0,-.05*c,0));s.tube([a,u],()=>.0016,()=>wt("#8fb35f"),3),un(s,Array.from({length:h?5:15},(f,d)=>{let m=d/(h?4:14);return[.026*Math.pow(c,.5)*Math.pow(Math.sin(Math.PI*oe(.05+.92*(1-m),0,1)),.62)*(h?1:1+.13*(d%2)),-l*(1-m)]}),h?6:12,(f,d)=>$("#5f9c3c","#7db652",.35+.5*Math.abs(Math.sin(d*4+f*22))),u)}});function mu(i,t,e,n,s){let r=s.L[e],a=s.arms[e],o=l=>s.bed(Math.min(s.half,Math.abs(l)))-s.bed(0),h=e===4&&s.dry||0;n<2&&Zn(i,.05);let c=(l,u,f,d)=>{let m=An(t,s.leaf).lerp(wt("#b5a552"),h*t()*.8),x=l.clone().add(N(Math.cos(u)*f*.35,f,Math.sin(u)*f*.35));n<2&&i.tube(n?[l,x]:[l,l.clone().lerp(x,.55).add(N(-Math.cos(u)*f*.06,f*.08,-Math.sin(u)*f*.06)),x],()=>s.rad*.62,()=>wt(s.stem),n?3:4),Os(i,x,u,.28+(t()-.4)*.45,d*(n?n>1?1.35:1.15:1),s.rim,n?n>1?6:s.fine?10:8:Di?Math.min(14,s.fine||12):s.fine||16,m,Ce(m,.8).lerp(wt(s.vein),.3),.22,n?1:2)};for(let l=0,u=s.young[e];l<u;l++)c(N((t()-.5)*.03,0,(t()-.5)*.03),l*2.4+t()*.6,s.stalk[e]*(.7+t()*.4),s.size[e]*(.8+t()*.25));for(let l=0;l<a;l++){let u=(l%2?-1:1)*Math.PI/2+((l>>1)-(a>2?.5:0))*1*(l%2?1:-1)+(t()-.5)*.6,f=N(0,.01,0),d=[f.clone()],m=Math.max(4,Math.round(r/.09)),x=r/m*(.85+t()*.2);for(let g=0;g<m;g++)u+=(t()-.5)*.35,Math.abs(f.z)>s.half*.86&&Math.sign(Math.sin(u))===Math.sign(f.z)&&(u+=(Math.cos(u)>0?-1:1)*Math.sign(f.z)*.7),f.x+=Math.cos(u)*x,f.z+=Math.sin(u)*x,d.push(N(f.x,o(f.z)+.012+.008*Math.sin(g*1.3+l),f.z));n<2&&i.tube(n||Di?ml(d):d,g=>s.rad*(1.15-.6*g),()=>wt(s.stem),n||Di?3:5);let p=Math.max(2,Math.round(r/s.gap*(n?n>1?.5:.6:1)));for(let g=0;g<p;g++){let _=(g+.6)/p,y=Li(d,_),M=.62+.5*Rt(0,.35,1-_),b=t()*mt;c(y,b,s.stalk[e]*M*(.75+t()*.5),s.size[e]*M*(.85+t()*.25)),n<2&&s.flower&&e>1&&e<4&&t()<s.bloom*(e===2?1:.4)&&Yn(i,t,y.clone().add(N((t()-.5)*.06,s.stalk[e]*.55,(t()-.5)*.06)),s.flower[1]*(n?1.3:1),wt(s.flower[0]),wt(s.flower[2]),n?3:5)}s.fruit&&e>2&&l<s.fruit&&n<2?s.hang(i,t,Li(d,.45+.12*l).add(N(.06,0,.02)),n,e===3?.55:1):s.fruit&&e===4&&l<s.fruit&&s.hang(i,t,Li(d,.45+.12*l),2,1)}}var gu=(i,t,e)=>Oe(t,e,i),X_=i=>.86+.1*Math.cos(i*5)*(Math.abs(i)<2.3?1:.3)-.62*Math.exp(-(((Math.abs(i)-Math.PI)/.26)**2)),q_=i=>{let t=Math.abs(i);return(.34+.66*Math.pow(Math.abs(Math.cos(t*1.5+0)),1.3)*(t<2.6?1:.5))*(1+.13*Math.cos(t*11))-.18*Math.exp(-(((t-Math.PI)/.3)**2))},Y_=i=>{let t=Math.abs(i);return .66+.34*Math.exp(-((t/.42)**2))+.12*Math.exp(-(((t-2.3)/.5)**2))-.55*Math.exp(-(((t-Math.PI)/.24)**2))},Z_=(i,t,e,n)=>mu(i,t,e,n,{bed:gu(.12,.38,.55),half:1.15,L:[0,.45,1.5,2.1,2.1],arms:[0,2,3,3,3],young:[3,5,5,4,3],stalk:[.06,.12,.2,.24,.22],size:[.045,.085,.125,.14,.135],gap:.105,rad:.0048,stem:"#9bb86c",leaf:["#477f3b","#7aa957"],vein:"#cfdcae",rim:X_,bloom:.3,flower:["#f2b62c",.055,"#dd8a1c"],fruit:3,dry:.35,hang(s,r,a,o,h){let c=.095*h,l=.72,u=o?8:20,f=h<1?["#86b063","#5f9350"]:["#35643b","#55835a"];un(s,Array.from({length:o?5:9},(d,m)=>{let x=m/(o?4:8);return[c*Math.pow(Math.sin(Math.PI*oe(.03+.94*x,0,1)),.72),c*l*(1-Math.cos(Math.PI*x))]}),u,(d,m)=>$(f[0],f[1],.25+.7*Math.abs(Math.sin(m*5))).lerp(wt("#c9cfa0"),.1*Math.abs(Math.sin(m*13+d*9))),a.clone().add(N(0,-.012,0))),s.tube([a.clone().add(N(0,c*l*1.9,0)),a.clone().add(N(.012*h,c*l*1.9+.03*h,.004))],d=>.01*h*(1.2-.5*d),()=>wt("#b6a87a"),5)}}),J_=(i,t,e,n)=>mu(i,t,e,n,{bed:gu(.1,.38,.55),half:1.15,L:[0,.45,1.5,2.1,2.1],arms:[0,2,4,4,4],young:[3,5,4,3,3],stalk:[.04,.07,.11,.12,.11],size:[.045,.08,.115,.12,.115],gap:.088,rad:.0034,stem:"#a3bd80",leaf:["#54875a","#87b083"],vein:"#cfe0be",rim:q_,fine:20,bloom:.24,flower:["#f1d04c",.018,"#dba22a"],fruit:2,dry:.3,hang(s,r,a,o,h){let c=.108*h,l=o?10:40;un(s,Array.from({length:o?6:13},(u,f)=>{let d=f/(o?5:12);return[c*Math.sin(Math.PI*oe(.02+.96*d,0,1)),c*(1-Math.cos(Math.PI*d))]}),l,(u,f)=>{let d=Math.sin(f*6+.55*Math.sin(u*26+f*2));return $("#6fa552","#1f3a26",Rt(.35,.75,d))},a.clone().add(N(0,-.01,0)))}}),$_=(i,t,e,n)=>mu(i,t,e,n,{bed:gu(.22,.13,.42),half:.46,L:[0,.4,.85,1.15,1.15],arms:[0,2,4,5,5],young:[4,4,4,4,4],stalk:[.05,.09,.14,.17,.16],size:[.04,.055,.068,.074,.072],gap:.075,rad:.003,stem:"#9a8a6c",leaf:["#4a8a42","#86b660"],vein:"#b99a9a",rim:Y_,dry:.22});function mp(i,t,e,n,s){let r=n>1?Math.ceil(s.n[e]*.7):s.n[e],a=e===4&&s.dry||0;s.hole&&n<2&&Zn(i,.06);for(let o=0;o<r;o++){let h=o/Math.max(1,r-1),c=o*2.4+(t()-.5)*.5,l=s.tilt[0]+(s.tilt[1]-s.tilt[0])*h,u=s.H[e]*(.78+.26*Math.sin(.6+h*1.7))*(.92+t()*.14),f=Ie(N(Math.cos(c)*s.foot,s.y?.02*e:-.01,Math.sin(c)*s.foot),c,l*.5,l*1.3,u,n?2:5,1.2),d=An(t,s.leaf).lerp(wt("#c0a955"),a*(.2+t()*.9)),m=s.rad*(.4+.15*e);i.tube(f,p=>m*(1.3-.7*p),p=>$(s.stem[0],s.stem[1],Rt(.05,.6,p)).multiplyScalar(pt(.68,1,p)),n?3:5);let x=d.clone();Os(i,f.at(-1),c+(t()-.5)*.4,s.pitch+(t()-.4)*.4+a*.3,s.size[e]*(.82+t()*.22)*(.8+.28*Math.sin(.6+2.1*h)),s.rim,n?n>1?7:11:s.fine,x,Ce(d,.86).lerp(wt(s.vein),s.pale),s.sag,n?1:3)}s.more?.(i,t,e,n)}var K_=i=>{let t=Math.abs(i);return(.62+.36*Math.pow(Math.abs(Math.cos(t*2.45)),.75)*(t<2.5?1:.4))*(1+.06*Math.cos(t*17))-.42*Math.exp(-(((t-Math.PI)/.28)**2))},j_=i=>{let t=Math.abs(i);return(.7+.3*Math.exp(-((t/.5)**2))+.1*Math.exp(-(((t-2.3)/.5)**2)))*(1+.03*Math.cos(t*21))-.5*Math.exp(-(((t-Math.PI)/.24)**2))},Q_=(i,t,e,n)=>mp(i,t,e,n,{hole:!0,H:[.09,.21,.4,.54,.56],n:[3,7,11,13,12],size:[.05,.12,.18,.2,.2],tilt:[.98,.14],foot:.018,rad:.011,pitch:.3,sag:.24,rim:K_,fine:34,leaf:["#4b8544","#7bab5e"],vein:"#d3dfc6",pale:.34,stem:["#c7d6a0","#8fb566"],more(s,r,a,o){if(!(a<2||o>1)){for(let h=0;h<(a===2?4:3);h++){let c=h*2.1+r(),l=N(Math.cos(c)*.07,.06+.04*r(),Math.sin(c)*.07);s.tube([N(Math.cos(c)*.03,.02,Math.sin(c)*.03),l],()=>.004,()=>wt("#9fbc72"),4),Yn(s,r,l,.05,wt("#f2ae24"),wt("#e08a1a"),o?4:5)}for(let h=0;h<Nt([0,0,0,3,4],a);h++){let c=.9+h*1.7+r()*.4,l=a===3?.55:1.1-.12*h,u=Ie(N(Math.cos(c)*.04,.05,Math.sin(c)*.04),c,1.05,1.65,.22*l,o?3:7);s.tube(u,f=>.021*Math.sqrt(l)*(f<.12?.55+3.2*f:f>.93?.86:1),f=>$("#7aa352","#2f5f33",Rt(.02,.16,f)).lerp(wt("#7fa86a"),.22*Math.abs(Math.sin(f*37))),o?5:9),vi(s,.017*Math.sqrt(l),.5,u.at(-1),()=>wt("#5c7f3f"),1)}}}}),tM=(i,t,e,n)=>mp(i,t,e,n,{H:[.03,.11,.24,.46,.4],n:[2,3,4,6,5],size:[.018,.07,.125,.2,.17],tilt:[.62,.1],foot:.006,rad:.0062,pitch:.55,sag:.3,rim:j_,fine:30,leaf:["#4c7f45","#86ac66"],vein:"#cdddb4",pale:.3,stem:["#a98a86","#9fb878"],dry:.7});function eM(i,t,e,n){let s=Nt([1,2,6,10,9],e),r=Nt([.05,.2,.42,.62,.6],e),a=e===4?.35:0;for(let o=0;o<s;o++){let h=o*2.4+t(),c=.018*Math.sqrt(o),l=Ie(N(Math.cos(h)*c*1.5+(t()-.5)*.03,-.01,Math.sin(h)*c),h,.06,.12+t()*.22,r*(o?.72+t()*.3:1),4),u=t()*mt,f=$("#8fb565","#a9c47a",t());n<2&&i.tube(n?ml(l):l,m=>(.0024+8e-4*e)*(1.15-.6*m),m=>m<.12?$("#d9a9a0","#a9c47a",m*8):f,n?3:4);let d=Math.max(1,Math.round(Nt([1,5,9,12,12],e)*(n?n>1?.45:.55:1)));for(let m=0;m<d;m++){let x=.22+.78*(m+.7)/d,p=Li(l,Math.min(1,x)),g=u+(m%2?Math.PI:0)+(t()-.5)*.35,_=Nt([.03,.12,.17,.2,.2],e)*(.75+.35*Math.sin(Math.PI*x*.8))*(.88+t()*.2),y=$("#4f9a3e","#8cc45c",.2+.5*t()+.2*x).lerp(wt("#c9b75c"),a*t()*1.4);if(n>1){Ye(i,p,pn(g,1.05),N(-Math.sin(g),0,Math.cos(g)),_*1.2,_*.13,Ce(y,.7),y,.25);continue}vn(i,Ie(p,g,.7-.3*x,1.45,_,n?2:Di?3:5,1.2),g,M=>_*(n?[.05,.115,.01][Math.round(M*2)]:.108*Math.pow(Math.sin(Math.PI*oe(.1+.86*M,0,1)),.8)),Ce(y,.7),y,{rib:n?null:wt("#c2dc95"),cup:.18,cols:n?1:2})}}}function nM(i,t,e,n){let s=Nt([.05,.22,.72,1.52,1.55],e),r=Nt([2,5,8,11,11],e),a=Nt([.06,.26,.56,.78,.78],e),o=e===4?.18:0,h=Math.PI/2+(t()-.5)*1.3;n<2&&Zn(i,.05);let c=Ie(N(0,-.01,0),t()*mt,.01,.05,s,6);i.tube(c,f=>(.0028+.0034*e)*(1.15-.62*f),f=>$("#a3bd6c","#83ab56",f),n?n>1?3:4:7);for(let f=0;f<r;f++){let d=e?.06+.9*(f+.5)/r:.3+.4*f,m=h+(f%2?Math.PI:0)+(t()-.5)*.55,x=a*(.55+.55*Math.sin(Math.PI*(.18+.6*d)))*(.9+t()*.16),p=$("#4f8f3a","#86b650",t()*.6+.3*d).lerp(wt("#c0b164"),o*(1-d)*(1+t())),g=(.012+.0075*e)*(.7+.4*Math.sin(Math.PI*(.2+.6*d)))*(e?1:.45);vn(i,Ie(Li(c,Math.min(1,d)),m,.22+.15*t(),1.75+.65*(1-d)+t()*.3,x,n?n>1?3:4:9,1.15),m,_=>g*(n>1?1.5:1.1)*Math.pow(Math.sin(Math.PI*oe(.2+.78*_,0,1)),.7),Ce(p,.68),p,{rib:n?null:wt("#d2dfa0"),cup:.32,cols:n?1:2,wave:n?0:.22,seed:t()*9})}if(e<3)return;let l=c.at(-1),u=o?["#b9985a","#cdb27a"]:["#c6b765","#dccf8e"];for(let f=0,d=n?n>1?3:5:9;f<d;f++){let m=f*2.4,x=(f?.17:.26)*(.85+t()*.3),p=Ie(l.clone().add(N(0,f?.05+.012*f:0,0)),m,f?.35:.02,f?.95:.06,x,3);n?Gn(i,m,x*.8+(f?.05:0),x*(f?.55:.05),.006,l.x,l.z,.1,wt(u[0]),wt(u[1]),1):i.tube(p,g=>.0042*(1-.55*g),g=>$(u[0],u[1],g),4)}if(n)for(let f=0;f<(n>1?3:5);f++)Ye(i,l,pn(f*2.4,f?.5:.05),N(-Math.sin(f*2.4),0,Math.cos(f*2.4)),f?.19:.27,.007,wt(u[0]),wt(u[1]),.1);for(let f=0;f<(e===4?2:1);f++){let d=h+(f?Math.PI:0)+1.1,m=Li(c,.44-.1*f),x=(e===3?.62:1)*(f?.72:1),p=[N(Math.sin(d),0,-Math.cos(d)),.42],g=m.clone().add(N(Math.cos(d)*.012,0,Math.sin(d)*.012)),_=n?4:8;un(i,Array.from({length:_+1},(b,v)=>{let S=v/_;return[.031*x**.6*Math.pow(Math.sin(Math.PI*oe(.16+.8*S,0,1)),.62),.215*x*S]}),n?5:10,(b,v)=>$("#a9c86a","#d8e4a4",.5+.4*Math.sin(v*6)).lerp(wt("#c9c98a"),o*1.5*b),g,p);let y=g.clone().add(N(0,.21*x,0).applyAxisAngle(p[0],p[1])),M=e===4?["#8a5a34","#5f3a22"]:["#e2d79a","#c98f7a"];for(let b=0;b<(n?3:11);b++){let v=b*2.4;n?Ye(i,y,pn(v,.9),N(-Math.sin(v),0,Math.cos(v)),.05,.012,wt(M[0]),wt(M[1]),.6):i.tube(Ie(y,v,.25,2.5,.075*(.7+t()*.5),4),()=>.0011,S=>$(M[0],M[1],S),3)}}}function iM(i,t,e,n){let s=Nt([.03,.11,.2,.31,.34],e),r=Nt([2,4,6,9,10],e),a=Nt([0,0,.007,.02,.031],e),o=a*.95;if(!e){for(let h of[.3,.3+Math.PI])Ye(i,N(0,.01,0),pn(h,1.15),N(-Math.sin(h),0,Math.cos(h)),s,s*.42,wt("#6aa53e"),wt("#97c662"),.15,Ke,!0);return}a>.01&&vi(i,a,.86,N(0,a*.42,0),h=>$("#f4f3ea","#e9efd6",Rt(.75,1,h)),n),wr(i,t,n,{n:r,L:s,W:.17,tilt:Nt([0,[.95,.3],[.85,.2],[.8,.12],[.85,.12]],e),prof:h=>h<.34?.11+.1*Math.abs(Math.sin(h*26))*(h>.18):.2+.8*Rt(.34,.66,h)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(h-.7)/.3001),2.3))),colors:["#4c8f3d","#86ba55"],rib:"#d8e5b0",cup:.22,wave:.22,bend:1.35,y:o,foot:.003,inner:.72})}var sM=(i,t,e,n)=>{let s=Nt([.028,.055,.11,.2,.265],e),r=Nt([2,3,5,8,9],e);if(!e){for(let a of[.2,.2+Math.PI])Ye(i,N(0,.012,0),pn(a,1.1),N(-Math.sin(a),0,Math.cos(a)),s,s*.44,wt("#71ab45"),wt("#9ccb68"),.15,Ke,!0);return}wr(i,t,n,{n:r,L:s,W:.24,tilt:Nt([0,[1,.4],[.85,.25],[.62,.1],[.58,.06]],e),prof:a=>a<.4?.13+.03*a:.15+.85*Rt(.38,.66,a)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(a-.7)/.3001),2.3))),colors:["#2f7440","#5f9f55"],rib:"#cfe2ae",cup:.26,wave:.1,bend:1.5,y:.004,foot:.004+.001*e,inner:.72})};function rM(i,t,e,n){let s=Nt([.02,.055,.105,.16,.175],e),r=Nt([2,4,7,11,14],e),a=Nt([0,0,.01,.05,.085],e);if(!e){for(let h of[.2,.2+Math.PI])Ye(i,N(0,.008,0),pn(h,1.1),N(-Math.sin(h),0,Math.cos(h)),s,s*.34,wt("#7ab04c"),wt("#a2cb6c"),.1,Ke,!0);return}a&&n<2&&i.tube([N(0,-.01,0),N(0,a,0)],()=>.0036,()=>wt("#9bbf72"),4);let o=n?Math.ceil(r*(n>1?.55:.75)):r;for(let h=0;h<o;h++){let c=h/Math.max(1,o-1),l=h*2.4+(t()-.5)*.5,u=.95-.68*c,f=s*(1-.22*c)*(.9+t()*.16),d=$("#4a8f47","#83bb62",t()*.7+.3*c),m=Ie(N(0,a*c,0),l,u*.6,u*1.4,f,n?2:4,1.2);n?vn(i,m,l,x=>f*(n>1?.24:.2)*[.2,1,.5][Math.round(x*2)],Ce(d,.58),d,{cup:.12}):(vn(i,m,l,x=>f*(.03+.035*Math.sin(Math.PI*x)),Ce(d,.7),d,{cup:.1}),Er(i,t,m,{pairs:5,size:.27,slim:.3,start:.16,tip:1.25,thick:.0014,c:d,stalk:wt("#a7c980"),droop:.06,ends:.5,tube:!1}))}}function gp(i,t,e,n,s){let r=n>1?Math.ceil(s.n[e]*.6):n?Math.ceil(s.n[e]*.8):s.n[e],a=s.L[e],o=s.neck[e],h=t()*mt,c=e===4&&s.dry||0;s.hole&&n<2&&Zn(i,.032),o&&n<2&&i.tube([N(0,-.02,0),N(0,o,0)],l=>s.R[e]*(1.1-.25*l),l=>$("#e9e6cf","#a9c48c",Rt(.1,.8,l)),n?4:6);for(let l=0;l<r;l++){let u=l/Math.max(1,r-1),f=s.fan?h+(l%2?0:Math.PI)+(t()-.5)*.5:l*2.4+(t()-.5),d=s.fan?0:s.clump[e]*Math.sqrt(t()),m=a*(.78+.28*Math.sin(u*2.6))*(.88+t()*.2),x=s.fan?.75-.55*u:.12+.55*t(),p=An(t,s.leaf).lerp(wt("#c9b866"),c*(u<.4?.9:.35)*(.4+t()*.8)),g=s.W[e],_=N(Math.cos(f)*d,o*(.45+.55*u),Math.sin(f)*d);if(n>1){Gn(i,f,_.y+m*Math.cos(x)*.86,m*Math.sin(x)*1.2,g*1.7,_.x,_.z,.12,Ce(p,.62),p,1);continue}vn(i,Ie(_,f,x*.4,x*1.5+(t()<.3?.7:.2),m,n?3:6,1.6),f,y=>g*(1-.15*y)*Math.pow(Math.max(0,1-Math.pow(y,3)),.8)+4e-4,Ce(p,.62),p,{rib:n?null:Ce(p,.86),cup:s.cup,cols:n?1:2})}if(s.stalk&&e===3&&n<2){let l=Ie(N(0,o,0),t()*mt,.02,.1,a*.95,5);i.tube(l,()=>.0032,()=>wt("#8fb96a"),4),un(i,[[.002,0],[.0075,.012],[.005,.03],[8e-4,.075]],6,u=>$("#a9c98a","#d5dcae",u),l.at(-1))}}var aM=(i,t,e,n)=>gp(i,t,e,n,{fan:!0,hole:!0,stalk:!0,n:[1,3,5,9,8],L:[.03,.15,.24,.5,.5],neck:[0,.03,.06,.13,.12],R:[.003,.004,.006,.0095,.0095],W:[.003,.006,.009,.0135,.0135],leaf:["#5f9468","#93b886"],cup:.35,dry:.75}),oM=(i,t,e,n)=>gp(i,t,e,n,{clump:[.006,.014,.028,.02,.045],n:[4,12,26,14,38],L:[.1,.2,.3,.13,.31],neck:[0,0,0,0,0],R:[0,0,0,0,0],W:[.0014,.0026,.0034,.0028,.0042],leaf:["#3f8038","#6fae4c"],cup:.12}),cM=i=>{let t=Math.abs(i);return .3+.7*Math.pow(Math.abs(Math.cos(t*2.5)),1.4)*(t<2.35?1:.45)-.24*Math.exp(-(((t-Math.PI)/.25)**2))};function lM(i,t,e,n){let s=Nt([.045,.13,.42,.85,1.35],e),r=Nt([.018,.055,.115,.15,.15],e),a=Nt([0,0,0,.1,.36],e),o=Nt([2,4,7,11,16],e);n<2&&Zn(i,.05);let h=pl(i,t,s,.0026+.0017*e,n?4:9,n,"#8f9a62","#8db565",.006),c=n?Math.max(3,Math.round(o*(n>1?.6:.8))):o;for(let l=0;l<c;l++){let u=(l+.8)/c;if(u<a)continue;let f=h(Math.min(1,u)),d=l*2.4+(t()-.5)*.5,m=.55+.5*Math.sin(Math.PI*Math.min(1,.22+.75*(1-u))),x=r*m*(.88+t()*.2),p=x*1.25,g=f.clone().addScaledVector(pn(d,.95),p),_=$("#4a8a42","#83b75a",t()*.7+.3*u);if(n<2&&i.tube([f,f.clone().lerp(g,.5).add(N(0,p*.05,0)),g],()=>.0021,()=>wt("#9bb870"),3),Os(i,g,d,.42+(t()-.4)*.4,x*(n>1?1.25:1),e?cM:()=>.8,n?n>1?6:10:25,_,Ce(_,.8).lerp(wt("#c5dba0"),.25),.22,n?1:2),n>1)continue;let y=f.clone().add(N(Math.cos(d+.7)*.02,.015,Math.sin(d+.7)*.02));e>2&&u>.62&&t()<.42?Yn(i,t,y.clone().add(N(Math.cos(d+.7)*.02,.02,Math.sin(d+.7)*.02)),.04,wt("#f3e79c"),wt("#6a2436"),n?4:5):e===4&&u>.42&&u<.94&&t()<.75&&un(i,[[.004,0],[.0095,.008],[.0088,.035],[.006,.068],[6e-4,.092]].map(([M,b])=>[M,b*(.8+t()*.05)*1.05]),5,(M,b)=>$("#6fa84a","#93c564",.4+.4*Math.cos(b*5)),y,[N(Math.sin(d+.7),0,-Math.cos(d+.7)),.38])}}function hM(i,t,e,n){let s=Nt([4,5,9,12,12],e),r=Nt([.08,.05,.12,.17,.18],e),a=Nt([.038,.034,.052,.062,.064],e),o=e===1;e!==0&&!o&&n<2&&Zn(i,.05);for(let h=0,c=n>1?Math.ceil(s*.65):s;h<c;h++){let l=h/Math.max(1,c-1),u=h*2.4+(t()-.5)*.5,f=(o?1.35:1.05)-(o?.45:.8)*l,d=r*(.8+.3*t()),m=Ie(N(Math.cos(u)*.008,.004,Math.sin(u)*.008),u,f*.7,f*1.25,d,3),x=$("#3f8038","#74ad4e",.15+.5*t()+.25*l).lerp(wt("#a4553c"),o?.25+t()*.4:0);n<2&&i.tube(m,()=>.0016,()=>wt("#a5b978"),3),dp(i,t,m.at(-1),u,o?1.35:1.15,a*(.85+t()*.25),n,{W:.4,low:Ce(x,.66),high:x,rib:wt("#a9cb84"),wave:.16,cup:.18,prof:hi(.18,.55,.45)})}if(!(e<3))for(let h=0,c=n?n>1?2:4:e===3?6:8;h<c;h++){let l=h*mt/c+t()*.7,u=.075+t()*.06;if(!(e===4&&h%4!==3)){if(n<2){let x=N(Math.cos(l)*u*.8,.1+t()*.05,Math.sin(l)*u*.8);i.tube(Ie(N(0,.01,0),l,.3,1,x.length(),3),()=>.0013,()=>wt("#a5b978"),3),Yn(i,t,x,.017,wt("#fbfaf4"),wt("#eec23f"),5)}continue}let d=N(Math.cos(l)*(u+.05),.03,Math.sin(l)*(u+.05)),m=h%4===2?["#e4e6bd","#cfd8a0"]:["#d4322a","#b81f1c"];if(n<2&&i.tube([N(0,.02,0),N(Math.cos(l)*u*.7,.085,Math.sin(l)*u*.7),d.clone().add(N(0,.012,0))],()=>.0013,()=>wt("#a5b978"),3),un(i,n?[[6e-4,-.038],[.017,-.008],[.01,.008]]:[[6e-4,-.04],[.0088,-.03],[.0156,-.015],[.0185,-.001],[.015,.009],[.005,.012]],n?5:9,(x,p)=>$(m[1],m[0],.5+.5*Math.sin(p*5+x*19)),d,[N(Math.sin(l),0,-Math.cos(l)),-1-t()*.4]),!n)for(let x=0;x<5;x++){let p=x/5*mt;Ye(i,d.clone().add(N(-Math.cos(l)*.007,.008,-Math.sin(l)*.007)),pn(p,1.3),N(-Math.sin(p),0,Math.cos(p)),.013,.004,wt("#5f9a42"),wt("#7fb85a"),.2)}}}var fp=i=>(t,e)=>{for(let n of[0])Ji(t,N(0,-.05,n),N(0,i,n),.007)},uM=(i,t)=>Ji(i,N(.03,-.05,0),N(.03,.34,0),.005),xp={corn:{shape:nM,clear:.6,pitch:1.3,rows:Ue(-.23,.23),step:()=>.3,bed:()=>Oe(.38,.5,.1),film:.45,lod:[3.2,9],mid:14,k:1,wall:2,cover:9},edamame:{shape:B_,pitch:.75,rows:Ue(0),step:()=>.25,bed:()=>Oe(.22,.34,.09),film:.29,lod:[1.7,5.5],k:2},soramame:{shape:V_,clear:.45,pitch:1.2,rows:Ue(0),step:()=>.4,bed:()=>Oe(.3,.44,.12),film:.37,lod:[2,6.5],k:1,wall:3,pole:(i,t)=>{if(t>1)for(let e of[-.27,.27])Ji(i,N(.2,-.12,e),N(.2,.9,e),.006)},span:4,bar:i=>i>1?[[-.27,.55],[.27,.55]]:[]},peanut:{shape:k_,pitch:1.1,rows:Ue(-.23,.23),step:()=>.3,bed:()=>Oe(.38,.5,.1),lod:[1.6,5],k:2,cover:3},ingen:{shape:z_,pitch:1,rows:Ue(-.22,.22),step:()=>.3,bed:()=>Oe(.34,.46,.1),film:.42,lod:[1.7,5.5],k:2},endo:{shape:G_,clear:.5,pitch:1.2,rows:Ue(0),step:()=>.3,bed:()=>Oe(.3,.45,.15),lod:[1.9,6],k:1,wall:2,pole:(i,t)=>{t>1&&fp(1.75)(i,t)},span:5,stay:!0,bar:i=>i>1?[[0,1.72]]:[],net:i=>i>1?1.7:0},kabocha:{shape:Z_,clear:.5,pitch:2.5,rows:Ue(0),step:()=>.9,bed:()=>Oe(.38,.55,.12),film:.46,lod:[3.8,12],k:1,cover:3},suika:{shape:J_,clear:.4,pitch:2.5,rows:Ue(0),step:()=>.85,bed:()=>Oe(.38,.55,.1),film:.46,lod:[3,9],k:1,cover:3},zucchini:{shape:Q_,clear:.5,pitch:1.2,rows:Ue(0),step:()=>.8,bed:()=>Oe(.34,.47,.12),film:.42,lod:[4,11],k:1,wall:3,pole:uM,stay:!0},goya:{shape:W_,clear:.5,pitch:1.5,rows:Ue(0),step:()=>1,bed:()=>Oe(.36,.5,.13),film:.44,lod:[2.8,8.5],k:1,wall:1,pole:fp(1.85),span:2,stay:!0,bar:()=>[[0,1.8]],net:()=>1.78},kansho:{shape:$_,pitch:.95,rows:Ue(0),step:()=>.33,bed:()=>Oe(.13,.42,.22),film:.32,lod:[1.9,6],mid:10,k:2,cover:2},shoga:{shape:eM,pitch:1,rows:Ue(-.2,.2),step:()=>.3,bed:i=>Oe(.3,.46,Nt([.08,.08,.12,.14,.14],i)),lod:[1.9,6],mid:12,k:2,cover:3},gobo:{shape:tM,pitch:.65,rows:Ue(0),step:()=>.1,bed:()=>Oe(.12,.29,.1),lod:[2,6],mid:9,k:4,cover:3},kabu:{shape:iM,pitch:1.1,rows:Ue(-.27,-.09,.09,.27),step:i=>Nt([.03,.05,.11,.11,.11],i),bed:()=>Oe(.37,.49,.08),lod:[1.6,5],mid:8,k:i=>Nt([16,10,6,6,6],i),cover:3},ninniku:{shape:aM,pitch:1.1,rows:Ue(-.3,-.15,0,.15,.3),step:()=>.15,bed:()=>Oe(.4,.52,.1),film:.46,lod:[2.3,7],k:4},okra:{shape:lM,clear:.45,pitch:1.4,rows:Ue(-.22,.22),step:()=>.3,bed:()=>Oe(.36,.48,.1),film:.43,lod:[2.8,8],k:1,wall:3,stay:!0},ichigo:{shape:hM,pitch:1.1,rows:Ue(-.22,.22),step:()=>.3,bed:()=>Oe(.34,.48,.2),film:.42,lod:[2,6],k:2,stay:!0},komatsuna:{shape:sM,pitch:1,rows:Ue(-.225,-.075,.075,.225),step:i=>Nt([.02,.03,.05,.05,.05],i),bed:()=>Oe(.31,.44,.09),lod:[1.5,4.5],mid:7.5,k:i=>Nt([20,14,10,10,10],i),cover:3},shungiku:{shape:rM,pitch:1.15,rows:Ue(-.3,-.1,.1,.3),step:i=>Nt([.02,.04,.12,.12,.12],i),bed:()=>Oe(.38,.52,.05),lod:[1.6,5],k:i=>Nt([20,12,6,6,6],i),cover:3},nira:{shape:oM,pitch:.65,rows:Ue(0),step:()=>.22,bed:i=>Oe(.1,.28,Nt([.02,.05,.09,.1,.1],i)),lod:[2.6,8],k:3,stay:!0}};var Tr=(i,t)=>N(Math.sin(t)*Math.cos(i),Math.cos(t),Math.sin(t)*Math.sin(i)),Bs=2.39996,mn=!1,Wa=i=>{mn=i},_p=(i,t,e)=>{let n=t()*mt,s=t()*mt,r=i.length-1;for(let a=1;a<r;a++){let o=a/r,h=e*Math.sin(Math.PI*o);i[a].add(N(Math.sin(o*7+n)*h,Math.sin(o*5+s)*h*.4,Math.cos(o*6+s)*h))}return i},xu=(i,t,e,n,s=.12)=>{let r=i.distanceTo(e),a=i.clone().addScaledVector(t,r*.45).lerp(i.clone().lerp(e,.5),.35).add(N(0,r*s,0));return Array.from({length:n+1},(o,h)=>{let c=h/n,l=1-c;return i.clone().multiplyScalar(l*l).addScaledVector(a,2*l*c).addScaledVector(e,c*c)})},Mp=(i,t,e=.3)=>{for(let n=1;n<i.length;n++)n/(i.length-1)>=e&&t.push({p:i[n],d:i[n].clone().sub(i[n-1]).normalize()})},yp=(i,t,e)=>{let n=i[0],s=1e9;for(let r of i){let a=t.clone().sub(r.p),o=a.length(),h=o*(1.35-.35*a.dot(r.d)/(o||1))+Math.max(0,r.p.distanceTo(e)-t.distanceTo(e))*2;h<s&&(s=h,n=r)}return n};function vp(i,t,e,n,s,r=!1){let a=Math.floor(t()*1e6),o=E=>Le(a+E*7919),h=N(0,s.mid,0),c=E=>$(s.bark[0],s.bark[1],E),l=o(0)()*mt,u=E=>1-(s.cone||0)*Math.max(0,Math.sin(E)),f=(E,T,I)=>N(Math.cos(T)*Math.cos(E)*s.wide*u(T)*I,s.mid+Math.sin(T)*s.tall*I,Math.cos(T)*Math.sin(E)*s.wide*u(T)*I),d=(E,T,I,P,R)=>i.tube(E,A=>pt(T,I,A),A=>c(R+.25*Math.sin(A*19+T*900)),P),m=N(0,-.05,0),x=N(Math.cos(l)*.05,s.fork,Math.sin(l)*.05),p=[m,N(x.x*.2,s.fork*.35,-x.z*.3),N(x.x*.7,s.fork*.7,x.z*.6),x];i.tube(p,E=>s.trunk*(1.25-.35*Rt(0,.25,E)-.12*E),E=>c(.35+.25*Math.sin(E*23)),n?n>1?5:7:mn?9:14);let g=[],_=[],y=[];for(let E=0;E<s.limbs;E++){let T=o(1+E),I=E===0&&s.leader?f(l,1.3,.72):f(E*mt/(s.limbs-(s.leader?1:0))+l+(T()-.5)*.5,.25+T()*.5,.62),P=_p(xu(x,Tr(l+E*mt/s.limbs,s.leader&&!E?.05:.75),I,n?4:7,-.02),T,.07);d(P,s.trunk*.62,s.trunk*.24,n?n>1?4:5:mn?6:9,.4),Mp(P,g,.25)}let M=(E,T,I,P)=>Array.from({length:E},(R,A)=>{let B=o(P+A),z=pt(I,.97,(A+.5)/E),V=Math.asin(z);return f(A*Bs+(B()-.5)*.5,V,T+(B()-.5)*.16)});for(let[E,T]of M(s.arms,.66,-.55,40).entries()){let I=yp(g,T,h),P=_p(xu(I.p,I.d,T,n?3:5),o(80+E),.05);d(P,s.trunk*.2,s.trunk*.085,n||mn?n>1?3:4:6,.5),Mp(P,_,.4)}for(let E of[...M(Math.round(s.twigs*(n>1?n>2?.55:.8:1)),.94,-.64,200),...M(Math.round(s.twigs*(n?n>1?n>2?.12:.3:.45:mn?.4:.55)),.62,-.6,400)]){let T=yp(_,E,h),I=xu(T.p,T.d,E,n?2:4,s.droop?.18:.1);(n<2||s.green[e]<.6)&&d(n>1?[I[0],I.at(-1)]:I,s.trunk*.075,s.trunk*.035,3,.6),y.push(I)}let b=s.green[e],v=n>1?n>2?1:2:s.shoots,S=Math.max(1,Math.round(s.per*b*(n?n>1?.4:.42:mn?.55:1))),w=(n?n>1?n>2?3.3:2.3:1.62:mn?1.36:1)*s.size[e];y.forEach((E,T)=>{let I=E.length-1;for(let P=0;P<v;P++){let R=P===v-1?1:.35+.6*(P+t()*.6)/v,A=Math.min(I-1,Math.floor(R*I)),B=E[A].clone().lerp(E[A+1],R*I-A),V=B.clone().sub(h).normalize().clone().multiplyScalar(.75).add(N((t()-.5)*1.5,s.rise*(.4+t()*.8),(t()-.5)*1.5)).normalize(),U=s.shoot*(.7+t()*.6),O=Math.atan2(V.z,V.x),G=Math.acos(oe(V.y,-1,1)),D=Ie(B,O,G,G+s.sag,U,3);(n<1||n<2&&!b)&&i.tube(n||mn?[D[0],D[3]]:D,H=>s.trunk*.03*(1.1-.6*H),()=>b>.3?$(s.bark[1],s.leaves[e][0],.45):c(.7),3);let k=oe(B.distanceTo(h)/Math.max(s.wide,s.tall),0,1),q=pt(.62,1.06,Rt(.35,1,k))*pt(.8,1.05,oe((B.y-s.mid)/s.tall*.5+.5,0,1));if(b)for(let H=0;H<S;H++){let K=(H+.6+t()*.3)/S,ot=D[0].clone().lerp(D[3],Math.min(1,K)),et=O+H*Bs+(t()-.5)*.5,lt=s.hang[0]+(s.hang[1]-s.hang[0])*t(),gt=s.leaf*w*(.72+t()*.42),ht=$(...s.leaves[e],t()*.75+.25*K).multiplyScalar(q*(.9+t()*.2));s.turn&&e===4&&t()<s.turn[1]&&ht.lerp($(s.turn[0],s.turn[2],t()),.55+t()*.45),n||mn?Ye(i,ot,Tr(et,lt),N(-Math.sin(et),0,Math.cos(et)),gt,gt*s.slim*(n?1.2:1),Ce(ht,.72),ht,s.bow,Ke,!n):vn(i,Ie(ot,et,lt*.85,lt+s.bow*1.6,gt,5),et,j=>gt*s.slim*s.prof(j),Ce(ht,.72),ht,{rib:$(s.rib,s.rib,0),cup:s.cup,cols:2,wave:s.wave||0,seed:t()*9,soft:.4})}let X=k>.62;e===s.bloom&&s.flower&&X&&t()<s.blooms*(n>1?.5:1)&&s.flower(i,t,D[3],O,n),e>2&&s.fruit&&X&&t()<s.fruits*(r?.3:1)*(n?1.25:1)*(n>1?n>2?1:1.6:1)&&s.fruit(i,t,D[2].clone(),O,n,e,T*7+P)}})}var gl=(i,t,e,n="#7c8a4e",s=.0022)=>i.tube([t,e],()=>s,()=>wt(n),3),fM=(i,t,e,n,s)=>{for(let r=0,a=s?s>1?1:2:mn?4:7;r<a;r++){let o=n+(r-a/2)*.8+t()*.5,h=Ie(e,o,.35+t()*.5,1.7+t()*.9,.17*(.75+t()*.5)*(s>1?1.6:1),s?2:mn?3:7);i.tube(h,c=>(s?.013:.0105)*(1-.5*c),c=>$("#f3ebbf","#fffdec",c*7%1),s||mn?3:6)}},dM=(i,t,e,n,s,r)=>{let a=r===4,o=a?.054:.04,h=e.clone().add(N(0,-o*.7,0)),c=a&&t()<.6,l=a?["#c4ae48","#f2e59c"]:["#a3c65a","#dcec9c"],u=s?s>1?0:8:mn?36:230;vi(i,o*(s>1?1.35:.86),1,h,()=>$(l[0],l[1],.3),s||1);for(let f=0;f<u;f++){let d=1-2*(f+.5)/u,m=Math.sqrt(1-d*d),x=f*Bs,p=N(m*Math.cos(x),d,m*Math.sin(x));if(c&&p.y<-.45&&Math.abs(p.x)<.75)continue;let g=p.clone().add(N((t()-.5)*.5,(t()-.5)*.5,(t()-.5)*.5)).normalize(),_=o*(.55+t()*.3)*(s?1.2:1),y=N(-g.z,0,g.x).normalize();Ye(i,h.clone().addScaledVector(p,o*.8),g,y,_,s?.0032:.0011,$(l[0],l[0],0),$(l[1],l[1],0),0,p)}if(c)for(let f of s?[0]:[-1,0,1])un(i,[[8e-4,-.034],[.013,-.027],[.0155,-.011],[.01,.005]],s?5:9,d=>$("#4b2415","#8a4a28",d<.25?1:.35+.3*d),h.clone().add(N(Math.cos(n)*f*.017,-o*.2,Math.sin(n)*f*.017)))},pM=(i,t,e,n,s)=>{if(!(s>1))for(let r of[0,1])un(i,[[.004,0],[.0095,-.006],[.0085,-.013],[.0115,-.016]],s?4:7,a=>$("#a9b86a","#f4eccb",a),e.clone().add(N(Math.cos(n+r*2)*.012,-.01,Math.sin(n+r*2)*.012)))},mM=(i,t,e,n,s,r)=>{let a=r===4?.046:.03,o=e.clone().add(N(0,-a-.01,0)),h=r===4?["#d9641c","#f39a35"]:["#5f8f3c","#94b85a"],c=t();if(s<2&&gl(i,e,o.clone().add(N(0,a*.7,0)),"#6b5a3c",.0028),un(i,(s?[[.001,-.8],[1,-.1],[.5,.72]]:[[.001,-.86],[.45,-.8],[.84,-.52],[1,-.05],[.92,.42],[.62,.7],[.14,.66]]).map(([l,u])=>[l*a*(s>1?1.3:1),u*a]),s?s>1?4:5:mn?8:20,(l,u)=>$(h[0],h[1],oe(.35+.4*c+.35*(1-l)+.06*Math.cos(u*4),0,1)),o),s<2)for(let l=0;l<4;l++){let u=l*mt/4+c*3;Ye(i,o.clone().add(N(0,a*.7,0)),Tr(u,1.45),N(-Math.sin(u),0,Math.cos(u)),a*.72,a*.34,wt("#6d7d42"),wt(r===4?"#8f8a50":"#7f9a4e"),.25,Ke,!0)}},gM=(i,t,e,n,s)=>{for(let r=0,a=s?s>1?1:2:4;r<a;r++)Yn(i,t,e.clone().add(N((t()-.5)*.09,.012+t()*.035,(t()-.5)*.09)),.036*(s?1.35:1),wt("#fbfaf3"),wt("#f0d46a"),s?4:5)},_u=(i,t,e,n=0)=>(s,r,a,o,h,c)=>{let l=c===4?1:.62,u=c===4?e:["#3f7a35","#6fa046"],f=t*l,d=r(),m=a.clone().add(N(Math.cos(o)*.01,-f*i.at(-1)[1]-.012,Math.sin(o)*.01)),x=h?h>1?4:5:mn?8:22;if(h<2&&gl(s,a,m.clone().add(N(0,f*i.at(-1)[1],0)),"#6f8a4a"),un(s,(h?[i[0],i[Math.floor(i.length*.3)],i[Math.floor(i.length*.65)],i.at(-1)]:i).map(([p,g])=>[p*f*(h>1?1.3:1),g*f]),x,(p,g)=>$(u[0],u[1],oe(.25+.45*d+.25*p+(n?n*Math.sin(g*11+p*37)*Math.sin(p*29+g*5):0),0,1)),m,[N(Math.cos(o*3),0,Math.sin(o*3)),(d-.5)*.5]),h<1)for(let p=0;p<5;p++){let g=p/5*mt;Ye(s,m.clone().add(N(0,f*i.at(-1)[1],0)),Tr(g,1.5),N(-Math.sin(g),0,Math.cos(g)),.007,.0028,wt("#5f7d3a"),wt("#7f9a4e"),.2)}},xM=[[.02,-1.42],[.16,-1.3],[.3,-1.16],[.72,-.82],[.98,-.25],[.98,.3],[.72,.82],[.3,1.1],[.06,1.14]],_M=[[.02,-.78],[.45,-.76],[.85,-.48],[1,-.02],[.9,.42],[.55,.74],[.1,.76]],MM=[[.02,-.84],[.3,-.86],[.62,-.72],[.92,-.42],[1,0],[.9,.45],[.58,.78],[.28,.92],[.06,.88]],yM=(i,t,e,n,s)=>{for(let r=0,a=s?s>1?3:8:mn?14:26;r<a;r++){let o=r*Bs,h=.02+.11*r/a,c=.045*(1-.6*r/a);Ye(i,e.clone().add(N(Math.cos(o)*c,h,Math.sin(o)*c)),Tr(o,.6+t()*.6),N(-Math.sin(o),0,Math.cos(o)),s?.026:.013,s?.012:.0055,wt("#b9c06a"),wt("#dfe08e"),.1,Ke,!s)}s<1&&gl(i,e,e.clone().add(N(0,.12,0)),"#a9b86a",.0016)},vM=(i,t,e,n,s,r)=>{let a=r===4?1.15:.68,o=t(),h=e.clone().add(N(Math.cos(n)*.02,-.13-.05*o,Math.sin(n)*.02)),c=r===4?["#2c3022","#565c3a"]:["#4f8038","#83aa54"];s<2&&gl(i,e,h,"#7f8f52",.0022),un(i,(s?[[.002,-.115],[.04,-.07],[.006,0]]:[[.002,-.118],[.022,-.114],[.036,-.092],[.0385,-.07],[.031,-.043],[.02,-.02],[.012,-.006],[.002,0]]).map(([l,u])=>[l*a,u*a]),s?s>1?4:6:mn?10:20,(l,u)=>$(c[0],c[1],oe(.35+.3*o+.25*Math.sin(u*13+l*31)*Math.sin(l*23+u*7),0,1)),h)},SM=(i,t,e,n,s)=>{for(let r=0,a=s?s>1?1:2:mn?3:5;r<a;r++){let o=e.clone().add(N((t()-.5)*.07,.012-t()*.05,(t()-.5)*.07));for(let h=0,c=s?3:mn?4:8;h<c;h++)Ye(i,o,Tr(h*Bs,.2+t()*2),N(-Math.sin(h*Bs),0,Math.cos(h*Bs)),s?.026:.017,s?.016:.01,wt("#e2cf4e"),wt("#fbf3a4"),0,Ke,!s)}},Sp=["#2f5a34","#5f8f48"],bM=["#5f9440","#a6cc66"],wM={high:3.6,fork:.75,mid:2.15,tall:1.35,wide:1.55,trunk:.06,limbs:3,arms:13,twigs:74,shoots:5,per:9,shoot:.24,rise:.45,sag:.25,bark:["#5b5148","#8b8071"],leaf:.165,slim:.155,prof:hi(.25,.4,.75),rib:"#c3d695",cup:.16,wave:.1,bow:.45,hang:[.95,1.85],green:[0,.45,1,1,.92],size:[1,.55,1,1.05,1.05],leaves:[Sp,bM,["#35692f","#67983f"],["#3a7032","#74a648"],["#416f30","#7d9f46"]],turn:["#c3a045",.07,"#a87a35"],bloom:2,blooms:.42,flower:fM,fruits:.18,fruit:dM},EM={high:3.2,fork:.65,mid:1.95,tall:1.2,wide:1.45,trunk:.058,limbs:4,arms:13,twigs:72,shoots:5,per:8,shoot:.2,rise:.35,sag:.35,bark:["#4f4740","#857a6c"],leaf:.14,slim:.27,prof:hi(.2,.42,.62),rib:"#c0d38c",cup:.18,bow:.4,hang:[.9,1.75],green:[0,.45,1,1,.66],size:[1,.55,1,1,1],leaves:[Sp,["#76a83f","#b9d769"],["#3f7f36","#86b850"],["#33692f","#6c9f45"],["#5a7c33","#93a043"]],turn:["#c9502a",.24,"#e39a33"],bloom:2,blooms:.35,flower:pM,fruits:.24,fruit:mM},xl=(i,t,e,n,s)=>[i,t,e,n,s],Mu={high:2.5,fork:.42,mid:1.45,tall:1.05,wide:1.05,trunk:.036,limbs:4,arms:12,twigs:66,shoots:5,per:10,shoot:.2,rise:.75,sag:.25,bark:["#5f5c48","#8f8c70"],leaf:.118,slim:.26,prof:hi(.18,.45,.7),rib:"#b9cf7f",cup:.24,bow:.22,hang:[.7,1.5],green:[.85,.95,1,1,1],size:[1,1,1,1,1],leaves:xl(["#456b36","#86a24e"],["#36692e","#6a9a41"],["#3f7a35","#82b34e"],["#38703a","#73a548"],["#3a6c34","#749f47"]),bloom:1,blooms:.62,flower:gM,fruits:.17,fruit:_u(xM,.032,["#dfb01f","#f7dc4a"],.1)},TM={...Mu,high:2.2,fork:.34,mid:1.22,tall:.92,wide:1.2,limbs:4,twigs:74,rise:.45,trunk:.042,leaf:.112,slim:.25,fruits:.28,fruit:_u(_M,.038,["#e2741a","#f7a636"],.12)},AM={...Mu,high:2.9,fork:.5,mid:1.68,tall:1.22,wide:1.1,trunk:.044,leaf:.085,slim:.28,per:10,rise:.95,leaves:xl(["#3c6334","#7a9849"],["#35652d","#64923e"],["#3a7234","#76a84a"],["#336634","#6a9a45"],["#356531","#6d9743"]),fruits:.21,fruit:_u(MM,.036,["#d9a81e","#f4d043"],.34)},RM={high:3,fork:.7,mid:1.85,tall:1.15,wide:1.1,trunk:.045,limbs:4,arms:12,twigs:62,shoots:4,per:9,shoot:.18,rise:.85,sag:.2,bark:["#6a6456","#99917c"],leaf:.175,slim:.2,prof:hi(.22,.48,.72),rib:"#c6d79a",cup:.14,bow:.38,hang:[1.05,2.05],green:[.8,.88,1,1,1],size:[1,1,1,1,1],leaves:xl(["#4a6c34","#879a48"],["#5b8538","#b3b858"],["#3d7634","#7fae4c"],["#346a33","#6c9f47"],["#35662f","#6b9843"]),bloom:1,blooms:.55,flower:yM,fruits:.24,fruit:vM},CM={high:2.8,fork:.3,mid:1.52,tall:1.3,wide:.8,cone:.35,leader:!0,trunk:.04,limbs:6,arms:16,twigs:90,shoots:5,per:10,shoot:.17,rise:1.1,sag:.1,bark:["#4f4b44","#7d776a"],leaf:.098,slim:.2,prof:hi(.2,.45,.75),rib:"#b3c884",cup:.12,wave:.16,bow:.12,hang:[.55,1.35],green:[.95,.95,1,1,1],size:[1,1,1,1,1],leaves:xl(["#2f5230","#5f8143"],["#325a32","#688c47"],["#5c9040","#b2cf66"],["#38692f","#79a548"],["#2f5e32","#669446"]),bloom:1,blooms:.6,flower:SM},IM=Oe(.5,1.1,.04),Fs=(i,t,e)=>({tree:!0,shape:(n,s,r,a)=>vp(n,s,r,a,i),less:i.fruit&&((n,s,r,a)=>vp(n,s,r,a,i,!0)),high:i.high,wide:i.wide,half:i.wide*.6,clear:.5,pitch:t,rows:Ue(0),step:()=>t,bed:()=>IM,lod:e,k:1,wall:1,stay:!0}),bp={kuri:Fs(wM,4.4,[4.6,10]),kaki:Fs(EM,4.2,[4.6,10]),lemon:Fs(Mu,3.2,[4,8.5]),avocado:Fs(RM,3.4,[4.2,9]),gekkeiju:Fs(CM,2.6,[3.4,7.5]),mikan:Fs(TM,3.4,[4,8]),yuzu:Fs(AM,3.4,[4,8.5])};var fs={...up,...xp,...bp};var yu=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],PM=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],vu=(i,t)=>typeof i=="function"?i(t):i,yl=on(64,51),_l=on(32,37),Su=new WeakMap,wp=new WeakMap;function vl(i,t){let e=t.filter(n=>n!==i&&(n.some(([s,r])=>je(i,s,r))||i.some(([s,r])=>je(n,s,r))));e.length&&wp.set(i,e)}function bu(i,t,e=!1,n=Su.get(i)?.flip){let s=t.join(),r=Su.get(i);if(r?.key===s&&r.flip===n)return r;let a=hn(i),o=oe(Math.min(a.L,a.W)*.09,.35,1),h=t.length,c=a.W-o*2,l=a.L-(e?1.1:o)*2,u=h===1||c/h>=2,f=h>1?.3:0,d=wp.get(i)||[],m=(_,y)=>!d.some(M=>je(M,_,y)||En(M,_,y)<.7),x=d.length&&u&&h>1?(()=>{let y=Array.from({length:Math.floor(c/.25)},(M,b)=>b).filter(M=>{let b=0;for(let v=-l/2;v<=l/2;v+=.5){let[S,w]=a.at(v,-c/2+(M+.5)*.25);je(i,S,w)&&m(S,w)&&(b+=.5)}return b>l*.4});return t.map((M,b)=>{let v=y.slice(Math.round(b*y.length/h),Math.round((b+1)*y.length/h)),S=v.reduce((E,T)=>{let I=E.at(-1);return I&&T-I.at(-1)===1?I.push(T):E.push([T]),E},[]),w=S.sort((E,T)=>T.length-E.length)[0];return w?[-c/2+w[0]*.25,w.length*.25]:null})})():null,p=t.map((_,y)=>{let{pitch:M,film:b,rows:v,half:S}=fs[_],w=x?.[y]?.[1]??(u?c/h:c),E=u?l:l/h,T=S?Math.min(S,w/2-.1):b||Math.max(...v)+.12,I=Math.max(1,Math.floor((w-(u?f:0))/M+.12)),P=-l/2+(u?0:(n?h-1-y:y)*E)+(u?0:f),R=P+E-(u?0:f*2),A=(x?.[y]?.[0]??-c/2+(u?y*w:0))+(w-I*M)/2,B=Array.from({length:I},(z,V)=>{let U=A+(V+.5)*M,O=[],G=k=>[-T,0,T].every(q=>{let[X,H]=a.at(k,U+q);return je(i,X,H)&&En(i,X,H)>o*.85&&m(X,H)}),D=null;for(let k=P;k<=R+.24;k+=.25){let q=k<=R&&G(k);q&&D===null&&(D=k),!q&&D!==null&&(k-.25-D>1.2&&O.push([D,k-.25]),D=null)}return D!==null&&R-D>1.2&&O.push([D,R]),{q:U,spans:O}});return{crop:_,pitch:M,lines:B,band:{p0:P,p1:R,q0:A,q1:A+I*M}}}),g={key:s,box:a,edge:o,beds:p,side:u,flip:n};return Su.set(i,g),g}var LM=(i,[t,e])=>Rt(t-.12,t+.42,i)*Rt(e+.12,e-.42,i),DM=(i,t)=>(yl(i*1.7+20,t*1.7+20)-.5)*.026+(yl(i*.45,t*.45+9)-.5)*.02,Ar=(i,t,e,n,s)=>Math.max(0,i(n)*LM(t,s)+DM(t,e+n)*Rt(0,.05,i(n)));function NM(i,t,{box:e,lines:n,pitch:s,bed:r,film:a,lift:o,long:h}){let c=Math.max(...[0,.1,.2,.3,.4,.5].map(m=>r(m*s))),l=[-.5,-.42,-.34,-.27,-.2,-.13,-.06,0,.06,.13,.2,.27,.34,.42,.5].map(m=>m*s),u=(m,x,p,g,_,y,M=()=>0)=>{let[b,v]=[g[0]-.15,g[1]+.15],S=Math.max(4,Math.ceil((v-b)/_)),w=[b,b+.2,b+.42,...Array.from({length:S-1},(I,P)=>pt(b+.42,v-.42,(P+1)/S)),v-.42,v-.2,v],E=m.p.length/3,T=x.length;for(let I of w)for(let P of x){let R=Ar(r,I,p,P,g),A=(Ar(r,I,p,P+.02,g)-Ar(r,I,p,P-.02,g))/.04,B=(Ar(r,I+.06,p,P,g)-Ar(r,I-.06,p,P,g))/.12,[z,V]=e.at(I,p+P),U=-B*e.u[0]-A*e.v[0],O=B*e.u[1]+A*e.v[1],G=Math.hypot(U,1,O);m.vertex(N(z,R+o+M(Math.abs(P)),-V),N(U/G,1/G,O/G),z*.42,-V*.42,y(R,I,p+P))}for(let I=0;I<w.length-1;I++)for(let P=0;P<T-1;P++){let R=E+I*T+P;m.i.push(R,R+T,R+1,R+1,R+T,R+T+1)}},f=(m,x,p)=>{let g=pt(.8,1.04,Rt(0,c*.8,m))*(.92+yl(x*2.3,p*2.3+30)*.16);return new xt(g,g*.99,g*.97)},d=(m,x,p)=>{let g=.8+yl(x*5+7,p*9)*.4;return new xt(g,g,g)};for(let{q:m,spans:x}of n)for(let p of x){if(!a){u(i,h>3?l.filter((_,y)=>y%2===1||y===0||y===14||y===7):l,m,p,h,f);continue}let g=Math.min(h,.8);for(let _ of[-1,1])u(i,[s/2,pt(a,s/2,.6),pt(a,s/2,.25),a-.01,a-.05].map(y=>y*_).sort((y,M)=>y-M),m,p,g,f,y=>y<a-.03?-.03:.006);u(t,[-1,-.93,-.8,-.55,-.25,0,.25,.55,.8,.93,1].map(_=>_*a),m,p,g,d,_=>_>a*.97?-.02:.002)}}function UM(i,t,e,n,s){let r=new me,a=new me,o=Le(s);i(r,Le(5),t,2);let h=[],c=[],l=new xt(0,0,0),u=new xt(0,0,0),f=0,d=0;for(let g=0;g<r.p.length;g+=3)h.push(r.p[g+1]),c.push(Math.hypot(r.p[g],r.p[g+2]));let m=(g,_)=>[...g].sort((y,M)=>y-M)[Math.floor((g.length-1)*_)],x=m(h,.93),p=m(c,.88);return h.forEach((g,_)=>{let y=new xt(r.c[_*3],r.c[_*3+1],r.c[_*3+2]);g>x*.45?(u.add(y),f++):(l.add(y),d++)}),u.multiplyScalar(1/Math.max(1,f)),l.multiplyScalar(.7/Math.max(1,d)),br(a,o,{n,long:e,wide:p*1.25,tall:x,w:Math.max(.02,p*.42),lean:p*.35,low:d?l:u.clone().multiplyScalar(.6),high:[u.clone().multiplyScalar(.9),u.clone().multiplyScalar(1.12)]}),a.done()}function Ml(i,t,e,n,s,r){let a=new me,o=Le(r);for(let h=0;h<n;h++){let c=a.p.length;i(a,o,t,e);for(let l=c;l<a.p.length;l+=3)a.p[l]+=(h-(n-1)/2)*s}return a.done()}function OM(i,t,{box:e,edge:n},s,{stage:r,state:a,kit:o,light:h,focus:c,lift:l,group:u,cold:f,seed:d,mixed:m}){let x=fs[s.crop],p=r===5,g=p?0:r,{band:_,pitch:y,lines:M}=s,b=x.bed(g),v=x.tree&&m?Math.max(x.pitch,(_.p1-_.p0)/2):vu(x.step,g),S=Le(d),w=!p||!!a.ready,E=x.tree?0:p?a.mulch&&(x.film||y*.36):x.film||a.mulch&&y*.36,T=p&&!a.ready&&!!a.tilled,I=o.earth("#"+(a.dry?$("#9a8d7e","#e4dac8",.9):a.wet?$("#9a8d7e","#62564b",.6):new xt("#9a8d7e")).getHexString()),P=G=>u.push(new hs(i,t,e,{band:_,margin:n*.6,...G})),R=new xt,A=(G,D,k,q,X,H=0)=>{let K=.88+ne(G,D,7)*.18+(_l(q*.21+50,X*.21+50)-.5)*.16;R.setRGB(K*(1+H*.1),K,K*(1-H*.06)),k.c=R},B=M.reduce((G,D)=>G+D.spans.reduce((k,[q,X])=>k+X-q,0),0),z=x.rows.length,V=(G,D,k)=>M[G]?.spans.find(([q,X])=>D>q+k&&D<X-k);if(w){let G=new me,D=new me;NM(G,D,{box:e,lines:M,pitch:y,bed:b,film:E,lift:l,long:Math.max(c?.9:3.2,B*30/9e4)});let k=new de(G.done(),new De({map:o.soil(0,I).map,color:I,vertexColors:!0,side:Re}));if(k.receiveShadow=!0,k.castShadow=!0,i.add(k),E){let q=new de(D.done(),new zn({color:"#2b2d30",vertexColors:!0,specular:"#2c3033",shininess:11,side:Re}));q.receiveShadow=!0,i.add(q)}}else T&&vr(P,{map:o.soil(0,I).map,color:I,litter:o.grass,lift:l,seed:d,size:.55});let U=(G,D)=>{let k=Math.floor((D-_.q0)/y),q=M[k];return q&&w?Ar(b,G,q.q,D-q.q,q.spans.find(([X,H])=>G>X-.2&&G<H+.2)||[1e9,1e9])+l:l},O=(G,D)=>E&&w&&Math.abs(D-_.q0-(Math.floor((D-_.q0)/y)+.5)*y)<E+.03;if(c&&!T){let G=o.soil(0,I).map,D=new De({map:G,vertexColors:!0,side:Re}),k=(X,H)=>(K,ot,et,lt,gt)=>{let[ht,j]=e.to(lt,gt);if(ne(K,ot,4)>H||O(ht,j))return!1;et.s=X*(.4+ne(K,ot,5)*.9),et.t=et.s*(.55+ne(K,ot,6)*.4);let it=1+ne(K,ot,7)*.2;R.set(I).multiplyScalar(it),et.c=R},q=[1,2,3].map(X=>ou(X*7+1));P({dp:.13,dq:.13,jitter:1,seed:d+31,put:k(.013,.8),y:U,tiers:[{shapes:q,material:D,from:0,to:4.2}]}),P({dp:.36,dq:.36,jitter:1,seed:d+35,put:k(.024,.45),y:U,tiers:[{shapes:q,material:D,from:0,to:11}]}),w||P({dp:.55,dq:.55,jitter:1,seed:d+39,put:(X,H,K,ot,et)=>{if(ne(X,H,4)>.22)return!1;A(X,H,K,ot,et),R.multiplyScalar(.62)},y:U,tiers:[{shapes:[1,2].map(X=>Mr(X*5,!1)),material:o.grass,from:0,to:10}]})}if(!p){let G=a.reaped&&!x.stay&&g===4?.55:2,D=(gt,ht,j,it,dt)=>{a.sick&&ne(gt,ht,9)<Rt(.36,.54,_l(it*.36+20,dt*.36+20))?(R.multiply(new xt(1.45,.78,.4)),j.t*=.78):a.dry&&(R.multiply(new xt(1.18,1.02,.74)),j.t*=.84)},k=(gt,ht=.02)=>(j,it,dt,at,ct)=>{let Tt=Math.floor(it/z),Lt=_.p0+(j+.5)*v*gt;if(!V(Tt,Lt,.32)||gt===1&&ne(j,it,4)<ht||(Tt+(Lt-_.p0)/(_.p1-_.p0))/M.length>G)return!1;let Ct=gt===1?j:j*gt,Et=.9+ne(Ct,it,5)*.18;dt.s=gt>4?1:Et,dt.t=gt>4?.94+ne(j,it,5)*.12:Et*(.95+ne(Ct,it,6)*.1),A(j,it,dt,at,ct,ne(j,it,8)-.5),D(j,it,dt,at,ct)},q=x.face?(gt,ht)=>ht%z?Math.PI:0:x.along?(gt,ht)=>ne(gt,ht,d+3)<.5?Math.PI:0:null,[X,H]=x.lod,K=vu(x.k,g),ot={dq:y,rows:x.rows,seed:d,y:U,soft:.36},et=y>1?.03:.02,lt=()=>{c&&P({dp:.3,dq:.3,jitter:1,seed:d+51,put:(gt,ht,j,it,dt)=>{if(ne(gt,ht,4)>Rt(.3,.62,_l(it*.4+30,dt*.4+30))*.9)return!1;j.s=(f?.07:.11)*(.6+ne(gt,ht,5)*.8),j.t=j.s,R.copy(f?$("#8d9159","#bfb383",ne(gt,ht,7)):$("#5f8c40","#a3c06a",ne(gt,ht,7))),j.c=R},y:U,tiers:[{shapes:[o.tuft],material:o.grass,from:0,to:9}]})};if(x.tree&&a.placed)lt();else if(x.tree){let gt=a.reaped&&g===4&&x.less||x.shape,ht=at=>{Wa(!0);try{return[0,1].map(ct=>Ml(gt,g,at,1,v,d*3+ct*17))}finally{Wa(!1)}},j={...ot,dp:v,jitter:.04,wide:et,soft:.2};c&&P({...j,put:k(1,0),tiers:[{shapes:ht(0),material:o.grass,from:x.clear,to:X},{shapes:ht(1),material:o.grass,from:X,to:H}]}),P({...j,put:k(1,0),cast:!0,tiers:[{shapes:ht(2),material:o.grass,from:c?H:0,to:1/0}]}),lt();let it=new me,dt=u.findLast(at=>at.cast);for(let at=0;at<dt.n;at++)for(let ct=0;ct<dt.m;ct++){if(!dt.on[at*dt.m+ct]||!V(ct,_.p0+(at+.5)*v,.32))continue;let[Tt,Lt]=e.at(_.p0+(at+.5+(ne(at,ct,d)-.5)*.04)*v,_.q0+(ct+.5)*y+(ne(at,ct,d+1)-.5)*et);it.tube([N(Tt,0,-Lt),N(Tt,1.8,-Lt)],()=>x.wide*.5,Yi,10)}if(it.i.length){let at=new de(it.done(),o.plain);at.visible=!1,i.add(at)}}else{let gt=(at,ct)=>{du(!0);try{return Array.from({length:ct},(Tt,Lt)=>Ml(x.shape,g,at,1,v,d*3+Lt*17+at*7))}finally{du(!1)}};c&&P({...ot,dp:v,jitter:.22,wide:et,put:k(1),tiers:[{shapes:gt(0,g?4:3),material:o.grass,from:x.clear||0,to:X,aim:q,plain:!0},{shapes:gt(1,3),material:o.grass,from:X,to:H,aim:q,plain:!0}]});let ht=()=>0,j=c?x.far?25:x.mid||21:12,it=(at,ct)=>[1,2,3].map(Tt=>{let Lt=new me;return x.far(Lt,Le(Tt*31),g,v*at*1.12,ct),Lt.done()}),dt=x.far?it(K,1):[1,2,3].map(at=>Ml(x.shape,g,2,K,v,at*31));if(P({...ot,dp:v*K,jitter:K>1?.05:.22,wide:et,put:k(K),cast:!0,tiers:[{shapes:dt,material:o.grass,from:c?H*.93:0,to:j,aim:K>1?ht:q,plain:!0}]}),x.far)P({...ot,dp:v*K*3,jitter:.05,wide:et,put:k(K*3),tiers:[{shapes:it(K*3,1.7),material:o.grass,from:j,to:1/0,aim:ht,plain:!0}]});else{let at=Math.max(1,Math.round(1.3/v)),ct=Math.ceil(12*Math.max(1,vu(fs[s.crop].wall!==void 0?1.6:1,g)));P({...ot,dp:v*at,jitter:.05,wide:et,put:k(at),tiers:[{shapes:[1,2,3].map(Tt=>UM(x.shape,g,v*at*1.1,ct,Tt*41)),material:o.grass,from:j,to:1/0,aim:ht,plain:!0}]})}if(x.pole){let at=Wt=>{let Y=new me;if(x.pole(Y,g),Wt)for(let Qt=0;Qt<Y.p.length;Qt+=3)for(let ie of[0,2])Y.p[Qt+ie]+=Y.n[Qt+ie]*.004;return Y.done()},ct=v*(x.span||1),Tt=x.span?ht:q,Lt=(Wt,Y,Qt)=>{let ie=_.p0+(Wt+.5)*ct;if(!V(Math.floor(Y/z),ie,.32))return!1;Qt.c=Yi};P({...ot,dp:ct,jitter:x.span?.02:.22,wide:et,put:Lt,cast:!0,tiers:[{shapes:[at(!1)],material:o.plain,from:c?0:1/0,to:c?9:1/0,aim:Tt},{shapes:[at(!0)],material:o.plain,from:c?9:0,to:1/0,aim:Tt}]});let Vt=x.bar?.(g)||[],Ct=new me,Et=[],Bt=b(0);for(let{q:Wt,spans:Y}of M)for(let[Qt,ie]of Y){let he=(le,Dt,Jt)=>{let[W,C]=e.at(le,Wt+Dt);return N(W,Jt+Bt+l,-C)};for(let[le,Dt]of Vt)Ct.tube(Array.from({length:Math.ceil((ie-Qt)/6)+1},(Jt,W)=>he(pt(Qt+.4,ie-.4,W/Math.ceil((ie-Qt)/6)),le,Dt)),()=>.0075,$("#4f8a64","#4f8a64",0),5);let At=typeof x.net=="function"?x.net(g):1.9;if(x.net&&At)for(let le of typeof x.net=="function"?[0]:[-1,1]){let Dt=(W,C)=>he(W,le*(.43-C*.44),C*At),Jt=(W,C)=>Et.push(W.x,W.y,W.z,C.x,C.y,C.z);for(let W=1;W<=8;W++)Jt(Dt(Qt+.4,W/8.2),Dt(ie-.4,W/8.2));for(let W=Qt+.4;W<ie-.4;W+=.24)Jt(Dt(W,.03),Dt(W,1))}}if(Vt.length){let Wt=new de(Ct.done(),o.plain);Wt.castShadow=!0,i.add(Wt)}if(Et.length){let Wt=new nn;Wt.setAttribute("position",new Je(new Float32Array(Et),3)),i.add(new xi(Wt,new oi({color:"#e8efe6",transparent:!0,opacity:.34})))}}}}if(a.wet){let G=Oa(o,h,"#7d6a52",1),D=w?.028:.012,k=(q,X,H,K)=>{let et=S()*9,lt=Array.from({length:26},(gt,ht)=>{let j=ht/26*mt,it=1+.16*Math.sin(j*2+et)+.1*Math.sin(j*3+et*2)+.05*Math.sin(j*7+et);return e.at(q+Math.cos(j)*it*H,X+Math.sin(j)*it*K)});lt.every(([gt,ht])=>je(t,gt,ht))&&i.add(Fa(lt,D+l+S()*6e-4,G))};if(w)for(let q=0;q<=M.length;q++){let X=M[Math.min(q,M.length-1)];for(let[H,K]of X.spans)for(let ot=H+S()*3;ot<K;ot+=2.5+S()*6){let et=1+S()*2.2;ot+et<K&&k(ot+et*.5,_.q0+q*y,et,y*.32)}}else for(let q=0;q<(_.p1-_.p0)*(_.q1-_.q0)*.05;q++){let X=.5+S()*S()*2.2;k(pt(_.p0,_.p1,S()),pt(_.q0,_.q1,S()),X*1.5,X*.8)}}if(a.weedy){let G=(X,H)=>Rt(.28,.62,_l(X*.33+10,H*.33+10)),D=f?.2:[.24,.34,.44,.5,.5,.4][r],k=f?["#7f9450","#b9b272"]:["#5a8a3c","#a3c468"],q=(X,H)=>(K,ot,et,lt,gt)=>{let[ht,j]=e.to(lt,gt),it=G(lt,gt);if(ne(K,ot,4)>X*(.45+it*.85)||O(ht,j))return!1;et.s=H*(.6+ne(K,ot,5)*.5),et.t=et.s*(.65+ne(K,ot,6)*.6)*(.8+it*.4),R.copy($(k[0],k[1],ne(K,ot,7))),et.c=R};P({dp:.34,dq:.34,jitter:1,seed:d+61,put:q(.95,D),y:U,tiers:[{shapes:[o.weed],material:o.grass,from:.3,to:6},{shapes:[o.weedFar],material:o.grass,from:6,to:17}]}),P({dp:.75,dq:.75,jitter:1,seed:d+65,put:q(1.1,D*1.5),y:U,tiers:[{shapes:[o.weedFar],material:o.grass,from:17,to:45}]}),c&&P({dp:.15,dq:.15,jitter:1,seed:d+71,put:q(.8,.12),y:U,tiers:[{shapes:[o.tuft],material:o.grass,from:0,to:6}]})}}function Xa(i,t,{kit:e,focus:n}){let s=[],r=new me,a=new Map,o=t.filter(h=>fs[h.crop]?.tree);for(let h of o){let c=fs[h.crop],l=o.reduce((f,d)=>d===h?f:Math.min(f,Math.hypot(d.at[0]-h.at[0],d.at[1]-h.at[1])),9),u=[h.crop,h.stage,!!h.state?.reaped].join();a.has(u)||a.set(u,[]),a.get(u).push({...h,gap:l,size:oe(l/(c.wide*2)*1.12,.45,1)})}for(let h of a.values()){let{crop:c,stage:l,state:u={}}=h[0],f=fs[c],d=oe(h.map(_=>_.gap).sort((_,y)=>_-y)[h.length>>1]/f.pitch,.4,1),[m,x]=f.lod.map(_=>_*d),p=u.reaped&&l===4&&f.less||f.shape,g=Math.max(x*1.4,14);for(let[_,y,M]of[...n?[[0,f.clear,m],[1,m,x]]:[],[2,n?x:0,g],[3,g,1/0]]){Wa(!0);let b;try{b=[0,1].map(v=>Ml(p,l,_,1,1,41+v*17))}finally{Wa(!1)}b.forEach((v,S)=>{let w=new Ve(i,v,e.grass,{from:y,to:M,shadow:_===3});w.cast=_===3;for(let{at:[E,T],size:I}of h){let P=Math.round(E*10),R=Math.round(T*10);if(ne(P,R,2)<.5!=!S)continue;let A=.92+ne(P,R,5)*.14,B=u.sick&&ne(P,R,9)<.4?new xt(A*1.35,A*.8,A*.45):new xt(A,A,A*.98);w.add(be(E,0,-T,0,ne(P,R,3)*mt,0,I*(.94+ne(P,R,6)*.1),I*(.93+ne(P,R,7)*.12)),B)}s.push(w.ready())})}for(let{at:[_,y],size:M}of h)r.tube([N(_,0,-y),N(_,1.8,-y)],()=>f.wide*.5*M,Yi,10)}if(r.i.length){let h=new de(r.done(),e.plain);h.visible=!1,i.add(h)}return s}function qa(i,t,{parts:e,kit:n,light:s,month:r,focus:a,own:o,house:h=!1}){let c=bu(t,e.map(M=>M.crop),h),{box:l}=c,u=[],f=Le(41+Math.round(l.L*10)),d=r<3||r===12,m=a?0:-.008,x=e[0].state||{},p=x.dry,g=x.wet,_="#"+(p?$("#9a8d7e","#e4dac8",.9):g?$("#9a8d7e","#62564b",.6):new xt("#998c7d")).getHexString();if(i.add(yn(t,m-.002,n.soil(h?0:.1,_),.42)),e.forEach((M,b)=>OM(i,t,c,c.beds[b],{stage:M.stage,state:{...M.state},kit:n,light:s,focus:a,lift:m,group:u,cold:d,seed:101+b*400,mixed:e.length>1})),h&&o)fl(i,t,"house",{...o,floor:!1},n);else if(h)al(i,t,"house",{...n,film:new ai({color:"#f1f4f0",side:Re,transparent:!0,opacity:.52,depthWrite:!1})});else{let M=new Ve(i,n.tuft,n.grass,{to:8}),b=new Ve(i,n.tuft,n.grass,{from:8,to:a?55:1/0}),[v,S]=d?["#93905e","#bdae80"]:r>9?["#7f8a54","#b2ab72"]:["#648a4a","#9db873"],w=(d?.09:.14)*(x.weedy?2:1),E=(T,I)=>t.forEach(([P,R],A)=>{let[B,z]=t[(A+1)%t.length],V=Math.hypot(B-P,z-R)||1,U=Vn(t)>0?1:-1;for(let O=0;O<V*T;O++){let G=f(),D=-.45+(f()+f())*.42,k=pt(P,B,G)-(z-R)/V*D*U,q=pt(R,z,G)+(B-P)/V*D*U;I(k,-q)}});a&&E(30,(T,I)=>M.add(be(T,m-.01,I,0,f()*mt,0,w*(.6+f()*.8),w*(.5+f()*.9)),$(v,S,f()))),E(a?9:4,(T,I)=>b.add(be(T,m-.01,I,0,f()*mt,0,w*2*(.7+f()*.6),w*(.7+f()*.7)),$(v,S,f()))),u.push(M,b)}u.forEach(M=>M.ready());let y=Math.max(...e.map((M,b)=>M.stage===5&&!M.state?.ready?0:fs[M.crop].bed(M.stage===5?0:M.stage)(c.beds[b].pitch/2)));return{group:u,low:y}}function FM(i,t,e){let n=i.L/2-.6,s=Math.max(1,Math.round(n*2/5)),r=[...t].sort((d,m)=>d-m).reduce((d,m)=>d.length&&m-d.at(-1)<1.2?d:[...d,m],[]),a=(d,m)=>{d&&m&&(d.links.push(m),m.links.push(d))},o=r.map(d=>Array.from({length:s+1},(m,x)=>{let[p,g]=i.at(pt(-n,n,x/s),d);return{x:p,z:-g,y:0,within:x>0&&x<s,links:[],off:e(p,g)}}));o.forEach((d,m)=>d.forEach((x,p)=>{a(x,d[p+1]),(p===0||p===s)&&a(x,o[m+1]?.[p])}));let h=o.flatMap(d=>[d[0],d[s]]),c=Math.abs,[l,u]=i.at(0,0),f=d=>({spot:h.map(x=>[x,(x.x-l)*d[0]+(-x.z-u)*d[1],c((x.x-l)*d[1]-(-x.z-u)*d[0])]).filter(x=>x[1]<0).sort((x,p)=>x[2]-p[2])[0][0],yaw:Math.atan2(-d[0],d[1])+.05});return{box:i,spots:o.flat(),start:f}}function Ep({crop:i,parts:t,months:e,field:{house:n=!1}={}}){let s=t||[{crop:i}],r=s.some(o=>fs[o.crop].wall!==void 0),a=(o,h,c,l)=>t?{crop:o.crop,stage:l?o.now:o.steps[h],state:l?{...o.state,...c}:{}}:{crop:i,stage:h,state:c};return{months:e,airs:e.map(yu),air:yu,land:e.map(o=>PM[yu(o)]),grow:(o,h,{stage:c,state:l,now:u=!1,...f})=>qa(o,h,{...f,house:n,parts:s.map(d=>a(d,c,l,u))}),stands(o,h){let{box:c,beds:l,side:u}=bu(o,s.map(x=>x.crop),n),f=l.flatMap(x=>x.lines.map((p,g)=>g?p.q-x.pitch/2:null)).filter(x=>x!==null);l.slice(1).forEach((x,p)=>{x.band.q0>=l[p].band.q1-.01&&f.push((x.band.q0+l[p].band.q1)/2)});let d=n?FM(c,f.length?f:[l[0].band.q1+.05],h):cl(o,h,{lanes:f,across:!r,every:t?4:7});return{...d,start:x=>{let p=d.start(x);return u||bu(o,s.map(g=>g.crop),n,c.to(p.spot.x,-p.spot.z)[0]>0),p},pitch:()=>r?-.12:-.24}}}}var Rp=8,wu=34,Cp=on(32,37),Sl=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],BM=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],zM=i=>i===5?0:i===6||i===7?1:i===8?2:i===9?3:5,kM=i=>hn(i).at(0,0);function Ap(i){let t=i.filter(o=>o.walk!==!1).map(o=>({...o,line:o.line.map(h=>[...h])})),e=t.map(()=>[]),n=[],s=(o,[h,c])=>{let l={d:1/0};return o.slice(1).forEach(([u,f],d)=>{let[m,x]=o[d],p=u-m,g=f-x,_=oe(((h-m)*p+(c-x)*g)/(p*p+g*g||1),0,1),y=Math.hypot(h-m-p*_,c-x-g*_);y<l.d&&(l={d:y,k:d,t:_,p:[m+p*_,x+g*_]})}),l};t.forEach((o,h)=>{for(let c of[0,o.line.length-1]){let[l,u]=t.map((f,d)=>[d,d===h?{d:1/0}:s(f.line,o.line[c])]).sort((f,d)=>f[1].d-d[1].d)[0]||[0,{d:1/0}];u.d<Math.max(4,(t[l]?.wide||0)/2+2)&&(o.line[c]=u.p,e[l].push(u.p),(c===0||c===o.line.length-1)&&e[h].push(u.p))}}),t.forEach((o,h)=>t.slice(h+1).forEach((c,l)=>{o.line.slice(1).forEach((u,f)=>c.line.slice(1).forEach((d,m)=>{let x=o.line[f],p=c.line[m],g=u[0]-x[0],_=u[1]-x[1],y=d[0]-p[0],M=d[1]-p[1],b=g*M-_*y;if(Math.abs(b)<1e-9)return;let v=((p[0]-x[0])*M-(p[1]-x[1])*y)/b,S=((p[0]-x[0])*_-(p[1]-x[1])*g)/b;if(v>=0&&v<=1&&S>=0&&S<=1){let w=[x[0]+g*v,x[1]+_*v];e[h].push(w),e[h+1+l].push(w)}}))}));let r=([o,h],c)=>{let l=n.find(u=>Math.hypot(u.x-o,u.z+h)<1.3);return l||n.push(l={x:o,z:-h,y:0,within:!1,links:[]}),c==="yard"&&(l.yard=!0),l},a=(o,h)=>{o!==h&&!o.links.includes(h)&&(o.links.push(h),h.links.push(o))};return t.forEach(({line:o,kind:h},c)=>{let l=[0];o.slice(1).forEach((x,p)=>l.push(l[p]+Math.hypot(x[0]-o[p][0],x[1]-o[p][1])));let u=l.at(-1),f=x=>{let p=Math.max(0,Math.min(o.length-2,l.findIndex(_=>_>=x-1e-9)-1)),g=oe((x-l[p])/(l[p+1]-l[p]||1),0,1);return[pt(o[p][0],o[p+1][0],g),pt(o[p][1],o[p+1][1],g)]},d=[0,u,...e[c].map(x=>{let p=s(o,x);return l[p.k]+(l[p.k+1]-l[p.k])*p.t})].sort((x,p)=>x-p).filter((x,p,g)=>!p||x-g[p-1]>1.3);u-d.at(-1)>0&&d.length>1&&u-d.at(-1)<=1.3&&(d[d.length-1]=u);let m=r(f(d[0]),h);d.slice(1).forEach((x,p)=>{let g=d[p],_=Math.max(1,Math.round((x-g)/Rp));for(let y=1;y<=_;y++){let M=r(f(pt(g,x,y/_)),h);a(m,M),m=M}})}),n}function VM(i){let t=[];for(;;){let e=new Set([i[0]]),n=[i[0]];for(;n.length;)for(let u of n.pop().links)e.has(u)||(e.add(u),n.push(u));let s=i.filter(u=>!e.has(u));if(!s.length)return t;let r=null;for(let u of e)for(let f of s){let d=Math.hypot(u.x-f.x,u.z-f.z);(!r||d<r.d)&&(r={d,a:u,b:f})}let{a,b:o,d:h}=r,c=Math.max(1,Math.round(h/Rp)),l=a;for(let u=1;u<=c;u++){let f=u===c?o:{x:pt(a.x,o.x,u/c),z:pt(a.z,o.z,u/c),y:0,within:!1,links:[]};u<c&&i.push(f),l.links.push(f),f.links.push(l),l=f}t.push({kind:"path",wide:1.6,line:[[a.x,-a.z],[o.x,-o.z]]})}}var GM=i=>i.map(t=>{let e=yr(t,-1.7);return{kind:"path",wide:1.6,line:[...e,e[0]]}}),HM={path:[[-.62,"#a9ad80"],[-.46,"#b3ae87"],[-.36,"#cfc0a0"],[-.18,"#cdbd9c"],[-.08,"#b2ae84"],[.08,"#b2ae84"],[.18,"#cdbd9c"],[.36,"#cfc0a0"],[.46,"#b3ae87"],[.62,"#a9ad80"]],yard:[[-.62,"#b9b08e"],[-.44,"#c9bda2"],[-.2,"#cdc3ab"],[.2,"#cdc3ab"],[.44,"#c9bda2"],[.62,"#b9b08e"]],road:[[-.5,"#8e979e"],[-.2,"#949da3"],[.2,"#949da3"],[.5,"#8e979e"]],side:[[-.5,"#b3b8bb"],[.5,"#b3b8bb"]]},WM={path:-.024,yard:-.021,road:-.017,side:-.012};function XM(i){let t=i.length,e=n=>{let[s,r]=i[n],[a,o]=i[n+1],h=Math.hypot(a-s,o-r)||1;return[-(o-r)/h,(a-s)/h]};return i.map((n,s)=>{let r=e(Math.max(0,s-1)),a=e(Math.min(t-2,s)),o=Math.max(.5,1+r[0]*a[0]+r[1]*a[1]);return[(r[0]+a[0])/o,(r[1]+a[1])/o]})}var qM=i=>i.flatMap((t,e)=>{let n=i[e+1];if(!n)return[t];let s=Math.max(1,Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3));return Array.from({length:s},(r,a)=>[pt(t[0],n[0],a/s),pt(t[1],n[1],a/s)])});function YM(i,t,e,n){let s=new me,r=new me,a=new me,o=N(0,1,0),h=new xt("#eceeea"),c=(f,d,m,x,p,g)=>{let _=f.p.length/3,y=x.length;d.forEach(([M,b],v)=>x.forEach(([S,w])=>{let E=M+m[v][0]*S,T=b+m[v][1]*S,I=.94+(Cp(E*.7+30,T*.7+30)-.5)*.2;f.vertex(N(E,p,-T),o,E*g,-T*g,w.clone().multiplyScalar(I))}));for(let M=0;M<d.length-1;M++)for(let b=0;b<y-1;b++){let v=_+M*y+b;f.i.push(v,v+y,v+1,v+1,v+y,v+y+1)}};t.forEach(({kind:f,wide:d,line:m},x)=>{if(f==="foot")return;if(f==="cross"){let[[b,v],[S,w]]=[m[0],m.at(-1)],E=Math.hypot(S-b,w-v),T=[(S-b)/E,(w-v)/E];for(let I=.6;I<E-.6;I+=.9)c(a,[[b+T[0]*I,v+T[1]*I],[b+T[0]*(I+.45),v+T[1]*(I+.45)]],[[-T[1],T[0]],[-T[1],T[0]]],[[-d/2,h],[d/2,h]],-.006,1);return}let p=qM(m),g=XM(p),_=WM[f]+x*2e-5,y=b=>/^#[ab][39a]/.test("#"+b.getHexString()),M=b=>{let v=f==="path"?b.clone().lerp(n,y(b)?.45:.06):b;return f==="path"||f==="yard"?new xt(e.earth("#"+v.getHexString(),f==="path"&&y(b)?.8:.28)):v};if(c(f==="road"||f==="side"?r:s,p,g,HM[f].map(([b,v])=>[b*d,M(new xt(v))]),_,.42),f==="road"){for(let b of d>5?[-1,1]:[])c(a,p,g,[[b*(d/2-.55)-.07,h],[b*(d/2-.55)+.07,h]].sort((v,S)=>v[0]-S[0]),-.0075,1);if(d>8)for(let b=0;b+1<p.length;b+=2)c(a,p.slice(b,b+2),g.slice(b,b+2),[[-.07,h],[.07,h]],-.0075,1)}});let l=e.soil(0,"#fff").map,u=(f,d,m)=>{if(!f.i.length)return;let x=new de(f.done(),new De({vertexColors:!0,side:Re,polygonOffset:!0,polygonOffsetFactor:-m,polygonOffsetUnits:-m,...d}));x.receiveShadow=!0,x.renderOrder=m,i.add(x)};u(s,{map:l},1),u(r,{map:l},2),u(a,{},3)}function ZM(i,t,e,n,s){let r=n<3||n===12,[a,o]=r?["#8d8e6c","#b9b093"]:n>9?["#7f8a54","#b2ab72"]:["#5f8a45","#9db873"],h=r?.13:.2,c=Le(77),l=new Ve(i,e.tuft,e.grass,{to:13}),u=new Ve(i,e.tuft,e.grass,{from:13,to:60}),f=t.flatMap((g,_)=>g.line.slice(1).map((y,M)=>({k:_,a:g.line[M],b:y,half:g.wide/2-.25}))),d=g=>[0,1].flatMap(_=>[Math.min(...g.map(y=>y[_])),Math.max(...g.map(y=>y[_]))]),m=(g,_,y)=>g[0]<_[1]+y&&g[1]>_[0]-y&&g[2]<_[3]+y&&g[3]>_[2]-y,x=s.map(g=>({q:g,s:d(g)}));f.forEach(g=>g.s=d([g.a,g.b]));let p=(g,_,y,M)=>y.every(({a:b,b:v,half:S})=>{let w=v[0]-b[0],E=v[1]-b[1],T=oe(((g-b[0])*w+(_-b[1])*E)/(w*w+E*E||1),0,1);return Math.hypot(g-b[0]-w*T,_-b[1]-E*T)>S})&&!M.some(({q:b})=>je(b,g,_));return t.forEach(({kind:g,wide:_,line:y},M)=>{if(g==="foot"||g==="cross"||g==="road"&&_>8)return;let b=g==="path";y.slice(1).forEach((v,S)=>{let w=y[S],E=Math.hypot(v[0]-w[0],v[1]-w[1]),T=[-(v[1]-w[1])/E,(v[0]-w[0])/E],I=d([w,v]),P=f.filter(A=>A.k!==M&&m(A.s,I,_+A.half)),R=x.filter(A=>m(A.s,I,_));for(let A=0;A<E*(b?15:9);A++){let B=c(),z=b&&c()<.22,V=z?(c()-.5)*_*.2:(c()<.5?-1:1)*_*(.44+c()*c()*.34),U=pt(w[0],v[0],B)+T[0]*V,O=pt(w[1],v[1],B)+T[1]*V;if(!p(U,O,P,R))continue;let G=h*(z?.42:.55+c()*.9),D=$(a,o,c());l.add(be(U,-.03,-O,0,c()*mt,0,G*1.1,G),D),A%4===0&&u.add(be(U,-.03,-O,0,c()*mt,0,G*2.6,G*1.1),D)}})}),[l.ready(),u.ready()]}function JM(i,t,{kit:e,month:n,rest:s,focus:r,state:a}){let o=hn(t),h=[],c=n<3||n===12,l=s?["#bdb98d",.75]:["#a8997f",0];i.add(yn(t,-.01,e.soil(l[1],l[0]),.35));let u=d=>h.push(new hs(i,t,o,{margin:.3,...d})),f=new xt;if(!s&&r&&vr(u,{map:e.soil(0,l[0]).map,color:e.earth(l[0]),litter:e.grass,lift:-.01,size:.5}),s||a?.weedy){let d=c?.42:.66,[m,x]=c?["#8f9258","#c6b581"]:n>9?["#7d8a4e","#c2b072"]:["#5c8c40","#a3c06a"],p=(g,_)=>(y,M,b,v,S)=>{let w=Rt(.25,.7,Cp(v*.3+10,S*.3+10));if(ne(y,M,4)>g*(.3+w*.8))return!1;b.s=d*_*(.55+ne(y,M,5)*.5),b.t=b.s*(.45+w*.5)*(.7+ne(y,M,6)*.5),f.copy($(m,x,ne(y,M,7))),b.c=f};r&&u({dp:.5,dq:.5,jitter:1,seed:61,put:p(.85,1),tiers:[{shapes:[e.weed],material:e.grass,from:0,to:7},{shapes:[e.weedFar],material:e.grass,from:7,to:20}]}),u({dp:1.1,dq:1.1,jitter:1,seed:65,put:p(1,1.7),tiers:[{shapes:[e.weedFar],material:e.grass,from:r?20:0,to:110}]})}return h.forEach(d=>d.ready()),h}function Ip({site:i,houses:t,fields:e}){let n=i.roads.filter(x=>x.line.length>1),s=n.some(x=>x.walk!==!1)?Ap(n):[];if(s.length||(n=GM(i.rings),s=Ap(n)),!s.length)throw Error("\u6B69\u3051\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093");n=[...n,...VM(s)];let r=s.map(x=>x.x),a=s.map(x=>-x.z),o=[Math.min(...r),Math.min(...a)],h=[Math.max(...r),Math.max(...a)],c={L:h[0]-o[0],W:h[1]-o[1],at:()=>[(o[0]+h[0])/2,(o[1]+h[1])/2]},l=[4,6,8,10,1],u=t.map(x=>x.ring);i.plots.forEach(x=>vl(x.ring,u));let f=new Map([...t,...i.plots].flatMap(x=>{let p=x.look?.ends?.find(g=>g.gap);return p?[[x.ring,p.to*Math.PI/180]]:[]}));function d(x){let[p,g]=kM(x),_=(P,R,A,B)=>{let z=(V,U,O)=>(U[0]-V[0])*(O[1]-V[1])-(U[1]-V[1])*(O[0]-V[0]);return z(P,R,A)*z(P,R,B)<0&&z(A,B,P)*z(A,B,R)<0},y=P=>u.some(R=>R!==x&&!je(R,p,g)&&R.some((A,B)=>_([P.x,-P.z],[p,g],A,R[(B+1)%R.length]))),M=s.map(P=>({s:P,gap:je(x,P.x,-P.z)?0:En(x,P.x,-P.z),far:Math.hypot(P.x-p,-P.z-g)})),b=Math.min(...M.map(P=>P.gap)),v=f.get(x),S=P=>{let R=Math.atan2(P.x-p,-P.z-g)-v;return Math.abs(Math.atan2(Math.sin(R),Math.cos(R)))};if(v!==void 0){let P=M.map(R=>({...R,off:S(R.s)})).filter(R=>R.gap<16&&R.off<.6).sort((R,A)=>Math.abs(R.gap-4)+R.off*9-Math.abs(A.gap-4)-A.off*9)[0];if(P)return{spot:P.s,yaw:Math.atan2(-(p-P.s.x),g+P.s.z)}}let w=M.filter(P=>P.gap<b+(u.includes(x)?20:9)).map(P=>({...P,cost:(u.includes(x)?Math.abs(P.gap-7)*1.5+(P.s.yard?0:8)+(-P.s.z>g?5:0):P.gap*1.5+P.far*.6)+(y(P.s)?14:0)})).sort((P,R)=>P.cost-R.cost)[0],E=(P,R)=>Math.atan2(-(P-w.s.x),-(R-w.s.z)),T=E(p,-g),I=w.s.links.map(P=>{let R=E(P.x,P.z)-T;return Math.atan2(Math.sin(R),Math.cos(R))}).sort((P,R)=>Math.abs(P)-Math.abs(R))[0]||0;return{spot:w.s,yaw:T+(u.includes(x)?0:oe(I,-.62,.62))}}function m(x,p,{kit:g,light:_,month:y,now:M}){let b=new Set(Object.values(g)),v=new gi,S=new Ri,w=new Ne,E=i.plots.map(U=>{let O=hn(U.ring),[G,D]=O.at(0,0);return{p:U,b:O,x:G,y:D,r:Math.hypot(O.L,O.W)/2+1,full:!1,rough:!1,group:[],holder:null,last:null}}),T=(U,O)=>je(U.p.ring,O.x,-O.z)?0:En(U.p.ring,O.x,-O.z),I=(U,O)=>Math.min(...O.map(G=>T(U,G))),P=U=>{U.holder&&(U.holder.traverse(O=>{O.isInstancedMesh&&O.dispose(),O.geometry&&!b.has(O.geometry)&&!Object.values(g).includes(O.geometry)&&O.geometry.dispose()}),x.remove(U.holder))};function R(U,O,G=!1){let{p:D}=U,k=new _n,q=M?D.state||{}:{},X=O?[{x:U.x,z:-U.y,y:0,within:!0}]:null,H={kit:g,light:_,month:y,focus:X,own:D.vines?.length?{...D.look,vines:D.vines}:D.look};P(U),G?(k.add(yn(D.ring,-.01,g.soil(D.rest?.75:.15,D.rest?"#bdb98d":"#c4b192"),.35)),U.group=[]):D.crop==="kiwi"?U.group=Na(k,D.ring,{...H,stage:M?D.now:Da(y),state:M?q:{pruned:!0}}).group:D.crop==="rice"?U.group=ka(k,D.ring,{...H,stage:M?D.now:zM(y),state:q}).group:D.parts?U.group=qa(k,D.ring,{...H,house:!!D.house,parts:D.parts.map(K=>M?{crop:K.crop,stage:K.now,state:{...K.state,...q}}:{crop:K.crop,stage:K.year[y-1],state:{}})}).group:U.group=JM(k,D.ring,{...H,rest:!!D.rest,state:q}),!G&&D.trees?.length&&U.group.push(...Xa(k,D.trees,{kit:g,focus:O})),Object.assign(U,{holder:k,full:O,rough:!G,last:null}),x.add(k)}let A=new xt(["#b3a77c","#a5ad74","#8fae62","#86a860","#aaa870"][Sl(y)]);YM(x,n,g,A);let B=ZM(x,n,g,y,[...i.plots.map(U=>U.ring),...u]),z=!1;return{group:[],fill:U=>{for(let O of B)O.fill(U);for(let O of E){let G=I(O,U);if(!(O.last!==null&&O.last>112&&G>112)){O.last=G;for(let D of O.group)D.fill(U)}}},start(U){for(let O of E){let G=I(O,[U]);R(O,G<wu*.5,G>=wu*.5)}z=!0},near(U){let O=0;for(let G of E)!G.full&&I(G,[U])<wu*.5&&(R(G,!0),O++);return O},next(U){let O=z?E.map(k=>({i:k,d:I(k,[U])})).filter(({i:k,d:q})=>!k.full&&(q<110||!k.rough)).sort((k,q)=>k.d-q.d):[];if(!O.length)return!1;let{i:G,d:D}=O[0];R(G,D<110);for(let k of G.group)k.fill([U]);return G.last=I(G,[U]),!0},bodies:(U,O)=>E.filter(G=>G.rough&&I(G,[U])<O).map(G=>G.holder),renew(U,O,G){let D=E[U];if(D){D.p=O,R(D,!0);for(let k of D.group)k.fill([G])}},bare(U,O){for(let G of E)if(I(G,[U])<O){G.last=null;for(let D of G.group)D.cast?D.fill(null):D.back?(D.mesh.castShadow=!0,D.fill([U],[9,1/0])):D.shadow&&D.fill([U],[0,9])}},cull(U,O){S.setFromProjectionMatrix(w.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse));for(let G of E)G.holder.visible=O||S.intersectsSphere(v.set(N(G.x,1,-G.y),G.r))}}}return{months:l,airs:l.map(Sl),air:Sl,land:l.map(x=>BM[Sl(x)]),grow:m,stop:d,roads:n,stands:()=>({box:c,spots:s,pitch:()=>-.05})}}var ds=Math.PI/180,v5=on(24,77),Eu=Math.sqrt,Dn=([i,t,e],[n,s,r],a,o)=>{let h=n-i,c=s-t,l=r-e,u=h*h+c*c+l*l||1,f=(d,m,x)=>{let p=d-i,g=m-t,_=x-e,y=Math.min(1,Math.max(0,(p*h+g*c+_*l)/u)),M=p-h*y,b=g-c*y,v=_-l*y;return f.t=y,Eu(M*M+b*b+v*v)-a-(o-a)*y};return f},Nn=([i,t,e],[n,s,r])=>{let a=(o,h,c)=>{let l=(o-i)/n,u=(h-t)/s,f=(c-e)/r,d=Eu(l*l+u*u+f*f),m=l/n,x=u/s,p=f/r,g=Eu(m*m+x*x+p*p);return g<1e-6?-Math.min(n,s,r):d*(d-1)/g};return a.t=.5,a},Up=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/e/4:Math.min(i,t)},Tu=(i,t,e,n,s)=>{let r=9;for(let a=0;a<i.length;a++)r=Up(r,i[a](e,n,s),t[a]);return r};function Au(i,[t,e],n){let s=[0,1,2].map(_=>Math.ceil((e[_]-t[_])/n)+1),[r,a,o]=s,h=new Float32Array(r*a*o),c=(_,y,M)=>_+r*(y+a*M),l=new Int32Array(r*a*o).fill(-1),u=[],f=[],d=4,m=d*n*1.45;for(let _=0;_<o;_+=d)for(let y=0;y<a;y+=d)for(let M=0;M<r;M+=d){let b=i(t[0]+(M+1.5)*n,t[1]+(y+1.5)*n,t[2]+(_+1.5)*n),v=Math.abs(b)>m;for(let S=_;S<Math.min(o,_+d);S++)for(let w=y;w<Math.min(a,y+d);w++)for(let E=M;E<Math.min(r,M+d);E++)h[c(E,w,S)]=v?b:i(t[0]+E*n,t[1]+w*n,t[2]+S*n)}let x=[];for(let _=0;_<8;_++)for(let y of[1,2,4])_&y||x.push([_,_|y]);for(let _=0;_<o-1;_++)for(let y=0;y<a-1;y++)for(let M=0;M<r-1;M++){let b=w=>h[c(M+(w&1),y+(w>>1&1),_+(w>>2&1))],v=[0,0,0],S=0;for(let[w,E]of x){let T=b(w),I=b(E);if(T<0==I<0)continue;let P=T/(T-I);for(let R=0;R<3;R++)v[R]+=pt(w>>R&1,E>>R&1,P);S++}S&&(l[c(M,y,_)]=u.length/3,u.push(t[0]+(M+v[0]/S)*n,t[1]+(y+v[1]/S)*n,t[2]+(_+v[2]/S)*n))}for(let _=1;_<o-1;_++)for(let y=1;y<a-1;y++)for(let M=1;M<r-1;M++){let b=h[c(M,y,_)]<0,v=(S,w,E,T,I)=>{h[S]<0!==b&&(b?f.push(w,E,T,w,T,I):f.push(w,T,E,w,I,T))};v(c(M+1,y,_),l[c(M,y-1,_-1)],l[c(M,y,_-1)],l[c(M,y,_)],l[c(M,y-1,_)]),v(c(M,y+1,_),l[c(M-1,y,_-1)],l[c(M-1,y,_)],l[c(M,y,_)],l[c(M,y,_-1)]),v(c(M,y,_+1),l[c(M-1,y-1,_)],l[c(M,y-1,_)],l[c(M,y,_)],l[c(M-1,y,_)])}let p=n*.5,g=new Float32Array(u.length);for(let _=0;_<u.length;_+=3){let[y,M,b]=[u[_],u[_+1],u[_+2]],v=[i(y+p,M,b)-i(y-p,M,b),i(y,M+p,b)-i(y,M-p,b),i(y,M,b+p)-i(y,M,b-p)],S=Math.hypot(...v)||1;v.forEach((w,E)=>g[_+E]=w/S)}return{p:new Float32Array(u),n:g,faces:f}}var bl=[20.8,26.2,.6],wl=[.24,.96,.12],Pp=(i,t,e,n)=>n[0]*.18-n[1]*.3+n[2]*.93,Ni=(i,t,e,n,s={})=>({coat:(r,a,o)=>{let h=pt(i,t,r),c=s.inner?s.inner(h,a,o):0;return[n+h*e,(s.dark??.85)*(1-c),c*(s.cream??.8),s.tone??.3]},...s});function KM(){let i=(r,a)=>({len:1.5,comb:[-.7,-.6,0],k:5,coat:(o,h,c)=>{let l=pt(r,a,o),u=Pp(...h,c),f=Rt(.62,.9,l);return[l*4.6+h[2]*.05,(1-Rt(.42,.92,u)*Rt(18,12.5,h[1]))*(1-f*.6),Rt(.55,.95,u)*Rt(17,11,h[1])*(1-f*.7),pt(.55,.2,Rt(-.5,.7,u))*(1-f*.35)]}}),t=[.92,-.25,.2],e=(r,a,o)=>Rt(.25,.95,o[0]*t[0]+o[1]*t[1]+o[2]*t[2])*(1-r*.55),n=(r,a,o)=>Rt(-.2,.55,-o[0]*.5+o[1]*.55-o[2]*.1)*.9;return[[Nn([0,8.2,0],[9.6,8.3,9]),i(0,.1)],[Dn([0,8.8,0],[9,14.2,0],8.8,9),i(0,.45)],[Dn([9,14.2,0],[18.5,19,-.2],9,7.4),i(.45,.86)],[Nn([9,9.2,5],[9.4,7.4,6.2]),{len:1.7,comb:[-.3,-.8,.1],k:5,coat:(r,a,o)=>{let h=Pp(...a,o),c=Rt(15.5,11,a[1]);return[a[0]*.24,.75*(1-Rt(.1,.7,h)*c),Rt(0,.55,h)*c,.18]}}],[Nn([19.2,17.4,1],[7,8,7]),i(.86,.95)],[Dn([19.4,20,0],[21.4,28,.8],6.7,5.9),{len:1.3,comb:[-.1,-1,0],k:4,coat:(r,a,o)=>[r*2.2+.2,.42*(1-Rt(.2,.8,o[2])),.14*Rt(0,.7,o[2]),.26]}],[Nn([17.6,15.2,5.2],[4.5,6,3.9]),Ni(0,.2,5,.1,{len:1.1,comb:[.3,-.9,.1],k:3.5})],[Dn([18.2,14.6,5.8],[24.2,8.6,8.4],3.7,2.75),Ni(.1,.55,5,.1,{len:.8,comb:[.6,-.7,.2],k:2.5})],[Dn([24.2,8.6,8.4],[29.2,3.1,10],2.7,2.15),Ni(.55,1,5,.1,{len:.55,comb:[.6,-.7,.2],k:1.4,dark:.9})],[Nn([30.2,2.2,10.3],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,.2],k:1.6,coat:()=>[0,0,.08,.24]}],[Nn([22,16,-4.4],[4.3,6,3.8]),Ni(0,.2,5,.4,{len:1.1,comb:[.3,-.9,0],k:3.5})],[Dn([22.4,15,-5],[26.4,8.6,-7.4],3.5,2.7),Ni(.1,.55,5,.4,{len:.8,comb:[.5,-.8,-.2],k:2.5})],[Dn([26.4,8.6,-7.4],[29.4,3,-8.4],2.6,2.1),Ni(.55,1,5,.4,{len:.55,comb:[.5,-.8,-.2],k:1.4,dark:.9})],[Nn([30.4,2.2,-8.5],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,0],k:1.6,coat:()=>[0,0,.08,.24]}],[Dn([.6,9.6,3.6],[.8,9,13],7,4.7),Ni(0,.5,6,.15,{len:1.3,comb:[-.1,-.2,.9],k:3.5,dark:1,tone:.24,inner:e})],[Dn([.8,9,13],[-1.8,3.7,21.8],4.5,2.5),Ni(.5,1,6,.15,{len:.8,comb:[-.1,-.4,.9],k:1.8,dark:.85,tone:.22,inner:e})],[Dn([-1.8,3.4,21.6],[-2.7,3.5,25.6],2.3,1.9),{len:.4,comb:[0,0,1],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}],[Dn([9.4,6.4,5],[13,5.4,13],5.8,3.9),Ni(0,.5,6,.6,{len:1.3,comb:[.2,-.2,.9],k:3.5,inner:n,tone:.12})],[Dn([13,5.4,13],[11.6,3.3,20.2],3.7,2.4),Ni(.5,1,6,.6,{len:.8,comb:[0,-.3,.9],k:1.8,dark:.6,inner:n,tone:.12})],[Dn([11.6,3.1,20.2],[11.3,4.6,23.2],2.2,1.9),{len:.4,comb:[0,.4,.9],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}]]}function jM(i,t,e,n,s){let r=N(...t).normalize(),a=N().crossVectors(r,N(...e)).normalize(),o=N().crossVectors(a,r),h=N(),c=[[-1.62,-.35],[-.58,.25],[.58,.25],[1.62,-.35]],l=[[Nn([0,0,-.4],[2.25,1.6,2.5]),1],...c.map(([b,v])=>[Nn([b,-.22,1.75+v],[.86,.98,1.15]),.42])],u=l.map(b=>b[0]),f=l.map(b=>b[1]),d=(b,v,S)=>Tu(u,f,b,v,S),x=Au((b,v,S)=>(h.set(b-i[0],v-i[1],S-i[2]).divideScalar(n),d(h.dot(a),h.dot(o),h.dot(r))*n),[i.map(b=>b-4.2*n),i.map(b=>b+4.2*n)],.46),p=x.p.length/3,g=new Float32Array(p*4),_=new Float32Array(p*4),y=new Float32Array(p*3),M=new Float32Array(p);for(let b=0;b<p;b++){h.set(x.p[b*3]-i[0],x.p[b*3+1]-i[1],x.p[b*3+2]-i[2]).divideScalar(n);let v=h.dot(a),S=h.dot(o),w=h.dot(r),E=-(x.n[b*3]*o.x+x.n[b*3+1]*o.y+x.n[b*3+2]*o.z),T=Rt(.3,.1,Math.min(...[-1.1,0,1.1].map(P=>Math.abs(v-P))))*Rt(1.2,1.9,w),I=Rt(.35,.6,E)*Math.max(...c.map(([P,R])=>Rt(.82,.55,Math.hypot((v-P)*1.15,(w-1.75-R)*.8))),Rt(1.4,1.1,Math.hypot(v*.95,(w+.75)*1.25)));g.set([0,T*.75,.1*(1-I),pt(.1,s?.42:.2,Rt(-.1,.6,E))+1.6*I],b*4),_.set([r.x,r.y,r.z,pt(.38,.05,Math.max(I,T))],b*4),y.set([r.x,r.y,r.z],b*3)}return{...x,coat:g,comb:_,axis:y,sway:M}}var QM=[[[31.2,1.9,10.5],[.96,-.12,.26],[.1,1,0],1.16,0],[[31.4,1.85,-8.6],[.99,-.12,-.05],[.1,1,0],1.14,0],[[-2.9,3.9,27.2],[-.12,.86,.5],[-.02,.5,-.86],1.05,1],[[11.1,5.4,24.4],[0,.9,.42],[.04,.42,-.9],1.02,1]];function ty(i){let t={faces:[]},e=0;for(let n of["p","n","coat","comb","axis","sway"]){let s=new Float32Array(i.reduce((a,o)=>a+o[n].length,0)),r=0;for(let a of i)s.set(a[n],r),r+=a[n].length;t[n]=s}for(let n of i){for(let s of n.faces)t.faces.push(s+e);e+=n.p.length/3}return t}var Op=null;function ey(){let i=KM(),t=i.map(l=>l[0]),e=i.map(l=>l[1].k),n=Op=(l,u,f)=>Math.max(Tu(t,e,l,u,f),.15-u),s=Au(n,[[-12,-.6,-14],[36,33,31]],.95),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),h=new Float32Array(r*3),c=new Float32Array(r);for(let l=0;l<r;l++){let u=[s.p[l*3],s.p[l*3+1],s.p[l*3+2]],f=[s.n[l*3],s.n[l*3+1],s.n[l*3+2]],d=[];for(let b=0;b<t.length;b++){let v=t[b](u[0],u[1],u[2]);if(d.length>3&&v>=d[3].d)continue;let S=d.length;for(;S&&d[S-1].d>v;)S--;d.splice(S,0,{d:v,t:t[b].t,o:i[b][1]}),d.length>4&&d.pop()}let m=[0,0,0,0],x=[0,0,0,0],p=0;d.forEach((b,v)=>{let S=Math.exp(-(b.d-d[0].d)*1.5),w=b.o.coat(b.t,u,f);p+=S,v||(m[0]=w[0]*1e3);for(let E=1;E<4;E++)m[E]+=w[E]*S;b.o.comb.forEach((E,T)=>x[T]+=E*S),x[3]+=b.o.len*S}),a.set([m[0]/1e3,m[1]/p*(d[1].o.coat===d[0].o.coat?1:Rt(0,1.1,d[1].d-d[0].d)*.45+.55),m[2]/p,m[3]/p],l*4);let g=(u[0]-bl[0])*wl[0]+(u[1]-bl[1])*wl[1]+(u[2]-bl[2])*wl[2],_=Math.hypot(u[0]-20.6,u[2]-.4)<11?1:0,y=d[0].o.comb,M=Math.hypot(...y)||1;c[l]=Rt(-6.5,1.6,g)*_,h.set(y.map(b=>b/M),l*3),o.set([x[0]/p,x[1]/p,x[2]/p,x[3]/p*(_?pt(.12,1,Rt(.5,1.5,Math.abs(g+1.4))):1)*Rt(0,1.6,u[1]+.3)],l*4)}return ty([{...s,coat:a,comb:o,axis:h,sway:c},...QM.map(l=>jM(...l))])}var ny=[21.4,31.6,1.6],Ui=[2.75,.1,4.05];function iy(){let i=[[Nn([0,.3,-.4],[6.3,5.5,5.9]),2],[Nn([3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Nn([-3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Nn([0,-3.6,-1.6],[5.5,4.6,5]),3],[Dn([0,1.6,4.1],[0,-1.1,6.1],2.2,1.1),1.8],[Nn([1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Nn([-1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Nn([0,-3.5,4.7],[1.7,1.1,1.5]),1.2],[Dn([1.6,1.5,4.2],[4.1,1.2,3],1.15,1),1],[Dn([-1.6,1.5,4.2],[-4.1,1.2,3],1.15,1),1]],t=i.map(l=>l[0]),e=i.map(l=>l[1]),s=Au((l,u,f)=>{let d=Tu(t,e,l,u,f),m=Math.abs(l)-Ui[0],x=(1-Math.hypot(m/1.22,(u-Ui[1]-m*.24)/.66,(f-Ui[2]-.7)/1.5))*.7;return-Up(-d,-x,.25)},[[-8.4,-9,-8.5],[8.4,7.5,8.5]],.4),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),h=new Float32Array(r).fill(1),c=new Float32Array(r*3);for(let l=0;l<r;l++)c.set([0,.28,-.96],l*3);for(let l=0;l<r;l++){let[u,f,d]=[s.p[l*3],s.p[l*3+1],s.p[l*3+2]],m=Math.abs(u)-Ui[0],x=d>2.5?Math.hypot(m/1.22,(f-Ui[1]-m*.24)/.66):9,p=Math.hypot(u,f+1,d-6)||1;o.set([u/p,(f+1)/p,(d-6)/p,pt(.22,.95,Rt(6,-1,d))*Rt(1.05,2.2,x)*(f<-2.4&&d<3?1.25:1)],l*4)}return{...s,coat:a,comb:o,sway:h,axis:c}}var sy=(i,t)=>{let e=new xt(t);return`const vec3 ${i}=vec3(${[e.r,e.g,e.b].map(n=>n.toFixed(4))});`},ry=[["LIGHT","#9f958a"],["GREY","#716962"],["DARK","#1f1b19"],["CREAM","#c9b698"],["WHITE","#c4baac"],["TAN","#806a58"],["SOLE","#231d1b"],["RIM","#211b19"]].map(i=>sy(...i)).join(`
`),Fp=`uniform mat4 uHead; attribute vec4 comb; attribute float sway;
  vec3 bend(vec3 p,float w){return mix(p,(uHead*vec4(p,1.)).xyz,w);} vec3 turn(vec3 n,float w){return normalize(mix(n,mat3(uHead)*n,w));}`;function ay(i,t){let e=ei(new De({side:Re}),{glow:.16,warm:[1,.98,.94]}),n=e.onBeforeCompile;return e.defines={[i]:1},e.alphaToCoverage=!0,e.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${Fp} attribute float layer; attribute vec4 coat; attribute vec3 axis; flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=turn(normal,sway);").replace("#include <begin_vertex>",`float h=layer*comb.w; vec3 lay=turn(comb.xyz+vec3(0.,-.15,0.),sway); lay-=objectNormal*dot(lay,objectNormal)*.8;
        vec3 transformed=bend(position,sway)+objectNormal*h*(1.-.35*layer)+lay*h*layer*.75;
        vRoot=position; vAxis=axis; vLayer=layer; vCoat=coat; vLong=comb.w;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong; uniform float uCell;
      ${ry}
      float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float cloud(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 face(vec3 p){
        float ax=abs(p.x), w=cloud(p*1.1)-.5, bx=ax-${Ui[0]}, e=p.z>2.5?length(vec2(bx/1.22,(p.y-${Ui[1]}-bx*.24)/.66)):9.;
        vec3 c=mix(mix(LIGHT,GREY,.45),GREY,smoothstep(1.5,5.,p.y)*.8);
        c=mix(c,LIGHT,smoothstep(-1.,-3.6,p.y)*.8);
        c=mix(c,LIGHT*1.15,smoothstep(2.5,1.6,e)*.75);
        float top=smoothstep(1.35,2.3,p.y), line=0.;
        for(int k=0;k<4;k++){float n=float(k),x0=(.05+n*1.12)*(.66+.11*p.y);line=max(line,smoothstep(.36,.14,abs(ax-x0+w*.55))*smoothstep(-.32,-.12,cloud(vec3(n*7.,p.y*.55+n*3.,p.z*.45))-.62+n*-.02));}
        c=mix(c,DARK,line*top*.92*smoothstep(5.2,4.,ax));
        float back=4.6-p.z, y1=.2-back*.26+w*.5, y2=y1-1.9;
        float cheek=max(smoothstep(.55,.25,abs(p.y-y1)),smoothstep(.55,.25,abs(p.y-y2)));
        c=mix(c,DARK,cheek*smoothstep(3.4,4.3,ax)*.7*smoothstep(-4.5,-1.,p.z));
        c=mix(c,TAN,smoothstep(1.35,.5,ax)*smoothstep(4.3,5.2,p.z)*smoothstep(-1.7,-1.1,p.y)*smoothstep(2.4,.4,p.y)*.8);
        c=mix(c,WHITE,smoothstep(4.0,5.0,p.z)*smoothstep(-.95,-1.6,p.y));
        c=mix(c,DARK,smoothstep(.20,.10,distance(vec2(fract(ax*1.6+.2)-.5,fract(p.y*1.7)-.5)*.6,vec2(0.)))*step(1.1,ax)*step(ax,2.9)*step(-2.9,p.y)*step(p.y,-1.7)*smoothstep(4.8,5.6,p.z)*.6);
        c=mix(c,WHITE,smoothstep(3.6,4.4,p.z)*smoothstep(-2.8,-3.3,p.y)*.9);
        c=mix(c,DARK,smoothstep(.34,.14,abs(p.y-(.05-(ax-3.6)*.42)))*smoothstep(3.5,3.9,ax)*smoothstep(5.6,4.6,ax)*.85);
        return mix(c,RIM,smoothstep(1.26,1.08,e));
      }
      vec3 fleece(vec3 p,vec4 k){
        float s=sin((k.x+(cloud(p*.42)-.5)*.75)*6.2832), band=smoothstep(-.42,.12,s);
        vec3 c=mix(LIGHT,GREY,clamp(k.w*1.5,0.,1.));
        c=mix(c,DARK,band*clamp(k.y,0.,1.)*.93);
        c=mix(c,CREAM,clamp(k.z,0.,1.));
        return mix(c,SOLE,clamp(k.w-.8,0.,1.));
      }`).replace("#include <color_fragment>",`
      vec3 flow=(vRoot-vAxis*dot(vRoot,vAxis)*.84)/uCell, cell=floor(flow), q=fract(flow)-.5; q-=(vec3(hash(cell+3.1),hash(cell+7.7),hash(cell+11.3))-.5)*.6;
      float blur=smoothstep(.7,1.7,length(fwidth(flow))), one=mix(hash(cell),.5,blur), tuft=cloud(vRoot*.9);
      float tall=mix(.45,1.,one)*mix(.7,1.,tuft);
      if(vLayer>.001){float far=length(q)*1.35, thin=mix(.86,.16,vLayer/tall), a=mix(vLayer>tall?0.:1.-smoothstep(thin-.12,thin+.12,far),clamp(1.05-2.6*vLayer/mix(.7,1.,tuft),0.,1.),blur); if(a<.12)discard; diffuseColor.a=a;}
      #ifdef FACE
        vec3 hue=face(vRoot);
      #else
        vec3 hue=fleece(vRoot,vCoat);
      #endif
      hue*=mix(mix(.74,1.10,vLong<.05?.85:vLayer),.46,blur)*(.90+.20*one);
      diffuseColor.rgb=hue;`)},e}function Lp(i,t){let e=new ai({color:"#0f1012",transparent:!0,opacity:.4,side:Re,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:Ih,stencilZPass:Ch});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{sunDir:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Fp} uniform vec3 sunDir;`).replace("#include <begin_vertex>","vec3 transformed=bend(position,sway);").replace("#include <project_vertex>","vec4 onLand=modelMatrix*vec4(transformed,1.);onLand.xyz-=sunDir*((onLand.y+.018)/sunDir.y);vec4 mvPosition=viewMatrix*onLand;gl_Position=projectionMatrix*mvPosition;")},e}var Za=16;function oy({p:i,n:t,faces:e,coat:n,comb:s,sway:r,axis:a}){let o=new ma,h=(c,l,u)=>o.setAttribute(c,new Je(l,u));return h("position",i,3),h("normal",t,3),h("coat",n,4),h("comb",s,4),h("axis",a,3),h("sway",r,1),o.setIndex(e),o.setAttribute("layer",new bs(new Float32Array(Za).map((c,l)=>l/(Za-1)),1)),o.instanceCount=Za,o}var ps=26,ni=12;function cy(){let i=(ps+1)*(ni+1),t={p:new Float32Array(i*3),n:new Float32Array(i*3),coat:new Float32Array(i*4),comb:new Float32Array(i*4),sway:new Float32Array(i),axis:new Float32Array(i*3),faces:[]};for(let e=0;e<i;e++)t.axis[e*3]=1;for(let e=0;e<=ps;e++)for(let n=0;n<=ni;n++){let s=e*(ni+1)+n,r=e/ps;t.coat.set([r*6.2+.45,r>.76?0:1,0,r>.76?.8+1.05*Rt(.76,.84,r):.26],s*4),t.comb[s*4+3]=2.3*Rt(1.03,.88,r)+.3,e<ps&&n<ni&&t.faces.push(s,s+1,s+ni+1,s+1,s+ni+2,s+ni+1)}t.root=new Float32Array(i*3);for(let e=0;e<=ps;e++)for(let n=0;n<=ni;n++){let s=n/ni*Math.PI*2;t.root.set([e*1.15,Math.cos(s)*2,Math.sin(s)*2],(e*(ni+1)+n)*3)}return t}function Dp(i,t,e){let n=N(-7.2,4.6,-2.5),s=30/ps,r=Math.sin(t*2.5)*e,a=Math.sin(t*2.5-1.1)*e,o=Math.max(0,Math.sin(t*1.25+.6))*e,h=N(0,1,0),c=N(),l=N(),u=N();for(let f=0;f<=ps;f++){let d=f/ps,m=(-168+d*62+r*d*30+a*d*d*46)*ds,x=pt(2,1.6,d)*Rt(1.03,.9,d)*Rt(-.12,.05,d)+.05,p=(-26*Rt(.35,0,d)+(o*78-4)*Rt(.55,1,d))*ds;c.set(Math.cos(p)*Math.cos(m),Math.sin(p),-Math.cos(p)*Math.sin(m)),l.crossVectors(c,h).normalize(),u.crossVectors(l,c);for(let g=0;g<=ni;g++){let _=g/ni*Math.PI*2,y=Math.cos(_),M=Math.sin(_),b=f*(ni+1)+g,v=[u.x*y+l.x*M,u.y*y+l.y*M,u.z*y+l.z*M];i.n.set(v,b*3),i.p.set([n.x+v[0]*x,Math.max(.1,n.y+v[1]*x),n.z+v[2]*x],b*3),i.comb[b*4]=c.x*.9,i.comb[b*4+1]=c.y*.9,i.comb[b*4+2]=c.z*.9}n.addScaledVector(c,s),n.y=Math.max(n.y,2.3)}}var ly=()=>Tn("cat-eye",96,96,()=>(i,t)=>{let e=(i-.5)*2,n=(t-.5)*2,s=Math.hypot(e,n),r=Math.abs(e)<.17*Math.sqrt(Math.max(0,1-n*n/.62));if(Math.hypot(e+.22,n-.34)<.12)return[1,1,1];if(r)return[.03,.03,.03];if(s>.9)return[.1,.08,.07];let o=Rt(.2,.9,s);return[pt(.62,.36,o),pt(.62,.42,o),pt(.3,.18,o)]}),hy=()=>Tn("cat-collar",256,32,()=>(i,t)=>{let e=i*14%1-.5,n=e*2.6,s=(t-.46)*2.7,r=n*n+s*s-.42;return r*r*r-n*n*s*s*s*1.6<0?[.95,.9,.86]:[.7,.05,.1]});function Np(i,t){let e=F("#77716a"),n=F("#4a4541"),s=F("#a59b91"),r=F("#8d7a70"),a=3.05,o=4.7,h=N(t*3.95,3.7,-.5),c=N(t*.42,.89,-.06).normalize(),l=N(t*.34,-.05,.94).normalize(),u=N().crossVectors(c,l).normalize().multiplyScalar(-t),f=10,d=7,m=(p,g,_)=>{let y=p/f*2-1,M=g/d,b=a*(1-Math.pow(M,1.25))*(1+.1*Math.sin(M*3.1)),v=y*1.45;return h.clone().addScaledVector(u,Math.sin(v)*b).addScaledVector(l,-Math.cos(v)*b*.62+b*.36+_*.16).addScaledVector(c,M*o-(1-M)*Math.abs(y)*.9)};for(let p=0;p<f;p++)for(let g=0;g<d;g++){let _=Math.abs((p+.5)/f*2-1),y=(g+.5)/d;i.face([m(p,g,0),m(p+1,g,0),m(p+1,g+1,0),m(p,g+1,0)],e.clone().lerp(n,Rt(.35,1,y)*.55)),i.face([m(p+1,g,1),m(p,g,1),m(p,g+1,1),m(p+1,g+1,1)],r.clone().lerp(s,Rt(.35,.85,_)).lerp(n,Rt(.55,1,y)*.45))}let x=Le(t>0?3:8);for(let p=0;p<16;p++){let g=(x()-.5)*1.3,_=h.clone().addScaledVector(u,g*a*.8+t*-.4).addScaledVector(l,.5).addScaledVector(c,.3+x()*.8),y=_.clone().addScaledVector(c,1.6+x()*1.6).addScaledVector(u,(x()-.3)*1.4).addScaledVector(l,.35);i.tube([_,_.clone().lerp(y,.6).addScaledVector(l,.12),y],[.09,.06,.015],F("#e2dacd"),3)}}var Ya=[],Ru=()=>(Ya.length<2&&Ya.push(Ya.length?iy():ey()),Ya.length>1);function Bp(i,{at:t,turn:e=0,size:n=1},{dir:s}){let r=new _n,a=new _n;r.position.set(t[0],-.03,-t[1]),r.rotation.y=Math.PI-e*ds,r.scale.setScalar(.0112*n),r.add(a),a.position.set(-12,0,-6),i.add(r);let o=new Ne,h={value:new Ne},c={uHead:h},l=at=>({uCell:{value:at}}),u=s.clone().normalize();u.y<.12&&(u.y=.12);let f={body:{uHead:{value:o},...l(.19)},head:{uHead:{value:new Ne},...l(.135)},tail:{uHead:h,...l(.21)}};for(;!Ru(););let[d,m]=Ya,x=cy(),p=[],g=(at,ct,Tt,Lt)=>{let Vt=oy(at),Ct=new de(Vt,ay(ct,Tt));Ct.frustumCulled=!1,Ct.receiveShadow=!0,Lt.add(Ct);let Et=new de(Vt,Lp(Tt,u));return Et.frustumCulled=!1,Et.renderOrder=-.5,Lt.add(Et),Et.onBeforeRender=()=>{Vt.instanceCount=1},Et.onAfterRender=()=>{Vt.instanceCount=Vt.userData.layers},Vt.userData.layers=Za,p.push(Ct),Ct};g(d,"BODY",f.body,a);let _=new _n,y=new _n;_.matrixAutoUpdate=!1,a.add(_),y.position.set(...ny),y.scale.setScalar(1.1),_.add(y),g(m,"FACE",f.head,y),Dp(x,0,1);let M=g({...x,p:x.p},"TAIL",f.tail,a),b=M.geometry;b.setAttribute("root",new Je(x.root,3));{let at=M.material.onBeforeCompile;M.material.onBeforeCompile=ct=>{at(ct),ct.vertexShader=ct.vertexShader.replace("attribute float layer;","attribute float layer; attribute vec3 root;").replace("vRoot=position;","vRoot=root;")},M.material.customProgramCacheKey=()=>"cat-tail"}let v=new me;Np(v,1),Np(v,-1);let S=(at,ct,Tt)=>{let Lt=v.p.length/3,Vt=10,Ct=7;for(let Et=0;Et<=Ct;Et++)for(let Bt=0;Bt<=Vt;Bt++){let Wt=Et/Ct*Math.PI,Y=Bt/Vt*Math.PI*2,Qt=N(Math.sin(Wt)*Math.cos(Y),Math.cos(Wt),Math.sin(Wt)*Math.sin(Y));v.vertex(N(at[0]+Qt.x*ct[0],at[1]+Qt.y*ct[1],at[2]+Qt.z*ct[2]),Qt,0,0,Tt)}for(let Et=0;Et<Ct;Et++)for(let Bt=0;Bt<Vt;Bt++){let Wt=Lt+Et*(Vt+1)+Bt,Y=Wt+Vt+1;v.i.push(Wt,Wt+1,Y,Y,Wt+1,Y+1)}},w=F("#85503f");S([0,-1,7],[.86,.44,.46],w),S([0,-1.32,7.06],[.42,.4,.38],w);let E=F("#3a2b28");v.tube([N(0,-1.55,7.12),N(0,-2.15,7.1)],[.06,.06],E,4);for(let at of[-1,1])v.tube([N(0,-2.15,7.1),N(at*.55,-2.55,6.98),N(at*1.25,-2.62,6.62),N(at*1.9,-2.35,6.05)],[.07,.07,.06,.03],E,4);let T=new De({vertexColors:!0,side:Re}),I=new de(v.done(),T);I.receiveShadow=!0,y.add(I);let P=new de(I.geometry,Lp(c,u));P.frustumCulled=!1,P.renderOrder=-.5,y.add(P);let R=Le(12),A=[];for(let at of[-1,1])for(let ct=0;ct<7;ct++){let Tt=-1.75-ct%4*.28,Lt=6.5+R()*3,Vt=(ct-3)*.11,Ct=N(at*(1.5+R()*.8),Tt,6.3),Et=Ct.clone().add(N(at*Lt*.55,Lt*(Vt*.5+.03),-.6)),Bt=Ct.clone().add(N(at*Lt,Lt*(Vt-.1),-2.2));A.push(...Ct,...Et,...Et,...Bt)}let B=new nn;B.setAttribute("position",new Je(new Float32Array(A),3));let z=new xi(B,new oi({color:"#f4f1ea",transparent:!0,opacity:.75}));y.add(z);let V=[],U=new zn({map:ly(),shininess:120,specular:"#8a8a80"}),O=new De({color:"#6f675f",side:Re}),G=new De({color:"#2a2523",side:Re});for(let at of[-1,1]){let ct=new _n;ct.position.set(at*Ui[0],Ui[1],Ui[2]),ct.rotation.y=at*.3,y.add(ct);let Tt=new As(1.12,20,14),Lt=Tt.attributes.uv,Vt=Tt.attributes.position;for(let Wt=0;Wt<Lt.count;Wt++)Lt.setXY(Wt,Vt.getX(Wt)/2.1+.5,Vt.getY(Wt)/2.1+.5);ct.add(new de(Tt,U));let Ct=(Wt,Y,Qt)=>new As(Wt,18,8,Math.PI,Math.PI,Y,Qt),Et=new _n,Bt=new _n;Et.add(new de(Ct(1.2,0,Math.PI/2),O),new de(Ct(1.225,Math.PI/2-.17,.17),G)),Bt.add(new de(Ct(1.19,Math.PI/2,Math.PI/2),O),new de(Ct(1.215,Math.PI/2,.14),G)),Et.children.concat(Bt.children).forEach(Wt=>Wt.scale.z=-1),Et.rotation.order=Bt.rotation.order="ZXY",Et.rotation.z=at*.17,Bt.rotation.z=at*.12,ct.add(Et,Bt),V.push({up:Et,low:Bt})}let D=new _n;D.matrixAutoUpdate=!1,a.add(D);{let at=new nn,ct=[],Tt=[],Lt=[],Vt=[],Ct=new rt(...wl).normalize(),Et=N().crossVectors(Ct,N(0,0,1)).normalize(),Bt=N().crossVectors(Et,Ct).normalize(),Wt=N(20.55,24.8,.45),Y=40,Qt=(At,le)=>{let Dt=3;for(;Dt<11&&Op(At.x+le.x*Dt,At.y+le.y*Dt,At.z+le.z*Dt)<0;)Dt+=.1;return Dt};for(let At=0;At<=Y;At++)for(let le=0;le<2;le++){let Dt=At/Y*Math.PI*2,Jt=Et.clone().multiplyScalar(Math.cos(Dt)).addScaledVector(Bt,Math.sin(Dt)),W=Wt.clone().addScaledVector(Jt,Qt(Wt,Jt)+.42).addScaledVector(Ct,(le-.5)*1.45);if(ct.push(...W),Tt.push(...Jt),Lt.push(At/Y,le),At<Y&&le<1){let C=At*2;Vt.push(C,C+1,C+2,C+2,C+1,C+3)}}at.setAttribute("position",new Je(new Float32Array(ct),3)),at.setAttribute("normal",new Je(new Float32Array(Tt),3)),at.setAttribute("uv",new Je(new Float32Array(Lt),2)),at.setIndex(Vt);let ie=new de(at,new zn({map:hy(),side:Re,shininess:30,specular:"#442222"}));ie.receiveShadow=!0,D.add(ie);let he=new de(new As(.85,14,10),new zn({color:"#b9aa9a",shininess:90,specular:"#ffffff"}));he.position.copy(Wt).addScaledVector(Bt,Qt(Wt,Bt)+.9).addScaledVector(Ct,-1.3),D.add(he)}let k=new Bn,q=new Bn,X=new Wn,H=new rt(...bl),K=new Ne,ot=N(),et={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,lid:.56},lt=null,gt=(at,ct,Tt)=>at.makeTranslation(H.x+et.x*Tt,H.y+et.y*Tt,H.z+et.z*Tt).multiply(K.makeRotationFromQuaternion(ct)).multiply(K.makeTranslation(-H.x,-H.y,-H.z));function ht(at,ct,Tt){ot.copy(ct.position),a.worldToLocal(ot).sub(H);let Lt=at%19,Vt={yaw:oe(Math.atan2(ot.x,ot.z)/ds,-62,72),pitch:oe(-Math.atan2(ot.y-6,Math.hypot(ot.x,ot.z))/ds*.75,-38,8),roll:4,x:0,y:0,z:0,lid:.56};if(!Tt&&Lt>6&&Lt<13.5){let Et=Math.sin(at*7.2);Object.assign(Vt,{yaw:-60,pitch:46+Et*7,roll:-14,x:-3.4,y:-3.2+Et*.5,z:2.6,lid:.92})}else!Tt&&Lt>=13.5&&Lt<16.5&&Object.assign(Vt,{yaw:66,pitch:-4,roll:0,lid:.36});!Tt&&at%4.3<.16&&(Vt.lid=1);let Ct=lt===null||Tt?1:1-Math.exp(-Math.min(.1,Math.max(0,at-lt))*(Vt.lid===1?40:5.5));lt=at;for(let Et in et)et[Et]=pt(et[Et],Vt[Et],Et==="lid"?Math.min(1,Ct*2.2):Ct);k.setFromEuler(X.set(et.pitch*ds,et.yaw*ds,et.roll*ds,"YXZ")),q.identity().slerp(k,.69),gt(o,k,1),_.matrix.copy(o),_.matrixWorldNeedsUpdate=!0,gt(D.matrix,q,.69),D.matrixWorldNeedsUpdate=!0,V.forEach(({up:Et,low:Bt})=>{Et.rotation.x=pt(-.95,.42,et.lid),Bt.rotation.x=pt(.8,.36,et.lid)}),Dp(x,Tt?1.1:at,1);for(let Et of["position","normal","comb"])b.attributes[Et].needsUpdate=!0;a.scale.set(1,1+(Tt?0:.006*Math.sin(at*2.1)),1)}let j=N(),it=.62+.5*Math.min(1.6,Math.hypot(u.x,u.z)/u.y),dt=N(-u.x,0,-u.z).normalize().multiplyScalar(it-.62);return{move(at,ct,Tt,Lt=1){j.set(r.position.x,.2,r.position.z);let Vt=j.distanceTo(ct.position),Ct=Vt/Lt;if(r.visible=Vt<60,!r.visible)return!1;let Et=Ct<2.4?Za:Ct<4.5?10:Ct<9?6:Ct<18?4:2;p.forEach(Wt=>{Wt.geometry.instanceCount=Wt.geometry.userData.layers=Et,Wt.geometry.attributes.layer.array.forEach((Y,Qt,ie)=>ie[Qt]=Qt/(Et-1)),Wt.geometry.attributes.layer.needsUpdate=Wt.userData.n!==Et,Wt.userData.n=Et}),z.visible=Ct<4.5,ht(at,ct,Tt);let Bt=j.clone().project(ct);return!Tt&&Vt<22&&Bt.z<1&&Math.abs(Bt.x)<1.25&&Math.abs(Bt.y)<1.4},middle:()=>N(r.position.x,.15,r.position.z).add(dt),reach:it,size:()=>({triangles:p.reduce((at,ct)=>at+ct.geometry.index.count/3*ct.geometry.instanceCount,0),vertices:p.map(at=>at.geometry.attributes.position.count)})}}var uy={cloud:{top:"#93a1ad",low:"#cfd6da",light:"#eef2f4",power:1.5,fill:2.5,fog:1.3,haze:.34},rain:{top:"#76838e",low:"#aeb8be",light:"#dfe7ec",power:.85,fill:2.15,fog:2.5,haze:.62},snow:{top:"#a2adb7",low:"#d2d8dd",light:"#eef3f8",power:1.1,fill:2.2,fog:3.2,haze:.72}},zp=N(.1,1,.07).normalize(),El=i=>i==="rain"||i==="snow";function kp(i,t){let e=uy[t];if(!e)return{...i,cover:0,fog:1,haze:.18};let n=(s,r,a)=>"#"+new xt(s).lerp(new xt(r),a).getHexString();return{...i,top:n(i.top,e.top,.9),low:n(i.low,e.low,.92),sun:n(i.sun,e.light,.9),disc:"#000000",ground:n(i.ground,t==="snow"?"#c9ced4":"#a5a69f",.5),power:e.power,fill:e.fill,cover:1,fog:e.fog,haze:e.haze}}var fy=we.shadowmap_pars_fragment,dy=we.normal_fragment_maps;function Vp(i,t){ri.prototype.defines=El(i)?{["AIR_"+i.toUpperCase()]:""}:void 0;let e=El(i),n=new xt(t.low),s=r=>`vec3(${[r.r,r.g,r.b].map(a=>a.toFixed(4)).join()})`;we.shadowmap_pars_fragment=fy+(e?`
    float airH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float airN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(airH(i),airH(i+vec2(1,0)),f.x),mix(airH(i+vec2(0,1)),airH(i+vec2(1,1)),f.x),f.y);}`:""),we.normal_fragment_maps=dy+(e?`
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    {
      float up=(vec4(normal,0.)*viewMatrix).y, open=1.;vec3 at=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      if(receiveShadow){DirectionalLightShadow s=directionalLightShadows[0];open=getShadow(directionalShadowMap[0],s.shadowMapSize,1.,s.shadowBias,s.shadowRadius,vDirectionalShadowCoord[0]);}
      ${i==="snow"?`
      // \u5730\u9762\u306E\u843D\u3061\u8449\u306A\u3069\u306E\u8584\u3044\u7269\u306F\u3001\u88CF\u8868\u306B\u95A2\u308F\u3089\u305A\u3001\u9762\u306E\u50BE\u304D\u3067\u898B\u308B\u3002
      if(at.y<.16)up=max(up,abs(normalize(cross(dFdx(at),dFdy(at))).y));
      float lie=smoothstep(.22,.66,up)*open*smoothstep(.16,.24,airN(at.xz*1.3)*.5+airN(at.xz*5.3)*.3+airN(at.xz*23.)*.2);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.855,.91),lie*.95);`:`
      float wet=open*smoothstep(-.1,.5,up), pool=smoothstep(.60,.64,airN(at.xz*.62)*.66+airN(at.xz*2.1)*.24+airN(at.xz*7.)*.10)*open*smoothstep(.985,.998,up)*(1.-smoothstep(.12,.3,at.y));
      diffuseColor.rgb*=mix(1.,.60,wet)*mix(1.,.55,pool);
      float edge=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);
      totalEmissiveRadiance+=${s(n)}*(.03+.97*edge)*(pool*.52+wet*smoothstep(.9,1.,up)*.09);`}
    }
    #endif`:"")}var py=(i,t,e)=>(t[0]-i[0])*(e[2]-i[2])-(t[2]-i[2])*(e[0]-i[0]);function my(i){for(let[t,e]of[[.42,1],[1.7,-1]]){let n=[];if(i.forEach((s,r)=>{let a=i[(r+1)%i.length],o=(s[1]-t)*e,h=(a[1]-t)*e;if(o>=0&&n.push(s),o>=0!=h>=0){let c=o/(o-h);n.push([s[0]+(a[0]-s[0])*c,t,s[2]+(a[2]-s[2])*c])}}),n.length<2)return[];i=n}return i}function Cu(i,t=[],e=()=>!0){let n=new Map,s=(o,h)=>{let c=Math.floor(o/.16),l=Math.floor(h/.16),u=(c>>5)*65536+(l>>5),f=n.get(u);f||n.set(u,f=new Uint8Array(1024)),f[(c&31)*32+(l&31)]=1};function r(o,h,c){let l=Math.min(o[1],h[1],c[1]),u=Math.max(o[1],h[1],c[1]);if(u<.42||l>1.7||!e(Math.min(o[0],h[0],c[0]),Math.min(o[2],h[2],c[2]),Math.max(o[0],h[0],c[0]),Math.max(o[2],h[2],c[2])))return;let f=l>=.42&&u<=1.7?[o,h,c]:my([o,h,c]);for(let d=1;d<f.length-1||d===1&&f.length===2;d++){let m=[f[0],f[d],f[d+1]||f[d]],x=0,p=0;for(let v=0;v<3;v++){let S=Math.hypot(m[(v+1)%3][0]-m[v][0],m[(v+1)%3][2]-m[v][2]);S>x&&(x=S,p=v)}let g=m[p],_=m[(p+1)%3],y=m[(p+2)%3],M=Math.ceil(x/.16/.9)||1,b=Math.ceil(Math.abs(py(g,_,y))/(x||1)/.16/.9);for(let v=0;v<=b;v++)for(let S=0;S<=M;S++){let w=b?v/b:0,E=S/M;s((g[0]*(1-E)+_[0]*E)*(1-w)+y[0]*w,(g[2]*(1-E)+_[2]*E)*(1-w)+y[2]*w)}if(f.length===2)break}}let a=o=>{let h=o.geometry?.attributes.position,c=o.geometry?.index;if(!o.isMesh||o.isInstancedMesh||!h)return;o.updateMatrixWorld();let l=o.matrixWorld.elements,u=h.array,f=h.itemSize,d=c?c.count:h.count,m=o.position.lengthSq()||o.rotation.x||o.rotation.y||o.scale.x!==1,x=p=>{let g=(c?c.array[p]:p)*f,_=u[g],y=u[g+1],M=u[g+2];return m?[l[0]*_+l[4]*y+l[8]*M+l[12],l[1]*_+l[5]*y+l[9]*M+l[13],l[2]*_+l[6]*y+l[10]*M+l[14]]:[_,y,M]};for(let p=0;p+2<d;p+=3)r(x(p),x(p+1),x(p+2))};for(let o of i)o.traverse(a);for(let o of t)for(let h=0;h<o.n;h++){let c=o.m[h*16+12],l=o.m[h*16+13],u=o.m[h*16+14];l>.42&&l<1.7&&e(c,u,c,u)&&s(c,u)}return{hit(o,h,c){let l=Math.floor((o-c)/.16),u=Math.floor((o+c)/.16),f=Math.floor((h-c)/.16),d=Math.floor((h+c)/.16);for(let m=l;m<=u;m++)for(let x=f;x<=d;x++)if(n.get((m>>5)*65536+(x>>5))?.[(m&31)*32+(x&31)]&&Math.hypot((m+.5)*.16-o,(x+.5)*.16-h)<=c)return!0;return!1},cells:()=>[...n].flatMap(([o,h])=>{let c=Math.floor((o+32768)/65536),l=o-c*65536,u=[];return h.forEach((f,d)=>{f&&u.push([(c*32+(d>>5)+.5)*.16,(l*32+(d&31)+.5)*.16])}),u})}}var gy={kiwi:Ua,rice:ll},Gp=(i,t,e)=>Math.min(...i.slice(1).map(([n,s],r)=>{let[a,o]=i[r],h=n-a,c=s-o,l=oe(((t-a)*h+(e-o)*c)/(h*h+c*c||1),0,1);return Math.hypot(t-a-h*l,e-o-c*l)})),xy=[{top:"#6f9fd2",low:"#dde8ee",sun:"#ffe6c4",power:4.2,fill:2.6,ground:"#cfc4ae",trees:"#8b8f86"},{top:"#7aaadb",low:"#e3eef3",sun:"#fff0d2",power:4.4,fill:2.8,ground:"#c3cba9",trees:"#86a07c"},{top:"#72a8de",low:"#e1edf4",sun:"#fff4dd",power:4.6,fill:2.7,ground:"#bac7a0",trees:"#6f9470"},{top:"#6fa5dc",low:"#deebf2",sun:"#fff5e2",power:4.6,fill:2.6,ground:"#b4c29b",trees:"#648a66"},{top:"#729fd4",low:"#e2eaed",sun:"#ffe6bf",power:4.4,fill:2.6,ground:"#cac3a4",trees:"#87906f"}];function _y(i,t,e={}){let n=new il({canvas:i,antialias:!0,stencil:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Rs,n.shadowMap.autoUpdate=!1,n.toneMapping=xa,n.toneMappingExposure=.98;let s=t.site?Ip(t):null,r=new Fn(80,1,s?.18:.05,s?1700:900),a=1.5,o=kd(),h=new Map,c=s||(gy[t.crop||"kiwi"]??Ep(t)),l={trim:s?new xt("#cfcac0"):null,steel:new zn({vertexColors:!0,shininess:60,specular:"#8a9094"}),wire:new oi({color:"#6f777a",transparent:!0,opacity:.7}),tuft:Vd(Le(4)),weed:iu(Le(12)),weedFar:iu(Le(12),!0),water:new zn({color:"#6d7f8a",specular:"#ffffff",shininess:220,transparent:!0,opacity:.8}),grass:ei(new De({vertexColors:!0,side:Re}),{glow:.6,warm:[1.2,1.2,.6]}),plain:new De({vertexColors:!0,side:Re}),roof:new De({vertexColors:!0,map:o,side:Re}),film:new De({vertexColors:!0,side:Re,transparent:!0,opacity:.72,depthWrite:!1}),soil:(tt,ut)=>{let zt=Math.round(tt*4)/4;return h.has(zt)||h.set(zt,Pa(zt)),new De({map:h.get(zt),color:l.earth(ut,tt)})},earth:(tt,ut=0)=>{if(t.soil!=="dark")return tt;let zt=new xt(tt),Zt=1-oe(ut,0,1)*.62,re=zt.r*.3+zt.g*.6+zt.b*.1;return zt.lerp(new xt(re,re*1.02,re*1.18),Zt*.86).multiplyScalar(pt(1,.31,Zt)),"#"+zt.getHexString()}},u=null,f=null,d=0,m=new WeakMap,x=[],p=[],g=[],_=0,y=0,M=!1,b=[0,0],v=null,S=null,w=null,E=!0,T=0,I=1,P=[],R=null,A=null,B=0,z=0,V=1,U=0,O=0,G=0,D=0,k=t.stage,q=null,X=0;[t.field,...t.vegs||[]].forEach(tt=>tt&&vl(tt.ring,t.houses.map(ut=>ut.ring)));let{box:H,grid:K,spots:ot,start:et,pitch:lt}=c.stands(t.field?.ring,(tt,ut)=>t.houses.some(zt=>je(zt.ring,tt,ut)||En(zt.ring,tt,ut)<.9)||t.field?.trees?.some(zt=>Math.hypot(zt.at[0]-tt,zt.at[1]-ut)<1.3)||t.field?.vines?.some(zt=>Math.hypot(zt[0]-tt,zt[1]-ut)<.6));P=ot||K.flat().filter(Boolean);function gt(){u=null,clearTimeout(d),d=setTimeout(()=>{E&&!u&&!A&&Jt(R)},700),v?.traverse(yt=>{yt.isInstancedMesh&&yt.dispose(),yt.geometry&&!Object.values(l).includes(yt.geometry)&&yt.geometry.dispose()});let tt=k===t.stage,ut=tt?t.month:c.months[k],zt=tt?t.weather:"",Zt=kp(xy[tt&&c.air?c.air(ut):c.airs[k]],zt),re=tt?t.state:{pruned:!0};v=new Yr;let _e=Zt.cover?zp:Wd(ut),pe=new xt(Zt.low);Vp(zt,Zt),l.wet=El(zt),v.fog=new qr(pe,(s?.0038:.0052)*Zt.fog);let fe=Hd(Zt.top,Zt.low,_e,Zt.disc||Zt.sun,Zt.cover);fe.frustumCulled=!1,fe.renderOrder=-1,v.add(fe),v.userData.dome=fe;let Fe=new ua(new xt(Zt.top).lerp(new xt("#ffffff"),.55),new xt(Zt.ground),Zt.fill);v.add(Fe),w=new pa(Zt.sun,Zt.power);let Te=s?j:Math.hypot(H.L,H.W)/2+4;w.position.copy(_e).multiplyScalar(120),w.castShadow=!0,w.shadow.mapSize.set(2048,2048),w.shadow.bias=-6e-4,w.shadow.normalBias=.012,Object.assign(w.shadow.camera,{left:-Te,right:Te,top:Te,bottom:-Te,near:20,far:220}),w.shadow.camera.updateProjectionMatrix(),v.add(w,w.target),w.userData.dir=_e;let L=s?1100:400,Z=t.soil==="dark",ft=yn([[-L,-L],[L,-L],[L,L],[-L,L]],-.05,l.soil(Z?.5:c.airs[k]?.6:.25,Zt.ground),.12);Z&&ft.material.color.set(Zt.ground).lerp(new xt("#a9a79c"),.5).multiplyScalar(.62),v.add(ft),t.fields.forEach(yt=>{let[Ut,kt]=yt.around&&c.land?.[k]||[yt.color,yt.grass??0];v.add(yn(yt.ring,-.03,l.soil(kt,Ut),.2))}),t.houses.forEach(yt=>{try{if(yt.look)return fl(v,yt.ring,yt.type,yt.look,l)}catch(Ut){console.warn(Ut)}al(v,yt.ring,yt.type,l)});try{x=op(v,t.things,l,ut)}catch(yt){x=[],console.warn(yt)}p=[],g=l.wet?[]:(t.things||[]).filter(yt=>yt.kind==="cat"),Gd(v,"#"+new xt(Zt.trees).lerp(pe,Zt.haze).getHexString(),N(0,0,0),...s?[430,1.7]:[]);let Q={dir:_e,air:Zt},nt={kit:l,month:ut,light:Q};if(t.kiwis?.forEach((yt,Ut)=>Na(v,yt,{...nt,own:t.kiwiLooks?.[Ut],stage:c===Ua?k:Da(ut),state:{pruned:!0},focus:null})),S=c.grow(v,t.field?.ring,{...nt,own:t.field?.vines?.length?{...t.field.look,vines:t.field.vines}:t.field?.look,stage:k,state:re,now:tt,focus:P.filter(yt=>yt.within)}),s){dt=!1,S.start(R),it(),ct(),_t=null,St>=0&&Xt(St);return}S.low!==void 0&&P.forEach(yt=>{yt.within&&(yt.y=S.low)}),t.vegs?.forEach(yt=>S.group.push(...qa(v,yt.ring,{...nt,parts:yt.parts.map(Ut=>tt?{crop:Ut.crop,stage:Ut.now,state:Ut.state}:{crop:Ut.crop,stage:Ut.year[ut-1],state:{}}),focus:null}).group)),t.field?.trees?.length&&S.group.push(...Xa(v,t.field.trees,{kit:l,focus:!0})),t.vegs?.forEach(yt=>{yt.trees?.length&&S.group.push(...Xa(v,yt.trees,{kit:l,focus:!1}))}),t.rices?.forEach(yt=>S.group.push(...ka(v,yt,{...nt,stage:k,state:{},focus:null}).group)),n.shadowMap.needsUpdate=!0,Tt(),n.render(v,r),ht()}let ht=()=>{let tt=[R,A?.next].filter(Boolean);for(let ut of x)ut.fill(tt);if(s)return S.fill(tt);S.group.forEach(ut=>ut.fill(tt))},j=52;function it(){q=R,w.target.position.set(R.x,0,R.z),w.position.copy(w.userData.dir).multiplyScalar(120).add(w.target.position),S.bare([R],j),Tt(),r.updateMatrixWorld(),S.cull(r,!0),n.shadowMap.needsUpdate=!0,n.render(v,r),ht()}let dt=!1,at=tt=>!q||Math.hypot(R.x-q.x,R.z-q.z)>tt;function ct(){clearTimeout(X),!(!s||!E)&&(X=setTimeout(()=>{if(E){if(A||Ft.size||U||document.hidden)return ct();S.next(R)?(Bt(),ct()):dt||(dt=!0,it(),Bt())}},dt?140:30))}function Tt(){let tt=A?A.now:R;r.position.set(tt.x,tt.y+a+(A&&!t.still?.016*Math.sin(A.s*4.2)*Math.min(1,A.v):0),tt.z),r.rotation.set(z,B,0,"YXZ");let ut=oe(2*Math.atan(Math.tan(31*Math.PI/180)/Math.max(.4,r.aspect))*180/Math.PI,62,88);r.fov=ut/V,r.updateProjectionMatrix(),v.userData.dome.position.copy(r.position)}function Lt(tt){if(T=0,!E)return;let ut=Math.min(.05,(tt-D)/1e3||.016),zt=M&&!A&&!U&&!O;if(D=tt,M=!1,A&&It(ut),U||O){let pe=Math.exp(-ut*5),fe=(1-pe)/5;B+=U*fe,z=oe(z+O*fe,-1.35,1.35),U*=pe,O*=pe,Math.hypot(U,O)<.02&&(U=O=0)}Tt(),s&&r.updateMatrixWorld(),!_&&g.some(Vt)&&Ct();let Zt=p.filter(pe=>pe.move(tt/1e3,r,t.still,V)),re=zt&&Zt.length===1?Et(Zt[0]):null;if(re){let[pe,fe,Fe,Te]=re,L=i.clientWidth,Z=i.clientHeight;r.setViewOffset(L,Z,pe,fe,Fe,Te),n.setViewport(pe,Z-fe-Te,Fe,Te),n.setScissor(pe,Z-fe-Te,Fe,Te),n.setScissorTest(!0)}s&&S.cull(r);let _e=performance.now();n.render(v,r),b[re?1:0]++,re?(r.clearViewOffset(),n.setViewport(0,0,i.clientWidth,i.clientHeight),n.setScissorTest(!1)):e.turn?.(Y()),(A||U)&&(G=ut>.045&&performance.now()-_e<400?G+1:Math.max(0,G-1),G>14&&I>.6&&(I-=.2,G=0,Wt())),A||U||O?Bt():Zt.length&&(clearTimeout(y),y=setTimeout(()=>{T||!E||(Bt(),M=!0)},34))}let Vt=tt=>Math.hypot(tt.at[0]-r.position.x,tt.at[1]+r.position.z)<60;function Ct(){_=setTimeout(()=>{if(_=0,!E||!g.some(Vt))return;if(A||Ft.size||U||!Ru())return Ct();let tt=g.find(Vt);g.splice(g.indexOf(tt),1),p.push(Bp(v,tt,{dir:w.userData.dir})),Bt()},30)}function Et(tt){let ut=i.clientWidth,zt=i.clientHeight,Zt=n.getPixelRatio(),re=tt.middle(),_e=re.distanceTo(r.position),pe=re.project(r),fe=tt.reach/Math.max(.3,Math.sqrt(Math.max(.01,_e*_e-tt.reach*tt.reach)))/Math.tan(r.fov*Math.PI/360)*zt/2*1.25+6,Fe=yt=>Math.floor(Math.max(0,yt)*Zt)/Zt,Te=(pe.x+1)/2*ut,L=(1-pe.y)/2*zt,Z=Fe(Te-fe),ft=Fe(L-fe),Q=Math.min(ut,Fe(Te+fe)),nt=Math.min(zt,Fe(L+fe));return Q-Z>4&&nt-ft>4?[Z,ft,Q-Z,nt-ft]:null}let Bt=()=>{M=!1,!T&&E&&(!A&&!U&&!O&&(D=performance.now()-16),T=requestAnimationFrame(Lt))};function Wt(){let tt=i.clientWidth||1,ut=i.clientHeight||1;n.setPixelRatio(Math.min(devicePixelRatio||1,2)*I*(tt*ut>9e5?.8:1)),n.setSize(tt,ut,!1),r.aspect=tt/ut,v&&Tt(),Bt()}let Y=()=>({x:A?A.now.x:R.x,y:-(A?A.now.z:R.z),yaw:B,pitch:z,within:R.within,moving:!!A,roof:ie(A?A.now:R)}),Qt=[...t.houses,...t.site?.plots.filter(tt=>tt.house)||[],...(t.things||[]).filter(tt=>tt.kind==="canopy"),...t.field?.house?[t.field]:[]].map(tt=>tt.ring),ie=({x:tt,z:ut})=>Qt.some(zt=>je(zt,tt,-ut)),he=.4,At=.42,le=14;function Dt(tt,ut){if(!f){let Zt=new Map(P.map((re,_e)=>[re,_e]));f=P.flatMap((re,_e)=>re.links.filter(pe=>Zt.get(pe)>_e).map(pe=>[re,pe])),f.length||(f=P.map(re=>[re,re]))}let zt={d:1/0};for(let[Zt,re]of f){let _e=re.x-Zt.x,pe=re.z-Zt.z,fe=oe(((tt-Zt.x)*_e+(ut-Zt.z)*pe)/(_e*_e+pe*pe||1),0,1),Fe=Math.hypot(tt-Zt.x-_e*fe,ut-Zt.z-pe*fe);Fe<zt.d&&(zt={d:Fe,a:Zt,b:re,t:fe})}return zt}function Jt(tt){if(!u){let ut=P.map(fe=>fe.x),zt=P.map(fe=>fe.z),Zt=s?le+4:6,re=[Math.min(...ut)-Zt,Math.min(...zt)-Zt],_e=[Math.max(...ut)+Zt,Math.max(...zt)+Zt],pe=(fe,Fe,Te,L)=>Te>re[0]&&fe<_e[0]&&L>re[1]&&Fe<_e[1]&&Te-fe<300&&L-Fe<300;u=Cu(v.children.filter(fe=>fe.isMesh&&fe!==v.userData.dome),x,pe)}return[u,...s?S.bodies(tt,3).map(ut=>(m.has(ut)||m.set(ut,Cu([ut])),m.get(ut))):[]]}let W=(tt,ut)=>t.field?je(t.field.ring,tt,-ut):!1;function C(tt,ut,zt){let{d:Zt}=Dt(tt,ut);return Zt<At?!0:(s?Zt<le||t.site.rings.some(re=>je(re,tt,-ut)||En(re,tt,-ut)<2.5):Zt<.9||W(tt,ut))?!zt.some(re=>re.hit(tt,ut,he)):!1}let st=({x:tt,z:ut,y:zt=0})=>({x:tt,z:ut,y:zt,within:!s&&W(tt,ut)});function It(tt){let ut=A,[zt,Zt]=ut.hold,re=1-Math.exp(-tt*9),_e=Math.sin(B),pe=Math.cos(B);!Ft.size&&zt&&(B-=zt*oe(Zt+.6,0,1)*1.5*tt),ut.vx=pt(ut.vx,(pe*zt-_e*Zt)*ut.top,re),ut.vz=pt(ut.vz,(-_e*zt-pe*Zt)*ut.top,re);let fe=Math.hypot(ut.vx,ut.vz)*tt,Fe=Math.atan2(ut.vz,ut.vx),{x:Te,z:L}=ut.now,Z=Jt(ut.now),ft=!C(Te,L,Z),Q=null;for(let te of fe>1e-5?[0,.3,.6,.9,1.15,1.35]:[]){for(let ge of te?[te*ut.side,-te*ut.side]:[0]){let Ae=fe*Math.cos(ge),ee=[Te+Math.cos(Fe+ge)*Ae,L+Math.sin(Fe+ge)*Ae];if(ft||C(...ee,Z)){Q=ee,ge&&(ut.side=Math.sign(ge));break}}if(Q)break}let nt=Q?Math.hypot(Q[0]-Te,Q[1]-L):0,[yt,Ut]=Q||[Te,L],kt=Dt(yt,Ut),Kt=pt(kt.a.y||0,kt.b.y||0,kt.t);if(Q||(ut.vx=ut.vz=0),ut.s+=nt,ut.v=nt/tt/ut.top*1.2,ut.now={x:yt,z:Ut,y:pt(ut.now.y,Kt,1-Math.exp(-tt*6))},!zt&&!Zt&&Math.hypot(ut.vx,ut.vz)<.12)return Ht(st(ut.now));if(Math.hypot(yt-R.x,Ut-R.z)>1.8){let te=Math.hypot(ut.vx,ut.vz)||1;R=st(ut.now),ut.next={x:yt+ut.vx/te*3,z:Ut+ut.vz/te*3},S.near?.(R),at(26)&&s?it():ht()}}function vt(tt,ut){if(!A){if(!tt&&!ut)return;U=O=0,A={hold:[0,0],vx:0,vz:0,s:0,v:0,side:1,top:s?4:2.6,now:{x:R.x,y:R.y,z:R.z}},e.move?.(Y())}A.hold=[tt,ut],Bt()}function Ht(tt){R=tt,A=null,S.near?.(R),s&&at(11)?it():ht(),St>=0&&Xt(St),ct(),Bt()}function qt(tt,ut){let zt=N(tt/i.clientWidth*2-1,1-ut/i.clientHeight*2,.5).unproject(r).sub(r.position),Zt=Math.hypot(zt.x,zt.z)||1,[re,_e,pe]=[zt.x/Zt,-zt.z/Zt,zt.y/Zt],[fe,Fe,Te]=[r.position.x,-r.position.z,r.position.y],L=(Q,nt)=>{let yt=[0,nt].map(Ut=>(Ut-Te)/pe).filter(Ut=>Ut>0&&Ut<90&&je(Q,fe+re*Ut,Fe+_e*Ut));return Q.forEach(([Ut,kt],Kt)=>{let[te,ge]=Q[(Kt+1)%Q.length],Ae=te-Ut,ee=ge-kt,Pe=re*ee-_e*Ae,Qe=((Ut-fe)*ee-(kt-Fe)*Ae)/Pe,Ze=((Ut-fe)*_e-(kt-Fe)*re)/Pe,Xe=Te+pe*Qe;Pe&&Qe>0&&Qe<90&&Ze>=0&&Ze<=1&&Xe>=0&&Xe<=nt&&yt.push(Qe)}),Math.min(...yt)},Z=t.site.picks.map((Q,nt)=>({i:nt,t:L(Q.ring,Q.high),own:Q.own})).filter(Q=>Q.t<90).sort((Q,nt)=>Q.t-nt.t)[0],ft=Math.min(...t.houses.map(Q=>L(Q.ring,3)));if(!Z&&pe<0){let Q=-Te/pe,nt=[fe+re*Q,Fe+_e*Q],yt=Q<22&&ft>Q&&!s.roads.some(Ut=>Ut.walk!==!1&&Gp(Ut.line,...nt)<Ut.wide/2)?t.site.picks.findIndex(Ut=>Ut.own&&Gp([...Ut.ring,Ut.ring[0]],...nt)<1.3):-1;if(yt>=0)return{i:yt,x:nt[0],y:nt[1],h:0}}return Z?.own&&ft>Z.t-.3?{i:Z.i,x:fe+re*Z.t,y:Fe+_e*Z.t,h:Math.max(0,Te+pe*Z.t)}:null}let _t=null,St=-1;function Xt(tt=-1){if(_t&&(_t.removeFromParent(),_t.geometry.dispose(),_t.material.dispose(),_t=null),St=tt,tt<0||!s)return Bt();let ut=new me,zt=new xt(1,1,1),Zt=N(0,1,0),{ring:re}=t.site.picks[tt],_e=.045+.006*Math.min(60,Math.min(...re.map(([pe,fe])=>Math.hypot(pe-R.x,fe+R.z))));re.forEach(([pe,fe],Fe)=>{let[Te,L]=re[(Fe+1)%re.length],Z=Math.hypot(Te-pe,L-fe)||1,ft=(Te-pe)/Z*_e,Q=(L-fe)/Z*_e,nt=ut.p.length/3;[[pe-ft,fe-Q,1],[Te+ft,L+Q,1],[Te+ft,L+Q,-1],[pe-ft,fe-Q,-1]].forEach(([yt,Ut,kt])=>ut.vertex(N(yt-Q*kt,.06,-(Ut+ft*kt)),Zt,0,0,zt)),ut.i.push(nt,nt+1,nt+2,nt,nt+2,nt+3)}),_t=new de(ut.done(),new ai({color:"#ffc23d",transparent:!0,opacity:.9,depthTest:!1,side:Re,fog:!1,toneMapped:!1})),_t.renderOrder=19,_t.frustumCulled=!1,v.add(_t),Bt()}function J(tt,ut){if(!s||!e.pick)return;let zt=qt(tt,ut);if(e.held?.())return e.pick(zt);zt&&(A&&(A.hold=[0,0]),e.pick(zt))}let bt=([tt,ut])=>C(tt,-ut,Jt({x:tt,z:-ut}))?st({x:tt,z:-ut,y:Dt(tt,-ut).a.y||0}):null;function Mt({ring:tt,at:ut,same:zt}){let Zt=zt&&bt(zt),re=Zt?{spot:Zt,yaw:B}:tt?s.stop(tt):(([_e,pe])=>{let fe=[...P].sort((Te,L)=>Math.hypot(Te.x-_e,Te.z+pe)-Math.hypot(L.x-_e,L.z+pe))[0],Fe=fe.links.map(Te=>({q:Te,d:Math.abs(Yt(fe,Te))})).sort((Te,L)=>Te.d-L.d)[0]?.q;return{spot:fe,yaw:Fe?Math.atan2(-(Fe.x-fe.x),-(Fe.z-fe.z)):B}})(ut||zt);return A=null,U=O=0,B=re.yaw,z=lt(),V=1,Ht(re.spot),Y()}let Yt=(tt,ut)=>{let zt=Math.atan2(-(ut.x-tt.x),-(ut.z-tt.z))-B;return Math.atan2(Math.sin(zt),Math.cos(zt))},Ft=new Map,Gt=0,ce=0,Me=null,Ot=[],ue=[0,0],ve=()=>r.fov*Math.PI/180/(i.clientHeight||1),$t=tt=>{i.setPointerCapture?.(tt.pointerId),Ft.set(tt.pointerId,[tt.clientX,tt.clientY]),Ft.size===1?(Gt=0,ce=performance.now(),Ot=[],ue=[tt.clientX,tt.clientY]):Gt=99,U=O=0,Me=null},He=tt=>{let ut=Ft.get(tt.pointerId);if(!ut)return;if(Ft.set(tt.pointerId,[tt.clientX,tt.clientY]),Ft.size===2){let[re,_e]=[...Ft.values()],pe=Math.hypot(re[0]-_e[0],re[1]-_e[1]);Me?V=oe(Me.zoom*pe/Me.l,.85,3):Me={l:pe,zoom:V},Bt();return}let zt=tt.clientX-ut[0],Zt=tt.clientY-ut[1];Gt=Math.max(Gt,Math.hypot(tt.clientX-ue[0],tt.clientY-ue[1])),B+=zt*ve(),z=oe(z+Zt*ve(),-1.35,1.35),Ot.push([performance.now(),zt*ve(),Zt*ve()]),Ot=Ot.filter(re=>performance.now()-re[0]<90),Bt()},an=tt=>{if(Ft.delete(tt.pointerId)&&(Me=null,!(Ft.size||tt.type==="pointercancel"))){if(Gt<14){let ut=i.getBoundingClientRect();performance.now()-ce<700&&J(tt.clientX-ut.left,tt.clientY-ut.top);return}if(Ot.length>1){let ut=Math.max(.02,(performance.now()-Ot[0][0])/1e3);U=oe(Ot.reduce((zt,Zt)=>zt+Zt[1],0)/ut,-6,6),O=oe(Ot.reduce((zt,Zt)=>zt+Zt[2],0)/ut,-4,4),t.still&&(U=O=0),Bt()}}},Si=tt=>{tt.preventDefault(),V=oe(V*Math.exp(-tt.deltaY*.0012),.85,3),Bt()},Ja=tt=>{tt.preventDefault(),e.lost?.()};i.addEventListener("pointerdown",$t),i.addEventListener("pointermove",He),i.addEventListener("pointerup",an),i.addEventListener("pointercancel",an),i.addEventListener("wheel",Si,{passive:!1}),i.addEventListener("webglcontextlost",Ja);let zs=new ResizeObserver(Wt);zs.observe(i);let Rr=s&&(t.visit?.ring?s.stop(t.visit.ring):null),[$a,Ka]=t.start||t.visit?.at||[0,0],bi=tt=>Math.hypot(tt.x-$a,tt.z+Ka),ms=(tt=>tt.sort((ut,zt)=>bi(ut)-bi(zt))[0]);if(R=Rr?Rr.spot:et||s?ms([...P]):ms(P.filter(tt=>tt.within))||ms([...P]),!R)throw Error("\u7ACB\u3066\u308B\u5834\u6240\u304C\u3042\u308A\u307E\u305B\u3093");let ja=[H.a,H.a+Math.PI].map(tt=>[Math.cos(tt),Math.sin(tt)]),Qa=(s?[]:t.houses).map(tt=>[tt.ring.reduce((ut,zt)=>ut+zt[0],0)/tt.ring.length,tt.ring.reduce((ut,zt)=>ut+zt[1],0)/tt.ring.length]),$i=ja.sort((tt,ut)=>{let zt=Zt=>Qa.reduce((re,_e)=>re+(_e[0]*Zt[0]+_e[1]*Zt[1])/Math.hypot(..._e,1),0);return zt(ut)-zt(tt)})[0];if(B=t.yaw??Rr?.yaw??Math.atan2(-$i[0],$i[1])+.12,et&&!t.start){let tt=et($i);R=tt.spot,B=tt.yaw}if(z=t.pitch??(i.clientWidth>i.clientHeight?Math.min(0,lt(t.stage)):lt(t.stage)),Wt(),gt(),!s&&t.start){let tt=bt(t.start);tt&&(R=tt,ht(),Bt())}return e.turn?.(Y()),{where:Y,redraw:Bt,visit:Mt,stick:vt,solid:()=>Jt(R).flatMap(tt=>tt.cells()).map(([tt,ut])=>[tt,-ut]),free:(tt,ut)=>C(tt,-ut,Jt({x:tt,z:-ut})),renew(tt,ut){t.site.plots[tt]=ut,k!==t.stage?(k=t.stage,gt()):(S.renew(tt,ut,R),it()),Bt()},put(tt,ut){R={x:tt,z:-ut,y:0,within:!1},A=null,S.near(R),it(),Bt()},mark:Xt,face({x:tt,y:ut,h:zt=0},Zt=.5){let re=A?.now||R,_e=Math.max(.6,Math.hypot(tt-re.x,ut+re.z)),pe=Math.atan2(-(tt-re.x),ut+re.z)-B,fe=Math.atan2(Math.sin(pe),Math.cos(pe)),Fe=oe(Math.atan2(zt-a,_e)-Math.atan((1-2*Zt)*Math.tan(r.fov*Math.PI/360)),-1.1,.3);return t.still?(B+=fe,z=Fe,U=O=0):(U=fe*5,O=(Fe-z)*5),Bt(),Fe},grab(tt){$t(tt),Gt=99},busy:()=>!!A,roads:s?.roads,box:s?H:null,look(tt,ut,zt=V){B=tt,z=ut,V=zt,U=O=0,Bt()},point(tt,ut,zt=2){let Zt=N(tt,zt,-ut).project(r);return{x:(Zt.x+1)/2*i.clientWidth,y:(1-Zt.y)/2*i.clientHeight,seen:Zt.z<1&&Math.abs(Zt.x)<1&&Math.abs(Zt.y)<1}},turn(tt){t.still?B+=tt:U+=tt*5,Bt()},stand(tt,ut){return R=K?.[tt]?.[ut]||P[tt]||R,A=null,ht(),Bt(),Y()},size:()=>({pace:A?Math.hypot(A.vx,A.vz):0,grid:K?K.map(tt=>tt.map(ut=>ut?ut.within?2:1:0)):P.map(tt=>[tt.x,-tt.z,tt.within?2:1,tt.links.map(ut=>P.indexOf(ut))]),here:P.indexOf(R),info:n.info.render,drawn:[...b],pets:p.map(tt=>tt.size()),memory:n.info.memory,quality:I}),stage(tt){tt!==k&&(k=tt,gt(),Bt())},weather(tt){if((tt||"")!==(t.weather||"")){t.weather=tt,v.traverse(ut=>{ut.material&&[ut.material].flat().forEach(zt=>zt.dispose())});for(let ut of Object.values(l))ut?.isMaterial&&ut.dispose();gt(),Bt()}},update(tt){t.state=tt,k=t.stage,gt(),Bt()},close(){E=!1,clearTimeout(X),clearTimeout(d),clearTimeout(y),clearTimeout(_),cancelAnimationFrame(T),zs.disconnect(),n.dispose(),n.forceContextLoss()}}}return Yp(My);})();
