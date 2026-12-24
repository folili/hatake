/* three.js (c) 2010-2026 three.js authors, MIT License. 元のコードは walk/walk.mjs。node walk/build.cjs で作る。 */
var HatakeWalk=(()=>{var gl=Object.defineProperty;var Tp=Object.getOwnPropertyDescriptor;var Ap=Object.getOwnPropertyNames;var Rp=Object.prototype.hasOwnProperty;var xl=(i,t)=>{for(var e in t)gl(i,e,{get:t[e],enumerable:!0})},Cp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ap(t))!Rp.call(i,s)&&s!==e&&gl(i,s,{get:()=>t[s],enumerable:!(n=Tp(t,s))||n.enumerable});return i};var Ip=i=>Cp(gl({},"__esModule",{value:!0}),i);var FM={};xl(FM,{open:()=>OM});var ef=0,th=1,nf=2;var ws=1,sf=2,or=3,rs=0,Bn=1,Re=2,Es=0,cr=1,eh=2,nh=3,ih=4,rf=5;var Ts=100,af=101,of=102,cf=103,lf=104,hf=200,uf=201,ff=202,df=203,sh=204,rh=205,pf=206,mf=207,gf=208,xf=209,_f=210,Mf=211,yf=212,vf=213,Sf=214,bo=0,wo=1,Eo=2,Ks=3,To=4,Ao=5,Ro=6,Co=7,ua=0,bf=1,wf=2,Ti=0,ah=1,oh=2,ch=3,lh=4,hh=5,uh=6,fa=7;var fh=300,As=301,lr=302,cc=303,lc=304,js=1e3,Si=1001,Io=1002,xn=1003,Ef=1004;var da=1005;var yn=1006,hc=1007;var gi=1008;var Wn=1009,dh=1010,ph=1011,hr=1012,uc=1013,xi=1014,ai=1015,_i=1016,fc=1017,dc=1018,Rs=1020,mh=35902,gh=35899,xh=1021,_h=1022,jn=1023,ki=1026,Gi=1027,pc=1028,mc=1029,as=1030,gc=1031;var xc=1033,pa=33776,ma=33777,ga=33778,xa=33779,_c=35840,Mc=35841,yc=35842,vc=35843,Sc=36196,bc=37492,wc=37496,Ec=37488,Tc=37489,_a=37490,Ac=37491,Rc=37808,Cc=37809,Ic=37810,Pc=37811,Lc=37812,Dc=37813,Nc=37814,Uc=37815,Oc=37816,Fc=37817,Bc=37818,zc=37819,kc=37820,Vc=37821,Gc=36492,Hc=36494,Wc=36495,Xc=36283,qc=36284,Ma=36285,Yc=36286;var Ur=2300,Po=2301,vo=2302,Wl=2303,Xl=2400,ql=2401,Yl=2402;var Tf=3200;var ya=0,Af=1,Hi="",Nn="srgb",Or="srgb-linear",Fr="linear",Xe="srgb";var So=7680;var Mh=7682;var yh=514;var Rf=519,Cf=512,If=513,Pf=514,vh=515,Lf=516,Df=517,Sh=518,bh=519,Nf=35044;var wh="300 es",ni=2e3,Qs=2001;function Pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=Br("canvas");return i.style.display="block",i}var Mu={},tr=null;function Eh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function Of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Of(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=Of(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Lr(...i){let t=i.join(" ");t in Mu||(Mu[t]=!0,pe(...i))}function Ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[bo]:bo,[Eo]:Ro,[To]:To,[Ks]:Ao,[wo]:wo,[Ro]:Eo,[Co]:Co,[Ao]:Ks},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,Lo=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function Dp(i,t){return(i%t+t)%t}function Ml(i,t,e){return(1-e)*i+e*t}function zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(i,t){if(t.constructor===Float32Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Up(i,t){if(t.constructor===Float32Array)return i;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lh=class Lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lh.prototype.isVector2=!0;var ne=Lh,On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||h!==f||c!==d||l!==m){let p=h*f+c*d+l*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,h=h*g+f*o,c=c*g+d*o,l=l*g+m*o,u=u*g+x*o}else{h=h*g+f*o,c=c*g+d*o,l=l*g+m*o,u=u*g+x*o;let _=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=_,c*=_,l*=_,u*=_}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],c=n[s+2],l=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+l*u+h*d-c*f,t[e+1]=h*m+l*f+c*u-o*d,t[e+2]=c*m+l*d+o*f-h*u,t[e+3]=l*m-o*u-h*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(n/2),l=o(s/2),u=o(r/2),f=h(n/2),d=h(s/2),m=h(r/2);switch(a){case"XYZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"YXZ":this._x=f*l*u+c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"ZXY":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u-f*d*m;break;case"ZYX":this._x=f*l*u-c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u+f*d*m;break;case"YZX":this._x=f*l*u+c*d*m,this._y=c*d*u+f*l*m,this._z=c*l*m-f*d*u,this._w=c*l*u-f*d*m;break;case"XZY":this._x=f*l*u-c*d*m,this._y=c*d*u-f*l*m,this._z=c*l*m+f*d*u,this._w=c*l*u+f*d*m;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],l=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-h)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(l-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+l)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(h+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,l=e._w;return this._x=n*l+a*o+s*c-r*h,this._y=s*l+a*h+r*o-n*c,this._z=r*l+a*c+n*h-s*o,this._w=a*l-n*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-e;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);h=Math.sin(h*c)/l,e=Math.sin(e*c)/l,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dh=class Dh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*n),l=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+h*c+a*u-o*l,this.y=n+h*l+o*c-r*u,this.z=s+h*u+r*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;var rt=Dh,yl=new rt,yu=new On,Nh=class Nh{constructor(t,e,n,s,r,a,o,h,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c)}set(t,e,n,s,r,a,o,h,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],l=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],y=s[4],M=s[7],S=s[2],v=s[5],b=s[8];return r[0]=a*x+o*_+h*S,r[3]=a*p+o*y+h*v,r[6]=a*g+o*M+h*b,r[1]=c*x+l*_+u*S,r[4]=c*p+l*y+u*v,r[7]=c*g+l*M+u*b,r[2]=f*x+d*_+m*S,r[5]=f*p+d*y+m*v,r[8]=f*g+d*M+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-n*r*l+n*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],u=l*a-o*c,f=o*h-l*r,d=c*r-a*h,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-l*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(l*e-s*h)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*h-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return Lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(t,e)),this}rotate(t){return Lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return Lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;var Se=Nh,vl=new Se,vu=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:vu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:vu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Fe=Op();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Br("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Bp=0,bl=new rt,Vn=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Si,s=Si,r=yn,a=gi,o=jn,h=Wn,c=i.DEFAULT_ANISOTROPY,l=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ur(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=fh;Vn.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],l=h[4],u=h[8],f=h[1],d=h[5],m=h[9],x=h[2],p=h[6],g=h[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,S=(g+1)/2,v=(l+f)/4,b=(u+x)/4,w=(m+p)/4;return y>M&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=b/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(f-l)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var Qe=Uh,No=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends No{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uo=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p)}set(t,e,n,s,r,a,o,h,c,l,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=h,g[2]=c,g[6]=l,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*l,d=a*u,m=o*l,x=o*u;e[0]=h*l,e[4]=-h*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*h,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*h}else if(t.order==="YXZ"){let f=h*l,d=h*u,m=c*l,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*l,d=h*u,m=c*l,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*l,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*l,d=a*u,m=o*l,x=o*u;e[0]=h*l,e[4]=m*c-d,e[8]=f*c+x,e[1]=h*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,d=a*c,m=o*h,x=o*c;e[0]=h*l,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*h,d=a*c,m=o*h,x=o*c;e[0]=h*l,e[4]=-u,e[8]=c*l,e[1]=f*u+x,e[5]=a*l,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,kp)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ji.crossVectors(n,Yn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ji.crossVectors(n,Yn)),Ji.normalize(),Ja.crossVectors(Yn,Ji),s[0]=Ji.x,s[4]=Ja.x,s[8]=Yn.x,s[1]=Ji.y,s[5]=Ja.y,s[9]=Yn.y,s[2]=Ji.z,s[6]=Ja.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],l=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],y=n[7],M=n[11],S=n[15],v=s[0],b=s[4],w=s[8],E=s[12],T=s[1],I=s[5],L=s[9],R=s[13],A=s[2],V=s[6],z=s[10],k=s[14],N=s[3],U=s[7],G=s[11],D=s[15];return r[0]=a*v+o*T+h*A+c*N,r[4]=a*b+o*I+h*V+c*U,r[8]=a*w+o*L+h*z+c*G,r[12]=a*E+o*R+h*k+c*D,r[1]=l*v+u*T+f*A+d*N,r[5]=l*b+u*I+f*V+d*U,r[9]=l*w+u*L+f*z+d*G,r[13]=l*E+u*R+f*k+d*D,r[2]=m*v+x*T+p*A+g*N,r[6]=m*b+x*I+p*V+g*U,r[10]=m*w+x*L+p*z+g*G,r[14]=m*E+x*R+p*k+g*D,r[3]=_*v+y*T+M*A+S*N,r[7]=_*b+y*I+M*V+S*U,r[11]=_*w+y*L+M*z+S*G,r[15]=_*E+y*R+M*k+S*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],l=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=h*d-c*f,y=o*d-c*u,M=o*f-h*u,S=a*d-c*l,v=a*f-h*l,b=a*u-o*l;return e*(x*_-p*y+g*M)-n*(m*_-p*S+g*v)+s*(m*y-x*S+g*b)-r*(m*M-x*v+p*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],h=t[2],c=t[6],l=t[10];return e*(a*l-o*c)-n*(r*l-o*h)+s*(r*c-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],l=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,y=e*h-s*a,M=e*c-r*a,S=n*h-s*o,v=n*c-r*o,b=s*c-r*h,w=l*x-u*m,E=l*p-f*m,T=l*g-d*m,I=u*p-f*x,L=u*g-d*x,R=f*g-d*p,A=_*R-y*L+M*I+S*T-v*E+b*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/A;return t[0]=(o*R-h*L+c*I)*V,t[1]=(s*L-n*R-r*I)*V,t[2]=(x*b-p*v+g*S)*V,t[3]=(f*v-u*b-d*S)*V,t[4]=(h*T-a*R-c*E)*V,t[5]=(e*R-s*T+r*E)*V,t[6]=(p*M-m*b-g*y)*V,t[7]=(l*b-f*M+d*y)*V,t[8]=(a*L-o*T+c*w)*V,t[9]=(n*T-e*L-r*w)*V,t[10]=(m*v-x*M+g*_)*V,t[11]=(u*M-l*v-d*_)*V,t[12]=(o*E-a*I-h*w)*V,t[13]=(e*I-n*E+s*w)*V,t[14]=(x*y-m*S-p*_)*V,t[15]=(l*S-u*y+f*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,c=r*a,l=r*o;return this.set(c*a+n,c*o-s*h,c*h+s*o,0,c*o+s*h,l*o+n,l*h-s*a,0,c*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,l=a+a,u=o+o,f=r*c,d=r*l,m=r*u,x=a*l,p=a*u,g=o*u,_=h*c,y=h*l,M=h*u,S=n.x,v=n.y,b=n.z;return s[0]=(1-(x+g))*S,s[1]=(d+M)*S,s[2]=(m-y)*S,s[3]=0,s[4]=(d-M)*v,s[5]=(1-(f+g))*v,s[6]=(p+_)*v,s[7]=0,s[8]=(m+y)*b,s[9]=(p-_)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),h=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,l=1/o,u=1/h;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=l,hi.elements[5]*=l,hi.elements[6]*=l,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=h,this}makePerspective(t,e,n,s,r,a,o=ni,h=!1){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(h)m=r/(a-r),x=a*r/(a-r);else if(o===ni)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ni,h=!1){let c=this.elements,l=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(h)m=1/(a-r),x=a/(a-r);else if(o===ni)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oc.prototype.isMatrix4=!0;var Le=oc,Os=new rt,hi=new Le,zp=new rt(0,0,0),kp=new rt(1,1,1),Ji=new rt,Ja=new rt,Yn=new rt,bu=new Le,wu=new On,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,Eu=new rt,Fs=new On,Ni=new Le,$a=new rt,wr=new rt,Gp=new rt,Hp=new On,Tu=new rt(1,0,0),Au=new rt(0,1,0),Ru=new rt(0,0,1),Cu={type:"added"},Wp={type:"removed"},Bs={type:"childadded",child:null},wl={type:"childremoved",child:null},vn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Gn,n=new On,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Se}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(wr,$a,this.up):Ni.lookAt($a,wr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let u=h[c];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),l=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let h=[];for(let c in o){let l=o[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new rt(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function El(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Dp(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=El(a,r,t+1/3),this.g=El(a,r,t),this.b=El(a,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Fe.workingToColorSpace(Rn.copy(this),t),Math.round(Oe(Rn.r*255,0,255))*65536+Math.round(Oe(Rn.g*255,0,255))*256+Math.round(Oe(Rn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,c,l=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Nn){Fe.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Ka);let n=Ml($i.h,Ka.h,e),s=Ml($i.s,Ka.s,e),r=Ml($i.l,Ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new mt;mt.NAMES=kf;var Vr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new rt,Ui=new rt,Tl=new rt,Oi=new rt,zs=new rt,ks=new rt,Iu=new rt,Al=new rt,Rl=new rt,Cl=new rt,Il=new Qe,Pl=new Qe,Ll=new Qe,ts=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Ui.subVectors(n,e),Tl.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Ui),h=ui.dot(Tl),c=Ui.dot(Ui),l=Ui.dot(Tl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*h-o*l)*f,m=(a*l-o*h)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,Oi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Oi.x),h.addScaledVector(a,Oi.y),h.addScaledVector(o,Oi.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Il.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Ll.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Ui.subVectors(t,e),ui.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ui.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),Al.subVectors(t,n);let h=zs.dot(Al),c=ks.dot(Al);if(h<=0&&c<=0)return e.copy(n);Rl.subVectors(t,s);let l=zs.dot(Rl),u=ks.dot(Rl);if(l>=0&&u<=l)return e.copy(s);let f=h*u-l*c;if(f<=0&&h>=0&&l<=0&&h-l>0)return a=h/(h-l),e.copy(n).addScaledVector(zs,a);Cl.subVectors(t,r);let d=zs.dot(Cl),m=ks.dot(Cl);if(m>=0&&d<=m)return e.copy(r);let x=d*c-h*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ks,o);let p=l*m-d*u;if(p<=0&&u-l>=0&&d-m>=0)return Iu.subVectors(r,s),o=(u-l)/(u-l+(d-m)),e.copy(s).addScaledVector(Iu,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Qa.subVectors(this.max,Er),Vs.subVectors(t.a,Er),Gs.subVectors(t.b,Er),Hs.subVectors(t.c,Er),Ki.subVectors(Gs,Vs),ji.subVectors(Hs,Gs),ps.subVectors(Vs,Hs);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-ps.y,ps.x,0];return!Dl(e,Vs,Gs,Hs,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,Vs,Gs,Hs,Qa))?!1:(to.crossVectors(Ki,ji),e=[to.x,to.y,to.z],Dl(e,Vs,Gs,Hs,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],fi=new rt,ja=new wi,Vs=new rt,Gs=new rt,Hs=new rt,Ki=new rt,ji=new rt,ps=new rt,Er=new rt,Qa=new rt,to=new rt,ms=new rt;function Dl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),h=t.dot(ms),c=e.dot(ms),l=n.dot(ms);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>o)return!1}return!0}var cn=new rt,eo=new ne,qp=0,Ye=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nf,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Up(t,this.array)}};var Hr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ln=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=new wi,Tr=new rt,Nl=new rt,pi=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Nl)),this.expandByPoint(Tr.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zp=0,ei=new Le,Ul=new vn,Ws=new rt,Zn=new wi,Ar=new wi,mn=new rt,tn=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?Wr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ln(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(Zn.min,Ar.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,Ar.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(Ar.min),Zn.expandByPoint(Ar.max))}Zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)mn.fromBufferAttribute(o,c),h&&(Ws.fromBufferAttribute(t,c),mn.add(Ws)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new rt,h[E]=new rt;let l=new rt,u=new rt,f=new rt,d=new ne,m=new ne,x=new ne,p=new rt,g=new rt;function _(E,T,I){c[E]=c[T]=c[I]=1,l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),u.sub(l),f.sub(l),m.sub(d),x.sub(d);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(L),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(L),o[E].add(p),o[T].add(p),o[I].add(p),h[E].add(g),h[T].add(g),h[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,T=y.length;E<T;++E){let I=y[E],L=I.start,R=I.count;for(let A=L,V=L+R;A<V;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new rt,S=new rt,v=new rt,b=new rt;function w(E){v.fromBufferAttribute(s,E),b.copy(v);let T=o[E];M.copy(T),M.sub(v.multiplyScalar(v.dot(T))).normalize(),S.crossVectors(b,T);let L=S.dot(h[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,T=n.count;E<T;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new rt,r=new rt,a=new rt,o=new rt,h=new rt,c=new rt,l=new rt,u=new rt;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),h.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(l),h.add(l),c.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,h){let c=o.array,l=o.itemSize,u=o.normalized,f=new c.constructor(h.length*l),d=0,m=0;for(let x=0,p=h.length;x<p;x++){o.isInterleavedBufferAttribute?d=h[x]*o.data.stride+o.offset:d=h[x]*l;for(let g=0;g<l;g++)f[m++]=c[d++]}return new Ye(f,l,u)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let l=0,u=c.length;l<u;l++){let f=c[l],d=t(f,n);h.push(d)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];l.push(d.toJSON(t.data))}l.length>0&&(s[h]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],u=r[c];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ol=new rt,Jp=new rt,$p=new Se,di=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ol.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kp=0,ii=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=cr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new rt,Fl=new rt,no=new rt,io=new rt,Xr=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fl.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),h=-io.dot(no),c=io.lengthSq(),l=Math.abs(1-a*a),u,f,d,m;if(l>0)if(u=a*h-o,f=a*o-h,m=r*l,u>=0)if(f>=-m)if(f<=m){let x=1/l;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*h)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fl).addScaledVector(no,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),l>=0?(r=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,h=o.x,c=o.y,l=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(h),S=Math.abs(c),v=Math.abs(l),b,w,E,T,I,L,R,A,V,z,k,N;if(M>=S&&M>=v?(E=h,L=u,V=m,N=g,h>=0?(b=c,w=l,T=f,I=d,R=x,A=p,z=_,k=y):(b=l,w=c,T=d,I=f,R=p,A=x,z=y,k=_)):S>=v?(E=c,L=f,V=x,N=_,c>=0?(b=l,w=h,T=d,I=u,R=p,A=m,z=y,k=g):(b=h,w=l,T=u,I=d,R=m,A=p,z=g,k=y)):(E=l,L=d,V=p,N=y,l>=0?(b=h,w=c,T=u,I=f,R=m,A=x,z=g,k=_):(b=c,w=h,T=f,I=u,R=x,A=m,z=_,k=g)),E===0)return null;let U=b/E,G=w/E,D=1/E,B=T-U*L,q=I-G*L,W=R-U*V,H=A-G*V,Q=z-U*N,ot=k-G*N,Z=Q*H-ot*W,K=B*ot-q*Q,st=W*q-H*B;if(s){if(Z<0||K<0||st<0)return null}else if((Z<0||K<0||st<0)&&(Z>0||K>0||st>0))return null;let nt=Z+K+st;if(nt===0)return null;let ft=D*(Z*L+K*V+st*N);return(nt>0?ft<0:ft>0)?null:this.at(ft/nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pu=new Le,gs=new Xr,so=new pi,Lu=new rt,ro=new rt,ao=new rt,oo=new rt,Bl=new rt,co=new rt,Du=new rt,lo=new rt,me=class extends vn{constructor(t=new tn,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let l=o[h],u=r[h];l!==0&&(Bl.fromBufferAttribute(u,t),a?co.addScaledVector(Bl,l):co.addScaledVector(Bl.sub(e),l))}e.add(co)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(so.containsPoint(gs.origin)===!1&&(gs.intersectSphere(so,Lu)===null||gs.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let v=o.getX(M),b=o.getX(M+1),w=o.getX(M+2);s=ho(this,g,t,n,c,l,u,v,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=ho(this,a,t,n,c,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(h.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let v=M,b=M+1,w=M+2;s=ho(this,g,t,n,c,l,u,v,b,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(h.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,y=p+1,M=p+2;s=ho(this,a,t,n,c,l,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function jp(i,t,e,n,s,r,a,o){let h;if(t.side===Bn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===rs,o),h===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,h,c){i.getVertexPosition(o,ro),i.getVertexPosition(h,ao),i.getVertexPosition(c,oo);let l=jp(i,t,e,n,ro,ao,oo,Du);if(l){let u=new rt;ts.getBarycoord(Du,ro,ao,oo,u),s&&(l.uv=ts.getInterpolatedAttribute(s,o,h,c,u,new ne)),r&&(l.uv1=ts.getInterpolatedAttribute(r,o,h,c,u,new ne)),a&&(l.normal=ts.getInterpolatedAttribute(a,o,h,c,u,new rt),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:h,c,normal:new rt,materialIndex:0};ts.getNormal(ro,ao,oo,f.normal),l.face=f,l.barycoord=u}return l}var _s=class extends Vn{constructor(t=null,e=1,n=1,s,r,a,o,h,c=xn,l=xn,u,f){super(null,a,o,h,c,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new Le,Nu=new Le,uo=[],Uu=new wi,Qp=new Le,Rr=new me,Cr=new pi,ys=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Uu.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Cr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),Nu.multiplyMatrices(n,Xs),Rr.matrixWorld=Nu,Rr.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let h=uo[a];h.instanceId=r,h.object=this,e.push(h)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,pc,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=o,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new pi,t0=new ne(.5,.5),fo=new rt,Ei=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],c=r[3],l=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],y=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,d-l,g-m,S-_).normalize(),s[1].setComponents(c+a,d+l,g+m,S+_).normalize(),s[2].setComponents(c+o,d+u,g+x,S+y).normalize(),s[3].setComponents(c-o,d-u,g-x,S-y).normalize(),n)s[4].setComponents(h,f,p,M).normalize(),s[5].setComponents(c-h,d-f,g-p,S-M).normalize();else if(s[4].setComponents(c-h,d-f,g-p,S-M).normalize(),e===ni)s[5].setComponents(c+h,d+f,g+p,S+M).normalize();else if(e===Qs)s[5].setComponents(h,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=t0.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new Le,Oo=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ri=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fo=new rt,Bo=new rt,Fu=new Le,Ir=new Xr,po=new pi,zl=new rt,Bu=new rt,zo=class extends vn{constructor(t=new tn,e=new ri){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fo.fromBufferAttribute(e,s-1),Bo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fo.distanceTo(Bo);t.setAttribute("lineDistance",new ln(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;Fu.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=l.getX(x),_=l.getX(x+1),y=mo(this,t,Ir,h,g,_,x);y&&e.push(y)}if(this.isLineLoop){let x=l.getX(m-1),p=l.getX(d),g=mo(this,t,Ir,h,x,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){let g=mo(this,t,Ir,h,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=mo(this,t,Ir,h,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Fo,Bo,zl,Bu)>n)return;zl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zl);if(!(c<t.near||c>t.far))return{distance:c,point:Bu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var zu=new rt,ku=new rt,mi=class extends zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zu.fromBufferAttribute(e,s),ku.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zu.distanceTo(ku);t.setAttribute("lineDistance",new ln(n,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends Vn{constructor(t=[],e=As,n,s,r,a,o,h,c,l){super(t,e,n,s,r,a,o,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vi=class extends Vn{constructor(t,e,n=xi,s,r,a,o=xn,h=xn,c,l=ki,u=1){if(l!==ki&&l!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,h,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends Vi{constructor(t,e=xi,n=As,s,r,a=xn,o=xn,h,c=ki){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,n,s,r,a,o,h,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ir=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],l=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(l,3)),this.setAttribute("uv",new ln(u,2));function m(x,p,g,_,y,M,S,v,b,w,E){let T=M/b,I=S/w,L=M/2,R=S/2,A=v/2,V=b+1,z=w+1,k=0,N=0,U=new rt;for(let G=0;G<z;G++){let D=G*I-R;for(let B=0;B<V;B++){let q=B*T-L;U[x]=q*_,U[p]=D*y,U[g]=A,c.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[g]=v>0?1:-1,l.push(U.x,U.y,U.z),u.push(B/b),u.push(1-G/w),k+=1}}for(let G=0;G<w;G++)for(let D=0;D<b;D++){let B=f+D+V*G,q=f+D+V*(G+1),W=f+(D+1)+V*(G+1),H=f+(D+1)+V*G;h.push(B,q,H),h.push(q,W,H),N+=6}o.addGroup(d,N,E),d+=N,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,h=r-1,c;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let l=n[s],f=n[s+1]-l,d=(a-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=e||(a.isVector2?new ne:new rt);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new rt,s=[],r=[],a=[],o=new rt,h=new Le;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new rt)}r[0]=new rt,a[0]=new rt;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new ne){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=h-this.aX,d=c-this.aY;h=f*l-d*u+this.aX,c=f*u+d*l+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let i=0,t=0,e=0,n=0;function s(r,a,o,h){i=r,t=o,e=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,c){s(a,o,c*(o-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,c,l,u){let f=(a-r)/c-(o-r)/(c+l)+(o-a)/l,d=(o-a)/l-(h-a)/(l+u)+(h-o)/u;f*=l,d*=l,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Vu=new rt,Gu=new rt,kl=new Ah,Vl=new Ah,Gl=new Ah,Vo=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new rt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let c,l;this.closed||o>0?c=s[(o-1)%r]:(Gu.subVectors(s[0],s[1]).add(s[0]),c=Gu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(l),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),kl.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,m,x,p),Vl.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,m,x,p),Gl.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,m,x,p)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),Vl.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),Gl.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return n.set(kl.calc(h),Vl.calc(h),Gl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,h=i*o;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*o+r*i+e}function e0(i,t){let e=1-i;return e*e*t}function n0(i,t){return 2*(1-i)*i*t}function i0(i,t){return i*i*t}function Dr(i,t,e,n){return e0(i,t)+n0(i,e)+i0(i,n)}function s0(i,t){let e=1-i;return e*e*e*t}function r0(i,t){let e=1-i;return 3*e*e*i*t}function a0(i,t){return 3*(1-i)*i*i*t}function o0(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return s0(i,t)+r0(i,e)+a0(i,n)+o0(i,s)}var Jr=class extends $n{constructor(t=new ne,e=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends $n{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends $n{constructor(t=new ne,e=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ne){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ne){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends $n{constructor(t=new rt,e=new rt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends $n{constructor(t=new ne,e=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ne){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends $n{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ne){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],c=s[a],l=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Hu(o,h.x,c.x,l.x,u.x),Hu(o,h.y,c.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ne().fromArray(s))}return this}},Wu=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:Vo,CubicBezierCurve:Jr,CubicBezierCurve3:Go,EllipseCurve:sr,LineCurve:$r,LineCurve3:Ho,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Wo,SplineCurve:jr}),Xo=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),c=h===0?0:1-a/h;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let c=0;c<h.length;c++){let l=h[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qr=class extends Xo{constructor(t){super(),this.type="Path",this.currentPoint=new ne,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new ne(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new ne(t,e),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Jr(this.currentPoint.clone(),new ne(t,e),new ne(n,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,h){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,s,r,a,o,h),this}absellipse(t,e,n,s,r,a,o,h){let c=new sr(t,e,n,s,r,a,o,h);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},es=class extends Qr{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qr().fromJSON(s))}return this}};function c0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,c;if(n&&(r=d0(i,t,r,e)),i.length>80*e){o=i[0],h=i[1];let l=o,u=h;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<h&&(h=m),d>l&&(l=d),m>u&&(u=m)}c=Math.max(l-o,u-h),c=c!==0?32767/c:0}return ta(r,a,e,o,h,c,0),a}function Vf(i,t,e,n,s){let r;if(s===w0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Xu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Xu(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(na(r),r=r.next),r}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||nn(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&_0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let h=i.prev,c=i.next;if(r?h0(i,n,s,r):l0(i)){t.push(h.i,i.i,c.i),na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=u0(vs(i),t),ta(i,t,e,n,s,r,2)):a===2&&f0(i,t,e,n,s,r):ta(vs(i),t,e,n,s,r,1);break}}}function l0(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,h=e.y,c=n.y,l=Math.min(s,r,a),u=Math.min(o,h,c),f=Math.max(s,r,a),d=Math.max(o,h,c),m=n.next;for(;m!==t;){if(m.x>=l&&m.x<=f&&m.y>=u&&m.y<=d&&Pr(s,o,r,h,a,c,m.x,m.y)&&nn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,h=r.x,c=a.x,l=s.y,u=r.y,f=a.y,d=Math.min(o,h,c),m=Math.min(l,u,f),x=Math.max(o,h,c),p=Math.max(l,u,f),g=Zl(d,m,t,e,n),_=Zl(x,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Pr(o,l,h,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Pr(o,l,h,u,c,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Pr(o,l,h,u,c,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Pr(o,l,h,u,c,f,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function u0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Hf(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return vs(e)}function f0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&v0(a,o)){let h=Wf(a,o);a=vs(a,a.next),h=vs(h,h.next),ta(a,t,e,n,s,r,0),ta(h,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function d0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,h=r<a-1?t[r+1]*n:i.length,c=Vf(i,o,h,n,!1);c===c.next&&(c.steiner=!0),s.push(y0(c))}s.sort(p0);for(let r=0;r<s.length;r++)e=m0(s[r],e);return e}function p0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function m0(i,t){let e=g0(i,t);if(!e)return t;let n=Wf(e,i);return vs(n,n.next),vs(e,e.next)}function g0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,h=a.x,c=a.y,l=1/0;e=a;do{if(n>=e.x&&e.x>=h&&n!==e.x&&Gf(s<c?n:r,s,h,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<l||u===l&&(e.x>a.x||e.x===a.x&&x0(a,e)))&&(a=e,l=u)}e=e.next}while(e!==o);return a}function x0(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function _0(i,t,e,n){let s=i;do s.z===0&&(s.z=Zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let h=e;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function y0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Gf(i,t,e,n,s,r,a,o)}function v0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!S0(i,t)&&(ea(i,t)&&ea(t,i)&&b0(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||rr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Hf(i,t,e,n){let s=xo(nn(i,t,e)),r=xo(nn(i,t,n)),a=xo(nn(e,n,i)),o=xo(nn(e,n,t));return!!(s!==r&&a!==o||s===0&&go(i,e,t)||r===0&&go(i,n,t)||a===0&&go(e,i,n)||o===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xo(i){return i>0?1:i<0?-1:0}function S0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function b0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wf(i,t){let e=Jl(i.i,i.x,i.y),n=Jl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xu(i,t,e,n){let s=Jl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $l=class{static triangulate(t,e,n=2){return c0(t,e,n)}},$s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];qu(t),Yu(n,t);let a=t.length;e.forEach(qu);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,Yu(n,e[h]);let o=$l.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function qu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ia=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),c=o+1,l=h+1,u=t/o,f=e/h,d=[],m=[],x=[],p=[];for(let g=0;g<l;g++){let _=g*f-a;for(let y=0;y<c;y++){let M=y*u-r;m.push(M,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-g/h)}}for(let g=0;g<h;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),v=_+1+c*g;d.push(y,M,v),d.push(M,S,v)}this.setIndex(d),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ss=class i extends tn{constructor(t=new es([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,h=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(o,h,l),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new ln(s,3)),this.setAttribute("normal",new ln(r,3)),this.setAttribute("uv",new ln(a,2));function c(l){let u=s.length/3,f=l.extractPoints(e),d=f.shape,m=f.holes;$s.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];$s.isClockWise(_)===!0&&(m[p]=_.reverse())}let x=$s.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){let _=x[p],y=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(y,M,S),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return E0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function E0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var bs=class i extends tn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,l=[],u=new rt,f=new rt,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=a+y*o,S=t*Math.cos(M),v=Math.sqrt(t*t-S*S),b=0;g===0&&a===0?b=.5/e:g===n&&h===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let E=w/e,T=s+E*r;u.x=-v*Math.cos(T),u.y=S,u.z=v*Math.sin(T),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(E+b,1-y),_.push(c++)}l.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=l[g][_+1],M=l[g][_],S=l[g+1][_],v=l[g+1][_+1];(g!==0||a>0)&&d.push(y,M,v),(g!==n-1||h<Math.PI)&&d.push(M,S,v)}this.setIndex(d),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zu(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function T0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Xf={clone:Cs,merge:Cn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fn=class extends ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ie=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yo=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-n;break;case Yl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,h=2*n-e;break;case Yl:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let S=0;S!==o;++S)r[S]=g*a[l+S]+_*a[c+S]+y*a[h+S]+M*a[u+S];return r}},$o=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[h+f]*l;return r}},Ko=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},jo=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[h+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[h+m],g=d*f+m*2,_=u[g],y=u[g+1],M=t*f+m*2,S=l[M],v=l[M+1],b=I0(n,e,_,S,s);r[m]=qf(b,x,y,v,p)}return r}};function qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function C0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function I0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=qf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let h=C0(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_o(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break;case Wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_o(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_o(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){ye("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){ye("KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Lp(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(s)h=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,c=0;c!==n;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function $u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Po;var is=class extends Kn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ur;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="color";var tc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),c=t*o;for(let l=c+o;c!==l;c+=4)On.slerpFlat(r,0,a,c-o,a,c,h);return r}},sa=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Kn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ur;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hl=new Le,Ku=new rt,ju=new rt,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mo=new rt,yo=new On,vi=new rt,oa=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mo,yo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,yo,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Mo,yo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,yo,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new rt,Qu=new ne,tf=new ne,Un=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,tf),e.subVectors(tf,Qu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_l*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ca=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kl=class extends rc{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ha=class extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ys=-90,Zs=1,ar=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Un(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let a=new Un(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let o=new Un(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let h=new Un(Ys,Zs,t,e);h.layers=this.layers,this.add(h);let c=new Un(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ac=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",P0=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",L0="[^"+Ch.replace("\\.","")+"]",D0=/((?:WC+[\/:])*)/.source.replace("WC",Ih),N0=/(WCOD+)?/.source.replace("WCOD",L0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),F0=new RegExp("^"+D0+N0+U0+O0+"$"),B0=["material","materials","bones","map"],jl=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(t){let e=F0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=jl;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zM=new Float32Array(1);var Oh=class Oh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Oh.prototype.isMatrix2=!0;var Ql=Oh;function Ph(i,t,e,n){let s=z0(n);switch(e){case xh:return i*t;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case vc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case bc:case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case _a:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z0(i){switch(i){case Wn:case dh:return{byteLength:1,components:1};case hr:case ph:case _i:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case xi:case uc:case ai:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function md(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function V0(i){let t=new WeakMap;function e(o,h){let c=o.array,l=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let l=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,l);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:s,remove:r,update:a}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,km=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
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
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform float backgroundBlurriness;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,Z1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:G0,alphahash_pars_fragment:H0,alphamap_fragment:W0,alphamap_pars_fragment:X0,alphatest_fragment:q0,alphatest_pars_fragment:Y0,aomap_fragment:Z0,aomap_pars_fragment:J0,batching_pars_vertex:$0,batching_vertex:K0,begin_vertex:j0,beginnormal_vertex:Q0,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:om,color_pars_fragment:cm,color_pars_vertex:lm,color_vertex:hm,common:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:_m,envmap_fragment:Mm,envmap_common_pars_fragment:ym,envmap_pars_fragment:vm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:wm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Om,lights_phong_pars_fragment:Fm,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Vm,lights_fragment_end:Gm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:$m,map_particle_pars_fragment:Km,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t1,morphcolor_vertex:e1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:s1,normal_fragment_begin:r1,normal_fragment_maps:a1,normal_pars_fragment:o1,normal_pars_vertex:c1,normal_vertex:l1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:x1,project_vertex:_1,dithering_fragment:M1,dithering_pars_fragment:y1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:w1,shadowmap_vertex:E1,shadowmask_pars_fragment:T1,skinbase_vertex:A1,skinning_pars_vertex:R1,skinning_vertex:C1,skinnormal_vertex:I1,specularmap_fragment:P1,specularmap_pars_fragment:L1,tonemapping_fragment:D1,tonemapping_pars_fragment:N1,transmission_fragment:U1,transmission_pars_fragment:O1,uv_pars_fragment:F1,uv_pars_vertex:B1,uv_vertex:z1,worldpos_vertex:k1,background_vert:V1,background_frag:G1,backgroundCube_vert:H1,backgroundCube_frag:W1,cube_vert:X1,cube_frag:q1,depth_vert:Y1,depth_frag:Z1,distance_vert:J1,distance_frag:$1,equirect_vert:K1,equirect_frag:j1,linedashed_vert:Q1,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:ag,meshnormal_vert:og,meshnormal_frag:cg,meshphong_vert:lg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:_g,sprite_vert:Mg,sprite_frag:yg},jt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ri={basic:{uniforms:Cn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Cn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Cn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Cn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Cn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new mt(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Cn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Cn([jt.points,jt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Cn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Cn([jt.common,jt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Cn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Cn([jt.sprite,jt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Cn([jt.common,jt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Cn([jt.lights,jt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Ri.physical={uniforms:Cn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Zc={r:0,b:0,g:0},vg=new Le,gd=new Se;gd.set(-1,0,0,0,1,0,0,0,1);function Sg(i,t,e,n,s,r){let a=new mt(0),o=s===!0?0:1,h,c,l=null,u=0,f=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let M=_.backgroundBlurriness>0;y=t.get(y,M)}return y}function m(_){let y=!1,M=d(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){let M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new me(new ir(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Cs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,v,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Xe,(l!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new me(new ia(2,2),new Hn({name:"BackgroundMaterial",uniforms:Cs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Fe.getTransfer(M.colorSpace)!==Xe,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||u!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,l=M,u=M.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function p(_,y){_.getRGB(Zc,Rh(i)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:x,dispose:g}}function bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,L,R,A,V){let z=!1,k=u(I,A,R,L);r!==k&&(r=k,c(r.object)),z=d(I,A,R,V),z&&m(I,A,R,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(I,L,R,A),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function h(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function l(I){return i.deleteVertexArray(I)}function u(I,L,R,A){let V=A.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let k=I.isInstancedMesh===!0?I.id:0,N=z[k];N===void 0&&(N={},z[k]=N);let U=N[R.id];U===void 0&&(U={},N[R.id]=U);let G=U[V];return G===void 0&&(G=f(h()),U[V]=G),G}function f(I){let L=[],R=[],A=[];for(let V=0;V<e;V++)L[V]=0,R[V]=0,A[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:A,object:I,attributes:{},index:null}}function d(I,L,R,A){let V=r.attributes,z=L.attributes,k=0,N=R.getAttributes();for(let U in N)if(N[U].location>=0){let D=V[U],B=z[U];if(B===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),D===void 0||D.attribute!==B||B&&D.data!==B.data)return!0;k++}return r.attributesNum!==k||r.index!==A}function m(I,L,R,A){let V={},z=L.attributes,k=0,N=R.getAttributes();for(let U in N)if(N[U].location>=0){let D=z[U];D===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(D=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(D=I.instanceColor));let B={};B.attribute=D,D&&D.data&&(B.data=D.data),V[U]=B,k++}r.attributes=V,r.attributesNum=k,r.index=A}function x(){let I=r.newAttributes;for(let L=0,R=I.length;L<R;L++)I[L]=0}function p(I){g(I,0)}function g(I,L){let R=r.newAttributes,A=r.enabledAttributes,V=r.attributeDivisors;R[I]=1,A[I]===0&&(i.enableVertexAttribArray(I),A[I]=1),V[I]!==L&&(i.vertexAttribDivisor(I,L),V[I]=L)}function _(){let I=r.newAttributes,L=r.enabledAttributes;for(let R=0,A=L.length;R<A;R++)L[R]!==I[R]&&(i.disableVertexAttribArray(R),L[R]=0)}function y(I,L,R,A,V,z,k){k===!0?i.vertexAttribIPointer(I,L,R,V,z):i.vertexAttribPointer(I,L,R,A,V,z)}function M(I,L,R,A){x();let V=A.attributes,z=R.getAttributes(),k=L.defaultAttributeValues;for(let N in z){let U=z[N];if(U.location>=0){let G=V[N];if(G===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(G=I.instanceColor)),G!==void 0){let D=G.normalized,B=G.itemSize,q=t.get(G);if(q===void 0)continue;let W=q.buffer,H=q.type,Q=q.bytesPerElement,ot=H===i.INT||H===i.UNSIGNED_INT||G.gpuType===uc;if(G.isInterleavedBufferAttribute){let Z=G.data,K=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,st=G.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let nt=0;nt<U.locationSize;nt++)g(U.location+nt,Z.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<U.locationSize;nt++)p(U.location+nt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let nt=0;nt<U.locationSize;nt++)y(U.location+nt,B/U.locationSize,H,D,K*Q,(st+B/U.locationSize*nt)*Q,ot)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<U.locationSize;Z++)g(U.location+Z,G.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<U.locationSize;Z++)p(U.location+Z);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Z=0;Z<U.locationSize;Z++)y(U.location+Z,B/U.locationSize,H,D,B*Q,B/U.locationSize*Z*Q,ot)}}else if(k!==void 0){let D=k[N];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(U.location,D);break;case 3:i.vertexAttrib3fv(U.location,D);break;case 4:i.vertexAttrib4fv(U.location,D);break;default:i.vertexAttrib1fv(U.location,D)}}}}_()}function S(){E();for(let I in n){let L=n[I];for(let R in L){let A=L[R];for(let V in A){let z=A[V];for(let k in z)l(z[k].object),delete z[k];delete A[V]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let R in L){let A=L[R];for(let V in A){let z=A[V];for(let k in z)l(z[k].object),delete z[k];delete A[V]}}delete n[I.id]}function b(I){for(let L in n){let R=n[L];for(let A in R){let V=R[A];if(V[I.id]===void 0)continue;let z=V[I.id];for(let k in z)l(z[k].object),delete z[k];delete V[I.id]}}}function w(I){for(let L in n){let R=n[L],A=I.isInstancedMesh===!0?I.id:0,V=R[A];if(V!==void 0){for(let z in V){let k=V[z];for(let N in k)l(k[N].object),delete k[N];delete V[z]}delete R[A],Object.keys(R).length===0&&delete n[L]}}}function E(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function wg(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,l){l!==0&&(i.drawArraysInstanced(n,h,c,l),e.update(c,n,l))}function o(h,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,l);let f=0;for(let d=0;d<l;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==jn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Wn&&b!==ai&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=h(c);l!==c&&(pe("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:v}}function Tg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new di,o=new Se,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?l(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;h.value=M,M=l(m,f,y,d);for(let S=0;S!==y;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=h.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}h.value=p,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var ba=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ir(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Es});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=yn),new ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zf=256,Ag=3,Rg=20,xd=256,_d=16,Cg=3,Ig=new rt,Pg=new mt,$c=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ar(1,10,null),this._boxMesh=new me(new ir(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ig}=r,h=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=h.autoClear,f=h.autoClearColor,d=h.autoClearDepth,m=h.autoClearStencil,x=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,x===null&&(t.background=h.getClearColor(Pg));let p=new ar(n,s,l);return p.position.copy(o),p.update(h,t),h.autoClear=u,h.autoClearColor=f,h.autoClearDepth=d,h.autoClearStencil=m,t.background=x,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zf,zf(t))}_fromTexture(t,e){t.mapping===As||t.mapping===lr?this._setSize(t.image.length===0?Zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jf(t,!1,!1),n=Math.log2(t)-Ag;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Dg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_d);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Cg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let h=o>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ng());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Jf(i,t,e){return new ba(i,{minFilter:gi,generateMipmaps:t,type:_i,colorSpace:Or,depthBuffer:e})}function wa(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Bn,blending:Es,depthTest:!1,depthWrite:!1})}function Lg(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function Dg(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function Ng(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function $f(){return wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(){return wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ug(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===cc||d===lc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new ba(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===cc||d===lc,x=d===As||d===lr;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new $c(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&h(_)?(n===null&&(n=new $c(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",l),p.texture):null}}}return f}function o(f,d){return d===cc?f.mapping=As:d===lc&&(f.mapping=lr),f}function h(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Og(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Lr("WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){h(m.target)}function h(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function l(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Wr:Hr,M=new y(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let b=x.array;g=x.version;for(let w=0,E=0;w<_;w+=3){let T=b[w+0],I=b[w+1],L=b[w+2];S[E++]=T,S[E++]=I,S[E++]=I,S[E++]=L,S[E++]=L,S[E++]=T}}else{g=p.version;for(let b=0,w=0;b<_;b+=3){let E=b+0,T=b+1,I=b+2;S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=I,S[w++]=I,S[w++]=E}}M.version=g;let v=r.get(m);v&&t.remove(v),r.set(m,M)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&h(x)}}return{get:c,update:l,getWireframeAttribute:f,dispose:d}}function Bg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function h(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function l(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=l}function zg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kg(i,t,e){let n=new WeakMap,s=new Qe;function r(a,o,h){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(o);if(f===void 0||f.count!==u){let E=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*S*4*u),b=new zr(v,M,S,u);b.type=ai,b.needsUpdate=!0;let w=y*4;for(let T=0;T<u;T++){let I=p[T],L=g[T],R=_[T],A=M*S*4*T;for(let V=0;V<I.count;V++){let z=V*w;d===!0&&(s.fromBufferAttribute(I,V),v[A+z+0]=s.x,v[A+z+1]=s.y,v[A+z+2]=s.z,v[A+z+3]=0),m===!0&&(s.fromBufferAttribute(L,V),v[A+z+4]=s.x,v[A+z+5]=s.y,v[A+z+6]=s.z,v[A+z+7]=0),x===!0&&(s.fromBufferAttribute(R,V),v[A+z+8]=s.x,v[A+z+9]=s.y,v[A+z+10]=s.z,v[A+z+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new ne(M,S)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Vg(i,t,e,n,s){let r=new WeakMap;function a(c){let l=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",h)===!1&&c.addEventListener("dispose",h),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function h(c){let l=c.target;l.removeEventListener("dispose",h),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var Gg={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fa]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function Hg(i,t,e,n,s,r){let a=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,c=null,l=new tn;l.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ln([0,2,0,0,2,0],2));let u=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(l,u),d=new ca(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,y=[],M=!1;this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),h!==null&&h.setSize(S,v);for(let b=0;b<y.length;b++){let w=y[b];w.setSize&&w.setSize(S,v)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,b=a.height;y.length>0&&o===null&&(o=new Jn(v,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}),h=new Jn(v,b,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(E=>E.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Vi(v,b),r===!0&&(c.format=Gi,c.type=Rs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let E=0;E<y.length;E++){let T=y[E];T.setSize&&T.setSize(v,b),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,v){if(p||S.toneMapping===Ti&&y.length===0)return!1;if(_=v,v!==null){let b=v.width,w=v.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ti,!0},this.hasRenderPass=function(){return M},this.end=function(S,v){S.toneMapping=g,p=!0;let b=a,w=o;for(let E=0;E<y.length;E++){let T=y[E];T.enabled!==!1&&(T.render(S,w,b,v),T.needsSwap!==!1&&(b=w,w=w===o?h:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},Fe.getTransfer(m)===Xe&&(u.defines.SRGB_TRANSFER="");let E=Gg[x];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l.dispose(),u.dispose()}}var Md=new Vn,yd=new Vi(1,1),vd=new Yr(1),Sd=new zr,bd=new Uo,wd=new qr,jf=[],Qf=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jf[s];if(r===void 0&&(r=new Float32Array(s),jf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jc(i,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),fn(e,n)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),fn(e,n)}}function $g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),fn(e,n)}}function Kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Qc(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(yd):r=Md,e.setTexture2D(t||r,s)}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(vd):r=wd,e.setTextureCube(t||r,s)}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function lx(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return cx}}function hx(i,t){i.uniform1fv(this.addr,t)}function ux(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function fx(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function dx(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function px(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mx(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gx(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xx(i,t){i.uniform1iv(this.addr,t)}function _x(i,t){i.uniform2iv(this.addr,t)}function Mx(i,t){i.uniform3iv(this.addr,t)}function yx(i,t){i.uniform4iv(this.addr,t)}function vx(i,t){i.uniform1uiv(this.addr,t)}function Sx(i,t){i.uniform2uiv(this.addr,t)}function bx(i,t){i.uniform3uiv(this.addr,t)}function wx(i,t){i.uniform4uiv(this.addr,t)}function Ex(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qc(yd):a=Md;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Tx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bd,r[a])}function Ax(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qc(vd):a=wd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Rx(i,t,e){let n=this.cache,s=t.length,r=jc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return Mx;case 35669:case 35673:return yx;case 5125:return vx;case 36294:return Sx;case 36295:return bx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lx(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cx(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function id(i,t){i.seq.push(t),i.map[t.id]=t}function Ix(i,t,e){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),a=Fh.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){id(e,c===void 0?new zh(o,i,t):new kh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Vh(o),id(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),h=t.getUniformLocation(e,o.name);Ix(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Px=37297,Lx=0;function Dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rd=new Se;function Nx(i){Fe._getMatrix(rd,Fe.workingColorSpace,i);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dx(i.getShaderSource(t),o)}else return r}function Ux(i,t){let e=Nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[ah]:"Linear",[oh]:"Reinhard",[ch]:"Cineon",[lh]:"ACESFilmic",[uh]:"AgX",[fa]:"Neutral",[hh]:"Custom"};function Fx(i,t){let e=Ox[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new rt;function Bx(){Fe.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function kx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sa(i){return i!==""}function od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(i){return i.replace(Gx,Hx)}function Hx(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(Wx,Xx)}function Xx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qx={[ws]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Yx(i){return qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zx={[lr]:"ENVMAP_MODE_REFRACTION"};function Jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $x={[ua]:"ENVMAP_BLENDING_MULTIPLY",[bf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$x[i.combine]||"ENVMAP_BLENDING_NONE"}function jx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=Yx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Jx(e),u=Kx(e),f=zx(e),d=kx(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(x=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?be.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),Bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Gh(a),a=od(a,e),a=cd(a,e),o=Gh(o),o=od(o,e),o=cd(o,e),a=ld(a),o=ld(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,y=g+p+o,M=sd(s,s.VERTEX_SHADER,_),S=sd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(S)||"",A=I.trim(),V=L.trim(),z=R.trim(),k=!0,N=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let U=ad(s,M,"vertex"),G=ad(s,S,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+U+`
`+G)}else A!==""?pe("WebGLProgram: Program Info Log:",A):(V===""||z==="")&&(N=!1);N&&(T.diagnostics={runnable:k,programLog:A,vertexShader:{log:V,prefix:x},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(S),b=new fr(s,m),w=Vx(s,m)}let b;this.getUniforms=function(){return b===void 0&&v(this),b};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,Px)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var Qx=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=Qx++,this.code=t,this.usedTimes=0}};function t2(i){return i===as||i===_a||i===Ma}function e2(i,t,e,n,s,r){let a=new kr,o=new Hh,h=new Set,c=[],l=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,w,E,T,I,L){let R=T.fog,A=I.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=t.get(b.envMap||V,z),N=f[b.type],U=n.precision;b.precision!==null&&(U=n.getMaxPrecision(b.precision),U!==b.precision&&pe("WebGLProgram.getParameters:",b.precision,"not supported, using",U,"instead."));let G=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,D=G!==void 0?G.length:0,B=0;A.morphAttributes.position!==void 0&&(B=1),A.morphAttributes.normal!==void 0&&(B=2),A.morphAttributes.color!==void 0&&(B=3);let q,W,H,Q;if(N){let $t=Ri[N];q=$t.vertexShader,W=$t.fragmentShader}else{q=b.vertexShader,W=b.fragmentShader;let $t=o.getVertexShaderStage(b),Ge=o.getFragmentShaderStage(b);o.update(b,$t,Ge),H=$t.id,Q=Ge.id}let ot=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),K=I.isInstancedMesh===!0,st=I.isBatchedMesh===!0,nt=!!b.map,ft=!!b.matcap,pt=!!k,xt=pt&&k.isPMREMTexture===!0,ut=!!b.aoMap,ht=!!b.lightMap,_t=!!b.bumpMap&&b.wireframe===!1,zt=!!b.normalMap,Gt=!!b.displacementMap,Lt=!!b.emissiveMap,Ct=!!b.metalnessMap,Pt=!!b.roughnessMap,Ht=b.anisotropy>0,Y=b.clearcoat>0,ge=b.diffuseRoughness>0,ee=b.dispersion>0,fe=b.retroreflectivity>0,At=b.iridescence>0,se=b.sheen>0,Nt=b.transmission>0,Jt=Ht&&!!b.anisotropyMap,X=Y&&!!b.clearcoatMap,P=Y&&!!b.clearcoatNormalMap,at=Y&&!!b.clearcoatRoughnessMap,Ft=ge&&!!b.diffuseRoughnessMap,wt=At&&!!b.iridescenceMap,Wt=At&&!!b.iridescenceThicknessMap,Yt=se&&!!b.sheenColorMap,gt=se&&!!b.sheenRoughnessMap,vt=!!b.specularMap,Xt=!!b.specularColorMap,$=!!b.specularIntensityMap,bt=Nt&&!!b.transmissionMap,Mt=Nt&&!!b.thicknessMap,qt=!!b.gradientMap,Ot=!!b.alphaMap,kt=b.alphaTest>0,ae=!!b.alphaHash,Me=!!b.extensions,Ut=Ti;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let oe=xt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ve={shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:W,defines:b.defines,customVertexShaderID:H,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:U,batching:st,batchingColor:st&&I._colorsTexture!==null,instancing:K,instancingColor:K&&I.instanceColor!==null,instancingMorph:K&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:nt,matcap:ft,envMap:pt,envMapMode:pt&&k.mapping,envMapPMREM:xt,envMapMaxLod:xt?oe.length-1:null,envMapSize:xt?oe[0].width:null,aoMap:ut,lightMap:ht,bumpMap:_t,normalMap:zt,displacementMap:Gt,emissiveMap:Lt,normalMapObjectSpace:zt&&b.normalMapType===Af,normalMapTangentSpace:zt&&b.normalMapType===ya,packedNormalMap:zt&&b.normalMapType===ya&&t2(b.normalMap.format),metalnessMap:Ct,roughnessMap:Pt,anisotropy:Ht,anisotropyMap:Jt,clearcoat:Y,clearcoatMap:X,clearcoatNormalMap:P,clearcoatRoughnessMap:at,diffuseRoughness:ge,diffuseRoughnessMap:Ft,dispersion:ee,retroreflection:fe,iridescence:At,iridescenceMap:wt,iridescenceThicknessMap:Wt,sheen:se,sheenColorMap:Yt,sheenRoughnessMap:gt,specularMap:vt,specularColorMap:Xt,specularIntensityMap:$,transmission:Nt,transmissionMap:bt,thicknessMap:Mt,gradientMap:qt,opaque:b.transparent===!1&&b.blending===cr&&b.alphaToCoverage===!1,alphaMap:Ot,alphaTest:kt,alphaHash:ae,combine:b.combine,mapUv:nt&&d(b.map.channel),aoMapUv:ut&&d(b.aoMap.channel),lightMapUv:ht&&d(b.lightMap.channel),bumpMapUv:_t&&d(b.bumpMap.channel),normalMapUv:zt&&d(b.normalMap.channel),displacementMapUv:Gt&&d(b.displacementMap.channel),emissiveMapUv:Lt&&d(b.emissiveMap.channel),metalnessMapUv:Ct&&d(b.metalnessMap.channel),roughnessMapUv:Pt&&d(b.roughnessMap.channel),anisotropyMapUv:Jt&&d(b.anisotropyMap.channel),clearcoatMapUv:X&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ft&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:wt&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:gt&&d(b.sheenRoughnessMap.channel),specularMapUv:vt&&d(b.specularMap.channel),specularColorMapUv:Xt&&d(b.specularColorMap.channel),specularIntensityMapUv:$&&d(b.specularIntensityMap.channel),transmissionMapUv:bt&&d(b.transmissionMap.channel),thicknessMapUv:Mt&&d(b.thicknessMap.channel),alphaMapUv:Ot&&d(b.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(zt||Ht),vertexNormals:!!A.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(nt||Ot),fog:!!R,useFog:b.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||A.attributes.normal===void 0&&zt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:B,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter($t=>$t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:nt&&b.map.isVideoTexture===!0&&Fe.getTransfer(b.map.colorSpace)===Xe,decodeVideoTextureEmissive:Lt&&b.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(b.emissiveMap.colorSpace)===Xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Re,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Me&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&b.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ve.vertexUv1s=h.has(1),ve.vertexUv2s=h.has(2),ve.vertexUv3s=h.has(3),h.clear(),ve}function x(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)w.push(E),w.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(p(w,b),g(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function p(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function g(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let w=f[b.type],E;if(w){let T=Ri[w];E=Xf.clone(T.uniforms)}else E=b.uniforms;return E}function y(b,w){let E=l.get(w);return E!==void 0?++E.usedTimes:(E=new jx(i,w,b,s),c.push(E),l.set(w,E)),E}function M(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),l.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:v}}function n2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function i2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function h(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let y=o(f,d,m,x,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(f,d,m,x,p,g){let _=o(f,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function l(f,d){e.length>1&&e.sort(f||i2),n.length>1&&n.sort(d||ud),s.length>1&&s.sort(d||ud)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:c,finish:u,sort:l}}function s2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new fd,i.set(n,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function r2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new mt};break;case"SpotLight":e={position:new rt,direction:new rt,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function a2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o2=0;function c2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l2(i){let t=new r2,e=a2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new rt);let s=new rt,r=new Le,a=new Le;function o(c){let l=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,_=0,y=0,M=0,S=0,v=0,b=0,w=0,E=0,T=0;c.sort(c2);for(let L=0,R=c.length;L<R;L++){let A=c[L],V=A.color,z=A.intensity,k=A.distance,N=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===as?N=A.shadow.map.texture:N=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)l+=V.r*z,u+=V.g*z,f+=V.b*z;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],z);T++}else if(A.isSunLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=D,n.sunShadowMap[m]=N;let B=G.getViewportCount();for(let q=0;q<B;q++)n.sunShadowMatrix[x+q]=G.getMatrix(q),n.sunShadowCascade[x+q]=G._cascadeData[q];x+=B,m++}n.sun[d]=U,d++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.directionalShadow[p]=D,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=A.shadow.matrix,S++}n.directional[p]=U,p++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(V).multiplyScalar(z),U.distance=k,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[_]=U;let G=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,G.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[_]=G.matrix,A.castShadow){let D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=N,b++}_++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(V).multiplyScalar(z),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[y]=U,y++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let G=A.shadow,D=e.get(A);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=U,g++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(z),U.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[M]=U,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==y||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==v||I.numSpotShadows!==b||I.numSpotMaps!==w||I.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=y,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=v,I.numSpotShadows=b,I.numSpotMaps=w,I.numLightProbes=T,n.version=o2++)}function h(c,l){let u=0,f=0,d=0,m=0,x=0,p=0,g=l.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:h,state:n}}function dd(i){let t=new l2(i),e=[],n=[],s=[];function r(u){l.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function h(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o}}function h2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dd(i),t.set(s,[o])):r>=a.length?(o=new dd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`,d2=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],p2=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],pd=new Le,va=new rt,Bh=new rt;function m2(i,t,e){let n=new Ei,s=new ne,r=new ne,a=new Qe,o=new Yo,h=new Zo,c={},l=e.maxTextureSize,u={[rs]:Bn,[Bn]:rs,[Re]:Re},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(v,b,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===sf&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=g!==this.type;R&&b.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(V=>V.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,V=v.length;A<V;A++){let z=v[A],k=z.shadow;if(k===void 0){pe("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let N=k.getFrameExtents();s.multiply(N),r.copy(k.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/N.x),s.x=r.x*N.x,k.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/N.y),s.y=r.y*N.y,k.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=U,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===or){if(z.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jn(s.x,s.y,{format:as,type:_i,minFilter:yn,magFilter:yn,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Vi(s.x,s.y,ai),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=ki,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xn,k.map.depthTexture.magFilter=xn}else z.isPointLight?(k.map=new ba(s.x),k.map.depthTexture=new Yr(s.x,xi)):(k.map=new Jn(s.x,s.y),k.map.depthTexture=new Vi(s.x,s.y,xi)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=ki,this.type===ws?(k.map.depthTexture.compareFunction=U?Sh:vh,k.map.depthTexture.minFilter=yn,k.map.depthTexture.magFilter=yn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=xn,k.map.depthTexture.magFilter=xn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let G=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,w);let D=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let B=0;B<G;B++){let q=k.getCamera(B);if(z.isPointLight){let W=k.camera,H=k.matrix,Q=z.distance||W.far;Q!==W.far&&(W.far=Q,W.updateProjectionMatrix()),va.setFromMatrixPosition(z.matrixWorld),W.position.copy(va),Bh.copy(W.position),Bh.add(d2[B]),W.up.copy(p2[B]),W.lookAt(Bh),W.updateMatrixWorld(),H.makeTranslation(-va.x,-va.y,-va.z),pd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(pd,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,B),i.clear();else{B===0&&(i.setRenderTarget(k.map),i.clear());let W=k.getViewport(B);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(a)}n=k.getFrustum(B),M(b,w,q,z,D,this.type)}k.isPointLightShadow!==!0&&this.type===or&&_(k,w),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,T,I)};function _(v,b){let w=t.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new Jn(s.x,s.y,{format:as,type:_i}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(b,null,w,f,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(b,null,w,d,x,null)}function y(v,b,w,E){let T=null,I=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)T=I;else if(T=w.isPointLight===!0?h:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=T.uuid,R=b.uuid,A=c[L];A===void 0&&(A={},c[L]=A);let V=A[R];V===void 0&&(V=T.clone(),A[R]=V,b.addEventListener("dispose",S)),T=V}if(T.visible=b.visible,T.wireframe=b.wireframe,E===or?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:u[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=w}return T}function M(v,b,w,E,T,I){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===or)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let A=t.update(v),V=v.material;if(Array.isArray(V)){let z=A.groups;for(let k=0,N=z.length;k<N;k++){let U=z[k],G=V[U.materialIndex];if(G&&G.visible){let D=y(v,G,E,I);v.onBeforeShadow(i,v,b,w,A,D,U),i.renderBufferDirect(w,null,A,D,v,U),v.onAfterShadow(i,v,b,w,A,D,U)}}}else if(V.visible){let z=y(v,V,E,I);v.onBeforeShadow(i,v,b,w,A,z,null),i.renderBufferDirect(w,null,A,z,v,null),v.onAfterShadow(i,v,b,w,A,z,null)}}let R=v.children;for(let A=0,V=R.length;A<V;A++)M(R[A],b,w,E,T,I)}function S(v){v.target.removeEventListener("dispose",S);for(let w in c){let E=c[w],T=v.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function g2(i,t){function e(){let $=!1,bt=new Qe,Mt=null,qt=new Qe(0,0,0,0);return{setMask:function(Ot){Mt!==Ot&&!$&&(i.colorMask(Ot,Ot,Ot,Ot),Mt=Ot)},setLocked:function(Ot){$=Ot},setClear:function(Ot,kt,ae,Me,Ut){Ut===!0&&(Ot*=Me,kt*=Me,ae*=Me),bt.set(Ot,kt,ae,Me),qt.equals(bt)===!1&&(i.clearColor(Ot,kt,ae,Me),qt.copy(bt))},reset:function(){$=!1,Mt=null,qt.set(-1,0,0,0)}}}function n(){let $=!1,bt=!1,Mt=null,qt=null,Ot=null;return{setReversed:function(kt){if(bt!==kt){let ae=t.get("EXT_clip_control");kt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),bt=kt;let Me=Ot;Ot=null,this.setClear(Me)}},getReversed:function(){return bt},setTest:function(kt){kt?Z(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(kt){Mt!==kt&&!$&&(i.depthMask(kt),Mt=kt)},setFunc:function(kt){if(bt&&(kt=Bf[kt]),qt!==kt){switch(kt){case bo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=kt}},setLocked:function(kt){$=kt},setClear:function(kt){Ot!==kt&&(Ot=kt,bt&&(kt=1-kt),i.clearDepth(kt))},reset:function(){$=!1,Mt=null,qt=null,Ot=null,bt=!1}}}function s(){let $=!1,bt=null,Mt=null,qt=null,Ot=null,kt=null,ae=null,Me=null,Ut=null;return{setTest:function(oe){$||(oe?Z(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(oe){bt!==oe&&!$&&(i.stencilMask(oe),bt=oe)},setFunc:function(oe,ve,$t){(Mt!==oe||qt!==ve||Ot!==$t)&&(i.stencilFunc(oe,ve,$t),Mt=oe,qt=ve,Ot=$t)},setOp:function(oe,ve,$t){(kt!==oe||ae!==ve||Me!==$t)&&(i.stencilOp(oe,ve,$t),kt=oe,ae=ve,Me=$t)},setLocked:function(oe){$=oe},setClear:function(oe){Ut!==oe&&(i.clearStencil(oe),Ut=oe)},reset:function(){$=!1,bt=null,Mt=null,qt=null,Ot=null,kt=null,ae=null,Me=null,Ut=null}}}let r=new e,a=new n,o=new s,h={},c=new WeakMap,l={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,S=null,v=null,b=null,w=new mt(0,0,0),E=0,T=!1,I=null,L=null,R=null,A=null,V=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,N=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(U)[1]),k=N>=1):U.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),k=N>=2);let G=null,D={},B=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),W=new Qe().fromArray(B),H=new Qe().fromArray(q);function Q($,bt,Mt,qt){let Ot=new Uint8Array(4),kt=i.createTexture();i.bindTexture($,kt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<Mt;ae++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(bt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return kt}let ot={};ot[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Ks),_t(!1),zt(th),Z(i.CULL_FACE),ut(Es);function Z($){l[$]!==!0&&(i.enable($),l[$]=!0)}function K($){l[$]!==!1&&(i.disable($),l[$]=!1)}function st($,bt){return f[$]!==bt?(i.bindFramebuffer($,bt),f[$]=bt,$===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=bt),$===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function nt($,bt){let Mt=m,qt=!1;if($){Mt=d.get(bt),Mt===void 0&&(Mt=[],d.set(bt,Mt));let Ot=$.textures;if(Mt.length!==Ot.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,ae=Ot.length;kt<ae;kt++)Mt[kt]=i.COLOR_ATTACHMENT0+kt;Mt.length=Ot.length,qt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,qt=!0);qt&&i.drawBuffers(Mt)}function ft($){return x!==$?(i.useProgram($),x=$,!0):!1}let pt={[Ts]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};pt[cf]=i.MIN,pt[lf]=i.MAX;let xt={[hf]:i.ZERO,[uf]:i.ONE,[ff]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function ut($,bt,Mt,qt,Ot,kt,ae,Me,Ut,oe){if($===Es){p===!0&&(K(i.BLEND),p=!1);return}if(p===!1&&(Z(i.BLEND),p=!0),$!==rf){if($!==g||oe!==T){if((_!==Ts||S!==Ts)&&(i.blendEquation(i.FUNC_ADD),_=Ts,S=Ts),oe)switch($){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",$);break}else switch($){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",$);break}y=null,M=null,v=null,b=null,w.set(0,0,0),E=0,g=$,T=oe}return}Ot=Ot||bt,kt=kt||Mt,ae=ae||qt,(bt!==_||Ot!==S)&&(i.blendEquationSeparate(pt[bt],pt[Ot]),_=bt,S=Ot),(Mt!==y||qt!==M||kt!==v||ae!==b)&&(i.blendFuncSeparate(xt[Mt],xt[qt],xt[kt],xt[ae]),y=Mt,M=qt,v=kt,b=ae),(Me.equals(w)===!1||Ut!==E)&&(i.blendColor(Me.r,Me.g,Me.b,Ut),w.copy(Me),E=Ut),g=$,T=!1}function ht($,bt){$.side===Re?K(i.CULL_FACE):Z(i.CULL_FACE);let Mt=$.side===Bn;bt&&(Mt=!Mt),_t(Mt),$.blending===cr&&$.transparent===!1?ut(Es):ut($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let qt=$.stencilWrite;o.setTest(qt),qt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Lt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t($){I!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),I=$)}function zt($){$!==ef?(Z(i.CULL_FACE),$!==L&&($===th?i.cullFace(i.BACK):$===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),L=$}function Gt($){$!==R&&(k&&i.lineWidth($),R=$)}function Lt($,bt,Mt){$?(Z(i.POLYGON_OFFSET_FILL),(A!==bt||V!==Mt)&&(A=bt,V=Mt,a.getReversed()&&(bt=-bt,Mt=-Mt),i.polygonOffset(bt,Mt))):K(i.POLYGON_OFFSET_FILL)}function Ct($){$?Z(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Pt($){$===void 0&&($=i.TEXTURE0+z-1),G!==$&&(i.activeTexture($),G=$)}function Ht($,bt,Mt){Mt===void 0&&(G===null?Mt=i.TEXTURE0+z-1:Mt=G);let qt=D[Mt];qt===void 0&&(qt={type:void 0,texture:void 0},D[Mt]=qt),(qt.type!==$||qt.texture!==bt)&&(G!==Mt&&(i.activeTexture(Mt),G=Mt),i.bindTexture($,bt||ot[$]),qt.type=$,qt.texture=bt)}function Y(){let $=D[G];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch($){ye("WebGLState:",$)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch($){ye("WebGLState:",$)}}function fe(){try{i.texSubImage2D(...arguments)}catch($){ye("WebGLState:",$)}}function At(){try{i.texSubImage3D(...arguments)}catch($){ye("WebGLState:",$)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch($){ye("WebGLState:",$)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch($){ye("WebGLState:",$)}}function Jt(){try{i.texStorage2D(...arguments)}catch($){ye("WebGLState:",$)}}function X(){try{i.texStorage3D(...arguments)}catch($){ye("WebGLState:",$)}}function P(){try{i.texImage2D(...arguments)}catch($){ye("WebGLState:",$)}}function at(){try{i.texImage3D(...arguments)}catch($){ye("WebGLState:",$)}}function Ft($){return u[$]!==void 0?u[$]:i.getParameter($)}function wt($,bt){u[$]!==bt&&(i.pixelStorei($,bt),u[$]=bt)}function Wt($){W.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),W.copy($))}function Yt($){H.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),H.copy($))}function gt($,bt){let Mt=c.get(bt);Mt===void 0&&(Mt=new WeakMap,c.set(bt,Mt));let qt=Mt.get($);qt===void 0&&(qt=i.getUniformBlockIndex(bt,$.name),i.uniformBlockBinding(bt,qt,qt),Mt.set($,qt))}function vt($,bt,Mt){let Ot=c.get(bt).get($);h[Ot]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,Mt),h[Ot]=Mt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},u={},G=null,D={},f={},h={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,y=null,M=null,S=null,v=null,b=null,w=new mt(0,0,0),E=0,T=!1,I=null,L=null,R=null,A=null,V=null,W.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:K,bindFramebuffer:st,drawBuffers:nt,useProgram:ft,setBlending:ut,setMaterial:ht,setFlipSided:_t,setCullFace:zt,setLineWidth:Gt,setPolygonOffset:Lt,setScissorTest:Ct,activeTexture:Pt,bindTexture:Ht,unbindTexture:Y,compressedTexImage2D:ge,compressedTexImage3D:ee,texImage2D:P,texImage3D:at,pixelStorei:wt,getParameter:Ft,updateUBOMapping:gt,uniformBlockBinding:vt,texStorage2D:Jt,texStorage3D:X,texSubImage2D:fe,texSubImage3D:At,compressedTexSubImage2D:se,compressedTexSubImage3D:Nt,scissor:Wt,viewport:Yt,reset:Xt}}function x2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,l=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(X=>m.delete(X)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(X,P){return p?new OffscreenCanvas(X,P):Br("canvas")}function _(X,P,at){let Ft=1,wt=Jt(X);if((wt.width>at||wt.height>at)&&(Ft=at/Math.max(wt.width,wt.height)),Ft<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let Wt=Math.floor(Ft*wt.width),Yt=Math.floor(Ft*wt.height);f===void 0&&(f=g(Wt,Yt));let gt=P?g(Wt,Yt):f;return gt.width=Wt,gt.height=Yt,gt.getContext("2d").drawImage(X,0,0,Wt,Yt),pe("WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Wt+"x"+Yt+")."),gt}else return"data"in X&&pe("WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),X;return X}function y(X){return X.generateMipmaps}function M(X){i.generateMipmap(X)}function S(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(X,P,at,Ft,wt,Wt=!1){if(X!==null){if(i[X]!==void 0)return i[X];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Yt;Ft&&(Yt=t.get("EXT_texture_norm16"),Yt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=P;if(P===i.RED&&(at===i.FLOAT&&(gt=i.R32F),at===i.HALF_FLOAT&&(gt=i.R16F),at===i.UNSIGNED_BYTE&&(gt=i.R8),at===i.UNSIGNED_SHORT&&Yt&&(gt=Yt.R16_EXT),at===i.SHORT&&Yt&&(gt=Yt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.R8UI),at===i.UNSIGNED_SHORT&&(gt=i.R16UI),at===i.UNSIGNED_INT&&(gt=i.R32UI),at===i.BYTE&&(gt=i.R8I),at===i.SHORT&&(gt=i.R16I),at===i.INT&&(gt=i.R32I)),P===i.RG&&(at===i.FLOAT&&(gt=i.RG32F),at===i.HALF_FLOAT&&(gt=i.RG16F),at===i.UNSIGNED_BYTE&&(gt=i.RG8),at===i.UNSIGNED_SHORT&&Yt&&(gt=Yt.RG16_EXT),at===i.SHORT&&Yt&&(gt=Yt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.RG8UI),at===i.UNSIGNED_SHORT&&(gt=i.RG16UI),at===i.UNSIGNED_INT&&(gt=i.RG32UI),at===i.BYTE&&(gt=i.RG8I),at===i.SHORT&&(gt=i.RG16I),at===i.INT&&(gt=i.RG32I)),P===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),at===i.UNSIGNED_INT&&(gt=i.RGB32UI),at===i.BYTE&&(gt=i.RGB8I),at===i.SHORT&&(gt=i.RGB16I),at===i.INT&&(gt=i.RGB32I)),P===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),at===i.UNSIGNED_INT&&(gt=i.RGBA32UI),at===i.BYTE&&(gt=i.RGBA8I),at===i.SHORT&&(gt=i.RGBA16I),at===i.INT&&(gt=i.RGBA32I)),P===i.RGB&&(at===i.UNSIGNED_SHORT&&Yt&&(gt=Yt.RGB16_EXT),at===i.SHORT&&Yt&&(gt=Yt.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),P===i.RGBA){let vt=Wt?Fr:Fe.getTransfer(wt);at===i.FLOAT&&(gt=i.RGBA32F),at===i.HALF_FLOAT&&(gt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(gt=vt===Xe?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&Yt&&(gt=Yt.RGBA16_EXT),at===i.SHORT&&Yt&&(gt=Yt.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function b(X,P){let at;return X?P===null||P===xi||P===Rs?at=i.DEPTH24_STENCIL8:P===ai?at=i.DEPTH32F_STENCIL8:P===hr&&(at=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===xi||P===Rs?at=i.DEPTH_COMPONENT24:P===ai?at=i.DEPTH_COMPONENT32F:P===hr&&(at=i.DEPTH_COMPONENT16),at}function w(X,P){return y(X)===!0||X.isFramebufferTexture&&X.minFilter!==xn&&X.minFilter!==yn?Math.log2(Math.max(P.width,P.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?P.mipmaps.length:1}function E(X){let P=new WeakRef(X);n.get(X).__ref=P,m.add(P),x.register(X,P,P)}function T(X){let P=n.get(X).__ref;P!==void 0&&(m.delete(P),x.unregister(P))}function I(X){R(X.target)}function L(X){A(X.target)}function R(X){X.removeEventListener("dispose",I),T(X),z(X),X.isVideoTexture&&l.delete(X),X.isHTMLTexture&&u.delete(X)}function A(X){X.removeEventListener("dispose",L),T(X),N(X)}function V(){for(let X of m){let P=X.deref();P!==void 0&&(P.isRenderTarget===!0?A(P):R(P))}m.clear(),u.clear()}function z(X){let P=n.get(X);if(P.__webglInit===void 0)return;let at=X.source,Ft=d.get(at);if(Ft){let wt=Ft[P.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&k(X),Object.keys(Ft).length===0&&d.delete(at)}n.remove(X)}function k(X){let P=n.get(X);i.deleteTexture(P.__webglTexture);let at=X.source,Ft=d.get(at);delete Ft[P.__cacheKey],a.memory.textures--}function N(X){let P=n.get(X);P.__depthDisposeCallback&&P.__depthDisposeCallback();let at=X.depthTexture;if(at&&at.renderTarget===X&&R(at),X.isWebGLCubeRenderTarget)for(let wt=0;wt<6;wt++){if(Array.isArray(P.__webglFramebuffer[wt]))for(let Wt=0;Wt<P.__webglFramebuffer[wt].length;Wt++)i.deleteFramebuffer(P.__webglFramebuffer[wt][Wt]);else i.deleteFramebuffer(P.__webglFramebuffer[wt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[wt])}else{if(Array.isArray(P.__webglFramebuffer))for(let wt=0;wt<P.__webglFramebuffer.length;wt++)i.deleteFramebuffer(P.__webglFramebuffer[wt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let wt=0;wt<P.__webglColorRenderbuffer.length;wt++)P.__webglColorRenderbuffer[wt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[wt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Ft=X.textures;for(let wt=0,Wt=Ft.length;wt<Wt;wt++){let Yt=n.get(Ft[wt]);Yt.__webglTexture&&(i.deleteTexture(Yt.__webglTexture),a.memory.textures--),n.remove(Ft[wt])}n.remove(X)}let U=0;function G(){U=0}function D(){return U}function B(X){U=X}function q(){let X=U;return X>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,X}function W(X){let P=[];return P.push(X.wrapS),P.push(X.wrapT),P.push(X.wrapR||0),P.push(X.magFilter),P.push(X.minFilter),P.push(X.anisotropy),P.push(X.internalFormat),P.push(X.format),P.push(X.type),P.push(X.generateMipmaps),P.push(X.mipmapsAutoUpdate),P.push(X.premultiplyAlpha),P.push(X.flipY),P.push(X.unpackAlignment),P.push(X.colorSpace),P.join()}function H(X,P){let at=n.get(X);if(X.isVideoTexture&&se(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&at.__version!==X.version){let Ft=X.image;if(Ft===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ft.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(at,X,P);return}}else X.isExternalTexture&&(at.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+P)}function Q(X,P){let at=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&at.__version!==X.version){ht(at,X,P);return}else X.isExternalTexture&&(at.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+P)}function ot(X,P){let at=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&at.__version!==X.version){ht(at,X,P);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+P)}function Z(X,P){let at=n.get(X);if(X.version>0&&at.__version!==X.version){_t(at,X,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+P)}let K={[js]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},st={[xn]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},nt={[Cf]:i.NEVER,[bh]:i.ALWAYS,[If]:i.LESS,[vh]:i.LEQUAL,[Pf]:i.EQUAL,[Sh]:i.GEQUAL,[Lf]:i.GREATER,[Df]:i.NOTEQUAL};function ft(X,P){if(P.type===ai&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===yn||P.magFilter===hc||P.magFilter===da||P.magFilter===gi||P.minFilter===yn||P.minFilter===hc||P.minFilter===da||P.minFilter===gi)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(X,i.TEXTURE_WRAP_S,K[P.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,K[P.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,K[P.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,st[P.magFilter]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,st[P.minFilter]),P.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,nt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===xn||P.minFilter!==da&&P.minFilter!==gi||P.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(X,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function pt(X,P){let at=!1;X.__webglInit===void 0&&(X.__webglInit=!0,P.addEventListener("dispose",I),E(P));let Ft=P.source,wt=d.get(Ft);wt===void 0&&(wt={},d.set(Ft,wt));let Wt=W(P);if(Wt!==X.__cacheKey){wt[Wt]===void 0&&(wt[Wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,at=!0),wt[Wt].usedTimes++;let Yt=wt[X.__cacheKey];Yt!==void 0&&(wt[X.__cacheKey].usedTimes--,Yt.usedTimes===0&&k(P)),X.__cacheKey=Wt,X.__webglTexture=wt[Wt].texture}return at}function xt(X,P,at){return Math.floor(Math.floor(X/at)/P)}function ut(X,P,at,Ft){let Wt=X.updateRanges;if(Wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,at,Ft,P.data);else{Wt.sort(($,bt)=>$.start-bt.start);let Yt=0;for(let $=1;$<Wt.length;$++){let bt=Wt[Yt],Mt=Wt[$],qt=bt.start+bt.count,Ot=xt(Mt.start,P.width,4),kt=xt(bt.start,P.width,4);Mt.start<=qt+1&&Ot===kt&&xt(Mt.start+Mt.count-1,P.width,4)===Ot?bt.count=Math.max(bt.count,Mt.start+Mt.count-bt.start):(++Yt,Wt[Yt]=Mt)}Wt.length=Yt+1;let gt=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),Xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let $=0,bt=Wt.length;$<bt;$++){let Mt=Wt[$],qt=Math.floor(Mt.start/4),Ot=Math.ceil(Mt.count/4),kt=qt%P.width,ae=Math.floor(qt/P.width),Me=Ot,Ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ae),e.texSubImage2D(i.TEXTURE_2D,0,kt,ae,Me,Ut,at,Ft,P.data)}X.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,gt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt)}}function ht(X,P,at){let Ft=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Ft=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Ft=i.TEXTURE_3D);let wt=pt(X,P),Wt=P.source;e.bindTexture(Ft,X.__webglTexture,i.TEXTURE0+at);let Yt=n.get(Wt);if(Wt.version!==Yt.__version||wt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Ut=Fe.getPrimaries(Fe.workingColorSpace),oe=P.colorSpace===Hi?null:Fe.getPrimaries(P.colorSpace),ve=P.colorSpace===Hi||Ut===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let vt=_(P.image,!1,s.maxTextureSize);vt=Nt(P,vt);let Xt=r.convert(P.format,P.colorSpace),$=r.convert(P.type),bt=v(P.internalFormat,Xt,$,P.normalized,P.colorSpace,P.isVideoTexture);ft(Ft,P);let Mt,qt=P.mipmaps,Ot=P.isVideoTexture!==!0,kt=Yt.__version===void 0||wt===!0,ae=Wt.dataReady,Me=w(P,vt);if(P.isDepthTexture)bt=b(P.format===Gi,P.type),kt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,bt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,bt,vt.width,vt.height,0,Xt,$,null));else if(P.isDataTexture)if(qt.length>0){Ot&&kt&&e.texStorage2D(i.TEXTURE_2D,Me,bt,qt[0].width,qt[0].height);for(let Ut=0,oe=qt.length;Ut<oe;Ut++)Mt=qt[Ut],Ot?ae&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Mt.width,Mt.height,Xt,$,Mt.data):e.texImage2D(i.TEXTURE_2D,Ut,bt,Mt.width,Mt.height,0,Xt,$,Mt.data);P.generateMipmaps=!1}else Ot?(kt&&e.texStorage2D(i.TEXTURE_2D,Me,bt,vt.width,vt.height),ae&&ut(P,vt,Xt,$)):e.texImage2D(i.TEXTURE_2D,0,bt,vt.width,vt.height,0,Xt,$,vt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ot&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,bt,qt[0].width,qt[0].height,vt.depth);for(let Ut=0,oe=qt.length;Ut<oe;Ut++)if(Mt=qt[Ut],P.format!==jn)if(Xt!==null)if(Ot){if(ae)if(P.layerUpdates.size>0){let ve=Ph(Mt.width,Mt.height,P.format,P.type);for(let $t of P.layerUpdates){let Ge=Mt.data.subarray($t*ve/Mt.data.BYTES_PER_ELEMENT,($t+1)*ve/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,$t,Mt.width,Mt.height,1,Xt,Ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Mt.width,Mt.height,vt.depth,Xt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ut,bt,Mt.width,Mt.height,vt.depth,0,Mt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?ae&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ut,0,0,0,Mt.width,Mt.height,vt.depth,Xt,$,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ut,bt,Mt.width,Mt.height,vt.depth,0,Xt,$,Mt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Ot&&kt&&e.texStorage2D(i.TEXTURE_2D,Me,bt,qt[0].width,qt[0].height);for(let Ut=0,oe=qt.length;Ut<oe;Ut++)Mt=qt[Ut],P.format!==jn?Xt!==null?Ot?ae&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ut,0,0,Mt.width,Mt.height,Xt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ut,bt,Mt.width,Mt.height,0,Mt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?ae&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Mt.width,Mt.height,Xt,$,Mt.data):e.texImage2D(i.TEXTURE_2D,Ut,bt,Mt.width,Mt.height,0,Xt,$,Mt.data)}else if(P.isDataArrayTexture)if(Ot){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,bt,vt.width,vt.height,vt.depth),ae)if(P.layerUpdates.size>0){let Ut=Ph(vt.width,vt.height,P.format,P.type);for(let oe of P.layerUpdates){let ve=vt.data.subarray(oe*Ut/vt.data.BYTES_PER_ELEMENT,(oe+1)*Ut/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,vt.width,vt.height,1,Xt,$,ve)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Xt,$,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,vt.width,vt.height,vt.depth,0,Xt,$,vt.data);else if(P.isData3DTexture)Ot?(kt&&e.texStorage3D(i.TEXTURE_3D,Me,bt,vt.width,vt.height,vt.depth),ae&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Xt,$,vt.data)):e.texImage3D(i.TEXTURE_3D,0,bt,vt.width,vt.height,vt.depth,0,Xt,$,vt.data);else if(P.isFramebufferTexture){if(kt)if(Ot)e.texStorage2D(i.TEXTURE_2D,Me,bt,vt.width,vt.height);else{let Ut=vt.width,oe=vt.height;for(let ve=0;ve<Me;ve++)e.texImage2D(i.TEXTURE_2D,ve,bt,Ut,oe,0,Xt,$,null),Ut>>=1,oe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let Ut=i.canvas;if(Ut.hasAttribute("layoutsubtree")||Ut.setAttribute("layoutsubtree","true"),vt.parentNode!==Ut){Ut.appendChild(vt),u.add(P),Ut.onpaint=oe=>{let ve=oe.changedElements;for(let $t of u)ve.includes($t.image)&&($t.needsUpdate=!0)},Ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,vt);else{let ve=i.RGBA,$t=i.RGBA,Ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,$t,Ge,vt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qt.length>0){if(Ot&&kt){let Ut=Jt(qt[0]);e.texStorage2D(i.TEXTURE_2D,Me,bt,Ut.width,Ut.height)}for(let Ut=0,oe=qt.length;Ut<oe;Ut++)Mt=qt[Ut],Ot?ae&&e.texSubImage2D(i.TEXTURE_2D,Ut,0,0,Xt,$,Mt):e.texImage2D(i.TEXTURE_2D,Ut,bt,Xt,$,Mt);P.generateMipmaps=!1}else if(Ot){if(kt){let Ut=Jt(vt);e.texStorage2D(i.TEXTURE_2D,Me,bt,Ut.width,Ut.height)}ae&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,$,vt)}else e.texImage2D(i.TEXTURE_2D,0,bt,Xt,$,vt);y(P)&&P.mipmapsAutoUpdate===!0&&M(Ft),Yt.__version=Wt.version,P.onUpdate&&P.onUpdate(P)}X.__version=P.version}function _t(X,P,at){if(P.image.length!==6)return;let Ft=pt(X,P),wt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+at);let Wt=n.get(wt);if(wt.version!==Wt.__version||Ft===!0){e.activeTexture(i.TEXTURE0+at);let Yt=Fe.getPrimaries(Fe.workingColorSpace),gt=P.colorSpace===Hi?null:Fe.getPrimaries(P.colorSpace),vt=P.colorSpace===Hi||Yt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Xt=P.isCompressedTexture||P.image[0].isCompressedTexture,$=P.image[0]&&P.image[0].isDataTexture,bt=[];for(let $t=0;$t<6;$t++)!Xt&&!$?bt[$t]=_(P.image[$t],!0,s.maxCubemapSize):bt[$t]=$?P.image[$t].image:P.image[$t],bt[$t]=Nt(P,bt[$t]);let Mt=bt[0],qt=r.convert(P.format,P.colorSpace),Ot=r.convert(P.type),kt=v(P.internalFormat,qt,Ot,P.normalized,P.colorSpace),ae=P.isVideoTexture!==!0,Me=Wt.__version===void 0||Ft===!0,Ut=wt.dataReady,oe=w(P,Mt);ft(i.TEXTURE_CUBE_MAP,P);let ve;if(P.isDepthTexture){if(kt=b(P.format===Gi,P.type),Me)if(ae)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,kt,Mt.width,Mt.height);else for(let $t=0;$t<6;$t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,kt,Mt.width,Mt.height,0,qt,Ot,null)}else if(Xt){ae&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,kt,Mt.width,Mt.height);for(let $t=0;$t<6;$t++){ve=bt[$t].mipmaps;for(let Ge=0;Ge<ve.length;Ge++){let an=ve[Ge];P.format!==jn?qt!==null?ae?Ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge,0,0,an.width,an.height,qt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge,kt,an.width,an.height,0,an.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge,0,0,an.width,an.height,qt,Ot,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge,kt,an.width,an.height,0,qt,Ot,an.data)}}}else{if(ve=P.mipmaps,ae&&Me){ve.length>0&&oe++;let $t=Jt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,kt,$t.width,$t.height)}for(let $t=0;$t<6;$t++)if($){ae?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,0,0,bt[$t].width,bt[$t].height,qt,Ot,bt[$t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,kt,bt[$t].width,bt[$t].height,0,qt,Ot,bt[$t].data);for(let Ge=0;Ge<ve.length;Ge++){let Mi=ve[Ge].image[$t].image;ae?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge+1,0,0,Mi.width,Mi.height,qt,Ot,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge+1,kt,Mi.width,Mi.height,0,qt,Ot,Mi.data)}}else{ae?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,0,0,qt,Ot,bt[$t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,0,kt,qt,Ot,bt[$t]);for(let Ge=0;Ge<ve.length;Ge++){let an=ve[Ge];ae?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge+1,0,0,qt,Ot,an.image[$t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Ge+1,kt,qt,Ot,an.image[$t])}}}y(P)&&P.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Wt.__version=wt.version,P.onUpdate&&P.onUpdate(P)}X.__version=P.version}function zt(X,P,at,Ft,wt,Wt){let Yt=r.convert(at.format,at.colorSpace),gt=r.convert(at.type),vt=v(at.internalFormat,Yt,gt,at.normalized,at.colorSpace),Xt=n.get(P),$=n.get(at);if($.__renderTarget=P,!Xt.__hasExternalTextures){let bt=Math.max(1,P.width>>Wt),Mt=Math.max(1,P.height>>Wt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Wt,vt,bt,Mt,P.depth,0,Yt,gt,null):e.texImage2D(wt,Wt,vt,bt,Mt,0,Yt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,X),At(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,wt,$.__webglTexture,0,fe(P)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ft,wt,$.__webglTexture,Wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(X,P,at){if(i.bindRenderbuffer(i.RENDERBUFFER,X),P.depthBuffer){let Ft=P.depthTexture,wt=Ft&&Ft.isDepthTexture?Ft.type:null,Wt=b(P.stencilBuffer,wt),Yt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(P),Wt,P.width,P.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(P),Wt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Yt,i.RENDERBUFFER,X)}else{let Ft=P.textures;for(let wt=0;wt<Ft.length;wt++){let Wt=Ft[wt],Yt=r.convert(Wt.format,Wt.colorSpace),gt=r.convert(Wt.type),vt=v(Wt.internalFormat,Yt,gt,Wt.normalized,Wt.colorSpace);At(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(P),vt,P.width,P.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(P),vt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,vt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(X,P,at){let Ft=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,X),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let wt=n.get(P.depthTexture);wt.__renderTarget=P;let Wt=Ft?P.depthTexture.image[0]:P.depthTexture.image;(!wt.__webglTexture||Wt.width!==P.width||Wt.height!==P.height)&&(Wt.width=P.width,Wt.height=P.height,P.depthTexture.needsUpdate=!0),Ft?Z(P.depthTexture,0):H(P.depthTexture,0);let Yt=wt.__webglTexture,gt=fe(P),vt=Ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Xt=P.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===ki)At(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,vt,Yt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,vt,Yt,0);else if(P.depthTexture.format===Gi)At(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,vt,Yt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,vt,Yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(X){let P=n.get(X),at=X.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==X.depthTexture){let Ft=X.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Ft){let wt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Ft.removeEventListener("dispose",wt)};Ft.addEventListener("dispose",wt),P.__depthDisposeCallback=wt}P.__boundDepthTexture=Ft}if(X.depthTexture&&!P.__autoAllocateDepthBuffer)if(at)for(let Ft=0;Ft<6;Ft++)Lt(P.__webglFramebuffer[Ft],X,Ft);else X.texture.mipmaps.length>0?Lt(P.__webglFramebuffer[0],X,0):Lt(P.__webglFramebuffer,X,0);else if(at){P.__webglDepthbuffer=[];for(let Ft=0;Ft<6;Ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Ft]),P.__webglDepthbuffer[Ft]===void 0)P.__webglDepthbuffer[Ft]=i.createRenderbuffer(),Gt(P.__webglDepthbuffer[Ft],X,!1);else{let wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=P.__webglDepthbuffer[Ft];i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Wt)}}else if(X.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Gt(P.__webglDepthbuffer,X,!1);else{let wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(X,P,at){let Ft=n.get(X);P!==void 0&&zt(Ft.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&Ct(X)}function Ht(X){let P=X.texture,at=n.get(X),Ft=n.get(P);X.addEventListener("dispose",L),E(X);let wt=X.textures,Wt=X.isWebGLCubeRenderTarget===!0,Yt=wt.length>1;if(Yt||(Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture()),Ft.__version=P.version,a.memory.textures++),Wt){at.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(P.mipmaps.length>0){at.__webglFramebuffer[gt]=[];for(let vt=0;vt<P.mipmaps.length;vt++)at.__webglFramebuffer[gt][vt]=i.createFramebuffer()}else at.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(P.mipmaps.length>0){at.__webglFramebuffer=[];for(let gt=0;gt<P.mipmaps.length;gt++)at.__webglFramebuffer[gt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Yt)for(let gt=0,vt=wt.length;gt<vt;gt++){let Xt=n.get(wt[gt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(X.samples>0&&At(X)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let gt=0;gt<wt.length;gt++){let vt=wt[gt];at.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[gt]);let Xt=r.convert(vt.format,vt.colorSpace),$=r.convert(vt.type),bt=v(vt.internalFormat,Xt,$,vt.normalized,vt.colorSpace,X.isXRRenderTarget===!0),Mt=fe(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,bt,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,at.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(at.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Wt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ft.__webglTexture),ft(i.TEXTURE_CUBE_MAP,P);for(let gt=0;gt<6;gt++)if(P.mipmaps.length>0)for(let vt=0;vt<P.mipmaps.length;vt++)zt(at.__webglFramebuffer[gt][vt],X,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,vt);else zt(at.__webglFramebuffer[gt],X,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);y(P)?M(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(Yt){for(let gt=0,vt=wt.length;gt<vt;gt++){let Xt=wt[gt],$=n.get(Xt),bt=i.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(bt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,$.__webglTexture),ft(bt,Xt),zt(at.__webglFramebuffer,X,Xt,i.COLOR_ATTACHMENT0+gt,bt,0),y(Xt)&&M(bt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(gt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Ft.__webglTexture),ft(gt,P),P.mipmaps.length>0)for(let vt=0;vt<P.mipmaps.length;vt++)zt(at.__webglFramebuffer[vt],X,P,i.COLOR_ATTACHMENT0,gt,vt);else zt(at.__webglFramebuffer,X,P,i.COLOR_ATTACHMENT0,gt,0);y(P)?M(gt):P.mipmaps.length>0&&i.texParameteri(gt,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}X.depthBuffer&&Ct(X)}function Y(X){let P=X.textures;for(let at=0,Ft=P.length;at<Ft;at++){let wt=P[at];if(y(wt)&&wt.mipmapsAutoUpdate===!0){let Wt=S(X),Yt=n.get(wt).__webglTexture;e.bindTexture(Wt,Yt),M(Wt),e.unbindTexture()}}}let ge=[];function ee(X){if(X.samples>0){if(At(X)===!1){let P=X.textures,at=X.width,Ft=X.height,wt=i.COLOR_BUFFER_BIT,Wt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=n.get(X),gt=P.length>1;if(gt)for(let Xt=0;Xt<P.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Xt=0;Xt<P.length;Xt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Xt]);let $=n.get(P[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,at,Ft,0,0,at,Ft,wt,i.NEAREST),h===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+Xt),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&ge.push(Wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Xt=0;Xt<P.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,Yt.__webglColorRenderbuffer[Xt]);let $=n.get(P[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,$,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&h){let P=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function fe(X){return Math.min(s.maxSamples,X.samples)}function At(X){let P=n.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function se(X){let P=a.render.frame;l.get(X)!==P&&(l.set(X,P),X.update())}function Nt(X,P){let at=X.colorSpace,Ft=X.format,wt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||at!==Or&&at!==Hi&&(Fe.getTransfer(at)===Xe?(Ft!==jn||wt!==Wn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",at)),P}function Jt(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=G,this.getTextureUnits=D,this.setTextureUnits=B,this.setTexture2D=H,this.setTexture2DArray=Q,this.setTexture3D=ot,this.setTextureCube=Z,this.rebindTextures=Pt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=At,this.dispose=V}function _2(i,t){function e(n,s=Hi){let r,a=Fe.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===jn)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===as)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===Mc||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===_a||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===bc)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===Bc||n===zc||n===kc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ic)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Hc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===Ma||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var M2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:M2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,l=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Xh,g={},_=e.getContextAttributes(),y=null,M=null,S=[],v=[],b=new ne,w=null,E=null,T=new Un;T.viewport=new Qe;let I=new Un;I.viewport=new Qe;let L=[T,I],R=new ac,A=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let H=S[W];return H===void 0&&(H=new nr,S[W]=H),H.getTargetRaySpace()},this.getControllerGrip=function(W){let H=S[W];return H===void 0&&(H=new nr,S[W]=H),H.getGripSpace()},this.getHand=function(W){let H=S[W];return H===void 0&&(H=new nr,S[W]=H),H.getHandSpace()};function z(W){let H=v.indexOf(W.inputSource);if(H===-1)return;let Q=S[H];Q!==void 0&&(Q.update(W.inputSource,W.frame,c||a),Q.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",N);for(let W=0;W<S.length;W++){let H=v[W];H!==null&&(v[W]=null,S[W].disconnect(H))}A=null,V=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),E!==null){let W=E.camera;W.fov=E.fov,W.zoom=E.zoom,W.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ot=null,Z=null;_.depth&&(Z=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=_.stencil?Gi:ki,ot=_.stencil?Rs:xi);let K={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Jn(f.textureWidth,f.textureHeight,{format:jn,type:Wn,depthTexture:new Vi(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Jn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(W){for(let H=0;H<W.removed.length;H++){let Q=W.removed[H],ot=v.indexOf(Q);ot>=0&&(v[ot]=null,S[ot].disconnect(Q))}for(let H=0;H<W.added.length;H++){let Q=W.added[H],ot=v.indexOf(Q);if(ot===-1){for(let K=0;K<S.length;K++)if(K>=v.length){v.push(Q),ot=K;break}else if(v[K]===null){v[K]=Q,ot=K;break}if(ot===-1)break}let Z=S[ot];Z&&Z.connect(Q)}}function U(W,H){H===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(H.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let H=W.near,Q=W.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),R.near=I.near=T.near=H,R.far=I.far=T.far=Q,(A!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,V=R.far),R.layers.mask=W.layers.mask|6,T.layers.mask=R.layers.mask&-5,I.layers.mask=R.layers.mask&-3;let ot=W.parent,Z=R.cameras;U(R,ot);for(let K=0;K<Z.length;K++)U(Z[K],ot);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&W.isPerspectiveCamera&&(E={camera:W,fov:W.fov,zoom:W.zoom}),G(W,R,ot)};function G(W,H,Q){Q===null?W.matrix.copy(H.matrixWorld):(W.matrix.copy(Q.matrixWorld),W.matrix.invert(),W.matrix.multiply(H.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(H.projectionMatrix),W.projectionMatrixInverse.copy(H.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Lo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(W){h=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(W){return g[W]};let D=null;function B(W,H){if(l=H.getViewerPose(c||a),m=H,l!==null){let Q=l.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ot=!1;Q.length!==R.cameras.length&&(R.cameras.length=0,ot=!0);for(let nt=0;nt<Q.length;nt++){let ft=Q[nt],pt=null;if(d!==null)pt=d.getViewport(ft);else{let ut=u.getViewSubImage(f,ft);pt=ut.viewport,nt===0&&(t.setRenderTargetTextures(M,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(M))}let xt=L[nt];xt===void 0&&(xt=new Un,xt.layers.enable(nt),xt.viewport=new Qe,L[nt]=xt),xt.matrix.fromArray(ft.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(ft.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(pt.x,pt.y,pt.width,pt.height),nt===0&&(R.matrix.copy(xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ot===!0&&R.cameras.push(xt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let nt=u.getDepthInformation(Q[0]);nt&&nt.isValid&&nt.texture&&p.init(nt,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let nt=0;nt<Q.length;nt++){let ft=Q[nt].camera;if(ft){let pt=g[ft];pt||(pt=new Zr,g[ft]=pt);let xt=u.getCameraImage(ft);pt.sourceTexture=xt}}}}for(let Q=0;Q<S.length;Q++){let ot=v[Q],Z=S[Q];ot!==null&&Z!==void 0&&Z.update(ot,H,c||a)}D&&D(W,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let q=new md;q.setAnimationLoop(B),this.setAnimationLoop=function(W){D=W},this.dispose=function(){}}},v2=new Le,Ed=new Se;Ed.set(-1,0,0,0,1,0,0,0,1);function S2(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),l(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?h(p,g,_,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Bn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Bn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(v2.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ed),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function h(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b2(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",p));let S=y.program;n.updateUBOMapping(_,S);let v=t.render.frame;r[_.id]!==v&&(c(_),r[_.id]=v)}function h(_){let y=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,b=M.length;v<b;v++){let w=M[v];if(Array.isArray(w))for(let E=0,T=w.length;E<T;E++)l(w[E],v,E,S);else l(w,v,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(_,y,M,S){if(f(_,y,M,S)===!0){let v=_.__offset,b=_.value;if(Array.isArray(b)){let w=0;for(let E=0;E<b.length;E++){let T=b[E],I=x(T,!0);u(T,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,S){let v=_.value,b=y+"_"+M;if(Array.isArray(v)){S[b]===void 0&&(S[b]=[]);let w=S[b],E=!1;for(let T=0;T<v.length;T++)d(v[T],w,T)===!0&&(E=!0);return E}return d(v,S,b)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let S=y[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,S=16;for(let b=0,w=y.length;b<w;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,I=E.length;T<I;T++){let L=E[T],R=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(y[b])||Array.isArray(L.value),V=M;for(let k=0,N=R.length;k<N;k++){let U=R[k],G=x(U,A),D=M%S,B=D%G.boundary,q=D+B;M+=B,q!==0&&S-q<G.storage&&(M+=S-q),k===0&&(V=M),M+=G.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((M-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let v=M%S;return v>0&&(M+=S-v),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var w2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function E2(){return Ai===null&&(Ai=new _s(w2,16,16,as,_i),Ai.name="DFG_LUT",Ai.minFilter=yn,Ai.magFilter=yn,Ai.wrapS=Si,Ai.wrapT=Si,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Kc=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Wn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([xc,gc,mc]),g=new Set([Wn,xi,hr,Rs,fc,dc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,v=null,b=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,L=null,R=null,A=null,V=null;this._outputColorSpace=Nn;let z=0,k=0,N=null,U=-1,G=null,D=new Qe,B=new Qe,q=null,W=new mt(0),H=0,Q=e.width,ot=e.height,Z=1,K=null,st=null,nt=new Qe(0,0,Q,ot),ft=new Qe(0,0,Q,ot),pt=!1,xt=new Ei,ut=new Oo,ht=!1,_t=!1,zt=new Le,Gt=new rt,Lt=new Qe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Ht(){return N===null?Z:1}let Y=n;function ge(C,J){return e.getContext(C,J)}let ee,fe,At,se,Nt,Jt,X,P,at,Ft,wt,Wt,Yt,gt,vt,Xt,$,bt,Mt,qt,Ot,kt,ae;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",$t,!1),Y===null){let J="webgl2";if(Y=ge(J,C),Y===null)throw ge(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(C){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",$t,!1),ye("WebGLRenderer: "+C.message),C}function Me(){ee=new Og(Y),ee.init(),Ot=new _2(Y,ee),fe=new Eg(Y,ee,t,Ot),At=new g2(Y,ee),fe.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),R=Y.createFramebuffer(),A=Y.createFramebuffer(),V=Y.createFramebuffer(),se=new zg(Y),Nt=new n2,Jt=new x2(Y,ee,At,Nt,fe,Ot,se),X=new Ug(T),P=new V0(Y),kt=new bg(Y,P),at=new Fg(Y,P,se,kt),Ft=new Vg(Y,at,P,kt,se),bt=new kg(Y,fe,Jt),vt=new Tg(Nt),wt=new e2(T,X,ee,fe,kt,vt),Wt=new S2(T,Nt),Yt=new s2,gt=new h2(ee),$=new Sg(T,X,At,Ft,m,h),Xt=new m2(T,Ft,fe),ae=new b2(Y,se,fe,At),Mt=new wg(Y,ee,se),qt=new Bg(Y,ee,se),se.programs=wt.programs,T.capabilities=fe,T.extensions=ee,T.properties=Nt,T.renderLists=Yt,T.shadowMap=Xt,T.state=At,T.info=se}x!==Wn&&(E=new Hg(x,e.width,e.height,o,s,r));let Ut=new qh(T,Y);this.xr=Ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let C=ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(Q,ot,!1))},this.getSize=function(C){return C.set(Q,ot)},this.setSize=function(C,J,ct=!0){if(Ut.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,ot=J,e.width=Math.floor(C*Z),e.height=Math.floor(J*Z),ct===!0&&(e.style.width=C+"px",e.style.height=J+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(Q*Z,ot*Z).floor()},this.setDrawingBufferSize=function(C,J,ct){Q=C,ot=J,Z=ct,e.width=Math.floor(C*ct),e.height=Math.floor(J*ct),this.setViewport(0,0,C,J)},this.setEffects=function(C){if(x===Wn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let J=0;J<C.length;J++)if(C[J].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,J,ct,j){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,J,ct,j),At.viewport(D.copy(nt).multiplyScalar(Ht()).round())},this.getScissor=function(C){return C.copy(ft)},this.setScissor=function(C,J,ct,j){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,J,ct,j),At.scissor(B.copy(ft).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(C){At.setScissorTest(pt=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,ct=!0){let j=0;if(C){let it=!1;if(N!==null){let St=N.texture.format;it=p.has(St)}if(it){let St=N.texture.type,Dt=g.has(St),Bt=$.getClearColor(),Kt=$.getClearAlpha(),Qt=Bt.r,de=Bt.g,Ae=Bt.b;Dt?(_[0]=Qt,_[1]=de,_[2]=Ae,_[3]=Kt,Y.clearBufferuiv(Y.COLOR,0,_)):(y[0]=Qt,y[1]=de,y[2]=Ae,y[3]=Kt,Y.clearBufferiv(Y.COLOR,0,y))}else j|=Y.COLOR_BUFFER_BIT}J&&(j|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(j|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&Y.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",$t,!1),$.dispose(),Yt.dispose(),gt.dispose(),Jt.dispose(),Nt.dispose(),X.dispose(),Ft.dispose(),at.dispose(),kt.dispose(),ae.dispose(),wt.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Wa),Ut.removeEventListener("sessionend",Xa),yi.stop()};function oe(C){C.preventDefault(),Eh("WebGLRenderer: Context Lost."),I=!0}function ve(){Eh("WebGLRenderer: Context Restored."),I=!1;let C=se.autoReset,J=Xt.enabled,ct=Xt.autoUpdate,j=Xt.needsUpdate,it=Xt.type;Me(),se.autoReset=C,Xt.enabled=J,Xt.autoUpdate=ct,Xt.needsUpdate=j,Xt.type=it}function $t(C){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ge(C){let J=C.target;J.removeEventListener("dispose",Ge),an(J)}function an(C){Mi(C),Nt.remove(C)}function Mi(C){let J=Nt.get(C).programs;J!==void 0&&(J.forEach(function(ct){wt.releaseProgram(ct)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,ct,j,it,St){J===null&&(J=Ct);let Dt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Bt=ue(C,J,ct,j,it);At.setMaterial(j,Dt);let Kt=ct.index,Qt=1;if(j.wireframe===!0){if(Kt=at.getWireframeAttribute(ct),Kt===void 0)return;Qt=2}let de=ct.drawRange,Ae=ct.attributes.position,te=de.start*Qt,Ce=(de.start+de.count)*Qt;St!==null&&(te=Math.max(te,St.start*Qt),Ce=Math.min(Ce,(St.start+St.count)*Qt)),Kt!==null?(te=Math.max(te,0),Ce=Math.min(Ce,Kt.count)):Ae!=null&&(te=Math.max(te,0),Ce=Math.min(Ce,Ae.count));let Ke=Ce-te;if(Ke<0||Ke===1/0)return;kt.setup(it,j,Bt,ct,Kt);let qe,We=Mt;if(Kt!==null&&(qe=P.get(Kt),We=qt,We.setIndex(qe)),it.isMesh)j.wireframe===!0?(At.setLineWidth(j.wireframeLinewidth*Ht()),We.setMode(Y.LINES)):We.setMode(Y.TRIANGLES);else if(it.isLine){let En=j.linewidth;En===void 0&&(En=1),At.setLineWidth(En*Ht()),it.isLineSegments?We.setMode(Y.LINES):it.isLineLoop?We.setMode(Y.LINE_LOOP):We.setMode(Y.LINE_STRIP)}else it.isPoints?We.setMode(Y.POINTS):it.isSprite&&We.setMode(Y.TRIANGLES);if(it.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))We.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let En=it._multiDrawStarts,re=it._multiDrawCounts,Dn=it._multiDrawCount,He=Kt?P.get(Kt).bytesPerElement:1,fs=Nt.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<Dn;Tn++)fs.setValue(Y,"_gl_DrawID",Tn),We.render(En[Tn]/He,re[Tn])}else if(it.isInstancedMesh)We.renderInstances(te,Ke,it.count);else if(ct.isInstancedBufferGeometry){let En=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,re=Math.min(ct.instanceCount,En);We.renderInstances(te,Ke,re)}else We.render(te,Ke)};function Ha(C,J,ct,j){L!==null&&C.isNodeMaterial&&L.setObject(j,C),ht===!0&&vt.setState(C,ct,!1),C.transparent===!0&&C.side===Re&&C.forceSinglePass===!1?(C.side=Bn,C.needsUpdate=!0,Vt(C,J,j),C.side=rs,C.needsUpdate=!0,Vt(C,J,j),C.side=Re):Vt(C,J,j)}this.compile=function(C,J,ct=null){ct===null&&(ct=C),L!==null&&L.renderStart(C,J,ct),v=gt.get(ct),v.init(J),w.push(v),ct.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(v.pushLight(it),it.castShadow&&v.pushShadow(it))}),C!==ct&&C.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(v.pushLight(it),it.castShadow&&v.pushShadow(it))}),v.setupLights(),L!==null&&L.updateLights(v.state.lightsArray),_t=this.localClippingEnabled,ht=vt.init(this.clippingPlanes,_t),ht===!0&&vt.setGlobalState(this.clippingPlanes,J),L!==null&&Xt.render(v.state.shadowsArray,ct,J);let j=new Set;return C.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let St=it.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){let Bt=St[Dt];Ha(Bt,ct,J,it),j.add(Bt)}else Ha(St,ct,J,it),j.add(St)}),v=w.pop(),L!==null&&L.renderEnd(),j},this.compileAsync=function(C,J,ct=null){let j=this.compile(C,J,ct);return new Promise(it=>{function St(){if(j.forEach(function(Dt){let Kt=Nt.get(Dt).currentProgram;(Kt===void 0||Kt.isReady())&&j.delete(Dt)}),j.size===0){it(C);return}setTimeout(St,10)}ee.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ns=null;function br(C){Ns&&Ns(C)}function Wa(){yi.stop()}function Xa(){yi.start()}let yi=new md;yi.setAnimationLoop(br),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(C){Ns=C,Ut.setAnimationLoop(C),C===null?yi.stop():yi.start()},Ut.addEventListener("sessionstart",Wa),Ut.addEventListener("sessionend",Xa),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,J);let ct=Ut.enabled===!0&&Ut.isPresenting===!0,j=E!==null&&(N===null||ct)&&E.begin(T,N);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(J),J=Ut.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,J,N),v=gt.get(C,w.length),v.init(J),v.state.textureUnits=Jt.getTextureUnits(),w.push(v),zt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?ut.setFromArrayCamera(J):xt.setFromProjectionMatrix(zt,ni,J.reversedDepth),_t=this.localClippingEnabled,ht=vt.init(this.clippingPlanes,_t),S=Yt.get(C,b.length),S.init(),b.push(S),this.info.render.frame++,Ut.enabled===!0&&Ut.isPresenting===!0){let Dt=T.xr.getDepthSensingMesh();Dt!==null&&us(Dt,J,-1/0,T.sortObjects)}us(C,J,0,T.sortObjects),S.finish(),L!==null&&L.updateLights(v.state.lightsArray),T.sortObjects===!0&&S.sort(K,st),Pt=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,Pt&&$.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),ht===!0&&vt.beginShadows();let it=v.state.shadowsArray;if(Xt.render(it,C,J),ht===!0&&vt.endShadows(),(j&&E.hasRenderPass())===!1){let Dt=S.opaque,Bt=S.transmissive;if(v.setupLights(),J.isArrayCamera){let Kt=J.cameras;if(Bt.length>0)for(let Qt=0,de=Kt.length;Qt<de;Qt++){let Ae=Kt[Qt];Ya(Dt,Bt,C,Ae)}Pt&&$.render(C);for(let Qt=0,de=Kt.length;Qt<de;Qt++){let Ae=Kt[Qt];qa(S,C,Ae,Ae.viewport)}}else Bt.length>0&&Ya(Dt,Bt,C,J),Pt&&$.render(C),qa(S,C,J)}N!==null&&k===0&&(Jt.updateMultisampleRenderTarget(N),Jt.updateRenderTargetMipmap(N)),j&&E.end(T),C.isScene===!0&&C.onAfterRender(T,C,J),kt.resetDefaultState(),U=-1,G=null,w.pop(),w.length>0?(v=w[w.length-1],Jt.setTextureUnits(v.state.textureUnits),ht===!0&&vt.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,L!==null&&L.renderEnd()};function us(C,J,ct,j){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){let Dt=J.isArrayCamera?ut:xt;if(!C.frustumCulled||C.intersectsFrustum(Dt)){j&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(zt);let Bt=Ft.update(C),Kt=C.material;Kt.visible&&S.push(C,Bt,Kt,ct,Lt.z,null,J)}}else if(C.isMesh||C.isLine||C.isPoints){let Dt=J.isArrayCamera?ut:xt;if(!C.frustumCulled||C.intersectsFrustum(Dt)){let Bt=Ft.update(C),Kt=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Lt.copy(Bt.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(zt)),Array.isArray(Kt)){let Qt=Bt.groups;for(let de=0,Ae=Qt.length;de<Ae;de++){let te=Qt[de],Ce=Kt[te.materialIndex];Ce&&Ce.visible&&S.push(C,Bt,Ce,ct,Lt.z,te,J)}}else Kt.visible&&S.push(C,Bt,Kt,ct,Lt.z,null,J)}}}let St=C.children;for(let Dt=0,Bt=St.length;Dt<Bt;Dt++)us(St[Dt],J,ct,j)}function qa(C,J,ct,j){let{opaque:it,transmissive:St,transparent:Dt}=C;v.setupLightsView(ct),ht===!0&&vt.setGlobalState(T.clippingPlanes,ct),j&&At.viewport(D.copy(j)),it.length>0&&Yi(it,J,ct),St.length>0&&Yi(St,J,ct),Dt.length>0&&Yi(Dt,J,ct),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ya(C,J,ct,j){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[j.id]===void 0){let te=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[j.id]=new Jn(1,1,{generateMipmaps:!0,type:te?_i:Wn,minFilter:gi,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let St=v.state.transmissionRenderTarget[j.id],Dt=j.viewport||D;St.setSize(Dt.z*T.transmissionResolutionScale,Dt.w*T.transmissionResolutionScale);let Bt=T.getRenderTarget(),Kt=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(St),T.getClearColor(W),H=T.getClearAlpha(),H<1&&T.setClearColor(16777215,.5),T.clear(),Pt&&$.render(ct);let de=T.toneMapping;T.toneMapping=Ti;let Ae=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),v.setupLightsView(j),ht===!0&&vt.setGlobalState(T.clippingPlanes,j),Yi(C,ct,j),Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St),ee.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ce=0,Ke=J.length;Ce<Ke;Ce++){let qe=J[Ce],{object:We,geometry:En,material:re,group:Dn}=qe;if(re.side===Re&&We.layers.test(j.layers)){let He=re.side;re.side=Bn,re.needsUpdate=!0,tt(We,ct,j,En,re,Dn),re.side=He,re.needsUpdate=!0,te=!0}}te===!0&&(Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St))}T.setRenderTarget(Bt,Kt,Qt),T.setClearColor(W,H),Ae!==void 0&&(j.viewport=Ae),T.toneMapping=de}function Yi(C,J,ct){let j=J.isScene===!0?J.overrideMaterial:null;for(let it=0,St=C.length;it<St;it++){let Dt=C[it],{object:Bt,geometry:Kt,group:Qt}=Dt,de=Dt.material;de.allowOverride===!0&&j!==null&&(de=j),Bt.layers.test(ct.layers)&&tt(Bt,J,ct,Kt,de,Qt)}}function tt(C,J,ct,j,it,St){L!==null&&it.isNodeMaterial&&L.setObject(C,it),C.onBeforeRender(T,J,ct,j,it,St),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),it.onBeforeRender(T,J,ct,j,C,St),it.transparent===!0&&it.side===Re&&it.forceSinglePass===!1?(it.side=Bn,it.needsUpdate=!0,T.renderBufferDirect(ct,J,j,it,C,St),it.side=rs,it.needsUpdate=!0,T.renderBufferDirect(ct,J,j,it,C,St),it.side=Re):T.renderBufferDirect(ct,J,j,it,C,St),C.onAfterRender(T,J,ct,j,it,St)}function lt(C){let J=0;for(let ct of C)ct.texture!==null&&J++;return J}function Vt(C,J,ct){J.isScene!==!0&&(J=Ct);let j=Nt.get(C),it=v.state.lights,St=v.state.shadowsArray,Dt=it.state.version,Bt=wt.getParameters(C,it.state,St,J,ct,v.state.lightProbeGridArray),Kt=wt.getProgramCacheKey(Bt),Qt=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?J.environment:null,j.fog=J.fog;let de=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=X.get(C.envMap||j.environment,de),j.envMapRotation=j.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,Qt===void 0&&(C.addEventListener("dispose",Ge),Qt=new Map,j.programs=Qt,j.programVariants=new Map);let Ae=Qt.get(Kt);if(Ae!==void 0){if(j.currentProgram===Ae&&j.lightsStateVersion===Dt)return _e(C,Bt),Ae}else Bt.uniforms=wt.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ct,Bt),C.onBeforeCompile(Bt,T),Ae=wt.acquireProgram(Bt,Kt),Qt.set(Kt,Ae),j.uniforms=Bt.uniforms;let te=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(te.clippingPlanes=vt.uniform),_e(C,Bt),j.needsLights=Ue(C),j.lightsStateVersion=Dt,j.needsLights&&(te.ambientLightColor.value=it.state.ambient,te.lightProbe.value=it.state.probe,te.sunLights.value=it.state.sun,te.sunLightShadows.value=it.state.sunShadow,te.directionalLights.value=it.state.directional,te.directionalLightShadows.value=it.state.directionalShadow,te.spotLights.value=it.state.spot,te.spotLightShadows.value=it.state.spotShadow,te.rectAreaLights.value=it.state.rectArea,te.ltc_1.value=it.state.rectAreaLTC1,te.ltc_2.value=it.state.rectAreaLTC2,te.pointLights.value=it.state.point,te.pointLightShadows.value=it.state.pointShadow,te.hemisphereLights.value=it.state.hemi,te.sunShadowMatrix.value=it.state.sunShadowMatrix,te.sunShadowCascade.value=it.state.sunShadowCascade,te.directionalShadowMatrix.value=it.state.directionalShadowMatrix,te.spotLightMatrix.value=it.state.spotLightMatrix,te.spotLightMap.value=it.state.spotLightMap,te.pointShadowMatrix.value=it.state.pointShadowMatrix),j.numLightProbeGrids=lt(v.state.lightProbeGridArray),j.currentProgram=Ae,j.uniformsList=null,Ae}function Zt(C,J,ct,j,it){let St=Nt.get(C),Dt=St.currentProgram.id+","+j+","+it,Bt=St.programVariants.get(Dt);return Bt===void 0?(Bt=Vt(C,J,ct),St.programVariants.set(Dt,Bt)):(St.currentProgram=Bt,St.uniformsList=null,St.outputColorSpace=j,St.toneMapping=it),Bt}function ie(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=fr.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function _e(C,J){let ct=Nt.get(C);ct.outputColorSpace=J.outputColorSpace,ct.batching=J.batching,ct.batchingColor=J.batchingColor,ct.instancing=J.instancing,ct.instancingColor=J.instancingColor,ct.instancingMorph=J.instancingMorph,ct.skinning=J.skinning,ct.morphTargets=J.morphTargets,ct.morphNormals=J.morphNormals,ct.morphColors=J.morphColors,ct.morphTargetsCount=J.morphTargetsCount,ct.numClippingPlanes=J.numClippingPlanes,ct.numIntersection=J.numClipIntersection,ct.vertexAlphas=J.vertexAlphas,ct.vertexTangents=J.vertexTangents,ct.toneMapping=J.toneMapping}function ue(C,J,ct,j,it){J.isScene!==!0&&(J=Ct),Jt.resetTextureUnits();let St=J.fog,Dt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?J.environment:null,Bt=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fe.workingColorSpace,Kt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Qt=X.get(j.envMap||Dt,Kt),de=j.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Ae=!!ct.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),te=!!ct.morphAttributes.position,Ce=!!ct.morphAttributes.normal,Ke=!!ct.morphAttributes.color,qe=Ti;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(qe=T.toneMapping);let We=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,En=We!==void 0?We.length:0,re=Nt.get(j),Dn=v.state.lights;if(ht===!0&&(_t===!0||C!==G)){let en=C===G&&j.id===U;vt.setState(j,C,en)}let He=!1,fs=!1;j.version===re.__version?re.needsLights&&re.lightsStateVersion!==Dn.state.version||it.isBatchedMesh&&re.batching===!1||!it.isBatchedMesh&&re.batching===!0||it.isBatchedMesh&&re.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&re.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&re.instancing===!1||!it.isInstancedMesh&&re.instancing===!0||it.isSkinnedMesh&&re.skinning===!1||!it.isSkinnedMesh&&re.skinning===!0||it.isInstancedMesh&&re.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&re.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&re.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&re.instancingMorph===!1&&it.morphTexture!==null||re.envMap!==Qt||j.fog===!0&&re.fog!==St||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==vt.numPlanes||re.numIntersection!==vt.numIntersection)||re.vertexAlphas!==de||re.vertexTangents!==Ae||re.morphTargets!==te||re.morphNormals!==Ce||re.morphColors!==Ke||re.morphTargetsCount!==En||re.numLightProbeGrids!==lt(v.state.lightProbeGridArray)?He=!0:(re.outputColorSpace!==Bt||re.toneMapping!==qe)&&(fs=!0):(He=!0,re.__version=j.version);let Tn=re.currentProgram;(He===!0||fs===!0)&&(Tn=fs===!0?Zt(j,J,it,Bt,qe):Vt(j,J,it),L&&j.isNodeMaterial&&L.onUpdateProgram(j,Tn,re));let Za=!1,Zi=!1,ds=!1,ke=Tn.getUniforms(),Mn=re.uniforms;if(At.useProgram(Tn.program)&&(Za=!0,Zi=!0,ds=!0),j.id!==U&&(U=j.id,Zi=!0),Za||G!==C){At.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ke.setValue(Y,"projectionMatrix",C.projectionMatrix),ke.setValue(Y,"viewMatrix",C.matrixWorldInverse);let pn=ke.map.cameraPosition;pn!==void 0&&pn.setValue(Y,Gt.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&ke.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ke.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,Zi=!0,ds=!0)}if(re.needsLights&&(Dn.state.sunShadowMap.length>0&&ke.setValue(Y,"sunShadowMap",Dn.state.sunShadowMap,Jt),Dn.state.directionalShadowMap.length>0&&ke.setValue(Y,"directionalShadowMap",Dn.state.directionalShadowMap,Jt),Dn.state.spotShadowMap.length>0&&ke.setValue(Y,"spotShadowMap",Dn.state.spotShadowMap,Jt),Dn.state.pointShadowMap.length>0&&ke.setValue(Y,"pointShadowMap",Dn.state.pointShadowMap,Jt)),it.isSkinnedMesh){ke.setOptional(Y,it,"bindMatrix"),ke.setOptional(Y,it,"bindMatrixInverse");let en=it.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ke.setValue(Y,"boneTexture",en.boneTexture,Jt))}it.isBatchedMesh&&(ke.setOptional(Y,it,"batchingTexture"),ke.setValue(Y,"batchingTexture",it._matricesTexture,Jt),ke.setOptional(Y,it,"batchingIdTexture"),ke.setValue(Y,"batchingIdTexture",it._indirectTexture,Jt),ke.setOptional(Y,it,"batchingColorTexture"),it._colorsTexture!==null&&ke.setValue(Y,"batchingColorTexture",it._colorsTexture,Jt));let li=ct.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&bt.update(it,ct,Tn),(Zi||re.receiveShadow!==it.receiveShadow)&&(re.receiveShadow=it.receiveShadow,ke.setValue(Y,"receiveShadow",it.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&J.environment!==null&&(Mn.envMapIntensity.value=J.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=E2()),Zi){if(ke.setValue(Y,"toneMappingExposure",T.toneMappingExposure),re.needsLights&&ce(Mn,ds),St&&j.fog===!0&&Wt.refreshFogUniforms(Mn,St),Wt.refreshMaterialUniforms(Mn,j,Z,ot,v.state.transmissionRenderTarget[C.id]),re.needsLights&&re.numLightProbeGrids>0){let en=M,pn=0;for(let Di of v.state.lightProbeGridArray)Di.texture!==null&&(en.textures[pn]=Di.texture,en.min[pn]=Di.boundingBox.min,en.max[pn]=Di.boundingBox.max,en.resolution[pn]=Di.resolution,pn++);for(let Di in en)en[Di].length=pn;Mn.probesSH.value=en.textures,Mn.probesMin.value=en.min,Mn.probesMax.value=en.max,Mn.probesResolution.value=en.resolution}fr.upload(Y,ie(re),Mn,Jt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(fr.upload(Y,ie(re),Mn,Jt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ke.setValue(Y,"center",it.center),ke.setValue(Y,"modelViewMatrix",it.modelViewMatrix),ke.setValue(Y,"normalMatrix",it.normalMatrix),ke.setValue(Y,"modelMatrix",it.matrixWorld),j.uniformsGroups!==void 0){let en=j.uniformsGroups;for(let pn=0,Di=en.length;pn<Di;pn++){let _u=en[pn];ae.update(_u,Tn),ae.bind(_u,Tn)}}return Tn}function ce(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.sunLights.needsUpdate=J,C.sunLightShadows.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Ue(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(C,J,ct){let j=Nt.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Nt.get(C.texture).__webglTexture=J,Nt.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ct,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let ct=Nt.get(C);ct.__webglFramebuffer=J,ct.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,ct=0){N=C,z=J,k=ct;let j=null,it=!1,St=!1;if(C){let Bt=Nt.get(C);if(Bt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(Y.FRAMEBUFFER,Bt.__webglFramebuffer),D.copy(C.viewport),B.copy(C.scissor),q=C.scissorTest,At.viewport(D),At.scissor(B),At.setScissorTest(q),U=-1;return}else if(Bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(C);else if(Bt.__hasExternalTextures)Jt.rebindTextures(C,Nt.get(C.texture).__webglTexture,Nt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let de=C.depthTexture;if(Bt.__boundDepthTexture!==de){if(de!==null&&Nt.has(de)&&(C.width!==de.image.width||C.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(C)}}let Kt=C.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(St=!0);let Qt=Nt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qt[J])?j=Qt[J][ct]:j=Qt[J],it=!0):C.samples>0&&Jt.useMultisampledRTT(C)===!1?j=Nt.get(C).__webglMultisampledFramebuffer:Array.isArray(Qt)?j=Qt[ct]:j=Qt,D.copy(C.viewport),B.copy(C.scissor),q=C.scissorTest}else D.copy(nt).multiplyScalar(Z).floor(),B.copy(ft).multiplyScalar(Z).floor(),q=pt;if(ct!==0&&(j=R),At.bindFramebuffer(Y.FRAMEBUFFER,j)&&At.drawBuffers(C,j),At.viewport(D),At.scissor(B),At.setScissorTest(q),it){let Bt=Nt.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+J,Bt.__webglTexture,ct)}else if(St){let Bt=J;for(let Kt=0;Kt<C.textures.length;Kt++){let Qt=Nt.get(C.textures[Kt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Kt,Qt.__webglTexture,ct,Bt)}}else if(C!==null&&ct!==0){let Bt=Nt.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Bt.__webglTexture,ct)}U=-1};function Te(C){let J=Nt.get(C);return(J.__readFormat!==C.format||J.__readType!==C.type)&&(J.__readFormat=C.format,J.__readType=C.type,J.__formatReadable=fe.textureFormatReadable(C.format),J.__typeReadable=fe.textureTypeReadable(C.type)),J}this.readRenderTargetPixels=function(C,J,ct,j,it,St,Dt,Bt=0){if(!(C&&C.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Kt=Kt[Dt],Array.isArray(Kt)&&(Kt=Kt[0])),Kt){At.bindFramebuffer(Y.FRAMEBUFFER,Kt);try{let Qt=C.textures[Bt],de=Qt.format,Ae=Qt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt);let te=Te(Qt);if(te.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-j&&ct>=0&&ct<=C.height-it&&Y.readPixels(J,ct,j,it,Ot.convert(de),Ot.convert(Ae),St)}finally{let Qt=N!==null?Nt.get(N).__webglFramebuffer:null;At.bindFramebuffer(Y.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(C,J,ct,j,it,St,Dt,Bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Nt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Kt=Kt[Dt],Array.isArray(Kt)&&(Kt=Kt[0])),Kt)if(J>=0&&J<=C.width-j&&ct>=0&&ct<=C.height-it){At.bindFramebuffer(Y.FRAMEBUFFER,Kt);let Qt=C.textures[Bt],de=Qt.format,Ae=Qt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Bt);let te=Te(Qt);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ce),Y.bufferData(Y.PIXEL_PACK_BUFFER,St.byteLength,Y.STREAM_READ),Y.readPixels(J,ct,j,it,Ot.convert(de),Ot.convert(Ae),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Ke=N!==null?Nt.get(N).__webglFramebuffer:null;At.bindFramebuffer(Y.FRAMEBUFFER,Ke);let qe=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Ff(Y,qe,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ce),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,St),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Ce),Y.deleteSync(qe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,ct=0){let j=Math.pow(2,-ct),it=Math.floor(C.image.width*j),St=Math.floor(C.image.height*j),Dt=J!==null?J.x:0,Bt=J!==null?J.y:0;Jt.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ct,0,0,Dt,Bt,it,St),At.unbindTexture()},this.copyTextureToTexture=function(C,J,ct=null,j=null,it=0,St=0){let Dt,Bt,Kt,Qt,de,Ae,te,Ce,Ke,qe=C.isCompressedTexture?C.mipmaps[St]:C.image;if(ct!==null)Dt=ct.max.x-ct.min.x,Bt=ct.max.y-ct.min.y,Kt=ct.isBox3?ct.max.z-ct.min.z:1,Qt=ct.min.x,de=ct.min.y,Ae=ct.isBox3?ct.min.z:0;else{let ke=Math.pow(2,-it);Dt=Math.floor(qe.width*ke),Bt=Math.floor(qe.height*ke),C.isDataArrayTexture?Kt=qe.depth:C.isData3DTexture?Kt=Math.floor(qe.depth*ke):Kt=1,Qt=0,de=0,Ae=0}j!==null?(te=j.x,Ce=j.y,Ke=j.z):(te=0,Ce=0,Ke=0);let We=Ot.convert(J.format),En=Ot.convert(J.type),re;J.isData3DTexture?(Jt.setTexture3D(J,0),re=Y.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Jt.setTexture2DArray(J,0),re=Y.TEXTURE_2D_ARRAY):(Jt.setTexture2D(J,0),re=Y.TEXTURE_2D),At.activeTexture(Y.TEXTURE0),At.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,J.flipY),At.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),At.pixelStorei(Y.UNPACK_ALIGNMENT,J.unpackAlignment);let Dn=At.getParameter(Y.UNPACK_ROW_LENGTH),He=At.getParameter(Y.UNPACK_IMAGE_HEIGHT),fs=At.getParameter(Y.UNPACK_SKIP_PIXELS),Tn=At.getParameter(Y.UNPACK_SKIP_ROWS),Za=At.getParameter(Y.UNPACK_SKIP_IMAGES);At.pixelStorei(Y.UNPACK_ROW_LENGTH,qe.width),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,qe.height),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,Qt),At.pixelStorei(Y.UNPACK_SKIP_ROWS,de),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ae);let Zi=C.isDataArrayTexture||C.isData3DTexture,ds=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let ke=Nt.get(C),Mn=Nt.get(J),li=Nt.get(ke.__renderTarget),en=Nt.get(Mn.__renderTarget);At.bindFramebuffer(Y.READ_FRAMEBUFFER,li.__webglFramebuffer),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let pn=0;pn<Kt;pn++)Zi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Nt.get(C).__webglTexture,it,Ae+pn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Nt.get(J).__webglTexture,St,Ke+pn)),Y.blitFramebuffer(Qt,de,Qt+Dt,de+Bt,te,Ce,te+Dt,Ce+Bt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(it!==0||C.isRenderTargetTexture||Nt.has(C)){let ke=Nt.get(C),Mn=Nt.get(J);At.bindFramebuffer(Y.READ_FRAMEBUFFER,A),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,V);for(let li=0;li<Kt;li++)Zi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ke.__webglTexture,it,Ae+li):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ke.__webglTexture,it),ds?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Mn.__webglTexture,St,Ke+li):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mn.__webglTexture,St),it!==0?Y.blitFramebuffer(Qt,de,Qt+Dt,de+Bt,te,Ce,te+Dt,Ce+Bt,Y.COLOR_BUFFER_BIT,Y.NEAREST):ds?Y.copyTexSubImage3D(re,St,te,Ce,Ke+li,Qt,de,Dt,Bt):Y.copyTexSubImage2D(re,St,te,Ce,Qt,de,Dt,Bt);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ds?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(re,St,te,Ce,Ke,Dt,Bt,Kt,We,En,qe.data):J.isCompressedArrayTexture?Y.compressedTexSubImage3D(re,St,te,Ce,Ke,Dt,Bt,Kt,We,qe.data):Y.texSubImage3D(re,St,te,Ce,Ke,Dt,Bt,Kt,We,En,qe):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,St,te,Ce,Dt,Bt,We,En,qe.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,St,te,Ce,qe.width,qe.height,We,qe.data):Y.texSubImage2D(Y.TEXTURE_2D,St,te,Ce,Dt,Bt,We,En,qe);At.pixelStorei(Y.UNPACK_ROW_LENGTH,Dn),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,He),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,fs),At.pixelStorei(Y.UNPACK_SKIP_ROWS,Tn),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,Za),St===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Y.generateMipmap(re),At.unbindTexture()},this.initRenderTarget=function(C){Nt.get(C).__webglFramebuffer===void 0&&Jt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Jt.setTextureCube(C,0):C.isData3DTexture?Jt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Jt.setTexture2DArray(C,0):Jt.setTexture2D(C,0),At.unbindTexture()},this.resetState=function(){z=0,k=0,N=null,At.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};var yt=Math.PI*2,F=(i,t,e)=>new rt(i,t,e),dt=(i,t,e)=>i+(t-i)*e,he=(i,t,e)=>Math.min(e,Math.max(t,i)),Et=(i,t,e)=>{let n=he((e-i)/(t-i),0,1);return n*n*(3-2*n)},De=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Td=new Map,O=i=>{let t=Td.get(i);return t||Td.set(i,t=new mt(i)),t},et=(i,t,e)=>new mt().lerpColors(O(i),O(t),e),$e=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[a,o]=i[s],[h,c]=i[r];o>e!=c>e&&t<(h-a)*(e-o)/(c-o)+a&&(n=!n)}return n},Sn=(i,t,e)=>Math.min(...i.map(([n,s],r)=>{let[a,o]=i[(r+1)%i.length],h=a-n,c=o-s,l=he(((t-n)*h+(e-s)*c)/(h*h+c*c||1),0,1);return Math.hypot(t-n-h*l,e-s-c*l)}));function hn(i){let t=0,e=0;i.forEach(([l,u],f)=>{let[d,m]=i[(f+1)%i.length],x=Math.hypot(d-l,m-u);x>t&&(t=x,e=Math.atan2(m-u,d-l))});let n=[Math.cos(e),Math.sin(e)],s=[-n[1],n[0]],r=i.map(l=>l[0]*n[0]+l[1]*n[1]),a=i.map(l=>l[0]*s[0]+l[1]*s[1]),o=[Math.min(...r),Math.min(...a)],h=[Math.max(...r),Math.max(...a)],c=[(o[0]+h[0])/2,(o[1]+h[1])/2];return{a:e,u:n,v:s,L:h[0]-o[0],W:h[1]-o[1],at:(l,u)=>[n[0]*(c[0]+l)+s[0]*(c[1]+u),n[1]*(c[0]+l)+s[1]*(c[1]+u)],to:(l,u)=>[l*n[0]+u*n[1]-c[0],l*s[0]+u*s[1]-c[1]]}}var xe=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}vertex(t,e,n,s,r){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.uv.push(n,s),this.c.push(r.r,r.g,r.b),this.p.length/3-1}tube(t,e,n,s=6,r=1){let a=this.p.length/3,o=t.length-1,h=F(1,0,0),c=0;t.forEach((l,u)=>{let f=t[Math.min(u+1,o)].clone().sub(t[Math.max(u-1,0)]).normalize();u&&(c+=l.distanceTo(t[u-1])),Math.abs(f.dot(h))>.95&&(h=Math.abs(f.y)<.9?F(0,1,0):F(0,0,1)),h=h.clone().addScaledVector(f,-h.dot(f)).normalize();let d=f.clone().cross(h),m=typeof e=="function"?e(u/o):e[u],x=n.isColor?n:n(u/o);for(let p=0;p<=s;p++){let g=p/s*yt,_=h.clone().multiplyScalar(Math.cos(g)).addScaledVector(d,Math.sin(g));this.vertex(l.clone().addScaledVector(_,m),_,p/s*r,c*r,x)}});for(let l=0;l<o;l++)for(let u=0;u<s;u++){let f=a+l*(s+1)+u,d=f+s+1;this.i.push(f,f+1,d,d,f+1,d+1)}return this}face(t,e,n=1){let s=t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize(),r=this.p.length/3,a=t[1].clone().sub(t[0]).normalize(),o=s.clone().cross(a);t.forEach(h=>{let c=h.clone().sub(t[0]);this.vertex(h,s,c.dot(a)*n,c.dot(o)*n,e)});for(let h=1;h<t.length-1;h++)this.i.push(r,r+h,r+h+1);return this}done(){let t=new tn;return t.setAttribute("position",new Ye(new Float32Array(this.p),3)),t.setAttribute("normal",new Ye(new Float32Array(this.n),3)),t.setAttribute("uv",new Ye(new Float32Array(this.uv),2)),t.setAttribute("color",new Ye(new Float32Array(this.c),3)),t.setIndex(this.i),t}};function on(i,t){let e=De(t),n=i,s=Float32Array.from({length:n*n},e);return(r,a)=>{let o=Math.floor(r),h=Math.floor(a),c=r-o,l=a-h,u=c*c*(3-2*c),f=l*l*(3-2*l),d=(m,x)=>s[(x%n+n)%n*n+(m%n+n)%n];return dt(dt(d(o,h),d(o+1,h),u),dt(d(o,h+1),d(o+1,h+1),u),f)}}var Ad=new Map;function bn(i,t,e,n,s=!0){let r=Ad.get(i);if(!r){Ad.set(i,r=new Uint8Array(t*e*4));let o=n();for(let h=0;h<e;h++)for(let c=0;c<t;c++){let l=o(c/t,h/e),u=(h*t+c)*4;r[u]=he(l[0],0,1)*255,r[u+1]=he(l[1],0,1)*255,r[u+2]=he(l[2],0,1)*255,r[u+3]=255}}let a=new _s(r,t,e,jn);return a.colorSpace=Nn,a.generateMipmaps=!0,a.minFilter=gi,a.magFilter=yn,a.anisotropy=4,s&&(a.wrapS=a.wrapT=js),a.needsUpdate=!0,a}var Ta=i=>{let t=on(64,3),e=on(64,8),n=512,s=Ta.base??(Ta.base=(()=>{let r=De(17),a=new Float32Array(n*n*3);for(let o=0;o<n;o++)for(let h=0;h<n;h++){let c=h/n,l=o/n,u=t(c*4,l*4),f=t(c*16,l*16),d=t(c*64,l*64),m=e(c*64+.5,l*64+.5),x=(o*n+h)*3;a[x]=.8+(u-.5)*.14+(f-.5)*.16+(d-.5)*.2+(r()-.5)*.22,a[x+1]=u*.4+f*.3+m*.3,a[x+2]=m}return a})());return bn("soil"+i,n,n,()=>(r,a)=>{let o=(Math.round(a*n)*n+Math.round(r*n))*3,h=s[o],c=s[o+2],l=Et(.55-i*.65,1.1-i*.65,s[o+1])*.85;return[dt(.95*h,.74*h+c*.05,l),dt(.86*h,.82*h+c*.06,l),dt(.75*h,.58*h,l)]})},Rd=()=>bn("roof",64,64,()=>(i,t)=>{let e=t*4%1,n=(i*4+Math.floor(t*4)%2*.5)%1,s=.95-Et(.75,1,e)*.45-Et(.1,0,Math.min(n,1-n))*.18;return[s,s,s]});function Qn(i,{glow:t=0,warm:e=[1,1,1]}={}){return i.onBeforeCompile=n=>{n.uniforms.glow={value:t},n.uniforms.warm={value:new mt(...e)},n.fragmentShader=n.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`#include <lights_lambert_pars_fragment>
      uniform float glow; uniform vec3 warm;
      void RE_Through( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
        float d=dot( geometryNormal, directLight.direction );
        reflectedLight.directDiffuse += ( saturate( d ) + glow * saturate( -d ) * warm ) * directLight.color * BRDF_Lambert( material.diffuseColor );
      }
      #undef RE_Direct
      #define RE_Direct RE_Through`)},i.customProgramCacheKey=()=>"lit"+t+e,i}var Ve=class{constructor(t,e,n,{from:s=0,to:r=1/0,shadow:a=!1,receive:o=!0}={}){Object.assign(this,{scene:t,geometry:e,material:n,from:s,to:r,shadow:a,receive:o,n:0,room:256,m:new Float32Array(4096),c:new Float32Array(768),at:new Float32Array(512)})}add({elements:t},e){if(this.n===this.room){let s=(r,a)=>{let o=new Float32Array(this.room*2*a);return o.set(r),o};this.m=s(this.m,16),this.c=s(this.c,3),this.at=s(this.at,2),this.room*=2}let n=this.n++;this.m.set(t,n*16),this.c[n*3]=e.r,this.c[n*3+1]=e.g,this.c[n*3+2]=e.b,this.at[n*2]=t[12],this.at[n*2+1]=t[14]}ready(){let t=this.n;return this.mesh=new ys(this.geometry,this.material,Math.max(1,t)),this.mesh.setColorAt(0,new mt(1,1,1)),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.shadow,this.mesh.receiveShadow=this.receive,this.scene.add(this.mesh),this.fill(this.shadow?null:[]),this}fill(t,[e,n]=[this.from,this.to]){let{m:s,c:r,at:a,mesh:o}=this,h=o.instanceMatrix.array,c=o.instanceColor.array,l=0;for(let u=0;u<this.n;u++){if(t){let f=1/0;for(let d of t)f=Math.min(f,Math.hypot(a[u*2]-d.x,a[u*2+1]-d.z));if(f<e||f>=n)continue}h.set(s.subarray(u*16,u*16+16),l*16),c.set(r.subarray(u*3,u*3+3),l*3),l++}o.count=l,o.visible=l>0;for(let[u,f]of[[o.instanceMatrix,16],[o.instanceColor,3]])u.clearUpdateRanges(),u.addUpdateRange(0,l*f),u.needsUpdate=!0}},Ea={m:new Le,p:F(0,0,0),q:new On,e:new Gn(0,0,0,"YXZ"),s:F(1,1,1)},we=(i,t,e,n,s,r,a,o=a)=>Ea.m.compose(Ea.p.set(i,t,e),Ea.q.setFromEuler(Ea.e.set(n,s,r,"YXZ")),Ea.s.set(a,o,a));function Yh(i,t=!1){let e=new xe,n=new mt(.4,.42,.34),s=new mt(1,1,1),r=new mt(1.25,1.05,.72),a=(o,h,c,l,u,f,d=s,m=0)=>{let x=Math.cos(o),p=Math.sin(o),g=F(x*.4,1,p*.4).normalize(),_=e.p.length/3;if(t){e.vertex(F(u-p*l,m,f+x*l),g,0,0,n),e.vertex(F(u+p*l,m,f-x*l),g,0,0,n),e.vertex(F(u+x*c*.8,m+h*.95,f+p*c*.8),g,0,0,d),e.i.push(_,_+1,_+2);return}[[0,0,1],[.12,.35,1],[.42,.75,.7],[1,1,0]].forEach(([y,M,S],v)=>{let b=v?v<3?n.clone().lerp(s,.45+v*.25):d:n;e.vertex(F(u+x*c*y-p*l*S,m+h*M*(1-.12*y),f+p*c*y+x*l*S),g,0,0,b),S&&e.vertex(F(u+x*c*y+p*l*S,m+h*M*(1-.12*y),f+p*c*y-x*l*S),g,0,0,b)}),e.i.push(_,_+1,_+2,_+2,_+1,_+3,_+2,_+3,_+4,_+4,_+3,_+5,_+4,_+5,_+6)};if(t){for(let o=0;o<22;o++)a(i()*yt,.45+i()*.55,.15+i()*.4,.026+i()*.016,(i()-.5)*.42,(i()-.5)*.42,o<4?r:s);return e.done()}for(let o=0;o<13;o++)a(i()*yt,.45+i()*.4,.15+i()*.45,.016+i()*.012,(i()-.5)*.35,(i()-.5)*.35);for(let o=0;o<4;o++){let h=i()*yt,c=.85+i()*.35,l=(i()-.5)*.3,u=(i()-.5)*.3,f=.12;a(h,c,f,.006,l,u,r);for(let d=0;d<5;d++)a(h+d*1.3,c*.12,.05,.012,l+Math.cos(h)*f*.9,u+Math.sin(h)*f*.9,r,c*(.72+d*.045))}for(let o=0;o<7;o++)a(i()*yt,.16+i()*.2,.2+i()*.16,.05+i()*.03,(i()-.5)*.3,(i()-.5)*.3);return e.done()}function Cd(i){let t=new xe,e=new mt(.42,.44,.38),n=new mt(1,1,1);for(let s=0;s<7;s++){let r=i()*yt,a=.55+i()*.45,o=.15+i()*.5,h=.035,c=(i()-.5)*.35,l=(i()-.5)*.35,u=Math.cos(r),f=Math.sin(r),d=F(u*.3,1,f*.3).normalize(),m=t.p.length/3;t.vertex(F(c-f*h,0,l+u*h),d,0,0,e),t.vertex(F(c+f*h,0,l-u*h),d,0,0,e),t.vertex(F(c+u*o*.4-f*h*.8,a*.6,l+f*o*.4+u*h*.8),d,0,0,n),t.vertex(F(c+u*o*.4+f*h*.8,a*.6,l+f*o*.4-u*h*.8),d,0,0,n),t.vertex(F(c+u*o,a,l+f*o),d,0,0,n),t.i.push(m,m+1,m+2,m+2,m+1,m+3,m+2,m+3,m+4)}return t.done()}var _n=(i,t,e,n=.25)=>{let s=new es(i.map(([c,l])=>new ne(c,l))),r=new Ss(s);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,a.getX(c)*n,a.getZ(c)*n);let h=new me(r,e);return h.position.y=t,h.receiveShadow=!0,h};function tl(i,t,e,n){let s=hn(t),r=new xe,a=De(Math.round(s.L*100)),o=(E,T,I)=>{let[L,R]=s.at(E,T);return F(L,I,-R)},h=s.L/2,c=s.W/2;if(e==="house"){let T=z=>{let k=z/10*Math.PI;return[-Math.cos(k)*c,1.15+Math.sin(k)*Math.min(1.7,c*.62)]},I=new mt("#ffffff"),L=new xe,R=[[-c,0],...Array.from({length:11},(z,k)=>T(k)),[c,0]];for(let z=0;z<R.length-1;z++)r.face([o(-h,R[z][0],R[z][1]),o(h,R[z][0],R[z][1]),o(h,R[z+1][0],R[z+1][1]),o(-h,R[z+1][0],R[z+1][1])],I);for(let z of[-h,h])for(let k=1;k<R.length-1;k++)r.face([o(z,R[0][0],0),o(z,R[k][0],R[k][1]),o(z,R[k+1][0],R[k+1][1])],I);for(let z=-h;z<=h+.01;z+=h*2/Math.round(h*2/1.5))L.tube(R.map(([k,N])=>o(z,k,N)),()=>.02,new mt("#aab3b6"),4);let A=new me(r.done(),n.film);A.castShadow=!!n.wet,i.add(A);let V=new me(L.done(),n.steel);i.add(V);return}let l=r,u=e==="home",f=u?3.3:2.7,d=u?2.3:1.2,m=u?.7:.4,x=u?new mt("#e9e2d3"):new mt("#b9ab95"),p=new mt("#4c5257"),g=u?new mt("#59646e"):new mt("#8d9296");for(let E=0;E<t.length;E++){let T=t[E],I=t[(E+1)%t.length],L=Math.hypot(I[0]-T[0],I[1]-T[1]);zn(t)>0||([T,I]=[I,T]);let A=z=>F(dt(T[0],I[0],z),0,-dt(T[1],I[1],z)),V=F(- -(I[1]-T[1]),0,I[0]-T[0]).normalize();r.face([A(0),A(1),A(1).setY(f),A(0).setY(f)],x);for(let z=0;z<Math.floor(L/3);z++){let k=(z+.5)/Math.floor(L/3),N=.85/L,U=z===0&&E%3===0,G=U?.1:.9,D=2.1,B=V.clone().multiplyScalar(.03);if(r.face([A(k-N).setY(G).add(B),A(k+N).setY(G).add(B),A(k+N).setY(D).add(B),A(k-N).setY(D).add(B)],p),n.trim){let q=.05/L,W=B.clone().multiplyScalar(1.8),H=(Q,ot,Z,K)=>l.face([A(k+Q).setY(Z).add(W),A(k+ot).setY(Z).add(W),A(k+ot).setY(K).add(W),A(k+Q).setY(K).add(W)],n.trim);H(-N-q,-N+q,G,D+.05),H(N-q,N+q,G,D+.05),H(-q*.7,q*.7,G,D),H(-N,N,D-.05,D+.05),H(-N-q,N+q,G-.05,G+.05)}}}let _=h+m,y=c+m,M=u?Math.max(.4,h-c):_,S=new xe,v=f-.05,b=f+d,w=(E,T,I)=>o(E,T,I);S.face([w(-_,-y,v),w(_,-y,v),w(M,0,b),w(-M,0,b)],g,.8),S.face([w(_,y,v),w(-_,y,v),w(-M,0,b),w(M,0,b)],g,.8),S.face([w(_,-y,v),w(_,y,v),w(M,0,b)],g,.8),S.face([w(-_,y,v),w(-_,-y,v),w(-M,0,b)],g,.8);for(let[E,T]of[[r,n.plain],[S,n.roof]]){let I=new me(E.done(),T);I.castShadow=I.receiveShadow=!0,i.add(I)}}var zn=i=>i.reduce((t,[e,n],s)=>{let[r,a]=i[(s+1)%i.length];return t+e*a-r*n},0)/2;function Id(i,t,e,n=190,s=1){let r=new xe,a=on(64,21),o=720,h=new mt(t),c=h.clone().lerp(new mt("#ffffff"),.12),l=f=>{let d=f*64/o;return(2+5*Math.pow(a(d,1.5),1.6)+2.6*a(d*4,4.5)+1.6*a(d*11.25,7.5))*s},u=(f,d,m)=>F(e.x+Math.cos(f/o*yt)*m,d,e.z+Math.sin(f/o*yt)*m);for(let f=0;f<o;f++){let d=r.p.length/3,m=F(0,1,0);r.vertex(u(f,-1,n),m,0,0,h),r.vertex(u(f+1,-1,n),m,0,0,h),r.vertex(u(f+1,l((f+1)%o),n),m,0,0,c),r.vertex(u(f,l(f),n),m,0,0,c),r.i.push(d,d+1,d+2,d,d+2,d+3)}i.add(new me(r.done(),new si({vertexColors:!0,side:Re,fog:!1})))}var Zh=`uniform vec3 top,low,sun,warm;uniform float cover;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec3 heaven(vec3 v){float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.75,y),.62));
      vec2 p=v.xz/(y+.22)*1.5;float q=n(p)*.5+n(p*2.1+4.)*.27+n(p*4.3+9.)*.15+n(p*9.+2.)*.08;c=mix(c,vec3(1.),smoothstep(.50,.78,q)*.62*smoothstep(.02,.22,y)*(1.-cover));
      c=mix(c,mix(low,top,smoothstep(.0,.55,y)*.9)*mix(1.,.80+.44*q,smoothstep(.0,.25,y)),cover);
      float s=max(dot(v,sun),0.);c+=warm*(pow(s,900.)*6.+pow(s,40.)*.22+pow(s,6.)*.08);
      return c;}`,Pd=(i,t,e,n,s=0)=>new me(new tn().copy(T2()),new Hn({side:Re,depthWrite:!1,fog:!1,uniforms:{top:{value:new mt(i)},low:{value:new mt(t)},sun:{value:e},warm:{value:new mt(n)},cover:{value:s}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;
${Zh}
    void main(){vec3 c=heaven(normalize(d));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));function T2(){let i=new xe,t=new mt(1,1,1);for(let e=0;e<=12;e++)for(let n=0;n<=24;n++){let s=e/12*Math.PI,r=n/24*yt,a=F(Math.sin(s)*Math.cos(r),Math.cos(s),Math.sin(s)*Math.sin(r)).multiplyScalar(400);i.vertex(a,a,0,0,t)}for(let e=0;e<12;e++)for(let n=0;n<24;n++){let s=e*25+n,r=s+25;i.i.push(s,r,s+1,r,r+1,s+1)}return i.done()}function Ld(i){let t=23.4*Math.sin((i*30.4-96)/365*yt)*Math.PI/180,e=36.3*Math.PI/180,n=-28*Math.PI/180,s=Math.sin(e)*Math.sin(t)+Math.cos(e)*Math.cos(t)*Math.cos(n),r=-Math.cos(t)*Math.sin(n),a=Math.cos(e)*Math.sin(t)-Math.sin(e)*Math.cos(t)*Math.cos(n);return F(r,s,-a).normalize()}var Ia={};xl(Ia,{airs:()=>U2,grow:()=>Ca,months:()=>N2,stageAt:()=>Ra,stands:()=>F2});var el=()=>bn("leaf",256,256,()=>(i,t)=>{let e=el.g??(el.g=on(32,5)),n=Math.abs(i-.5)*2,s=t-Math.pow(n,1.25)*.46+.06,r=(s*6.2%1+1)%1,a=Math.min(r,1-r)/6.2,o=Et(.03,.006,n),h=Et(.01,.002,a)*Et(1.05,.5,n)*.75,c=(s*31%1+1)%1,l=Et(.12,.02,Math.min(c,1-c))*.1,u=(e(i*31,t*31)-.5)*.09+(e(i*7,t*7)-.5)*.16,f=.05*Math.cos(r*yt),d=.8+u-f*.8+l*.4+Math.max(o,h)*.17;return[d+Math.max(o,h)*.06,d+.01,d-.03]},!1),A2=()=>{let i=on(32,9);return bn("bark",128,256,()=>(t,e)=>{let n=i(t*16,e*6)*.5+i(t*32,e*16)*.3+i(t*8,e*32)*.2,s=.55+n*.6-Et(.62,.72,i(t*16+7,e*5))*.28;return[s,s*.97,s*.93]})};function Ud(i,t){let e=new xe,n=new mt(1,1,1),s=F(0,1,0),r=i.length,a=[e.vertex(F(0,-t*.4,-.42),s,.5,.42,n)];i.forEach(([o,h])=>a.push(e.vertex(F(o,t*(o*o*2.2+Math.abs(h+.45)*.25),-h),F(-o*t*3,1,0).normalize(),.5+o*.94,h*.96+.02,n)));for(let o=0;o<r;o++)e.i.push(a[0],a[1+o],a[1+(o+1)%r]);return e.done()}var Jh=i=>Array.from({length:i},(t,e)=>{let n=e/i*yt,s=Math.exp(-Math.pow(Math.min(n,yt-n)/.36,2)),r=.52*(1-.44*s-.03*Math.cos(n*2)+.035*Math.exp(-Math.pow((n-Math.PI)/.3,2)));return[-Math.sin(n)*r,.49-Math.cos(n)*r]}),R2=()=>Ud(Jh(14),.22);function C2(){let i=new xe,t=26,e=new mt(1,1,1),n=Jh(t),s=(o,h,c,l)=>.22*(o*o*2.2+Math.abs(h-.45)*.25)*l+.018*Math.sin(c*7)*l*l-.09*(1-l)*.6,r=[],a=i.vertex(F(0,-.055,-.42),F(0,1,0),.5,.42,e);for(let o of[.55,1])n.forEach(([h,c],l)=>{let u=h*o,f=dt(.42,c,o);r.push(i.vertex(F(u,s(u,f,l/t*yt,o),-f),F(-u*.66,1,(f-.45)*.2).normalize(),.5+u*.94,f*.96+.02,e))});for(let o=0;o<t;o++){let h=(o+1)%t;i.i.push(a,r[o],r[h],r[o],r[t+o],r[t+h],r[o],r[t+h],r[h])}return i.done()}var I2=()=>Ud(Jh(8),.2);function Dd(i,t){let e=new xe,n=[],s=new mt(1,1,1),r=new mt(.62,.6,.56);for(let c=0;c<=t;c++){let l=c/t*Math.PI,u=Math.sin(l)*.5,f=-.64+Math.cos(l)*.64;for(let d=0;d<=i;d++){let m=d/i*yt,x=F(Math.cos(m)*Math.sin(l),Math.cos(l)*.8,Math.sin(m)*Math.sin(l)).normalize();n.push(e.vertex(F(Math.cos(m)*u,f,Math.sin(m)*u),x,d/i,c/t,c===t?r:s))}}for(let c=0;c<t;c++)for(let l=0;l<i;l++){let u=n[c*(i+1)+l],f=n[(c+1)*(i+1)+l];e.i.push(u,u+1,f,f,u+1,f+1)}let a=new mt(.55,.52,.36),o=F(0,1,0),h=e.p.length/3;return[[.035,-.02,0],[-.035,-.02,.03],[0,-.02,-.035],[0,1.25,0]].forEach(([c,l,u])=>e.vertex(F(c,l,u),o,0,0,a)),e.i.push(h,h+3,h+1,h+1,h+3,h+2,h+2,h+3,h),e.done()}function Nd(i=!0){let t=new xe,e=new mt("#fffdf2"),n=new mt("#f0e6bd"),s=new mt("#e2b43a"),r=F(0,-1,0);for(let a=0;a<6;a++){let o=a/6*yt,h=(l,u,f)=>F(Math.cos(o+u)*l,f,Math.sin(o+u)*l),c=t.p.length/3;[[.05,0,0,n],[.34,-.46,-.1,e],[.5,-.26,-.18,e],[.5,.26,-.18,e],[.34,.46,-.1,e]].forEach(([l,u,f,d])=>t.vertex(h(l,u,f),r,0,0,d)),t.i.push(c,c+1,c+2,c,c+2,c+3,c,c+3,c+4)}for(let a=0;i&&a<14;a++){let o=a*2.4,h=.09+.09*(a%3)/2,c=F(Math.cos(o)*h,-.16,Math.sin(o)*h),l=.022,u=t.p.length/3;[[l,0,0],[-l,0,l],[-l,0,-l],[0,-l*2,0]].forEach(([f,d,m])=>t.vertex(F(c.x+f,c.y+d,c.z+m),r,0,0,s)),t.i.push(u,u+1,u+3,u+1,u+2,u+3,u+2,u,u+3)}return t.done()}var Je=1.82,Aa=[{leaf:0,grass:["#8f8a55","#b5a874",9,.1],soil:.12,floor:"#d6c8b2",dim:1},{leaf:34,size:.095,hue:["#97bd5c","#c0d888"],glow:1.15,grass:["#6b8f4a","#98b56c",24,.17],soil:.72,floor:"#cfcdb2",dim:.95},{leaf:86,size:.18,hue:["#5a8f43","#8fb863"],glow:1,grass:["#5c8a44","#88ac60",24,.2],soil:.8,floor:"#c9cbae",dim:.66,flower:9},{leaf:100,size:.2,hue:["#42743a","#6f9c50"],glow:.85,grass:["#517c3f","#7a9c57",22,.18],soil:.75,floor:"#c2c5a8",dim:.55,fruit:11,ripe:0},{leaf:62,size:.2,hue:["#8c9c58","#d6c076"],glow:1,grass:["#6b8238","#a09f56",16,.15],soil:.5,floor:"#d1c8ab",dim:.72,fruit:12,ripe:1}];function P2(i,t,e,n,s,r,a={}){let o=a.age==="old",h=a.age==="young",c=o?1.45:h?.5:1,l=Math.min(1,2200/Math.abs(zn(t)));l<1&&(e={...e,leaf:e.leaf*l,size:e.size/Math.sqrt(l),fruit:e.fruit&&e.fruit*l,flower:e.flower&&e.flower*l,grass:e.grass&&e.grass.map((Z,K)=>K===2?Z*l:Z)});let u=hn(t),f=De(71+Math.round(u.L*10)),d=Math.max(1,Math.round(u.W/5)),m=u.W/d,x=Math.max(1,Math.round(u.L/6)),p=u.L/x,g=(Z,K,st=0)=>{let[nt,ft]=u.at(Z,K);return $e(t,nt,ft)&&(!st||Sn(t,nt,ft)>st)},_=(Z,K)=>{let[st,nt]=u.at(Z,K);return[st,-nt]},y=new mt(o?"#80776f":"#8f8276"),M=new mt(o?"#8d827a":"#a39587"),S=-u.a,v=[],b=new mt(e.ripe?"#8a7a52":"#8ea562"),w=(Z,K)=>{let st=De(Z),nt=new xe,ft=[],pt=p/2+.15,xt=st()*6;for(let _t=0;_t<=9;_t++)ft.push(F(.05*Math.sin(_t*.9+xt),-.05+_t*(Je-.1)/9,.05*Math.cos(_t*.7+xt)));let ut=_t=>y.clone().lerp(M,_t);nt.tube(ft,_t=>c*(.085-.022*_t+.05*Math.exp(-_t*9)),ut(.05),K?9:6,2);let ht=[];for(let _t of[-1,1]){let zt=[];for(let Lt=0;Lt<=8;Lt++){let Ct=Lt/8;zt.push(F(_t*pt*Ct+ft[9].x*(1-Ct),Je-.13+.15*Et(0,.25,Ct)+.015*Math.sin(Lt*2.1+xt),ft[9].z*(1-Ct)+.05*Math.sin(Lt*1.3+_t+xt)))}nt.tube(zt,Lt=>c*(.052-.026*Lt),ut(.12),K?7:5,2);let Gt=K?9:7;for(let Lt=0;Lt<Gt;Lt++)for(let Ct of[-1,1]){if(n.pruned&&(Lt*2+(Ct>0))%5===4||h&&(Lt+(Ct>0))%2)continue;let Pt=(Lt+.35+st()*.3)/Gt,Ht=zt[Math.round(Pt*8)].clone(),Y=(n.pruned?.84+st()*.14:.92+st()*.25)*m/2,ge=[],ee=K?7:4,fe=st()*6,At=(st()-.5)*(n.pruned?.25:.9);Ht.x=_t*pt*Pt;for(let se=0;se<=ee;se++){let Nt=se/ee;ge.push(F(Ht.x+At*Nt*Nt+.025*Math.sin(se*1.4+fe),Je+.02+.05*Et(0,.3,Nt)-(n.pruned?0:.16*Nt*Nt*st())+.02*Math.sin(se*2+fe),Ht.z+Ct*Y*Nt))}if(nt.tube(ge,se=>.0112-.006*se,se=>ut(.45+.55*se),K?5:3,1),ht.push(ge),K&&e.leaf)for(let se=1;se<=ee;se++)for(let Nt of[-1,1]){let Jt=ge[se],X=(e.size<.12?.3:.36)*(.6+st()*.6),P=Nt*(.1+st()*.16),at=(st()-.5)*.3;nt.tube([Jt,F(Jt.x+P*.4,Jt.y+X*.6,Jt.z+at*.4),F(Jt.x+P,Jt.y+X,Jt.z+at)],[.006,.0045,.002],b,3,1)}if(K&&!e.leaf)for(let se=1;se<=ee*2;se++){let Nt=se/(ee*2),Jt=ge[Math.floor(Nt*ee)].clone().lerp(ge[Math.min(ee,Math.floor(Nt*ee)+1)],Nt*ee%1);nt.tube([Jt,F(Jt.x+(se%2?.016:-.016),Jt.y+.018,Jt.z)],[.009,.003],M,4,1)}}if(!n.pruned&&!e.leaf&&(K||o))for(let Lt=0;Lt<(o?K?40:16:h?2:5);Lt++){let Ct=zt[Math.min(8,1+Lt%6+Math.floor(st()*2))].clone(),Pt=[Ct.clone()],Ht=.5+st()*.6,Y=(st()-.5)*.8,ge=(st()-.5)*.9;if(o){Ct.z+=(st()-.5)*m*.8,Pt[0]=Ct.clone();let ee=st()*yt,fe=.6+st()*1.3,At=.06+st()*st()*.62,se=st()*6,Nt=K?9:5;for(let Jt=1;Jt<=Nt;Jt++){let X=Jt/Nt;Pt.push(F(Ct.x+Math.cos(ee+X*(se-3)*.3)*fe*X+.06*Math.sin(X*5+se),Ct.y+At*Math.sin(X*2.7)+.035*Math.sin(X*7+se),Ct.z+Math.sin(ee+X*(se-3)*.3)*fe*X+.06*Math.cos(X*5+se)))}}else for(let ee=1;ee<=4;ee++)Pt.push(F(Ct.x+Y*ee*ee/16,Ct.y+Ht*ee/4,Ct.z+ge*ee*ee/16));nt.tube(Pt,ee=>(o?.0125:.01)-(o?.008:.005)*ee,ut(.8),4,1)}}return nt.done()},E=[1,2,3].map(Z=>[...r?[new Ve(i,w(Z*13,!0),s.bark,{to:9,shadow:!0})]:[],new Ve(i,w(Z*13,!1),s.bark,{from:r?9:0})]),T=[],I=new mt(1,1,1);for(let Z=0;Z<d;Z++)for(let K=0;K<x;K++){let st=-u.L/2+(K+.5)*p,nt=-u.W/2+(Z+.5)*m;if(!g(st,nt,.6))continue;let[ft,pt]=_(st,nt),xt=E[Math.floor(f()*3)],ut=we(ft,0,pt,0,-S+(f()<.5?Math.PI:0),0,1);T.push([ft,pt]),xt.forEach(ht=>ht.add(ut,I.clone().multiplyScalar(.86+f()*.22)))}v.push(...E.flat());let L=new xe,R=new mt(a.post||"#c3c9cb"),A=new mt(a.lean?"#8b9195":"#c3c9cb"),V=[],z=(Z,K)=>V.push(Z.x,Z.y,Z.z,K.x,K.y,K.z),k=(Z,K,st)=>L.tube([F(Z,-.1,K),F(Z,Je,K)],[st,st],R,6);for(let Z=0;Z<d;Z++)for(let K=0;K<=x;K++){let st=-u.L/2+K*p,nt=-u.W/2+(Z+.5)*m;if(g(st,nt,.5)){let[ft,pt]=_(st,nt);k(ft,pt,.021)}}t.forEach(([Z,K],st)=>{let[nt,ft]=t[(st+1)%t.length],pt=Math.max(1,Math.round(Math.hypot(nt-Z,ft-K)/3));if(L.tube([F(Z,Je,-K),F(nt,Je,-ft)],[.024,.024],A,6),!a.lean){for(let _t=0;_t<pt;_t++)k(dt(Z,nt,_t/pt),-dt(K,ft,_t/pt),.024);return}let xt=Math.hypot(nt-Z,ft-K)||1,ut=zn(t)>0?1:-1,ht=[(ft-K)/xt*ut,-(nt-Z)/xt*ut];for(let _t=0;_t<pt;_t++){let zt=dt(Z,nt,(_t+.5)/pt),Gt=dt(K,ft,(_t+.5)/pt);L.tube([F(zt-ht[0]*1,-.1,-(Gt-ht[1]*1)),F(zt+ht[0]*.06,Je+.06,-(Gt+ht[1]*.06))],[.036,.036],A,8),z(F(zt,Je,-Gt),F(zt+ht[0]*.55,0,-(Gt+ht[1]*.55)))}});let N=(Z,K,st,nt)=>{let ft=null;for(let pt=Z;pt<=K+1e-6;pt+=st){let xt=pt<K&&nt(pt);xt&&ft===null&&(ft=pt),!xt&&ft!==null&&(N.out(ft,pt-st),ft=null)}ft!==null&&N.out(ft,K)},U=(Z,K)=>{N.out=(st,nt)=>{for(let ft=st;ft<nt-.01;ft+=3){let pt=Math.min(nt,ft+3),[xt,ut]=K?_(ft,Z):_(Z,ft),[ht,_t]=K?_(pt,Z):_(Z,pt);z(F(xt,Je+.015,ut),F(ht,Je+.015,_t))}},K?N(-u.L/2,u.L/2,.5,st=>g(st,Z)):N(-u.W/2,u.W/2,.5,st=>g(Z,st))};for(let Z=-u.W/2+.3;Z<u.W/2;Z+=.6)U(Z,!0);for(let Z=-u.L/2+p/2;Z<u.L/2;Z+=p/2)U(Z,!1);let G=new me(L.done(),s.steel);G.castShadow=!0,i.add(G);let D=new tn;D.setAttribute("position",new Ye(new Float32Array(V),3)),i.add(new mi(D,s.wire)),a.net&&L2(i,t,a.net,s,f);let B=u.L*u.W,q=(Z,K)=>{for(let st=0;st<Z*B;st++){let nt=(f()-.5)*u.L,ft=(f()-.5)*u.W;g(nt,ft)&&K(..._(nt,ft),ft)}},W=new mt(1,1,1),H=Je+.03,Q=r?5:0;if(e.leaf){let Z=new Ve(i,s.leafClose,s.leaf(e),{to:1.9}),K=new Ve(i,s.leafNear,s.leaf(e),{from:1.9,to:Q,shadow:!0}),st=new Ve(i,s.leafFar,s.leaf(e),{from:Q,to:r?14:0}),nt=new Ve(i,s.leafFar,s.leaf(e),{from:r?14:0,shadow:!r}),ft=()=>n.sick&&f()<.3?et("#a07a42","#cfae58",f()):et(e.hue[0],e.hue[1],Math.pow(f(),1.3)).multiplyScalar(.88+f()*.24),pt=e.size<.12,xt=(ht,_t,zt,Gt)=>we(ht,H+Gt,_t,(f()-.5)*(pt?1.6:1)+.12,f()*yt,(f()-.5)*(pt?1.4:.9),zt);r&&q(e.leaf,(ht,_t)=>{let zt=xt(ht,_t,e.size*(.72+f()*.5),(pt?.02:.04)+Math.pow(f(),1.7)*(pt?.34:.42)),Gt=ft();K.add(zt,Gt),Z.add(zt,Gt)});let ut=pt?1.7:2.1;r&&q(e.leaf/(ut*ut)*1.05,(ht,_t)=>st.add(xt(ht,_t,e.size*ut*(.8+f()*.4),.05+f()*.32),ft())),q(e.leaf/(ut*ut*3)*1.1,(ht,_t)=>nt.add(xt(ht,_t,e.size*ut*1.73*(.8+f()*.4),.05+f()*.32),ft())),t.forEach(([ht,_t],zt)=>{let[Gt,Lt]=t[(zt+1)%t.length],Ct=Math.hypot(Gt-ht,Lt-_t);for(let Pt=0;Pt<Ct*e.leaf*.16;Pt++){let Ht=f(),Y=f()*.55,ge=dt(ht,Gt,Ht)+(Lt-_t)/Ct*Y,ee=-(dt(_t,Lt,Ht)-(Gt-ht)/Ct*Y),fe=xt(ge,ee,e.size*(.8+f()*.5),.25-Y*.9+f()*.2),At=ft();(r?K:nt).add(fe,At),r&&(Z.add(fe,At),st.add(fe,At),f()<.4&&nt.add(fe,At))}}),nt.back=!0,v.push(Z,K,st,nt)}let ot=(Z,K)=>!r||r.every(st=>Math.hypot(st.x-Z,st.z-K)>.75);if(e.fruit&&r){let Z=new Ve(i,s.fruitNear,s.fruit,{to:5.5,shadow:!0}),K=new Ve(i,s.fruitFar,s.fruit,{from:5.5,to:15}),st=e.ripe?["#87714f","#a68d66"]:["#8a9458","#a59c6e"],nt=e.ripe?.058:.04,ft=n.reaped?.3:1;q(e.fruit/2.2*ft,(pt,xt)=>{if(!ot(pt,xt))return;let ut=1+Math.floor(f()*3.4);for(let ht=0;ht<ut;ht++){let _t=nt*(.88+f()*.24),zt=we(pt+(f()-.5)*.13,Je-.02-f()*.13,xt+(f()-.5)*.13,(f()-.5)*.5,f()*yt,(f()-.5)*.5,_t,_t*1.02),Gt=et(...st,f());Z.add(zt,Gt),ht%2===0&&K.add(zt,Gt)}}),v.push(Z,K)}if(e.flower&&r){let Z=new Ve(i,s.flowerShape,s.flower,{to:6}),K=new Ve(i,s.flowerFar,s.flower,{from:6,to:18});q(e.flower,(st,nt)=>{if(ot(st,nt)){let ft=we(st,Je-.03-f()*.11,nt,(f()-.5)*.8,f()*yt,(f()-.5)*.8,.068+f()*.018);Z.add(ft,W),f()<.5&&K.add(ft,W)}}),v.push(Z,K)}if(r){let[Z,K,st,nt]=e.grass,ft=new Ve(i,s.tuft,s.grass,{to:7}),pt=new Ve(i,s.tuft,s.grass,{from:7,to:18});if(q(st,(xt,ut)=>ft.add(we(xt,-.01,ut,0,f()*yt,0,nt*(.7+f()*.7),nt*(.6+f()*.8)),et(Z,K,f()))),q(st/7,(xt,ut)=>pt.add(we(xt,-.01,ut,0,f()*yt,0,nt*1.9*(.7+f()*.6),nt*(.7+f()*.6)),et(Z,K,f()))),v.push(ft,pt),n.weedy){let xt=!e.leaf||e.ripe,[ut,ht]=xt?["#8d9a56","#c4b27c"]:["#5f9440","#9cc263"],_t=xt?.62:.92,zt=new Ve(i,s.weed,s.grass,{to:8,shadow:!0}),Gt=new Ve(i,s.weedFar,s.grass,{from:8,to:24}),Lt=on(32,33),Ct=(Pt,Ht)=>.55+.7*Et(.3,.7,Lt(Pt*.35+40,Ht*.35+40));q(9,(Pt,Ht)=>{let Y=Ct(Pt,Ht);f()<Y&&r.every(ge=>Math.hypot(ge.x-Pt,ge.z-Ht)>.55)&&zt.add(we(Pt,-.02,Ht,0,f()*yt,0,_t*(.55+f()*.35),_t*(.45+Y*.45)*(.75+f()*.5)),et(ut,ht,Math.pow(f(),1.2)))}),q(3,(Pt,Ht)=>{let Y=Ct(Pt,Ht);f()<Y&&Gt.add(we(Pt,-.02,Ht,0,f()*yt,0,_t*(.95+f()*.6),_t*(.45+Y*.45)*(.75+f()*.5)),et(ut,ht,Math.pow(f(),1.2)))}),v.push(zt,Gt)}if(n.wet){let xt=new xe,ut=new mt(1,1,1);for(let _t=0;_t<B*.05;_t++){let zt=(f()-.5)*u.L,Gt=(f()-.5)*u.W,Lt=.35+f()*f()*1.5;if(!g(zt,Gt,Lt+.3))continue;let[Ct,Pt]=_(zt,Gt),Ht=18,Y=xt.vertex(F(Ct,.012,Pt),F(0,1,0),0,0,ut),ge=f()*9;for(let ee=0;ee<Ht;ee++){let fe=ee/Ht*yt,At=Lt*(1+.22*Math.sin(fe*2+ge)+.13*Math.sin(fe*3+ge*2)+.07*Math.sin(fe*7+ge));xt.vertex(F(Ct+Math.cos(fe)*At*1.35,.012,Pt+Math.sin(fe)*At),F(0,1,0),0,0,ut)}for(let ee=0;ee<Ht;ee++)xt.i.push(Y,Y+1+(ee+1)%Ht,Y+1+ee)}let ht=new me(xt.done(),s.water);ht.renderOrder=1,i.add(ht)}if(!e.leaf||e.ripe){let xt=new Ve(i,s.leafFar,s.litter,{to:12});q(e.leaf?3:o?30:h?1.2:7,(ut,ht)=>xt.add(we(ut,.012+f()*.02,ht,(f()-.5)*.5,f()*yt,(f()-.5)*.6,(o?.16:.1)+f()*.08),et(...o?["#a8947f","#d6c4ad"]:["#94785a","#c2a883"],f()))),v.push(xt)}if(n.cuttings){let xt=new xe;for(let ht=0;ht<B*.55;ht++){let _t=(f()-.5)*u.L,zt=(f()-.5)*u.W;if(!g(_t,zt,.4))continue;let[Gt,Lt]=_(_t,zt),Ct=f()*yt,Pt=.5+f()*1.1,Ht=[];for(let Y=0;Y<=4;Y++){let ge=Y/4-.5;Ht.push(F(Gt+Math.cos(Ct)*Pt*ge+.05*Math.sin(Y*2+ht),.03+.05*f(),Lt+Math.sin(Ct)*Pt*ge+.05*Math.cos(Y*2+ht)))}xt.tube(Ht,Y=>.011-.005*Y,y.clone().lerp(M,f()),4)}let ut=new me(xt.done(),s.bark);ut.castShadow=ut.receiveShadow=!0,i.add(ut)}e.ripe&&n.reaped&&D2(i,s,r,_,u,f)}return v.forEach(Z=>Z.ready()),{box:u,group:v,trunks:T,wide:m,long:p,rows:d}}function L2(i,t,{color:e="#2a66b0",rolled:n=[],down:s=[],full:r=[]},a,o){let h=new xe,c=new xe;if(t.forEach(([l,u],f)=>{let[d,m]=t[(f+1)%t.length],x=Math.hypot(d-l,m-u),p=Math.max(2,Math.round(x/.45)),g=(M,S,v=0)=>F(dt(l,d,M)+(m-u)/x*v,S,-(dt(u,m,M)-(d-l)/x*v)),_=o()*9,y=M=>.07*Math.abs(Math.sin(M*x/3*Math.PI))+.03*Math.sin(M*x*1.7+_);if(n.includes(f)){h.tube(Array.from({length:p+1},(M,S)=>g(S/p,Je+.14-y(S/p)*1.4,.05*Math.sin(S*1.3+_))),M=>.09+.05*Math.abs(Math.sin(M*x*1.1+_))+.03*Math.sin(M*x*3.1),M=>et(e,"#0f3566",.25+.35*Math.sin(M*x*2.3+_)),7);for(let M=0;M<p;M++)if(o()<.45){let S=M/p,v=(M+1)/p,b=.1+o()*.22;c.face([g(S,Je+.1,.02),g(v,Je+.1,.02),g(v,Je-b*.6,.04),g(S,Je-b,.04)],et(e,"#7fb0e0",o()*.4))}}if(s.includes(f)&&h.tube(Array.from({length:p+1},(M,S)=>{let v=S/p;return g(v,Je-.62+.13*Math.sin(v*x*.9+_)+.05*Math.sin(v*x*2.7),.05)}),M=>.022+.014*Math.sin(M*x*2.1+_),et(e,"#143a66",.4),5),s.includes(f))for(let M=0;M<p;M++){let S=M/p,v=(M+1)/p,b=w=>Je-.62+.13*Math.sin(w*x*.9+_)+.05*Math.sin(w*x*2.7);for(let[w,E]of[[0,.5],[.5,1]])c.face([g(S,dt(Je+.05-y(S),b(S),E),.04+.03*Math.sin(M)),g(v,dt(Je+.05-y(v),b(v),E),.04+.03*Math.sin(M+1)),g(v,dt(Je+.05-y(v),b(v),w),.03),g(S,dt(Je+.05-y(S),b(S),w),.03)],et(e,"#6fa3d8",o()*.35))}if(r.includes(f)){for(let M=0;M<p;M++){let S=M/p,v=(M+1)/p,b=w=>.05+.05*Math.sin(w*x*1.3+_);for(let[w,E]of[[0,.34],[.34,.67],[.67,1]])c.face([g(S,dt(Je+.05-y(S),.12,E),b(S)*(1+E)),g(v,dt(Je+.05-y(v),.12,E),b(v)*(1+E)),g(v,dt(Je+.05-y(v),.12,w),b(v)*(1+w)),g(S,dt(Je+.05-y(S),.12,w),b(S)*(1+w))],et(e,"#6fa3d8",o()*.35))}h.tube(Array.from({length:p+1},(M,S)=>g(S/p,.11,.12)),()=>.02,et(e,"#143a66",.4),4)}}),h.i.length){let l=new me(h.done(),a.plain);l.castShadow=!0,i.add(l)}if(c.i.length){let l=new me(c.done(),new Ie({vertexColors:!0,side:Re,transparent:!0,opacity:.5,depthWrite:!1}));l.renderOrder=3,i.add(l)}}function D2(i,t,e,n,s,r){let a=new xe,o=new mt("#e0ac1f"),h=new Ve(i,t.fruitNear,t.fruit,{}),c=e.reduce((u,f)=>Math.hypot(f.x,f.z)<Math.hypot(u.x,u.z)?f:u);for(let[u,f,d]of[[1.5,-1.4,.2],[2.15,-1.1,-.15],[1.75,-2,1.3]]){let m=F(c.x+u,0,c.z+f),x=.26,p=.18,g=.3,_=(M,S,v)=>F(m.x+M*Math.cos(d)+v*Math.sin(d),S,m.z-M*Math.sin(d)+v*Math.cos(d)),y=(M,S,v,b,w,E)=>{let T=(I,L,R)=>_(I,L,R);a.face([T(M,v,E),T(S,v,E),T(S,b,E),T(M,b,E)],o),a.face([T(S,v,w),T(M,v,w),T(M,b,w),T(S,b,w)],o),a.face([T(S,v,E),T(S,v,w),T(S,b,w),T(S,b,E)],o),a.face([T(M,v,w),T(M,v,E),T(M,b,E),T(M,b,w)],o),a.face([T(M,b,E),T(S,b,E),T(S,b,w),T(M,b,w)],o)};y(-x,x,.02,.04,-p,p);for(let M=0;M<4;M++){let S=.04+M*g/4+.01,v=S+g/4-.02;y(-x,x,S,v,-p,-p+.015),y(-x,x,S,v,p-.015,p),y(-x,-x+.015,S,v,-p,p),y(x-.015,x,S,v,-p,p)}for(let M of[-x,x-.02])for(let S of[-p,p-.02])y(M,M+.02,.02,g+.05,S,S+.02);for(let M=0;M<70;M++){let S=_((r()-.5)*x*1.75,.2+r()*.12,(r()-.5)*p*1.7);h.add(we(S.x,S.y+.05,S.z,r()*3,r()*yt,r()*3,.056),et("#87714f","#a68d66",r()))}}let l=new me(a.done(),t.plain);l.castShadow=l.receiveShadow=!0,i.add(l),h.ready()}var N2=[1,4,5,8,11],U2=[0,1,2,3,4],Ra=i=>i===4?1:i===5?2:i>5&&i<10?3:i===10||i===11?4:0,O2=i=>{if(i.leafNear)return;let t=A2(),e=el(),n=new Map;Object.assign(i,{bark:Qn(new Ie({map:t,vertexColors:!0})),leaf:s=>(n.has(s.glow)||n.set(s.glow,Qn(new Ie({map:e,vertexColors:!0,side:Re}),{glow:s.glow,warm:[1.35,1.4,.75]})),n.get(s.glow)),leafClose:C2(),leafNear:R2(),leafFar:I2(),fruitNear:Dd(8,5),fruitFar:Dd(4,2),flowerShape:Nd(),flowerFar:Nd(!1),fruit:Qn(new Ie({vertexColors:!0}),{glow:.35}),flower:Qn(new Ie({vertexColors:!0,side:Re}),{glow:.8}),litter:new Ie({vertexColors:!0,side:Re,map:e})})};function Ca(i,t,{stage:e,state:n,kit:s,focus:r,own:a}){O2(s);let o=a?.age&&(!Aa[e].leaf||Aa[e].ripe)?{...Aa[e],...a.age==="old"?{floor:"#e0b893",soil:0}:{soil:.35}}:Aa[e],h=n.dry?{...o,floor:"#"+et(o.floor,"#efe2c8",.75).getHexString(),soil:o.soil*.5,grass:[...o.grass.slice(0,2).map(l=>"#"+et(l,"#c9b67c",.6).getHexString()),o.grass[2]*.6,o.grass[3]*.8]}:n.wet?{...o,floor:"#"+et(o.floor,"#5a4a3a",.45).getHexString()}:o,c=r?_n(t,0,s.soil(h.soil,h.floor),.5):_n(t,-.01,s.soil(h.soil,h.floor),.32);return o!==Aa[e]&&a.age==="old"&&c.material.color.set(n.wet?"#6a6260":"#918883"),i.add(c),P2(i,t,h,n,s,r,a)}function F2(i,t){let e=hn(i),n=Math.max(1,Math.round(e.W/5)),s=e.W/n,r=Math.max(1,Math.round(e.L/3)),a=[-e.L/2-2.6,...Array.from({length:r},(c,l)=>-e.L/2+(l+.5)*e.L/r),e.L/2+2.6],o=[-e.W/2-2.6,...n>1?Array.from({length:n-1},(c,l)=>-e.W/2+(l+1)*s):[s*.32],e.W/2+2.6],h=a.map(c=>o.map((l,u)=>{let[f,d]=e.at(c,l),m=e.at(c,l+(u&&u<o.length-1?.55:0));return t(f,d)?null:{x:m[0],z:-m[1],y:0,within:$e(i,f,d)}}));return h.forEach((c,l)=>c.forEach((u,f)=>{u&&(u.links=[[1,0],[-1,0],[0,1],[0,-1]].map(([d,m])=>h[l+d]?.[f+m]).filter(Boolean))})),{box:e,grid:h,pitch:c=>c?.12:.04}}var il={};xl(il,{airs:()=>k2,grow:()=>Ua,land:()=>G2,months:()=>z2,stands:()=>X2});var Is=new mt(1,1,1),wn=(i,[t,e],n=1)=>et(t,e,Math.pow(i(),n));function kn(i,t,e,n,s,r,a,o,h,c,l){let u=Math.cos(t),f=Math.sin(t),d=F(u*.45,1,f*.45).normalize(),m=i.p.length/3;for(let x=0;x<l;x++){let p=x/l,g=n*Math.pow(p,1.7),_=e*(p-o*p*p*p),y=s*(1-p*p*.75),M=h.clone().lerp(c,Et(0,.75,p));i.vertex(F(r+u*g-f*y,_,a+f*g+u*y),d,0,0,M),i.vertex(F(r+u*g+f*y,_,a+f*g-u*y),d,0,0,M)}i.vertex(F(r+u*n,e*(1-o),a+f*n),d,0,0,c);for(let x=0;x<l-1;x++){let p=m+x*2;i.i.push(p,p+1,p+2,p+2,p+1,p+3)}i.i.push(m+l*2-2,m+l*2-1,m+l*2)}function pr(i,t){let e=De(i),n=new xe,s=F(0,1,0);for(let r=0;r<(t?7:12);r++){let a=e()*yt,o=.05+e()*.12,h=t?.007:.0028,c=(e()-.5)*.55,l=(e()-.5)*.55,u=.006+e()*.02,f=Math.cos(a),d=Math.sin(a),m=n.p.length/3,x=et("#cdb67e","#efe0b0",e());for(let[p,g]of[[-1,-1],[-1,1],[1,-1],[1,1]])n.vertex(F(c+f*o*p-d*h*g,u+p*e()*.008,l+d*o*p+f*h*g),s,0,0,x);n.i.push(m,m+1,m+2,m+2,m+1,m+3)}return n.done()}function Kh(i){let t=De(i),e=new xe,n=7,s=.55+t()*.35,r=F((t()-.5)*.5,s,(t()-.5)*.5),a=[],o=[],h=t()*yt;for(let l=0;l<n;l++){let u=h+(l+t()*.7)/n*yt,f=.7+t()*.6;a.push(F(Math.cos(u)*f*.7,s*(.45+t()*.5),Math.sin(u)*f*.7)),o.push(F(Math.cos(u)*f*1.05,-.08,Math.sin(u)*f*1.05))}let c=(l,u,f,d)=>{let m=u.clone().sub(l).cross(f.clone().sub(l)).normalize();m.dot(l.clone().add(u).add(f))<0&&m.negate();let x=new mt(1,1,1).multiplyScalar((.86+t()*.2)*d),p=e.p.length/3;for(let g of[l,u,f])e.vertex(g,m,g.x*.13+i*.1,(g.z+g.y)*.13,g===o[o.indexOf(g)]?x.clone().multiplyScalar(.62):x);e.i.push(p,p+1,p+2)};for(let l=0;l<n;l++){let u=(l+1)%n;c(r,a[u],a[l],1),c(a[l],a[u],o[l],.88),c(o[l],a[u],o[u],.88)}return e.done()}var le=(i,t,e)=>{let n=Math.imul(i+4096,73856093)^Math.imul(t+4096,19349663)^Math.imul(e+1,83492791);return n=Math.imul(n^n>>>15,739982445),n=Math.imul(n^n>>>12,695872825),((n^n>>>15)>>>0)/4294967296},$h=new WeakMap;function B2(i,t){if(!$h.has(i)){let e=Math.ceil(t.L/2),n=Math.ceil(t.W/2),s=new Uint8Array(e*n);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let[o,h]=t.at(-t.L/2+r*2+1,-t.W/2+a*2+1);s[r*n+a]=Sn(i,o,h)<2.1?2:$e(i,o,h)?1:0}$h.set(i,{m:n,kind:s,n:e})}return $h.get(i)}var os=class{constructor(t,e,n,{dp:s,dq:r,rows:a=[0],band:o={p0:-n.L/2,p1:n.L/2,q0:-n.W/2,q1:n.W/2},margin:h=.5,jitter:c=.1,wide:l=c*r,seed:u=1,put:f=()=>{},y:d=0,cast:m=!1,soft:x=0,tiers:p}){let g=a.length;Object.assign(this,{box:n,dp:s,dq:r,rows:a,band:o,jitter:c,wide:l,seed:u,put:f,y:d,cast:m,soft:x,tiers:p,n:Math.ceil((o.p1-o.p0)/s-1e-6),m:Math.ceil((o.q1-o.q0)/r-1e-6)*g}),this.on=new Uint8Array(this.n*this.m);let _=0,y=B2(e,n);for(let M=0;M<this.n;M++)for(let S=0;S<this.m;S++){let[v,b]=this.cell(M,S);if(v>o.p1||b>o.q1)continue;let w=y.kind[Math.min(y.n-1,Math.max(0,Math.floor((v+n.L/2)/2)))*y.m+Math.min(y.m-1,Math.max(0,Math.floor((b+n.W/2)/2)))],E=w===1;if(w===2){let[T,I]=n.at(v,b);E=$e(e,T,I)&&Sn(e,T,I)>h}E&&(this.on[M*this.m+S]=1,_++)}for(let M of p){let S=Math.max(1,Math.ceil(Math.min(_,(M.to===1/0||m&&M===p.at(-1)?_:Math.PI*M.to*M.to/(s*r/g))*2.1)/M.shapes.length*1.25)+16);M.meshes=M.shapes.map(v=>{let b=new ys(v,M.material,S);return b.setColorAt(0,Is),b.frustumCulled=!1,b.count=0,b.visible=!1,b.receiveShadow=!M.plain,b.castShadow=m,t.add(b),b}),M.room=S}this.reach=Math.max(...p.map(M=>M.to))*(1+x/2)}cell(t,e){let n=this.rows.length;return[this.band.p0+(t+.5)*this.dp,this.band.q0+(Math.floor(e/n)+.5)*this.dq+this.rows[e%n]]}ready(){return this.cast&&this.fill(null),this}fill(t){if(!t&&!this.cast)return;let{box:e,band:n,dp:s,dq:r,rows:a,n:o,m:h,on:c,seed:l,reach:u,wide:f}=this,d=a.length,m={s:1,t:1,x:0,z:0,c:Is},x=this.tiers.map(M=>M.meshes.map(()=>0)),p=e.a,g=this.tiers.length-1,_=t?t.map(M=>[M.x,-M.z,...e.to(M.x,-M.z)]):[[0,0,0,0]],y=!t||u===1/0;_.forEach(([,,M,S],v)=>{let b=(E,T,I)=>Math.max(0,Math.floor((E-u-T)/I)),w=(E,T,I,L)=>Math.min(L-1,Math.ceil((E+u-T)/I));for(let E=y?0:b(M,n.p0,s),T=y?o-1:w(M,n.p0,s,o);E<=T;E++)for(let I=y?0:b(S,n.q0,r)*d,L=y?h-1:(w(S,n.q0,r,h/d)+1)*d-1;I<=L;I++){if(!c[E*h+I])continue;let R=n.p0+(E+.5+(le(E,I,l)-.5)*this.jitter)*s,A=n.q0+(Math.floor(I/d)+.5)*r+a[I%d]+(le(E,I,l+1)-.5)*f,V=g;if(t){let Q=1/0,ot=0;if(_.forEach(([,,Z,K],st)=>{let nt=Math.hypot(R-Z,A-K);nt<Q-1e-9&&(Q=nt,ot=st)}),ot!==v||(this.soft&&(Q*=1+(le(E,I,l+6)-.5)*this.soft),V=this.tiers.findIndex(Z=>Q>=Z.from&&Q<Z.to),V<0))continue}m.s=m.t=1,m.c=Is;let[z,k]=e.at(R,A);if(this.put(E,I,m,z,k)===!1)continue;let N=this.tiers[V],U=Math.floor(le(E,I,l+2)*N.meshes.length),G=x[V][U];if(G>=N.room)continue;let D=N.aim?p+N.aim(E,I):N.square?p+(le(E,I,l+3)<.5?Math.PI:0):le(E,I,l+3)*yt,B=Math.cos(D)*m.s,q=Math.sin(D)*m.s,W=N.meshes[U];W.instanceMatrix.array.set([B,0,-q,0,0,m.t,0,0,q,0,B,0,z,typeof this.y=="function"?this.y(R,A):this.y,-k,1],G*16);let H=W.instanceColor.array;H[G*3]=m.c.r,H[G*3+1]=m.c.g,H[G*3+2]=m.c.b,x[V][U]++}}),this.tiers.forEach((M,S)=>M.meshes.forEach((v,b)=>{v.count=x[S][b],v.visible=v.count>0;for(let[w,E]of[[v.instanceMatrix,16],[v.instanceColor,3]])w.clearUpdateRanges(),w.addUpdateRange(0,v.count*E),w.needsUpdate=!0}))}};function mr(i,t){let e=zn(i)>0?1:-1,n=i.length,s=r=>{let[a,o]=i[r],[h,c]=i[(r+1)%n],l=Math.hypot(h-a,c-o)||1;return[-(c-o)/l*e,(h-a)/l*e]};return i.map(([r,a],o)=>{let h=s((o+n-1)%n),c=s(o),l=Math.max(.35,1+h[0]*c[0]+h[1]*c[1]);return[r+(h[0]+c[0])*t/l,a+(h[1]+c[1])*t/l]})}var Pa=(i,{dir:t,air:e},n,s)=>new Hn({uniforms:{top:{value:new mt(e.top)},low:{value:new mt(e.low)},sun:{value:t},warm:{value:new mt(e.disc||e.sun)},cover:{value:e.cover||0},trees:{value:new mt(e.trees)},bed:{value:new mt(n)},shade:{value:s}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform vec3 trees,bed;uniform float shade;
    ${Zh}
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
    }`}),La=(i,t,e)=>{let n=new Ss(new es(i.map(([r,a])=>new ne(r,a))));n.rotateX(-Math.PI/2);let s=new me(n,e);return s.position.y=t,s},Od=()=>bn("crack",512,512,()=>{let i=De(23),t=7,e=Array.from({length:t*t},(s,r)=>[(r%t+.15+i()*.7)/t,(Math.floor(r/t)+.15+i()*.7)/t,.9+i()*.14]),n=on(64,4);return(s,r)=>{let a=s+(n(s*16,r*16)-.5)*.022,o=r+(n(s*16+9,r*16)-.5)*.022,h=Math.floor(a*t),c=Math.floor(o*t),l=9,u=9,f=1;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){let p=e[(c+x+t)%t*t+(h+m+t)%t],g=p[0]+Math.floor((h+m)/t)-a,_=p[1]+Math.floor((c+x)/t)-o,y=Math.sqrt(g*g+_*_);y<l?(u=l,l=y,f=p[2]):y<u&&(u=y)}let d=f*(.93+(n(s*64,r*64)-.5)*.16+(n(s*16+3,r*16)-.5)*.14)*dt(.56,1,Et(.001,.011,u-l+(n(s*32,r*32)-.5)*.006));return[d,d*.985,d*.95]}});function nl(i,t,{edge:e=0,low:n=0,lanes:s=null,across:r=!0,every:a=9}={}){let o=hn(i),h=Math.max(1,Math.round(o.W/a)),c=Math.max(1,Math.round(o.L/6)),l=i.length,u=(S,v,b)=>({x:S,z:-v,y:b?n:e,within:b,links:[],off:t(S,v)}),f=(S,v)=>{S&&v&&S!==v&&!S.off&&!v.off&&!S.links.includes(v)&&(S.links.push(v),v.links.push(S))},d=Array.from({length:h},(S,v)=>-o.W/2+(v+.5)*o.W/h),m=s?.length?[...new Set(d.map(S=>s.reduce((v,b)=>Math.abs(b-S)<Math.abs(v-S)?b:v)))]:d,x=Array.from({length:c},(S,v)=>m.map(b=>{let[w,E]=o.at(-o.L/2+(v+.5)*o.L/c,b);return $e(i,w,E)&&Sn(i,w,E)>1.6?u(w,E,!0):null})),p=i.map(([S,v])=>[[0,u(S,v,!1)]]),g=(S,v,b)=>{let w=null;if(i.forEach(([A,V],z)=>{let[k,N]=i[(z+1)%l],U=k-A,G=N-V,D=v*G-b*U;if(Math.abs(D)<1e-6)return;let B=A-S.x,q=V+S.z,W=(B*G-q*U)/D,H=(B*b-q*v)/D;W>0&&W<12&&H>=0&&H<=1&&(!w||W<w.t)&&(w={t:W,k:H,i:z,l:Math.hypot(U,G)})}),!w)return null;let{k:E,i:T,l:I}=w,L=(1-E)*I<1.5?p[(T+1)%l][0]:p[T].find(([A])=>Math.abs(A-E)*I<1.5);if(L)return L[1];let R=u(dt(i[T][0],i[(T+1)%l][0],E),dt(i[T][1],i[(T+1)%l][1],E),!1);return p[T].push([E,R]),R};x.forEach((S,v)=>S.forEach((b,w)=>{if(b)for(let[E,T]of r?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,0],[-1,0]])f(b,x[v+E]?.[w+T]||g(b,o.u[0]*E+o.v[0]*T,o.u[1]*E+o.v[1]*T))}));let _=p.flatMap((S,v)=>{let[b,w]=i[v],[E,T]=i[(v+1)%l],I=Math.hypot(E-b,T-w);return S.sort((L,R)=>L[0]-R[0]),S.flatMap(([L,R],A)=>{let V=S[A+1]?.[0]??1,z=Math.ceil((V-L)*I/7);return[R,...Array.from({length:Math.max(0,z-1)},(k,N)=>{let U=dt(L,V,(N+1)/z);return u(dt(b,E,U),dt(w,T,U),!1)})]})});_.forEach((S,v)=>f(S,_[(v+1)%_.length]));let y=[..._,...x.flat()].filter(S=>S&&!S.off&&S.links.length);return{box:o,spots:y,start:S=>{let v=y.filter(T=>!T.within&&T.links.some(I=>I.within)),b=(v.length?v:y).map(T=>[T,T.x*S[0]-T.z*S[1],Math.abs(-T.x*S[1]-T.z*S[0])]),w=Math.min(...b.map(T=>T[1]));return{spot:b.filter(T=>T[1]<w+o.L*.12).sort((T,I)=>T[2]-I[2])[0][0],yaw:Math.atan2(-S[0],S[1])+.1}},pitch:()=>-.1}}function gr(i,{map:t,color:e,litter:n,lift:s=0,seed:r=0,size:a=1}){let o=new mt,h=u=>(f,d,m)=>{if(le(f,d,4)<.25)return!1;m.s=u*a*(.5+le(f,d,5)*.9),m.t=m.s*(.6+le(f,d,6)*.4);let x=.94+le(f,d,7)*.26;o.set(e).multiplyScalar(x),m.c=o},c=[1,2,3,4].map(u=>Kh(u*7)),l=new Ie({map:t,vertexColors:!0,side:Re});i({dp:.11,dq:.11,jitter:1,seed:r+1,put:h(.05),y:s,tiers:[{shapes:c,material:l,from:0,to:6}]}),i({dp:.27,dq:.25,jitter:1,seed:r+31,put:h(.095),y:s,tiers:[{shapes:c,material:l,from:0,to:20}]}),i({dp:.62,dq:.55,jitter:1,seed:r+41,put:h(.13),y:s,tiers:[{shapes:c,material:l,from:20,to:55}]}),i({dp:.9,dq:.9,jitter:1,seed:r+51,put:(u,f)=>le(u,f,4)<.5&&void 0,y:s+.03,tiers:[{shapes:[pr(3,!1)],material:n,from:0,to:9}]})}var z2=[5,6,8,9,10,11],k2=[2,3,3,4,4,0],V2=[{tall:.17,blades:9,leaf:["#6f9a4c","#a9c77a"],water:!0,bed:"#a08e74",bank:["#6f8f52","#9cb573",.13]},{tall:.54,blades:24,leaf:["#446f3a","#86a65c"],water:!0,bed:"#8c7d66",bank:["#5f8449","#8fab66",.2]},{tall:.95,blades:22,leaf:["#456d3c","#86a35e"],ear:["#93a566","#bfc68f",.3],water:!0,bed:"#847661",bank:["#5c7f48","#8ca664",.2]},{tall:.93,blades:20,leaf:["#71854a","#b3ad6b"],ear:["#b3a262","#d8c88e",.75],bed:"#a6967b",bank:["#688449","#98a566",.17]},{tall:.86,blades:18,leaf:["#9a8a54","#cdb87c"],ear:["#b8924e","#dfc48c",1.1],bed:"#ad9c80",bank:["#7e8a54","#aea872",.16]},{bed:"#d9cab0",bank:["#8f8a5c","#b9ab80",.1]}],G2=[["#b9aa8c",.5],["#a3b487",.9],["#9cad80",.9],["#b9b384",.7],["#c4b283",.5],["#d0c2a4",.3]],Da=.3,Na=.18,Ps=.25;function Vd(i,t,e,n,s,r,a,o,h,c=0){let l=Math.cos(e),u=Math.sin(e),f=.17+t()*.04,d=.05+t()*.05,m=F(l*.3,1,u*.3).normalize(),x=p=>F(s+l*(d+f*(.25+.75*Math.min(1,a))*p),n+f*(.9*p*(1-Math.min(1,a)*.55)-a*.85*p*p),r+u*(d+f*(.25+.75*Math.min(1,a))*p));for(let p=0;p<h;p++){let g=(p+.4)/h,_=x(g),y=x(g+.06),M=y.clone().sub(_).normalize(),S=F(-u,0,l),v=c?1.9:1,b=(p%3-1)*(.0075-.0045*g)*v+(t()-.5)*.003,w=.0105*v,E=.004*v,T=wn(t,o).multiplyScalar(.9+t()*.2),I=i.p.length/3;_.addScaledVector(S,b),_.y+=(p%2?.003:-.003)*v;let L=M.clone().addScaledVector(S,Math.sign(b)*.35).normalize(),R=S.clone().multiplyScalar(E);R.y+=(p%2?1:-1)*E*.7;for(let A of[_.clone().addScaledVector(L,-w*.7),_.clone().add(R),_.clone().addScaledVector(L,w),_.clone().sub(R)])i.vertex(A,m,0,0,T);i.i.push(I,I+1,I+2,I,I+2,I+3)}}function Fd(i,t,e){let n=De(i),s=new xe,{tall:r,blades:a,leaf:o,ear:h}=t,c=new mt(o[0]).multiplyScalar(.42),l=r<.3,u=e?Math.round(a*(l?.6:.42)):a,f=e?1.75:1,d=l?.022:.045;for(let m=0;m<u;m++){let x=n()*yt,p=r*(.68+n()*.36);kn(s,x,p,r*(l?.16+n()*.3:.14+n()*.34),(l?.0032:.0052)*f*(.8+n()*.4),Math.cos(x)*d*n(),Math.sin(x)*d*n(),l?.02:.06+n()*.22,c,wn(n,o),e?2:l?3:4)}if(h)for(let m=0;m<(e?4:7);m++){let x=n()*yt,p=r*(.84+n()*.12);e||kn(s,x,p,.05,.0022,0,0,0,c,wn(n,o),2),Vd(s,n,x,p,Math.cos(x)*.02,Math.sin(x)*.02,h[2]*(.8+n()*.4),h,e?8:26,e)}return s.done()}function Bd(i,t,e,n,s){let r=De(i),a=new xe,{tall:o,leaf:h,ear:c}=t,l=new mt(h[0]).multiplyScalar(.5),u=o<.3,f=(d,m,x,p,g,_,y,M)=>{let S=a.p.length/3,v=Math.cos(x),b=Math.sin(x),w=F(v*.3,1,b*.3).normalize();a.vertex(F(d-b*g,M?p:0,m+v*g),w,0,0,M?y:l),a.vertex(F(d+b*g,M?p:0,m-v*g),w,0,0,M?y:l),a.vertex(F(d+v*_,M?p-M:p,m+b*_),w,0,0,y),a.i.push(S,S+1,S+2)};for(let d=0;d<s;d++){let m=u?(Math.floor(r()*3)-1)*Na+(r()-.5)*.05:(r()-.5)*e,x=u?(r()<.5?-.5:.5)*Da+(r()-.5)*.05:(r()-.5)*n,p=r()*yt;f(m,x,p,o*(.75+r()*.27),u?.01:.02,o*(.12+r()*.25),wn(r,h)),c&&d%2&&f(m,x,p,o*(.9+r()*.1),.014,.13,wn(r,c),.03+c[2]*.07)}return a.done()}function zd(i,t,e){let n=De(i),s=new xe,r=new mt("#4d7030"),a=t?["#7f9c4a","#bccb7e"]:["#83ad4c","#c0da84"],o=["#59483a","#8f7458"];for(let h=0;h<(e?5:9);h++){let c=n()*yt;kn(s,c,.55+n()*.38,.22+n()*.22,e?.02:.0115,Math.cos(c)*.02,Math.sin(c)*.02,.05+n()*.18,r,wn(n,a),e?2:4)}if(t)for(let h=0;h<(e?4:7);h++){let c=n()*yt,l=.8+n()*.16;kn(s,c,l,.08,e?.006:.003,0,0,0,r,wn(n,a),2),Vd(s,n,c,l,Math.cos(c)*.02,Math.sin(c)*.02,.35+n()*.35,o,e?9:24,e)}return s.done()}function kd(i,t,e){let n=De(i),s=new xe,r=new mt("#8c7a58");for(let a=0;a<(e?7:17);a++){let o=n()*yt,h=Math.sqrt(n())*.042;kn(s,o,.075+n()*.05,.012+n()*.02,(e?.008:.0034)*(.8+n()*.5),Math.cos(o)*h,Math.sin(o)*h,0,r,et("#c9b27c","#e8d8a8",n()),e?1:2)}for(let a=0;a<(e?2:6);a++){let o=n()*yt;kn(s,o,.1+n()*.1,.05+n()*.06,e?.006:.0036,0,0,.1,r,t?et("#86a84a","#b0c464",n()):et("#b39c66","#cdb984",n()),e?1:3)}return s.done()}function H2(i,t,e,n){let s=new xe,r=[[-.6,-.05],[-.27,Ps],[.22,Ps],[.46,-.02]].map(([h,c])=>mr(t,h).map(([l,u])=>F(l,c+n,-u))),a=zn(t)>0;for(let h=0;h<3;h++)t.forEach((c,l)=>{let u=(l+1)%t.length,f=[r[h][l],r[h][u],r[h+1][u],r[h+1][l]],d=f[1].clone().sub(f[0]).cross(f[3].clone().sub(f[0])).normalize(),m=s.p.length/3;d.y<0&&d.negate(),f.forEach(x=>s.vertex(x,d,x.x*.45,x.z*.45+x.y*.45,Is)),a?s.i.push(m,m+1,m+2,m,m+2,m+3):s.i.push(m,m+2,m+1,m,m+3,m+2)});let o=new me(s.done(),e);o.castShadow=o.receiveShadow=!0,i.add(o)}function W2(i,t,e){let n=on(64,12),s=t.ear?et(t.leaf[1],t.ear[1],.45):et(t.leaf[0],t.leaf[1],.7),r=bn("canopy",256,256,()=>(h,c)=>{let l=.74+n(h*64,c*64)*.3+n(h*32+5,c*32)*.14+(n(h*8,c*8)-.5)*.1;return[l,l,l*.96]}),a=Qn(new Ie({map:r,color:s}),{glow:.3}),o=a.onBeforeCompile;return a.onBeforeCompile=h=>{o(h),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`float away=length(vViewPosition);if(away<${e.toFixed(1)}+fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*9.)discard;
#include <map_fragment>`)},a.customProgramCacheKey=()=>"canopy"+e,a}function Ua(i,t,{stage:e,state:n={},month:s,kit:r,light:a,focus:o}){let h=V2[e],c=hn(t),l=[],u=De(41+Math.round(c.L*10)),f=mr(t,.4),d=e===5,m=o?0:-.006,x=!n.dry&&(d?!!n.flooded:h.water&&!n.drained||!!n.wet),p=d&&n.tilled&&!x,g=n.dry||n.drained&&!d,_=on(32,37),y="#"+(p?new mt("#b59c80"):n.dry?et(h.bed,"#e6d9bf",.65):n.wet?et(h.bed,"#6b5946",.5):g?et(h.bed,"#c9b99c",.5):new mt(h.bed)).getHexString(),M=g&&!p?new Ie({map:Od(),color:y}):r.soil(0,y);if(i.add(_n(f,m,M,g?.55:p?.7:.4)),H2(i,t,r.soil(d||n.dry?.35:.8,d?"#c2b795":"#a9ad86"),m),x)i.add(La(f,.045+m,Pa(r,a,d?"#a58c6c":h.bed,d?1:[1,.62,.5][e]||1)));else if(n.wet){let z=Pa(r,a,"#7d6a52",1);for(let k=0;k<c.L*c.W*.05;k++){let N=(u()-.5)*c.L,U=(u()-.5)*c.W,G=.5+u()*u()*2.6,[D,B]=c.at(N,U),q=u()*9;!$e(t,D,B)||Sn(t,D,B)<G*1.3+.5||i.add(La(Array.from({length:26},(W,H)=>{let Q=H/26*yt,ot=G*(1+.22*Math.sin(Q*2+q)+.13*Math.sin(Q*3+q*2)+.07*Math.sin(Q*7+q)),[Z,K]=[Math.cos(Q)*ot*1.5,Math.sin(Q)*ot*.8];return[D+c.u[0]*Z+c.v[0]*K,B+c.u[1]*Z+c.v[1]*K]}),.012+m+k*1e-5,z))}}let S=.62,v=z=>l.push(new os(i,t,c,{margin:S,...z})),b=new mt,w=(z,k,N,U,G,D=0)=>{let B=.86+le(z,k,7)*.22+(_(U*.13+50,G*.13+50)-.5)*.16;b.setRGB(B*(1+D*.1),B,B*(1-D*.06)),N.c=b};if(d){if(!x)if(p)gr(v,{map:M.map,color:y,litter:r.grass,lift:m});else{let z=s===10||s===11;v({dp:Na,dq:Da,put:(N,U,G,D,B)=>{if(le(N,U,4)<.03)return!1;G.s=.9+le(N,U,5)*.25,G.t=.8+le(N,U,6)*.4,w(N,U,G,D,B)},y:m,tiers:[{shapes:[1,2,3,4].map(N=>kd(N*11,z,0)),material:r.grass,from:0,to:7},{shapes:[1,2,3].map(N=>kd(N*13,z,1)),material:r.grass,from:7,to:26}]}),v({dp:.5,dq:.5,jitter:1,seed:31,put:(N,U,G,D,B)=>{if(le(N,U,4)>(n.reaped||s===10||s===11?.92:.55))return!1;w(N,U,G,D,B),!n.reaped&&s!==10&&s!==11&&b.multiplyScalar(.84)},y:m,tiers:[{shapes:[1,2,3].map(N=>pr(N*5,!1)),material:r.grass,from:0,to:9},{shapes:[1,2].map(N=>pr(N*7,!0)),material:r.grass,from:9,to:32}]})}}else{let z=(B,q,W,H,Q)=>{n.sick&&le(B,q,9)<Et(.42,.62,_(H*.3+20,Q*.3+20))?b.multiply(e>2?new mt(.78,.58,.48):new mt(1.4,.88,.58)):n.dry&&b.multiply(new mt(1.22,1.02,.72))},k=(B,q,W,H,Q)=>{W.s=.92+le(B,q,5)*.18,W.t=.88+le(B,q,6)*.2,w(B,q,W,H,Q,le(B,q,8)-.5),z(B,q,W,H,Q)},N=h.tall<.3,U=N?5:3.2,G=N?17:10,D=N?46:34;if(o!==void 0&&v({dp:Na,dq:Da,put:k,y:m,tiers:[{shapes:[1,2,3,4].map(B=>Fd(B*17,h,0)),material:r.grass,from:.36,to:U},{shapes:[1,2,3].map(B=>Fd(B*29,h,1)),material:r.grass,from:U,to:G}]}),v({dp:Na*3,dq:Da*2,jitter:N?.02:.4,seed:11,put:k,y:m,tiers:[{shapes:[1,2,3].map(B=>Bd(B*31,h,Na*3.4,Da*2.3,N?18:15)),material:r.grass,from:G,to:D,square:N}]}),!N){v({dp:1.5,dq:1.2,jitter:.9,seed:21,put:k,y:m,tiers:[{shapes:[1,2,3].map(q=>Bd(q*37,{...h,tall:h.tall*1.02},1.7,1.4,22)),material:r.grass,from:D,to:1/0}]});let B=_n(mr(t,.75),h.tall*(h.ear?.8:.72)+m,W2(r,h,D*.62),.35);B.receiveShadow=!1,i.add(B)}}if(n.weedy)if(d){let z=(k,N,U,G,D)=>{let B=Et(.25,.65,_(G*.33+10,D*.33+10));if(le(k,N,4)>.35+B*.65)return!1;U.s=.16+le(k,N,5)*.12,U.t=(.1+B*.16)*(.7+le(k,N,6)*.6),b.copy(et("#6f9440","#a8b868",le(k,N,7))),U.c=b};v({dp:.17,dq:.17,jitter:1,seed:61,put:z,y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:8}]}),v({dp:.42,dq:.42,jitter:1,seed:71,put:(k,N,U,G,D)=>{if(z(k,N,U,G,D)===!1)return!1;U.s*=2.1},y:m,tiers:[{shapes:[r.tuft],material:r.grass,from:8,to:40}]})}else{let z=e>1,k=[.36,.86,1.34,1.3,1.22][e],N=(B,q)=>Et(.32,.62,_(B*.28+10,q*.28+10)),U=(B,q,W,H,Q)=>{if(le(B,q,4)>.38+N(H,Q)*.55)return!1;W.s=k*(.85+le(B,q,5)*.3),W.t=k*(.86+le(B,q,6)*.26),w(B,q,W,H,Q)},G=[1,2,3].map(B=>zd(B*19,z,0)),D=[1,2].map(B=>zd(B*23,z,1));v({dp:e?.54:.44,dq:e?.5:.42,jitter:1,seed:61,put:U,y:m,tiers:[{shapes:G,material:r.grass,from:.8,to:7},{shapes:D,material:r.grass,from:7,to:20}]}),v({dp:1.05,dq:1.05,jitter:1,seed:65,put:U,y:m,tiers:[{shapes:D,material:r.grass,from:20,to:90}]}),e<2&&v({dp:.15,dq:.15,jitter:1,seed:81,put:(B,q,W,H,Q)=>{let ot=N(H+30,Q);if(le(B,q,4)>.25+ot*.7)return!1;W.s=.1+le(B,q,5)*.09,W.t=.1+le(B,q,6)*.1,b.copy(et("#5f8a3c","#93b45a",le(B,q,7))),W.c=b},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:0,to:7.5}]}),e<2&&v({dp:.4,dq:.4,jitter:1,seed:91,put:(B,q,W,H,Q)=>{let ot=N(H+30,Q);if(le(B,q,4)>.25+ot*.7)return!1;W.s=.34,W.t=.16,b.copy(et("#5f8a3c","#93b45a",le(B,q,7))),W.c=b},y:m+.02,tiers:[{shapes:[r.tuft],material:r.grass,from:7.5,to:30}]})}let[E,T,I]=h.bank,L=new Ve(i,r.tuft,r.grass,{to:8}),R=new Ve(i,r.tuft,r.grass,{from:8,to:o?60:1/0}),A=n.weedy?2.1:1,V=(z,k)=>t.forEach(([N,U],G)=>{let[D,B]=t[(G+1)%t.length],q=Math.hypot(D-N,B-U),W=zn(t)>0?1:-1;for(let H=0;H<q*z;H++){let Q=u(),ot=(u()-.5)*1.02-.03,Z=dt(N,D,Q)-(B-U)/q*ot*W,K=dt(U,B,Q)+(D-N)/q*ot*W,st=Et(.28,.1,Math.abs(ot)),nt=ot<-.27?dt(-.05,Ps,(ot+.6)/.33):ot>.22?dt(Ps,-.02,(ot-.22)/.24):Ps;k(Z,-K,he(nt,-.05,Ps)+m,st)}});if(o&&V(46,(z,k,N,U)=>{let G=I*(.6+u()*.8)*(1-U*.55);L.add(we(z,N-.012,k,0,u()*yt,0,I*(.7+u()*.6),G*dt(A,1,U)),et(E,T,u()))}),V(o?11:5,(z,k,N,U)=>R.add(we(z,N-.012,k,0,u()*yt,0,I*2*(.7+u()*.6),I*(.7+u()*.7)*(1-U*.5)*dt(A,1,U)),et(E,T,u()))),l.push(L,R),n.weedy&&o){let z=new Ve(i,r.weed,r.grass,{to:9}),k=new Ve(i,r.weedFar,r.grass,{from:9}),N=d?.4:.62;V(4,(U,G,D,B)=>{if(B>.3)return;let q=we(U,D-.02,G,0,u()*yt,0,N*(.5+u()*.3),N*(.6+u()*.6)),W=d?et("#8d9a56","#c4b27c",u()):et("#5f9440","#a5c468",u());z.add(q,W),k.add(q,W)}),l.push(z,k)}return l.forEach(z=>z.ready()),{group:l}}var X2=(i,t)=>nl(i,t,{edge:Ps,low:-.03});var Gd=({block:i,disc:t,can:e,wheel:n,crate:s,pane:r,core:a})=>{let o=(h,c,l,u,f,d,m=4)=>h.tube([c(...l),c(...u)],[f,f],d,m);return{sink(h,c,l){let u=O("#a9a294"),f=O("#c0b9aa"),d=O("#8b8578"),m=(S,v,b)=>[[-S,-v],[S,-v],[S,v],[-S,v]].map(([w,E])=>l(w,E,b)),x=m(.5,.25,.46),p=m(.6,.33,.74),g=m(.53,.26,.74),_=m(.42,.19,.56);for(let S=0;S<4;S++){let v=(S+1)%4;c.face([x[S],x[v],p[v],p[S]],u),c.face([p[S],p[v],g[v],g[S]],f),c.face([g[S],g[v],_[v],_[S]],d)}c.face(_,O("#6f6a60"));for(let S of[-.42,.1,.42])i(c,l,S-.05,S+.05,-.24,.24,0,.47,u);let y=-.76,M=-.22;i(c,l,y-.05,y+.05,M-.05,M+.05,0,1.12,O("#cfcabd")),c.tube([l(y,M+.05,1),l(y,M+.16,1.02),l(y+.02,M+.36,.98),l(y+.02,M+.38,.88)],[.018,.018,.015,.02],O("#9da3a6"),6),c.tube([l(y-.05,M+.15,1.08),l(y+.05,M+.15,1.08)],[.014,.014],O("#3f6fa3"),5)},bucket(h,c,l,{color:u="#d9a531",size:f=1}){let d=f,m=O(u);c.tube([l(0,0,0),l(0,0,.27*d)],[.115*d,.155*d],m,14),t(c,l,0,0,.22*d,.142*d,et(u,"#26241f",.62),14),c.tube([l(0,0,.255*d),l(0,0,.28*d)],[.163*d,.163*d],et(u,"#ffffff",.12),14),c.tube(Array.from({length:7},(x,p)=>{let g=p/6*Math.PI;return l(Math.cos(g)*.16*d,.1*d*Math.sin(g)+.02,(.26-.13*Math.sin(g))*d)}),()=>.007,O("#3a3b3d"),3)},reeds(h,c,l,{high:u=2.1,n:f=2},d){for(let m=0;m<f;m++){let x=(m-(f-1)/2)*.24,p=16,g=(_,y,M)=>l(x+Math.cos(_)*M-y*.05*m,.42*(1-y)+Math.sin(_)*M,.02+y*u*(1-.03*m));for(let _=0;_<p;_++){let y=_/p*yt,M=.1+d()*.015;c.tube([g(y,0,M),g(y+.2,1,M*.92)],[.016,.013],et("#7f735b","#b3a382",d()),4)}c.tube([g(0,.985,0),g(0,1,0)],[.09,.09],O("#6f5c3b"),8);for(let _ of[.1,.28,.46,.64,.82,.94])c.tube(Array.from({length:9},(y,M)=>g(M/8*yt,_,.122)),()=>.008,O("#2c2822"),3)}},pump(h,c,l){let u=O("#d9dbd6"),f=O("#8f979a"),d=O("#a7a399");for(let[m,x]of[[-.22,-.14],[.22,-.14],[-.22,.14],[.22,.14],[0,0]])i(c,l,m-.19,m+.19,x-.1,x+.1,0,.13,d);c.tube([l(0,0,.13),l(0,0,.17),l(0,0,.36)],[.23,.23,.21],f,16),c.tube([l(0,0,.36),l(0,0,.72),l(0,0,.77)],[.2,.2,.16],u,16),t(c,l,0,0,.77,.16,u,16),i(c,l,-.09,-.01,.19,.225,.46,.56,O("#2c2e30")),c.tube([l(.02,.2,.45),l(.2,.28,.46),l(.3,.28,.42),l(.31,.28,0)],[.035,.045,.05,.05],O("#cfc6b2"),7)},brooms(h,c,l,u,f){let d=O("#4a4d50");for(let m of[-1,1])for(let x of[-.12,.12])c.tube([l(-.3*m,x,0),l(.26*m,x,.62)],[.012,.012],d,4);i(c,l,-.32,.32,-.16,.16,.62,.65,O("#5d6062"));for(let m=0;m<7;m++){let x=-.22+m*.075,p=.7+f()*.18;c.tube([l(x,.05,.04),l(x+.05,-.06,p),l(x+.06,-.07,p+.05)],[.008,.034,.012],et(["#2f3338","#8a8f92","#3c4a66","#6d5b4a"][m%4],"#d8dada",f()*.35),6)}c.tube([l(.44,.12,.32),l(.52,-.1,1.12)],[.012,.012],O("#6fb0b8"),5),c.tube([l(.43,.14,0),l(.44,.12,.34)],[.12,.03],O("#c29a55"),8),c.face([l(.6,.2,.02),l(.92,.2,.02),l(.86,-.02,.34),l(.66,-.02,.34)],O("#a9aeb0")),o(c,l,[.76,-.02,.3],[.78,-.12,.92],.01,O("#9da2a4"))},foam(h,c,l){let u=O("#e9ecec"),f=O("#cfd5d6"),d=(m,x,p,g,_)=>{let y=(M,S,v)=>l(m+M,S*Math.cos(_)+v*Math.sin(_),v*Math.cos(_)-S*Math.sin(_));i(c,y,-x/2,x/2,0,g,.02,p,u),i(c,y,-x/2+.04,x/2-.04,g,g+.004,.06,p-.04,f)};d(-.18,.34,.66,.2,-.35),d(.24,.36,.62,.05,-.62)},stairs(h,c,l,{long:u=2.2,high:f=3,wide:d=.8}){let m=O("#5f564d"),x=O("#7b7064"),p=d/2,g=Math.round(f/.27),_=(y,M,S=0)=>l(M,-u/2+u*y,f*y+S);for(let y of[-p,p])c.face([_(0,y,-.02),_(1,y,-.02),_(1,y,.2),_(0,y,.2)],m),c.face([_(0,y+.03,-.02),_(1,y+.03,-.02),_(1,y+.03,.2),_(0,y+.03,.2)],m),c.face([_(0,y,.2),_(0,y+.03,.2),_(1,y+.03,.2),_(1,y,.2)],x);for(let y=1;y<g;y++){let M=y/g,S=-u/2+u*M;i(c,l,-p,p,S-.11,S+.13,f*M-.015,f*M+.02,x)}for(let y of[-p]){for(let M=0;M<=5;M++){let S=.04+M*.17;c.tube([_(S,y,.15),_(S,y,.9)],[.014,.014],m,5)}c.tube([_(.02,y,.9),_(.92,y,.9)],[.024,.024],m,6),c.tube([_(.02,y,.52),_(.92,y,.52)],[.03,.03],O("#8b7355"),4)}c.tube([_(0,-p,.25),_(.02,-p,.72),_(.05,-p,.95)],[.045,.055,.045],O("#d8d6cd"),8),i(c,l,-p-.75,p,u/2-.02,u/2+.75,f-.05,f,m),i(c,l,-p-.1,-p+.02,u/2-.1,u/2+.02,0,f,m),c.tube([l(-p-.7,u/2+.3,f-.05),l(-p-.04,u/2,f-.95)],[.045,.045],m,4)},matbox(h,c,l,{n:u=5,color:f="#5c8f70"},d){for(let _ of[-.27,.27])for(let y=0;y<u;y++){let M=(d()-.5)*.03;s(c,(S,v,b)=>l(_+S*.98+M,v*1.25,b+y*.3),et(f,"#2f5f45",y%2*.25))}let m=u*.3+.03,x=_=>et("#93886b","#b3a685",_),p=9,g=(_,y)=>{let M=_/p*2-1,S=M*.8,v=Math.max(0,Math.abs(S)-.56);return l(Math.sign(S)*Math.min(Math.abs(S),.56+v*.3),y,m+.018*Math.cos(M*6)-v*1.5)};for(let _=0;_<p;_++){c.face([g(_,-.3),g(_+1,-.3),g(_+1,.34),g(_,.34)],x(.5+.4*Math.sin(_*1.9)));for(let y of[-.3,.34])c.tube([g(_,y),g(_+1,y)],[.014,.014],O("#7d8a52"),4)}},planks(h,c,l,{n:u=4,high:f=1.15},d){for(let m=0;m<u;m++){let x=m*.07,p=f*(1-.05*m)+d()*.05,g=(m-1.5)*.09,_=.26+.03*(m%2),y=(v,b,w)=>l(g+v,.34-x*.9-b*.22+w,.01+b*.975),M=et("#a8967c","#c0ae94",d()),S=[[-_,0],[_,0],[_,p],[-_,p]];c.face(S.map(([v,b])=>y(v,b,.03)),M),c.face(S.map(([v,b])=>y(v,b,0)),M),S.forEach(([v,b],w)=>{let[E,T]=S[(w+1)%4];c.face([y(v,b,0),y(E,T,0),y(E,T,.03),y(v,b,.03)],O("#8f7e67"))});for(let v of[.22,p-.22])i(c,(b,w,E)=>y(b,E,w),-_-.012,-_+.05,.028,.042,v,v+.09,O("#4f5254"))}},chair(h,c,l){let u=O("#2b2d30"),f=O("#85888a");for(let m=0;m<5;m++){let x=m/5*yt;c.tube([l(0,0,.12),l(Math.cos(x)*.28,Math.sin(x)*.28,.06)],[.026,.018],f,5),e(c,l,Math.cos(x)*.28,Math.sin(x)*.28,0,.055,.026,u)}c.tube([l(0,0,.1),l(0,0,.42)],[.028,.028],f,6),i(c,l,-.24,.24,-.22,.24,.42,.51,u);let d=[[-.24,.55,.19],[-.27,.8,.22],[-.3,1.05,.21],[-.31,1.26,.15]];for(let m=0;m<3;m++){let[x,p,g]=d[m],[_,y,M]=d[m+1];for(let S of[0,-.05])c.face([l(-g,x+S,p),l(g,x+S,p),l(M,_+S,y),l(-M,_+S,y)],u)}c.tube([l(0,-.1,.42),l(0,-.3,.5),l(0,-.31,.72)],[.025,.025,.025],u,5);for(let m of[-.27,.27])c.tube([l(m*.9,-.05,.48),l(m,-.08,.68),l(m,.14,.7)],[.016,.016,.024],u,5)},cupboard(h,c,l,{wide:u=1.7,high:f=1.45},d){let m=u/2,x=.38,p=O("#7f705e"),g=O("#4a3d34"),_=O("#6f6152");i(c,l,-m,m,-x,x,.05,f,p);for(let M of[-1,1])for(let S=1;S<6;S++)i(c,l,M*m-.006,M*m+.006,-x,x,S*f/6,S*f/6+.012,g);for(let[M,S]of[[.08,f*.44],[f*.48,f-.03]]){i(c,l,-m+.01,m-.01,x,x+.012,M,S,_);for(let v of[-m+.03,-.01,m-.05])i(c,l,v-.02,v+.04,x+.01,x+.04,M,S,g);for(let v of[M,S-.05])i(c,l,-m,m,x+.01,x+.045,v,v+.055,g)}i(c,l,-m-.03,m+.03,-x-.02,x+.05,f,f+.04,g);let y=-m+.28;for(let[M,S,v,b]of[[0,.24,.2,"#a5825a"],[1,.28,.3,"#b08a5d"],[2,.2,.16,"#c7b089"]])i(c,l,y-S,y+S,-.24,.22,f+.04,f+.04+v,O(b)),y+=S*2+.05;for(let M=0;M<8;M++)for(let[S,v]of[[.1,.06],[.1,.24]])o(c,l,[-m+.1+M*.1,S+.15,f+.02+v],[-m+.1+M*.1,S-.25,f+.02+v],.005,O("#7f8686"),3)},cooktable(h,c,l,{long:u=1.4}){let f=u/2,d=O("#6a5c4e"),m=O("#6d5a4d"),x=O("#b5babb");i(c,l,-.42,.42,-f,f,.7,.735,d);for(let p of[-.36,.36]){i(c,l,p-.03,p+.03,-f+.02,f-.02,.6,.7,m);for(let g of[-f+.08,f-.08])i(c,l,p-.045,p+.045,g-.045,g+.045,0,.7,m)}i(c,l,-.36,.36,-f+.1,f-.1,.18,.21,d),i(c,l,-.24,.24,-.02,.34,.735,.8,O("#3a3b3c"));for(let[p,g,_,y]of[[0,.16,.8,.2],[-.1,-.26,.735,.17],[.22,-.36,.735,.13]])c.tube([l(p,g,_),l(p,g,_+.03),l(p,g,_+.13)],[y*.6,y*.85,y],x,14),t(c,l,p,g,_+.1,y*.93,O("#5c5a55"),14);c.tube([l(.28,.52,.735),l(.28,.52,.88),l(.28,.52,.94)],[.065,.07,.03],O("#c9bfac"),8),i(c,l,-.38,-.02,-f+.03,-f+.3,.735,.9,O("#dfe2e0")),i(c,l,-.4,0,-f+.01,-f+.32,.9,.93,O("#eceeec")),i(c,l,.1,.34,-f+.05,-f+.28,.735,.86,O("#a9cdb4"))},clock(h,c,l,{high:u=1.75}){let f=O("#4a372c"),d=u;i(c,l,-.13,.13,0,.1,d,d+.5,f),i(c,l,-.16,.16,0,.12,d+.48,d+.53,f),c.face(Array.from({length:16},(m,x)=>l(Math.cos(x/16*yt)*.095,.104,d+.35+Math.sin(x/16*yt)*.095)),O("#d9cfae"));for(let m of[1.2,3.5])o(c,l,[0,.108,d+.35],[Math.cos(m)*.065,.108,d+.35+Math.sin(m)*.065],.005,O("#22201c"),3);i(c,l,-.07,.07,.1,.104,d+.06,d+.21,O("#6d5b46")),c.face(Array.from({length:10},(m,x)=>l(Math.cos(x/10*yt)*.032,.108,d+.12+Math.sin(x/10*yt)*.032)),O("#c2a558"))},hangbar(h,c,l,{high:u=1.75}){let f=O("#2d3033");for(let d of[-.34,.34])c.tube([l(d,-.35,.02),l(d,.35,.02)],[.022,.022],f,5),c.tube([l(d,0,.02),l(d,0,u)],[.024,.024],f,6),c.tube([l(d,0,u),l(d*1.25,.12,u+.02),l(d*1.45,.3,u-.05)],[.02,.02,.02],f,5);for(let d of[.05,u*.55,u])c.tube([l(-.34,0,d),l(.34,0,d)],[.02,.02],f,5)},plywood(h,c,l,{long:u=2.7,high:f=3}){let d=Math.max(1,Math.round(u/.91)),m=u/d,x=f*.36;for(let p=0;p<d;p++){let g=-u/2+p*m;c.face([l(g,0,x),l(g+m-.008,0,x),l(g+m-.008,0,f),l(g,0,f)],et("#a8927a","#b8a288",p*.37%1)),c.face([l(g,.006,.02),l(g+m-.008,.006,.02),l(g+m-.008,.006,x-.01),l(g,.006,x-.01)],et("#957d66","#a38b72",p*.61%1))}for(let p=0;p<d*5;p++){let g=-u/2+.12+p*.47%(u-.24),_=x+.15+p*.71%(f-x-.3);c.face(Array.from({length:6},(y,M)=>l(g+Math.cos(M/6*yt)*.022,.004,_+Math.sin(M/6*yt)*.028)),O("#7a6350"))}i(c,l,-u/2-.05,-u/2+.05,-.02,.07,0,f,O("#85694a")),i(c,l,.3,.4,.004,.012,.95,1.1,O("#4f4a42"))},stonewall(h,c,l,{long:u=4.6,high:f=2.5,wide:d=1.8},m){let x=u/2,p=d/2,g=u*.06,_=5,y=f*.56,M=[g-p,g+p],S=O("#5f4d3f");for(let v=0;v<_;v++)for(let b=-x-v%2*.38;b<x;b+=.76){let w=Math.max(b,-x),E=Math.min(b+.75,x);for(let[T,I]of[[w,Math.min(E,M[0])],[Math.max(w,M[1]),E]])I-T>.03&&c.face([l(T,0,v*y/_+.006),l(I,0,v*y/_+.006),l(I,.02*m(),(v+1)*y/_),l(T,.02*m(),(v+1)*y/_)],et("#77705f","#a89f86",m()))}for(let[v,b]of[[-x,M[0]],[M[1],x]])c.face([l(v,.01,y),l(b,.01,y),l(b,.01,f),l(v,.01,f)],O("#9b8a70"));c.face([l(M[0],.01,2.02),l(M[1],.01,2.02),l(M[1],.01,f),l(M[0],.01,f)],O("#9b8a70"));for(let v=0;v<Math.round(d/.15);v++){let b=Math.round(d/.15),w=dt(...M,v/b),E=dt(...M,(v+1)/b);c.face([l(w+.004,.06,.05),l(E-.004,.06,.05),l(E-.004,.06,1.98),l(w+.004,.06,1.98)],et("#5c4a3d","#7b6552",m()))}for(let v of M)i(c,l,v-.05,v+.05,0,.09,0,2.08,S);i(c,l,-x,x,0,.1,2,2.12,S);for(let v=-x;v<=x+.01;v+=u/3)i(c,l,v-.05,v+.05,0,.05,2.1,f,S)},tiller(h,c,l,{long:u=1.7,color:f="#9a4a45"},d){let m=O(f),x=O("#3a3b3d"),p=O("#b9b4a8"),g=u/2;i(c,l,-g,g,-.1,.05,.62,.76,m);for(let _=0;_<7;_++){let y=.2+_*.36,M=y+.36,S=(v,b)=>l(v,-.02+Math.cos(b)*.42,.36+Math.sin(b)*.36);c.face([S(-g+.08,y),S(g-.08,y),S(g-.08,M),S(-g+.08,M)],_>4?et(f,"#3a2624",.4):m)}for(let _ of[-g+.06,g-.06])c.face(Array.from({length:14},(y,M)=>l(_,-.02+Math.cos(M/14*yt)*.4,.36+Math.sin(M/14*yt)*.34)),m);c.tube([l(-g+.1,0,.3),l(g-.1,0,.3)],[.035,.035],x,6);for(let _=0;_<16;_++){let y=-g+.16+_*(u-.32)/15,M=_*2.1;c.tube([l(y,0,.3),l(y+.02,Math.cos(M)*.2,.3+Math.sin(M)*.2),l(y+.08,Math.cos(M+.3)*.25,.3+Math.sin(M+.3)*.25)],[.012,.014,.008],p,3)}for(let _ of[-.32,.32])c.tube([l(_,.05,.72),l(_*.5,.36,1.12)],[.04,.03],m,4);c.tube([l(-.16,.36,1.12),l(.16,.36,1.12)],[.04,.04],m,5),i(c,l,-.14,.14,-.05,.22,.72,.95,x),c.tube([l(0,0,.95),l(.02,-.12,1.3)],[.018,.018],p,5),t(c,(_,y,M)=>l(_+.02,-.12+y*.6,1.3+y*.5+M),0,0,0,.13,x,12),i(c,l,g-.1,g+.02,-.16,.1,.5,.92,x)},spreader(h,c,l){let u=x=>et("#b9b4a4","#dcd8ca",x),f=O("#a83a34"),d=O("#33353a");for(let x of[-.42,.42])c.tube([l(x,-.62,.17),l(x,.62,.17)],[.035,.035],d,4);for(let x of[-.55,.55])c.tube([l(-.42,x,.17),l(.42,x,.17)],[.035,.035],d,4);for(let x of[-.42,.42])for(let p of[-.55,.55])n(c,l,x,p,.065,.022,d,O("#8d9092"));c.tube([l(0,0,.17),l(0,0,.78)],[.09,.12],d,8),i(c,l,-.3,.3,-.3,.3,.62,.74,f),c.tube([l(0,0,.76),l(0,0,.8)],[.66,.66],O("#8a7f6c"),20);let m=12;for(let x=0;x<m;x++){let p=x/m*yt,g=(x+1)/m*yt,_=(p+g)/2,y=(M,S,v)=>l(Math.cos(M)*S,Math.sin(M)*S,v);c.face([y(p,.66,.8),y(g,.66,.8),y(g,.34,1.14),y(p,.34,1.14)],u(x%2)),c.face([y(p+.04,.34,1.12),y(g-.04,.34,1.12),y(g-.02,.46,1.52),y(p+.02,.46,1.52)],u(x*.37%1)),c.face([y(_,.66,.82),y(_,.74,.86),y(_,.42,1.18),y(_,.34,1.14)],u(.3))}t(c,(x,p,g)=>l(x,p,g),0,0,1.3,.4,O("#5a4a40"),14)},seeder(h,c,l,u,f){let d=O("#cfd1cc"),m=O("#9ea3a4"),x=(M,S,v)=>l(M,S,v);for(let M of[-.24,.24]){i(c,x,M-.03,M+.03,-.85,.85,.52,.6,d);for(let S of[-.72,.72])i(c,x,M-.03,M+.03,S-.04,S+.04,.1,.55,d),n(c,x,M,S,.055,.02,O("#33363a"),m)}for(let M=0;M<9;M++)c.tube([x(-.24,-.8+M*.2,.585),x(.24,-.8+M*.2,.585)],[.018,.018],m,5);let p=10,g=[[0,.34,.27],[.3,.36,.29],[.58,.33,.27],[.8,.36,.3]],_=(M,S)=>{let[v,b,w]=g[M],E=S/p*yt,T=1+.07*Math.sin(S*2.7+M*1.9);return x(Math.sign(Math.cos(E))*Math.pow(Math.abs(Math.cos(E)),.6)*b*T,-.28+Math.sign(Math.sin(E))*Math.pow(Math.abs(Math.sin(E)),.6)*w*T,.5+v)};for(let M=0;M<3;M++)for(let S=0;S<p;S++)c.face([_(M,S),_(M,S+1),_(M+1,S+1),_(M+1,S)],et("#b4b0a6","#dcdad2",f()));let y=(M,S)=>x((M-.5)*1.05,-.28+(S-.5)*.74,1.31+.03*Math.sin(M*7)*Math.cos(S*5)-Math.pow(Math.max(0,Math.abs(M-.5)*2-.62),2)*.7);for(let M=0;M<6;M++)for(let S=0;S<4;S++)c.face([y(M/6,S/4),y((M+1)/6,S/4),y((M+1)/6,(S+1)/4),y(M/6,(S+1)/4)],et("#46689a","#5a7fb2",(M*3+S)%4/4));c.tube([x(.24,.35,.6),x(.24,.55,.98)],[.03,.03],d,4),i(c,x,-.1,.26,.42,.66,.94,1.06,d)},poles(h,c,l,{high:u=2.6,n:f=30,color:d="#4f8f63",wide:m=1},x){for(let p=0;p<f;p++){let g=(x()-.5)*1.9*m,_=.5+x()*.45,y=(x()-.5)*.3,M=u*(.9+x()*.16),S=et(d,"#c5cbc6",x()*.35);c.tube([l(Math.sin(g)*_,Math.cos(g)*_,0),l(Math.sin(g)*.16+y*.5,.12+Math.cos(g)*.1,M)],[.013,.012],S,4)}},yatsude(h,c,l,{high:u=1.1,wide:f=.7},d){for(let m=0;m<5;m++){let x=m*1.3;c.tube([l(0,0,0),l(Math.cos(x)*f*.35,Math.sin(x)*f*.35,u*(.45+.1*(m%3)))],[.022,.014],O("#7a7258"),4)}for(let m=0;m<30;m++){let x=m*2.4,p=.25+.75*Math.sqrt((m+.5)/30),g=Math.cos(x)*f*p,_=Math.sin(x)*f*p,y=u*(.98-.66*p*p)+(d()-.5)*.12,M=.17+d()*.08,S=et("#3b5a3a","#6d9155",d()),v=.35+p*.5,b=(w,E,T)=>{let I=x+w;return l(g+Math.cos(I)*E*(w*w>4?1:Math.cos(v*.6)),_+Math.sin(I)*E,y+T-Math.max(0,Math.cos(w))*E*Math.sin(v)*.7)};for(let w=-4;w<=4;w++){let E=w*.62;c.face([b(E,0,.012),b(E-.22,M*.62,.01),b(E,M,-.012),b(E+.22,M*.62,.01)],S.clone().multiplyScalar(.9+.12*(w&1)))}}if(h.month<2||h.month>10)for(let m=0;m<4;m++){let x=(m-1.5)*.14,p=m%2*.12,g=u*1.02;c.tube([l(x*.6,p*.6,g-.35),l(x,p,g+.12)],[.01,.007],O("#c9c79a"),4);for(let _=0;_<8;_++){let y=_*2.4,M=g-.1+_*.035,S=.09*(1-_/10),v=l(x+Math.cos(y)*S,p+Math.sin(y)*S,M);a(c,v.x,v.y,v.z,.026,.026,.026,O("#d9d8b6"),()=>.1)}}},oya(h,c,l,{long:u=4,n:f=2},d){let m=Math.round(u/.56);for(let x=0;x<f;x++)for(let p=0;p<m;p++){if(x&&d()<.25*x)continue;let g=-u/2+(p+.5+x%2*.3)*u/m,_=(d()-.5)*.08,y=.24+d()*.04,M=u/m*.47,S=.2,v=x*.205;i(c,l,_-y*.6,_+y*.6,g-M,g+M,v,v+S,et(x===f-1?"#5f6549":"#5b5a4d","#8b8670",d()))}},hem(h,c,l,{long:u=4,color:f="#dfe3e4"},d){let m=Math.max(4,Math.round(u/.28)),x=d()*9;c.tube(Array.from({length:m+1},(p,g)=>l(.07*Math.sin(g*1.7+x)+.05*Math.sin(g*.6),-u/2+u*g/m,.07+.035*Math.sin(g*2.3+x))),p=>.095+.03*Math.sin(p*m*1.9+x),O(f),6);for(let p=0;p<m/2;p++){let g=-u/2+u*d(),_=(d()-.5)*.3;c.face([l(_-.12,g-.14,.03),l(_+.14,g-.05,.05),l(_+.1,g+.16,.02),l(_-.15,g+.11,.08)],et(f,"#a9adac",d()*.6))}},twigs(h,c,l,{high:u=1.5,wide:f=.6,n:d=20,color:m="#75594f"},x){for(let p=0;p<d;p++){let g=p*2.4+x(),_=f*(.35+x()*.65),y=u*(.65+x()*.4),M=v=>l(Math.cos(g)*_*Math.pow(v,1.3)+.05*Math.sin(v*6+p),Math.sin(g)*_*Math.pow(v,1.3)+.05*Math.cos(v*5+p),y*v),S=et(m,"#a58a7a",x()*.6);c.tube([M(0),M(.35),M(.7),M(1)],[.009,.007,.005,.002],S,3);for(let v=0;v<5;v++){let b=.3+v*.14,w=M(b),E=g+(v%2?1:-1)*(.6+x()*.7),T=(.14+x()*.2)*u*.5;c.tube([w,F(w.x+Math.cos(E)*T*.5,w.y+T*.55,w.z+Math.sin(E)*T*.5),F(w.x+Math.cos(E)*T*.8,w.y+T*1.1,w.z+Math.sin(E)*T*.8)],[.004,.003,.001],S,3)}}},redleaf(h,c,l,{high:u=2.1,wide:f=1},d){let m=l(0,0,0);h.bare(c,m.x,m.z,u,d,{colour:"#6f6056",wide:f,depth:3,leaves:h.month>3&&h.month<11?["#4f6f3a","#8fae58"]:["#6d3c34","#a3604a"]})},persimmon(h,c,l,{high:u=5,wide:f=1.4},d){let m=l(0,0,0),x=h.month,p=x>3&&x<11,g=h.bare(c,m.x,m.z,u,d,{colour:"#57504a",wide:f,depth:4,leaves:p?["#4c7a34","#93b552"]:x===11?["#c0672a","#dba23c"]:null});if(x>8||x<3)for(let _ of g)d()<.62&&c.tube([F(_.x,_.y-.034,_.z),F(_.x,_.y-.014,_.z),F(_.x,_.y+.012,_.z),F(_.x,_.y+.022,_.z)],[.01,.034,.032,.008],O(x>8&&x<12?"#d8762b":"#6d4433"),5)},weeds(h,c,l,{high:u=.45},f){for(let d=0;d<13;d++){let m=l((f()-.5)*.62,(f()-.5)*.62,-.02);h.straw.add(we(m.x,m.y,m.z,(f()-.5)*.5,f()*yt,(f()-.5)*.5,u*(.55+f()*.5)),et("#5a6648","#8a8f68",f()))}for(let d=0;d<16;d++){let m=l((f()-.5)*.6,(f()-.5)*.6,.04+f()*u*.55);h.near.add(we(m.x,m.y,m.z,(f()-.5)*1.2,f()*yt,(f()-.5)*1.2,.07+f()*.05),et("#4f6d38","#8fa55c",f()))}},litter(h,c,l,{wide:u=1.2,n:f=36},d){for(let m=0;m<f;m++){let x=d()*yt,p=Math.sqrt(d())*u,g=l(Math.cos(x)*p,Math.sin(x)*p,.012+d()*.02);h.near.add(we(g.x,g.y,g.z,-1.57+(d()-.5)*.7,d()*yt,(d()-.5)*.7,.07+d()*.06),et("#6b4a35","#b08a5e",d()))}},post(h,c,l,{high:u=3,wide:f=.17}){let d=f/2,m=O("#7d6551");i(c,l,-d*1.7,d*1.7,-d*1.7,d*1.7,0,.07,O("#8f897c")),i(c,l,-d,d,-d,d,.05,u,m)},slab(h,c,l){for(let u of[-.13,.13])i(c,l,-.42,.42,u-.12,u+.12,.1,.17,O("#6c5f53"));for(let u of[-.3,.3])i(c,l,u-.08,u+.08,-.24,.24,0,.1,O("#7f7a70"))},traffic(h,c,l){let u=[[0,.15],[.16,.125],[.17,.122],[.34,.085],[.35,.082],[.52,.045],[.62,.025]];i(c,l,-.18,.18,-.18,.18,0,.035,O("#a4523f"));for(let f=0;f<6;f++)c.tube([l(0,0,u[f][0]+.03),l(0,0,u[f+1][0]+.03)],[u[f][1],u[f+1][1]],O(f%4>1?"#d8d4cc":"#b5533d"),12)},bowl(h,c,l,{color:u="#cfc9bb",wide:f=.34},d){let m=O(u);c.tube([l(0,0,0),l(0,0,.05),l(0,0,.19),l(0,0,.21)],[f*.55,f*.7,f,f*1.06],m,18),t(c,l,0,0,.17,f*.95,O("#5a4b3e"),16);for(let x=0;x<22;x++){let p=d()*yt,g=Math.sqrt(d())*f*.8,_=l(Math.cos(p)*g,Math.sin(p)*g,.16);h.straw.add(we(_.x,_.y,_.z,(d()-.5)*.8,d()*yt,(d()-.5)*.8,.16+d()*.14),et("#8a8a4c","#b39a66",d()))}}}};var Ba=on(32,91),Ls=Math.PI/180,q2=()=>bn("ribs",128,16,()=>i=>{let t=i*8%1,e=.8+.2*Et(.08,.3,t)*Et(1,.8,t);return[e,e,e]}),Y2=()=>bn("slats",16,128,()=>(i,t)=>{let e=t*11%1,n=.72+.28*Et(0,.25,e)-.1*Et(.6,1,e);return[n,n,n]}),Z2=()=>bn("tiles",128,128,()=>(i,t)=>{let e=t*12,n=e%1,s=(i*3+Math.floor(e)*.37%1)%1,r=.8+.16*Ba(i*24+Math.floor(e)*7,t*60)-.22*Et(.8,1,n)-.1*Et(.95,1,s);return[r,r,r]}),J2=()=>bn("kawara",128,128,()=>(i,t)=>{let e=i*4%1,n=t*4%1,s=Math.pow(Math.abs(Math.cos(e*Math.PI)),.8),r=.5+.42*s-.26*Et(.8,1,n)+.1*Et(.25,.05,n)+(Ba(i*8,t*8)-.5)*.12;return[r*.98,r,r*1.03]});function qd(i){if(i.siding)return i;let t={vertexColors:!0,side:Re};return Object.assign(i,{siding:new Ie({...t,map:q2()}),slats:new Ie({...t,map:Y2()}),tiles:new Ie({...t,map:Z2()}),kawara:new Fn({...t,map:J2(),shininess:34,specular:"#59616b"}),tarp:Qn(new Ie(t),{glow:.28}),clear:new Ie({...t,transparent:!0,opacity:.26,depthWrite:!1}),haze:new Ie({...t,transparent:!0,opacity:.62,depthWrite:!1}),net:new Ie({...t,transparent:!0,opacity:.62,depthWrite:!1}),mud:new Fn({color:"#665e57",specular:"#4c565c",shininess:60,transparent:!0,opacity:.82}),cable:new ri({color:"#3d454b"})})}var sl=class{constructor(){this.of=new Map}get(t){let e=this.of.get(t);return e||this.of.set(t,e=new xe),e}put(t,e,n=0){for(let[s,r]of this.of){if(!r.i.length)continue;let a=new me(r.done(),e[s]),o=e[s].transparent;a.castShadow=!o||s==="haze"||e.wet&&s==="clear",a.receiveShadow=!0,o&&(a.renderOrder=4+n),t.add(a)}}};function rl(i,t,e=!0){e||([i,t]=[t,i]);let n=Math.hypot(t[0]-i[0],t[1]-i[1])||1,s=[(t[0]-i[0])/n,(t[1]-i[1])/n];return Object.assign((r,a,o=0)=>F(i[0]+s[0]*r+s[1]*o,a,-(i[1]+s[1]*r-s[0]*o)),{l:n,to:(Math.atan2(s[1],-s[0])/Ls+360)%360})}var Ze=(i,t,e,n,s,r,a,o,h=1)=>i.face([t(e,s,a),t(n,s,a),t(n,r,a),t(e,r,a)],o,h);function Ee(i,t,e,n,s,r,a,o,h){Ze(i,t,e,n,s,r,o,h),i.face([t(e,s,a),t(e,s,o),t(e,r,o),t(e,r,a)],h),i.face([t(n,s,o),t(n,s,a),t(n,r,a),t(n,r,o)],h),i.face([t(e,r,o),t(n,r,o),t(n,r,a),t(e,r,a)],h),i.face([t(e,s,a),t(n,s,a),t(n,s,o),t(e,s,o)],h)}var xr=(i,t)=>Math.abs(((i-t)%360+540)%360-180);function $2(i,t,e){let{high:n=3.1,rise:s=2.4,over:r=.9,wall:a="#e8e4d8",base:o="#8d7550",box:h="#7b7f80",sash:c="#8a7350",roof:l="#7a828c",tile:u=!0,floors:f=1,wood:d=u,story:m=2.75,clad:x=!1}=e,p=zn(t)>0,g=i.get("plain"),_=i.get("slats"),y=O(a),M=O("#40372f"),S=O("#a5a198"),v=O("#2f3539"),b=O("#6a645b");t.forEach((I,L)=>{let R=rl(I,t[(L+1)%t.length],p),A=Math.max(1,Math.round(R.l/3.6)),V=R.l<1.4?[["w",1]]:Array.from({length:A},()=>d?[["b",1],["k",.9],["b",1]]:[["w",1],["k",1],["w",1]]).flat(),z=x?i.get("tiles"):g;for(let k=0;k<f;k++){let N=e.fronts?.find(K=>K.edge===L&&(K.floor===void 0||K.floor===k)),U=N?.parts?N.parts.split(" ").map(K=>[K[0],+K.slice(1)]):V,G=O(N?.sash||c),D=O(N?.base||o),B=O(N?.box||h),q=U.some(K=>K[0]==="o"||K[0]==="n"),W=R.l/U.reduce((K,st)=>K+st[1],0),H=k*m,Q=k===f-1?n:H+m,ot=Math.min(H+2.62,Q-.12),Z=0;if(!k)if(!q)Ee(g,R,-.02,R.l+.02,0,N?.base?.12:.36,0,.05,S);else{let K=0;for(let[st,nt]of U)st!=="o"&&st!=="d"&&st!=="n"&&Ee(g,R,K*W,(K+nt)*W,0,.36,0,.05,S),K+=nt}Ze(z,R,0,R.l,ot,Q,0,y),d&&Ee(g,R,0,R.l,ot-.05,ot+.07,0,.05,M),U.forEach(([K,st],nt)=>{let ft=Z+st*W,pt=ft-Z,xt=H+.36;if(d&&(nt||pt>.5)&&Ee(g,R,Z-.06,Z+.06,xt,Q,0,.055,M),(K==="w"||K==="k"||K==="t")&&(Ze(z,R,Z,ft,xt,ot,0,y),d&&e.low&&K!=="t"&&Ze(_,R,Z,ft,xt,H+.95,.012,O(o))),K==="b"&&Ze(N?.base?g:i.get("siding"),R,Z,ft,N?.base?H+.12:xt,ot,N?.base?.012:0,D),K==="b"&&N?.base)for(let ut=Z+.45;ut<ft-.1;ut+=.45)Ze(g,R,ut-.008,ut+.008,H+.12,ot,.016,et(N.base,"#2b241d",.55));if(K==="o"&&(K2(i,R,Z,ft,H,N,M),Ze(g,R,Z,ft,ot-.02,Q,.03,M)),K==="t"&&Ee(_,R,Z+.05,ft-.05,xt,H+2.26,0,.13,B),K==="s"||K==="k"){let ut=K==="s"?H+.42:H+1,ht=H+(K==="s"?2.12:2),_t=Z+(K==="k"?pt*.12:.05),zt=ft-(K==="k"?pt*.12:.05),Gt=Math.max(2,Math.round((zt-_t)/.92));Ze(g,R,_t,zt,ut,ht,.03,v);for(let Lt=0;Lt<Gt;Lt++){let Ct=_t+(zt-_t)*Lt/Gt,Pt=(zt-_t)/Gt;K==="s"&&Lt%3!==1&&Ze(g,R,Ct+.04,Ct+Pt*(Lt%3?.62:.96),ut,ht,.035,b),Ee(g,R,Ct-.022,Ct+.022,ut,ht,.03,.075,G)}for(let Lt of K==="k"&&!d?[ut,ht]:[ut,dt(ut,ht,.42),ht])Ee(g,R,_t-.05,zt+.05,Lt-(Lt===ut?.07:.02),Lt+.03,.03,.085,G);if(Ee(g,R,zt-.03,zt+.03,ut,ht,.03,.085,G),K==="s"){Ze(g,R,_t,zt,ht+.08,ot-.07,.03,v);for(let Lt=0;Lt<=Gt;Lt+=2)Ee(g,R,_t+(zt-_t)*Math.min(Lt,Gt)/Gt-.03,_t+(zt-_t)*Math.min(Lt,Gt)/Gt+.03,ht,ot,.03,.07,G)}}if(K==="d"){Ze(g,R,Z,ft,H+.1,ot,.01,O("#2e3134"));let ut=O("#6b7074");for(let ht=Z+.08;ht<ft-.05;ht+=.115)Ee(g,R,ht,ht+.035,H+.12,H+2.05,.01,.05,ut);for(let ht of[.12,1,2.05])Ee(g,R,Z+.03,ft-.03,H+ht,H+ht+.07,.01,.06,ut);if(Ee(g,R,(Z+ft)/2-.05,(Z+ft)/2+.05,H+.12,H+2.1,.01,.065,ut),!q){let ht=O(l);i.get(u?"kawara":"siding").face([R(Z-.5,H+2.5,1.25),R(ft+.5,H+2.5,1.25),R(ft+.5,H+2.95,.02),R(Z-.5,H+2.95,.02)],ht),Ee(g,R,Z-.5,ft+.5,H+2.4,H+2.49,.02,1.25,M)}}Z=ft})}});let w=i.get(u?"kawara":"siding"),E=O(l),T=O(u?"#5b626b":l).clone();for(let I of e.parts||[t]){let L=hn(I),R=L.L/2+r,A=L.W/2+r,V=(G,D,B)=>{let[q,W]=L.at(G,D);return F(q,B,-W)},z=n-.1,k=[[-R,-A],[R,-A],[R,A],[-R,A]];if(e.flat){g.face(k.map(([G,D])=>V(G,D,n+.25)),E),k.forEach(([G,D],B)=>{let[q,W]=k[(B+1)%4];g.face([V(G,D,n-.1),V(q,W,n-.1),V(q,W,n+.25),V(G,D,n+.25)],y)});continue}let N=Math.max(.3,R-A),U=z+s;if(w.face([V(-R,-A,z),V(R,-A,z),V(N,0,U),V(-N,0,U)],E),w.face([V(R,A,z),V(-R,A,z),V(-N,0,U),V(N,0,U)],E),w.face([V(R,-A,z),V(R,A,z),V(N,0,U)],E),w.face([V(-R,A,z),V(-R,-A,z),V(-N,0,U)],E),g.face(k.map(([G,D])=>V(G,D,z-.1)),M),k.forEach(([G,D],B)=>{let[q,W]=k[(B+1)%4];g.face([V(G,D,z-.12),V(q,W,z-.12),V(q,W,z+.03),V(G,D,z+.03)],u?T:M)}),!!u){g.tube([V(-N-.15,0,U+.1),V(N+.15,0,U+.1)],[.17,.17],T,6);for(let G of[-1,1]){for(let q of[-1,1])g.tube([V(G*N,0,U+.05),V(G*R,q*A,z+.07)],[.12,.12],T,6);let[D,B]=L.at(G*(N+.2),0);g.tube([F(D,U-.05,-B),F(D,U+.4,-B)],[.17,.11],T,6)}}}}function K2(i,t,e,n,s,{deep:r=3.4,inside:a="#3b342d",nook:o=null,walls:h=null,gap:c=0},l){if(n-e>3)return Q2(i,t,e,n,s,r,a,l,c);if(o)return j2(i,t,e,n,s,r,a,l,o,h||[a,a]);let u=i.get("plain"),f=s+2.6,d=O(a),m=et(a,"#2a241e",.45),x=et(a,"#201b17",.62),p=.46;for(let[M,S]of[[e+.02,.02],[n-.02,-.02]]){u.face([t(M,s,0),t(M,s,-r*.45),t(M,f,-r*.45),t(M,f,0)],d),u.face([t(M,s,-r*.45),t(M,s,-r),t(M,f,-r),t(M,f,-r*.45)],m);for(let v=p;v<r;v+=p)u.face([t(M+S*.3,s,-v),t(M+S*.3,s,-v-.03),t(M+S*.3,f,-v-.03),t(M+S*.3,f,-v)],x)}Ze(u,t,e,n,s,f,-r,m),u.face([t(e,f,0),t(n,f,0),t(n,f,-r),t(e,f,-r)],O("#241e19")),u.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-r),t(e,s+.05,-r)],O("#8b8172"));for(let M=.25;M<r;M+=.45)Ee(u,t,e,n,f-.1,f-.01,-M-.06,-M,l);let g=Math.min(1.9,(n-e)*.62),_=n-g-.05,y=O("#8a6f45");Ze(u,t,_,_+g,s+1.05,s+1.95,-r+.03,O("#59605f"));for(let M of[_,_+g/2,_+g])Ee(u,t,M-.025,M+.025,s+1.02,s+1.98,-r+.03,-r+.07,y);for(let M of[1.02,1.95])Ee(u,t,_,_+g,s+M,s+M+.05,-r+.03,-r+.07,y);for(let M of[e,n])Ee(u,t,M-.06,M+.06,s,f+.1,-.02,.07,l);n-e<3&&u.tube([t(e-.13,s+.05,.12),t(e-.13,f-.25,.12),t(e-.2,f+.05,.3)],[.04,.04,.04],O("#6f8a7d"),7)}function j2(i,t,e,n,s,r,a,o,[h,c],[l,u]){let f=i.get("plain"),d=i.get("tarp"),m=s+2.62,x=n+c,p=O("#5a4f46"),g=et(a,"#4b4138",.55),_=O("#cfc9ba"),y=O("#8d7a60"),M=O("#33373a"),S=O("#8f9a9d"),v=(D,B,q=0)=>t(e+.02+q,B,-D),b=(D,B,q=0)=>t(n-.02-q,B,-D),w=(D,B,q=0)=>t(x-.02-q,B,-D),E=(D,B,q=0)=>t(e+D,B,-r+q),T=(D,B,q=0)=>t(n+D,B,-h-q),I=x-e,L=(D,B,q,W,H,Q,ot)=>{d.face([D(B,W),D(q,W),D(q,H),D(B,H)],O(Q));for(let Z=B+ot;Z<q-.05;Z+=ot)f.face([D(Z-.008,W,.006),D(Z+.008,W,.006),D(Z+.008,H,.006),D(Z-.008,H,.006)],et(Q,"#3b332b",.55))},R=(D,B,q)=>{d.face([D(B,s+2.16),D(q,s+2.16),D(q,m),D(B,m)],_),f.face([D(B,s+2.1,.02),D(q,s+2.1,.02),D(q,s+2.17,.02),D(B,s+2.17,.02)],p);for(let W=B+.1;W<=q;W+=1.35)f.face([D(W-.05,s+2.1,.015),D(W+.05,s+2.1,.015),D(W+.05,m,.015),D(W-.05,m,.015)],p)};d.face([v(0,s),v(r,s),v(r,m),v(0,m)],O(l));for(let D=.05;D<=r;D+=.92)f.face([v(D-.055,s,.02),v(D+.055,s,.02),v(D+.055,m,.02),v(D-.055,m,.02)],p);L(b,0,h,s,s+2.12,u,.46),R(b,0,h),L(T,0,c,s,s+2.12,a,.46),R(T,0,c),L(w,h,r,s,s+2.12,a,.42),R(w,h,r),L(E,0,I,s,s+2.12,a,.42),R(E,0,I);let A=(D,B,q,W,H,Q)=>{d.face([D(B,W,.03),D(q,W,.03),D(q,H,.03),D(B,H,.03)],Q);for(let ot of[B,(B+q)/2,q])f.face([D(ot-.025,W-.03,.05),D(ot+.025,W-.03,.05),D(ot+.025,H+.03,.05),D(ot-.025,H+.03,.05)],y);for(let ot of[W-.05,H])f.face([D(B-.04,ot,.055),D(q+.04,ot,.055),D(q+.04,ot+.05,.055),D(B-.04,ot+.05,.055)],y)};A(E,I-1.95,I-.18,s+.98,s+1.98,S),A(w,r-.98,r-.1,s+1.25,s+1.98,et("#8f9a9d","#5f93b5",.5));let V=h+.18,z=h+1.78;A(w,V,z,s+.1,s+1.66,M),A(w,V,z,s+1.74,s+2.1,M),f.face([w(V,s+.8,.05),w(z,s+.8,.05),w(z,s+.86,.05),w(V,s+.86,.05)],y),d.face([w(r-1.05,s,.02),w(r,s,.02),w(r,s+1,.02),w(r-1.05,s+1,.02)],O("#97958f"));for(let[D,B,q]of[[r-1.15,s+.42,.1],[r-1.2,s+2.02,.15]]){f.face([w(D-q,B-q,.03),w(D+q,B-q,.03),w(D+q,B+q,.03),w(D-q,B+q,.03)],O("#b3b1a6"));for(let W=-2;W<=2;W++)f.face([w(D-q*.8,B+W*q*.32,.034),w(D+q*.8,B+W*q*.32,.034),w(D+q*.8,B+W*q*.32+.02,.034),w(D-q*.8,B+W*q*.32+.02,.034)],O("#6d6b63"))}let k=O("#b4b9bb"),N=r-1.2,U=s+2.02;f.tube([w(N,U,.03),w(N,U+.03,c*.72),w(N,U+.02,c*.98),w(N,U-.12,c*1.04)],[.062,.062,.066,.066],k,9),f.tube([w(N,U-.1,c*1.02),w(N,U+.3,c*1.1),w(N,m,c*1.16)],[.066,.066,.066],k,9),f.face([t(e,m,0),t(x,m,0),t(x,m,-r),t(e,m,-r)],O("#4a4038"));let G=(e+n)/2+.12;i.get("tarp").face([t(G-.05,m-.005,-.9),t(G+.05,m-.005,-.9),t(G+.05,m-.005,-r+.2),t(G-.05,m-.005,-r+.2)],O("#eef3f8"));for(let D=.2;D<r;D+=.36)for(let[B,q,W]of[[e,G-.07,x],[G+.07,D>h?x:n,x]])Ee(f,t,B,q,m-.1,m-.012,-D-.05,-D,O("#6d5f51"));f.tube([t(G+.1,m-.16,.15),t(G+.1,m-.2,-r+.4)],[.055,.055],O("#4d4a46"),7),f.tube([E(I-2.12,m-.15,.1),E(I-2.12,s+.02,.1)],[.04,.04],O("#5b615c"),7),f.face([t(e,s+.05,.35),t(n,s+.05,.35),t(n,s+.05,-h),t(e,s+.05,-h)],O("#9b9486")),f.face([t(e,s+.05,-h),t(x,s+.05,-h),t(x,s+.05,-r),t(e,s+.05,-r)],O("#8f897d")),f.face(Array.from({length:16},(D,B)=>{let q=B/16*yt,W=1+.12*Math.sin(q*3+1);return t(e+I*.56+Math.cos(q)*I*.34*W,s+.054,-h-(r-h)*.46+Math.sin(q)*(r-h)*.34*W)}),O("#67635b"));for(let D of[e,n])Ee(f,t,D-.06,D+.06,s,m+.1,-.02,.07,o);f.tube([t(e-.13,s+.05,.12),t(e-.13,m-.25,.12),t(e-.2,m+.05,.3)],[.04,.04,.04],O("#6f8a7d"),7)}function Q2(i,t,e,n,s,r,a,o,h=0){let c=i.get("plain"),l=s+3.1,u=O(a),f=O("#4a392c"),d=et(a,"#5d5246",.35),m=(x,p)=>{c.face([x(0,s),x(p,s),x(p,s+.45),x(0,s+.45)],d),c.face([x(0,s+.45),x(p,s+.45),x(p,l),x(0,l)],u);let g=Math.max(1,Math.round(p/1.85));for(let _=0;_<=g;_++){let y=he(_/g*p,.07,p-.07);c.face([x(y-.07,s,.03),x(y+.07,s,.03),x(y+.07,l,.03),x(y-.07,l,.03)],f)}c.face([x(0,s+.42,.025),x(p,s+.42,.025),x(p,s+.53,.025),x(0,s+.53,.025)],f)};m((x,p,g=0)=>t(e+x,p,-r+g),n-e),m((x,p,g=0)=>t(e+.02+g,p,-h-x),r-h),m((x,p,g=0)=>t(n-.02-g,p,-x),r),c.face([t(e,l,0),t(n,l,0),t(n,l,-r),t(e,l,-r)],O("#3d2e22")),c.face([t(e,s+.012,.1),t(n,s+.012,.1),t(n,s+.012,-r),t(e,s+.012,-r)],O("#6a6157"));for(let x=.3;x<r;x+=.5)Ee(c,t,e,n,l-.12,l-.01,-x-.06,-x,f);for(let x=1;x<=3;x++){let p=dt(e,n,x/4);c.face([t(p-.09,l-.36,0),t(p-.09,l-.36,-r),t(p-.09,l-.1,-r),t(p-.09,l-.1,0)],f),c.face([t(p+.09,l-.36,0),t(p+.09,l-.36,-r),t(p+.09,l-.1,-r),t(p+.09,l-.1,0)],f),c.face([t(p-.09,l-.36,0),t(p+.09,l-.36,0),t(p+.09,l-.36,-r),t(p-.09,l-.36,-r)],o)}for(let x of[e,n])Ee(c,t,x-.06,x+.06,s,l,-.02,.07,o)}function t_(i,t,e){let{high:n=2.8,rise:s=1.1,over:r=.4,wall:a="#b7aa92",roof:o="#878c8f",band:h=null,trim:c="#6e4a38",face:l=null,shutters:u=null,panel:f=.8,across:d=!1,monitor:m=null,holes:x=null}=e,p=i.get("plain"),g=i.get("siding"),_=hn(t),y=(d?_.W:_.L)/2,M=(d?_.L:_.W)/2,S=O(a),v=(H,Q)=>d?_.at(Q,-H):_.at(H,Q),b=(H,Q,ot)=>{let[Z,K]=v(H,Q);return F(Z,ot,-K)},w=[[-y,-M],[y,-M],[y,M],[-y,M]].map(([H,Q])=>v(H,Q)),E=w.map((H,Q)=>rl(H,w[(Q+1)%4],zn(w)>0)),T=H=>[...E].sort((Q,ot)=>xr(Q.to,H)-xr(ot.to,H))[0],I=l===null?null:T(l),L=n-(h?n*.24:0),R=new Map(E.map(H=>[H,[]]));for(let H of x||[]){let Q=T(H.to),ot=he(H.at,.05,Q.l-.1),Z=he(ot+H.wide,ot+.05,Q.l-.05);R.get(Q).push({kind:"glass",...H,a:ot,e:Z,low:Math.min(H.low||0,n-.2),high:Math.min(H.high,E.indexOf(Q)%2===1&&H.kind==="glass"?n+s*.62:n)})}let A=(H,Q,ot,Z)=>{let K=0;for(let st of R.get(H).filter(nt=>nt.kind==="open"&&nt.high>Q&&nt.low<ot).sort((nt,ft)=>nt.a-ft.a))st.a>K&&Z(K,st.a,Q,ot),st.low>Q&&Z(st.a,st.e,Q,st.low),st.high<ot&&Z(st.a,st.e,st.high,ot),K=Math.max(K,st.e);K<H.l&&Z(K,H.l,Q,ot)};if(E.forEach((H,Q)=>{let ot=Q%2===1,Z=H===I&&u,K=O("#4a433c");if(A(H,.25,L,(st,nt,ft,pt)=>Ze(g,H,st,nt,ft,pt,0,S)),A(H,0,.28,(st,nt)=>Ee(p,H,st,nt,0,e.base?.52:.28,0,.05,O(e.base||"#aaa69c"))),h&&Ze(g,H,0,H.l,L,n,.02,O(h)),ot&&g.face([H(0,n),H(H.l,n),H(H.l/2,n+s)],O(h||a)),x?.some(st=>st.kind==="open")&&A(H,.02,n-.03,(st,nt,ft,pt)=>Ze(p,H,st,nt,ft,pt,-.07,K)),Z){let[st,nt,ft,pt]=u,xt=nt/ft,ut=O("#c6c4bb"),ht=O("#5e4a40");Ze(g,H,st-.1,st+nt+.1,pt,n,.03,S);for(let _t=0;_t<ft;_t++)Ze(i.get("slats"),H,st+_t*xt,st+(_t+1)*xt,.05,pt,.04,ut);for(let _t=0;_t<=ft;_t++)Ee(p,H,st+_t*xt-.06,st+_t*xt+.06,0,pt,.03,.13,ht);Ee(p,H,st-.1,st+nt+.1,pt-.06,pt+.1,.03,.15,ht),Ee(p,H,st-.3,st+nt+.3,-.03,.05,0,1.5,O("#b8b1a2"))}for(let{kind:st,a:nt,e:ft,low:pt,high:xt}of R.get(H)){let ut=O(st==="open"?"#6d6558":st==="door"?"#aeb0ab":"#8d8f8c");if(st==="glass"){Ze(p,H,nt,ft,pt,xt,.03,O("#5b6466"));for(let ht=1;ht<Math.round((ft-nt)/.9);ht++){let _t=dt(nt,ft,ht/Math.round((ft-nt)/.9));Ee(p,H,_t-.025,_t+.025,pt,xt,.03,.07,ut)}}if(st==="slide"){let ht=dt(pt,xt,.36);Ze(p,H,nt,ft,pt,ht,.03,O("#8b8f90")),Ze(i.get("tarp"),H,nt,ft,ht,xt,.03,O("#b9af93")),Ee(p,H,(nt+ft)/2-.035,(nt+ft)/2+.035,pt,xt,.03,.08,ut),Ee(p,H,nt,ft,ht-.04,ht+.04,.03,.08,ut)}st==="door"&&(Ze(p,H,nt,ft,pt,xt,.03,O("#c4c2b8")),Ee(p,H,nt,ft,dt(pt,xt,.5)-.03,dt(pt,xt,.5)+.03,.03,.07,ut));for(let ht of[nt,ft])Ee(p,H,ht-.04,ht+.04,pt,xt,0,.08,ut);Ee(p,H,nt-.04,ft+.04,xt-.03,xt+.05,0,.08,ut)}if(!u&&!x&&H.l>2.5)for(let st=0;st<Math.floor(H.l/3.2);st++){let nt=(st+.5)*H.l/Math.floor(H.l/3.2),ft=!st&&Q%2===0,pt=ft?.1:1;Ze(p,H,nt-f,nt+f,pt,2.05,.03,O("#444c50"));for(let xt of[-f,0,f])Ee(p,H,nt+xt-.03,nt+xt+.03,pt,2.05,.03,.07,O("#b9b8b0"));for(let xt of[pt,2.05])Ee(p,H,nt-f,nt+f,xt-.04,xt+.04,.03,.07,O("#b9b8b0"))}if(!ot){let st=O(c);Ee(p,H,-r,H.l+r,n-.16,n-.03,r-.02,r+.12,st);for(let nt of[.06,H.l-.06])p.tube([H(nt,n-.1,r),H(nt,n-.35,.12),H(nt,.1,.12)],[.05,.05,.05],st,6)}}),x?.some(H=>H.kind==="open"))for(let[H,Q]of[[n-.04,"#3b342d"],[.03,"#6f665b"]])p.face([[-y,-M],[y,-M],[y,M],[-y,M]].map(([ot,Z])=>b(ot*.99,Z*.99,H)),O(Q));let V=y+r,z=M+r,k=n+s*(1+r/M)-r*s/M,N=n-r*s/M,U=O(o),G=O(c);g.face([b(-V,-z,N),b(V,-z,N),b(V,0,k),b(-V,0,k)],U),g.face([b(V,z,N),b(-V,z,N),b(-V,0,k),b(V,0,k)],U);for(let H of[-1,1])for(let Q of[-1,1])p.face([b(H*V,Q*z,N-.1),b(H*V,0,k-.1),b(H*V,0,k+.02),b(H*V,Q*z,N+.02)],G);if(!m)return p.tube([b(-V,0,k+.02),b(V,0,k+.02)],[.12,.12],U,6);let D=Math.min(m[0],M*.8),B=m[1],q=H=>k-s*H/M,W=.35;for(let H of[-1,1]){g.face([b(-V,H*(D+W),q(D+W)+B),b(V,H*(D+W),q(D+W)+B),b(V,0,k+B),b(-V,0,k+B)],U),p.face([b(-y,H*D,q(D)),b(y,H*D,q(D)),b(y,H*D,q(D)+B),b(-y,H*D,q(D)+B)],O("#5d574d"));for(let Q of[-1,1])g.face([b(Q*y,H*D,q(D)-.05),b(Q*y,0,k-.05),b(Q*y,0,k+B),b(Q*y,H*D,q(D)+B)],O(h||a)),p.face([b(Q*V,H*(D+W),q(D+W)+B-.1),b(Q*V,0,k+B-.1),b(Q*V,0,k+B+.02),b(Q*V,H*(D+W),q(D+W)+B+.02)],G)}}function e_(i,t,{high:e=2.5,rise:n=1.4,over:s=.5,glaze:r="#4b2f28",face:a=90,wall:o="#d9d8d0",roof:h="#c9c6bd",trim:c="#5b4438"}){let l=hn(t),u=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([L,R])=>l.at(L*l.L/2,R*l.W/2)),f=u.map((L,R)=>rl(L,u[(R+1)%4],zn(u)>0)),d=[...f].sort((L,R)=>xr(L.to,a)-xr(R.to,a))[0],m=i.get("plain"),x=i.get("haze"),p=O("#33241e"),g=f.indexOf(d),_=De(77),y=f[(g+1)%4].l,M=e+n,S=L=>M-n*he(L/y,-.3,1.3),v=i.get("siding");f.forEach((L,R)=>{let A=(R-g+4)%4,V=W=>A===0?M:A===2?e:S(A===1?W*1:L.l-W),z=A===0?[L.l*.17,L.l-.95]:null,k=Math.max(2,Math.round(L.l/.62)),N=L.l/k,U=W=>((A===1||A===3)&&xr(L.to,a)>80,V(W));for(let W=0;W<k;W++)for(let H=0;H<Math.max(U(W*N),U((W+1)*N));H+=.72){let Q=W*N,ot=Q+N,Z=(Q+ot)/2;if(z&&Z>z[0]&&Z<z[1]&&H<2||z&&Z>z[1])continue;let K=st=>Math.min(H+.72,U(st));x.face([L(Q,Math.min(H,U(Q))),L(ot,Math.min(H,U(ot))),L(ot,K(ot)),L(Q,K(Q))],et(r,"#77605c",_()*.5))}for(let W=0;W<=k;W++)Ee(m,L,W*N-.02,W*N+.02,0,U(he(W*N,0,L.l)),-.04,0,p);for(let W=.72;W<e;W+=.72)(!z||W>2)&&Ee(m,L,0,L.l,W-.02,W+.02,-.04,0,p);if(Ee(m,L,0,L.l,0,.1,0,.05,O("#a9a59a")),A===1||A===3){let W=A===1?L.l*.3:L.l*.42;Ze(m,L,W,W+1.1,.95,2.05,.02,O("#4d565b"));for(let H of[W,W+.55,W+1.1])Ee(m,L,H-.025,H+.025,.92,2.08,.02,.06,p)}if(!z)return;let[G,D]=z,B=(D-G)/4,q=O("#3a2c26");Ze(m,L,G,D,.1,2.04,-.03,O("#262322"));for(let W=0;W<4;W++)Ze(x,L,G+W*B,G+(W+1)*B,.98,1.98,0,O("#5b5f5f")),Ze(m,L,G+W*B,G+(W+1)*B,.12,.94,.005,et("#77776f","#5c5c56",_())),Ee(m,L,G+W*B-.03,G+W*B+.03,.08,2.04,0,.05,q);Ee(m,L,D-.03,D+.03,.08,2.04,0,.05,q);for(let W of[.08,.93,2.02])Ee(m,L,G,D,W,W+.06,0,.05,q);Ze(v,L,D+.05,L.l,.1,M-.05,.01,O(o))});let b=L=>[Math.sin(d.to*Ls)*L,Math.cos(d.to*Ls)*L],w=(L,R,A)=>{let V=d(L,A),[z,k]=b(R);return F(V.x+z,V.y,V.z-k)},E=d.l,T=[[-.25,s],[E+.25,s],[E+.25,-y-.2],[-.25,-y-.2]],I=L=>S(-L);v.face(T.map(([L,R])=>w(L,R,I(R)+.12)),O(h)),m.face(T.map(([L,R])=>w(L,R,I(R)+.02)),O("#8d8a86")),T.forEach(([L,R],A)=>{let[V,z]=T[(A+1)%4];m.face([w(L,R,I(R)-.1),w(V,z,I(z)-.1),w(V,z,I(z)+.15),w(L,R,I(R)+.15)],O(c))}),m.face([[.05,-.05],[E-.05,-.05],[E-.05,-y+.05],[.05,-y+.05]].map(([L,R])=>w(L,R,.04)),O("#5a5048"));for(let[L,R,A,V,z]of[[E*.35,-y*.6,.5,1.25,"#8d8a84"],[E*.52,-y*.75,.35,1.6,"#9b3f36"],[E*.66,-y*.7,.45,1.1,"#b8b5ac"],[E*.2,-y*.5,.4,.8,"#6f6558"]])Rt(m,(N,U,G)=>w(L+N,R+U,G),-A,A,-.25,.25,.04,V,O(z))}function n_(i,t,e,n,s){let r=hn(e),a=n.across?{L:r.W,W:r.L,at:(A,V)=>r.at(V,-A)}:r,o=a.L/2,h=a.W/2,{film:c="clear",high:l=Math.min(3.5,1.5+h*.58),side:u=1.5,ends:f=[],lining:d=null,posts:m=!1,skirt:x=0,tape:p=null}=n,g=(A,V,z)=>{let[k,N]=a.at(A,V);return F(k,z,-N)},_=A=>{let V=he(1-Math.abs(A)/h,0,1);return u+(l-u)*(.66*Math.pow(Math.sin(V*Math.PI/2),.62)+.34*V)},y=16,M=Array.from({length:y+1},(A,V)=>-h*Math.cos(V/y*Math.PI)),S=t.get("steel"),v=O("#aab0b1"),b=Math.max(2,Math.round(a.L/.9)),w=a.L/b,E=De(Math.round(a.L*31+a.W*7)),T=(A,V)=>{let z=Et(.42,.78,Ba(A*.5+9,V*1.4+3))*.75;return c==="white"?et("#e8e9e8","#8b8c84",z):c==="shade"?et("#33363b","#24272b",z):et("#ffffff","#d5d6c8",z)},I=(A,V,z)=>{let k=A.c.length;A.face(V,z[0]),z.forEach((N,U)=>{A.c[k+U*3]=N.r,A.c[k+U*3+1]=N.g,A.c[k+U*3+2]=N.b})},L=t.get(c==="white"?"tarp":c==="shade"?"plain":"clear"),R=t.get(c==="white"?"tarp":"haze");for(let A=0;A<b;A++){let V=-o+A*w,z=V+w;for(let k=0;k<y;k++){let N=M[k],U=M[k+1];I(L,[g(V,N,_(N)),g(z,N,_(N)),g(z,U,_(U)),g(V,U,_(U))],[[V,N],[z,N],[z,U],[V,U]].map(([G,D])=>T(G+D*.3,_(D))))}for(let k of[-1,1])R.face([g(V,k*h,x),g(z,k*h,x),g(z,k*h,u),g(V,k*h,u)],c==="white"?et("#e8e9e8","#bfc0b8",Et(.4,.8,Ba(V*.4+20,k*2+7))*.6):et("#f3f3ea","#cfcdba",E()*.8)),c==="shade"&&L.face([g(V,k*(h+.02),u-.35),g(z,k*(h+.02),u-.35),g(z,k*h,u),g(V,k*h,u)],T(V,u)),d&&t.get("plain").face([g(V,k*(h-.07),0),g(z,k*(h-.07),0),g(z,k*(h-.07),u),g(V,k*(h-.07),u)],O(d))}for(let A=0;A<=b;A++){let V=-o+A*w;S.tube([g(V,-h+.03,0),...M.filter((z,k)=>k%2===0).map(z=>g(V,z*.99,_(z)-.03)),g(V,h-.03,0)],()=>.019,v,4)}for(let A of[-.98,-.6,0,.6,.98])S.tube([g(-o,A*h,_(A*h)-.05),g(o,A*h,_(A*h)-.05)],[.017,.017],v,4);if(m)for(let A=-o+.25;A<o;A+=Math.max(2.6,a.L/6))t.get("plain").tube([g(A,.05,0),g(A,.05,l-.05)],[.065,.055],O("#796d64"),5);for(let A of[-1,1]){let[V,z]=a.at(A*o,0),[k,N]=a.at(0,0),U=(Math.atan2(V-k,z-N)/Ls+360)%360,G=f.find(K=>xr(K.to,U)<60),D=A>0?1:-1,B=G?.gap&&G.gap.map(K=>K*h*D).sort((K,st)=>K-st),q=G?.high??2.3,W=B&&B[0]<=-h&&B[1]>=h&&q>l,H=(K,st,nt=0)=>g(A*(o+nt),K,st);if(W)continue;let Q=[...M,...B||[]].filter(K=>Math.abs(K)<=h).sort((K,st)=>K-st),ot=t.get((G?.film??c)==="white"?"tarp":"haze"),Z=()=>c==="white"?et("#ebecea","#c9cac4",E()*.6):et("#f1f2ea","#c9cabb",E());Q.slice(1).forEach((K,st)=>{let nt=Q[st];if(K-nt<1e-4)return;let ft=B&&(nt+K)/2>B[0]&&(nt+K)/2<B[1],pt=ft?q:0;(_(nt)>pt||_(K)>pt)&&ot.face([H(nt,Math.min(pt,_(nt))),H(K,Math.min(pt,_(K))),H(K,_(K)),H(nt,_(nt))],Z())});for(let K of[.75,1.5,2.25])if(K<l-.2){let st=K<u?h:h*Math.sqrt(he(1-(K-u)/(l-u),0,1))*.98;for(let[nt,ft]of B&&K<q?[[-st,B[0]],[B[1],st]]:[[-st,st]])ft-nt>.1&&S.tube([H(nt,K,.02),H(ft,K,.02)],[.015,.015],v,4)}for(let K of B||[-h*.45,0,h*.45])Math.abs(K)<h*.98&&S.tube([H(K,0,.02),H(K,_(K)-.03,.02)],[.022,.022],v,5);if(B&&S.tube([H(B[0],q,.02),H(B[1],q,.02)],[.022,.022],v,5),p&&t.get("plain").tube(M.map(K=>H(K,_(K)+.01,.02)),()=>.017,O(p),4),G?.door){let K=G.door>0?B[D>0?1:0]:B[D>0?0:1],st=Math.min(1.7,B[1]-B[0]),nt=(G.door>0?1:-1)*D,ft=K+nt*st*.35,pt=(xt,ut)=>{let ht=xt*st*.93;return H(dt(K,ft,xt),ut,.05+ht)};ot.face([pt(0,.05),pt(1,.05),pt(1,q),pt(0,q)],Z());for(let[xt,ut]of[[[0,.05],[1,.05]],[[0,q],[1,q]],[[0,.05],[0,q]],[[1,.05],[1,q]],[[.5,.05],[.5,q]],[[0,q/2],[1,q/2]]])S.tube([pt(...xt),pt(...ut)],[.02,.02],v,4)}}n.floor!==!1&&i.add(_n(e,-.012,s.soil(0,"#dcc8ae"),.4))}function al(i,t,e,n,s){qd(s);let r=new sl;e==="house"?n_(i,r,t,n,s):n.glaze?e_(r,t,n):e==="shed"?t_(r,t,n):$2(r,t,n),r.put(i,s,e==="house"?1:0)}function jh(i=1){let t=new xe,e=De(5);for(let n=0;n<i;n++){let s=i>1?n*2.4+e()*.5:Math.PI/2,r=i>1?.1+e()*.42:.02,a=i>1?.52+e()*.34:1,o=i>1?(e()-.5)*1.15:0,h=i>1?(e()-.5)*1.15:0,c=new mt(1,1,1).multiplyScalar(i>1?.78+e()*.34:1),l=Math.cos(s),u=Math.sin(s),f=[[0,0],[.21,.45],[0,1],[-.21,.45]].map(([d,m],x)=>t.vertex(F(o+(l*m-u*d)*a,(x===2?r*.7:x?r*.75:0)*a,h+(u*m+l*d)*a),F(l*.35-u*d*.8,1,u*.35+l*d*.8).normalize(),0,0,x?c:c.clone().multiplyScalar(.7)));t.i.push(f[0],f[1],f[2],f[0],f[2],f[3])}return t.done()}var Fa=(i,t,e,n,s,r,a,o,h)=>{let c=i.p.length/3,l=9,u=6,f=h()*9;for(let d=0;d<=u;d++)for(let m=0;m<=l;m++){let x=d/u*Math.PI,p=m/l*yt,g=.86+.16*Math.sin(p*3+f)*Math.sin(x*2)+.08*Math.sin(p*5+f*2),_=F(Math.sin(x)*Math.cos(p),Math.cos(x),Math.sin(x)*Math.sin(p));i.vertex(F(t+_.x*s*g,e+_.y*r*g,n+_.z*a*g),_,0,0,o.clone().multiplyScalar(.72+.36*Math.max(0,_.y)))}for(let d=0;d<u;d++)for(let m=0;m<l;m++){let x=c+d*(l+1)+m,p=x+l+1;i.i.push(x,x+1,p,p,x+1,p+1)}},Qh=class{constructor(t,e,n){let s=jh(),r=jh(8),a=jh(4),o=(h,c)=>new Ve(t,h,e.grass,c);Object.assign(this,{kit:e,month:n,pile:new Map,scene:t,near:o(r,{to:10}),far:o(a,{from:10,to:110}),needle:o(e.tuft,{to:9}),brush:o(e.tuft,{from:9,to:110}),dot:o(s,{to:30}),straw:o(e.weedFar,{to:45})})}at(t,e){let n=Math.round(t/40)+","+Math.round(e/40),s=this.pile.get(n);return s||this.pile.set(n,s=new sl),s}crown(t,e,n,s,r,a,o,h,{lo:c,hi:l,size:u=.11,many:f=46,needle:d=!1,dark:m,few:x=3}){Fa(t,e,n,s,r*.8,a*.8,o*.8,O(m||c).clone().multiplyScalar(.6),h);let p=1.35*4*Math.PI*Math.pow((Math.pow(r*a,1.6)+Math.pow(r*o,1.6)+Math.pow(a*o,1.6))/3,1/1.6),g=Math.round(p*f);for(let _=0;_<g;_++){let y=1-2*h(),M=h()*yt,S=Math.sqrt(1-y*y),v=.76+h()*h()*.3,b=[e+S*Math.cos(M)*r*v,n+y*a*v,s+S*Math.sin(M)*o*v];if(b[1]<.02)continue;let w=et(c,l,he(.4+y*.35+(h()-.5)*.8,0,1)),E=Math.acos(y),T=u*(.7+h()*.6);if(d){let I=we(...b,(1-y)*.8*Math.sin(M),0,-(1-y)*.8*Math.cos(M),T,T);this.needle.add(I,w),_%4===0&&this.brush.add(we(...b,(1-y)*.6*Math.sin(M),0,-(1-y)*.6*Math.cos(M),T*2.4,T*1.7),w)}else{let I=we(...b,E*.85+(h()-.5)*.8,Math.PI/2-M+(h()-.5)*.8,(h()-.5)*.8,T*1.05);this.near.add(I,w),_%x===0&&this.far.add(we(...b,E*.85+(h()-.5)*.6,Math.PI/2-M,(h()-.5)*.6,T*(x>3?3.2:2.3)),w)}}}specks(t,e,n,s,r,a,o,h,c,l,u=-1){for(let f=0;f<o;f++){let d=dt(u,1,l()),m=l()*yt,x=Math.sqrt(1-d*d),p=et(...c,l());for(let g=0;g<3;g++)this.dot.add(we(t+x*Math.cos(m)*s*1.02,e+d*r*1.02,n+x*Math.sin(m)*a*1.02,g*2.1,l()*yt,g,h),p)}}bare(t,e,n,s,r,{colour:a="#6a5d52",depth:o=4,wide:h=1,leaves:c=null}){let l=O(a),u=[],f=(d,m,x,p,g)=>{let _=[d],y=g>2?4:3,M=d,S=m.clone();for(let b=0;b<y;b++)S=S.clone().add(F((r()-.5)*.55,(r()-.25)*.3,(r()-.5)*.55)).normalize(),M=M.clone().addScaledVector(S,x/y),_.push(M);if(t.tube(_,b=>p*(1-.42*b),l.clone().multiplyScalar(.85+r()*.35),g>2?6:g>1?4:3),!g){for(let b=0;b<3;b++){let w=S.clone().multiplyScalar(.7).add(F((r()-.5)*1.5,(r()-.15)*.8,(r()-.5)*1.5)).normalize(),E=x*(.7+r()*.8),T=_[1+b%y].clone();t.tube([T,T.clone().addScaledVector(w,E*.55).add(F((r()-.5)*E*.15,0,(r()-.5)*E*.15)),T.clone().addScaledVector(w,E)],[p*.55,p*.4,p*.2],l,3)}u.push(M);return}let v=g===o?3+Math.floor(r()*2):2+Math.floor(r()*2.4);for(let b=0;b<v;b++){let w=(b+r()*.6)/v*yt,E=g===o?.95*h:.75,T=S.clone().multiplyScalar(1-E*.45).add(F(Math.cos(w)*E,.18,Math.sin(w)*E)).normalize();f(_[b%2&&g<o?y-1:y],T,x*(.62+r()*.22),p*.56,g-1)}};if(f(F(e,-.05,n),F((r()-.5)*.3,1,(r()-.5)*.3),s*.34,s*.032,o),c)for(let d of u)for(let m=0;m<9;m++){let x=[d.x+(r()-.5)*.5,d.y+(r()-.5)*.4,d.z+(r()-.5)*.5],p=et(...c,r());this.near.add(we(...x,r()*2-1,r()*yt,r()-.5,.13+r()*.06),p),m%3===0&&this.far.add(we(...x,r()*2-1,r()*yt,r()-.5,.3),p)}return u}done(){for(let t of this.pile.values())t.put(this.scene,this.kit);return[this.near,this.far,this.needle,this.brush,this.dot,this.straw].map(t=>t.ready())}},Rt=(i,t,e,n,s,r,a,o,h,c=1)=>{let l=(u,f,d)=>t(u,f,d);i.face([l(e,s,a),l(n,s,a),l(n,s,o),l(e,s,o)],h,c),i.face([l(n,r,a),l(e,r,a),l(e,r,o),l(n,r,o)],h,c),i.face([l(n,s,a),l(n,r,a),l(n,r,o),l(n,s,o)],h,c),i.face([l(e,r,a),l(e,s,a),l(e,s,o),l(e,r,o)],h,c),i.face([l(e,s,o),l(n,s,o),l(n,r,o),l(e,r,o)],h,c)},cs=(i,t,e,n,s,r,a,o=14)=>i.face(Array.from({length:o},(h,c)=>t(e+Math.cos(c/o*yt)*r,n+Math.sin(c/o*yt)*r,s)),a),Oa=(i,t,e,n,s,r,a,o,h=o,c=a)=>{i.tube([t(e,n,s),t(e,n,r)],[a,c],o,14),cs(i,t,e,n,r,c,h)},Wi=(i,t,e,n,s,r,a,o)=>{let h=(l,u,f)=>t(e+u,n+Math.cos(l)*f,s+Math.sin(l)*f);for(let l=0;l<16;l++){let u=l/16*yt,f=(l+1)/16*yt;i.face([h(u,-r,s),h(f,-r,s),h(f,r,s),h(u,r,s)],a);for(let d of[-r,r])i.face([h(u,d,s*.55),h(f,d,s*.55),h(f,d,s),h(u,d,s)],a),i.face([t(e+d,n,s),h(u,d,s*.55),h(f,d,s*.55)],o)}};function Yd(i,t,e,n=.31){for(let s=0;s<4;s++){let r=.03+s*n/4;for(let[a,o,h,c]of[[-.26,.26,-.18,-.165],[-.26,.26,.165,.18],[-.26,-.245,-.18,.18],[.245,.26,-.18,.18]])Rt(i,t,a,o,h,c,r,r+n/4-.022,e)}for(let s of[-.26,-.02,.24])for(let r of[-.18,.16])Rt(i,t,s,s+.02,r,r+.02,0,n,e);Rt(i,t,-.26,.26,-.18,.18,0,.03,e.clone().multiplyScalar(.62))}var Hd=()=>O("#3a3c3f"),tu=(i,t,e,n,s)=>{let r=(a,[o,h])=>t(a*n(h),o,h);for(let a of[-1,1])oi(i,(o,h,c)=>r(o,[h,c]),e.map(([o,h])=>[a,o,h]),s);e.forEach((a,o)=>{let h=e[(o+1)%e.length];i.face([r(-1,a),r(1,a),r(1,h),r(-1,h)],s)})},oi=(i,t,e,n)=>{let s=e.map(r=>t(...r));i.face(s,n),i.face(s.reverse(),n)};function Wd(i,t,e,{color:n,long:s,wide:r,floor:a,wheels:o,body:h,cabin:c,roof:l,rear:u,side:f,posts:d,lamp:m,band:x,glow:p}){let g=e(0,0,0),_=i.at(g.x,-g.z).get("steel"),y=O(n),M=O("#1a2025"),S=O("#1b1c1e"),v=r/2,b=c[0][1],w=Math.max(...c.map(N=>N[1])),E=N=>N>b?dt(v*.965,l,(N-b)/(w-b)):N<.55?v*dt(.93,1,(N-a)/(.55-a)):v*dt(1,.965,(N-.55)/(b-.55));tu(_,e,h,E,y),tu(_,e,c,E,y),Rt(t,e,-v*.8,v*.8,-s/2+.25,s/2-.3,a-.06,a+.1,S);let[T,I]=c,L=(N,U)=>{let G=dt(T[0],I[0],N),D=dt(T[1],I[1],N);return[U*E(D)*.86,G-.012,D+.004]};oi(_,e,[L(u[0],-1),L(u[0],1),L(u[1],1),L(u[1],-1)],M);for(let N of[-1,1]){oi(_,e,f.map(([U,G])=>[N*(E(G)+.008),U,G]),M);for(let U of d)oi(_,e,[[N*(E(b+.06)+.013),U-.035,b+.06],[N*(E(b+.06)+.013),U+.035,b+.06],[N*(E(w-.18)+.013),U+.035,w-.18],[N*(E(w-.18)+.013),U-.035,w-.18]],y)}let R=c.at(-1),A=c.at(-2),V=(N,U)=>{let G=dt(R[0],A[0],N),D=dt(R[1],A[1],N);return[U*E(D)*.88,G+.012,D+.004]};oi(_,e,[V(.08,-1),V(.08,1),V(.9,1),V(.9,-1)],M);let z=Math.min(...h.map(N=>N[0])),k=z+.03;Rt(t,e,-v*.6,v*.6,z-.012,k,dt(...m,.35),dt(...m,.72),O(x));for(let N of[-1,1])Rt(t,e,N*v*.8-.12,N*v*.8+.12,z-.03,k+.1,m[0],m[1],O(p)),Rt(t,e,N*v*.8-.05,N*v*.8+.05,z-.036,k,m[0]+.02,m[0]+.1,O("#e9e4da"));Rt(t,e,-v*.6,v*.6,z-.016,k,dt(...m,.72),dt(...m,.72)+.02,O("#b9bcbd")),Rt(t,e,-.165,.165,z-.022,k,m[0]-.17,m[0]-.01,O("#e6e6e0")),Rt(_,e,-v*.92,v*.92,z-.05,z+.1,.3,.5,y),Rt(t,e,-v*.6,v*.6,z-.03,z+.05,.24,.31,S);for(let N of[-1,1])Rt(_,e,N*(v+.1)-.07,N*(v+.1)+.07,R[0]-.42,R[0]-.26,b+.02,b+.16,y);for(let N of[-1,1])for(let U of o.slice(0,2)){let G=o[2];Wi(t,e,N*(v-.1),U,G,.105,S,O("#85888a")),t.face(Array.from({length:14},(D,B)=>e(N*(v+.002),U+Math.cos(B/13*Math.PI)*(G+.05),G+Math.sin(B/13*Math.PI)*(G+.05))),S)}}var Zd={lamp(i,t,e){let n=O("#6f463b"),s=O("#4d4540");Oa(t,e,0,0,0,.12,.24,O("#9c988e")),t.tube([e(0,0,0),e(0,0,2.6),e(.02,.02,4.3)],[.078,.072,.066],s,8),t.tube([e(.02,.02,4.2),e(.03,.02,5.5),e(.03,.1,6.05),e(.03,.38,6.42),e(.03,.85,6.6),e(.03,1.34,6.58)],[.052,.048,.046,.044,.042,.042],n,8),Rt(t,e,-.05,.09,-.1,.02,4.25,4.55,O("#5a5654")),t.tube([e(.03,1.27,6.63),e(.03,1.3,6.51),e(.03,1.31,6.43)],[.05,.1,.06],O("#8f8a80"),9),t.tube([e(.03,1.31,6.45),e(.03,1.31,6.35),e(.03,1.31,6.21),e(.03,1.31,6.15)],[.035,.065,.055,.01],O("#efeee6"),9)},tower(i,t,e,{size:n=1}){let s=O("#c4463a"),r=O("#e9e6e2"),a=60*n;for(let o=0;o<10;o++){let h=o*a/10,c=h+a/10,l=dt(5,1.7,o/10)*n,u=dt(5,1.7,(o+1)/10)*n,f=o%2?r:s;for(let d=0;d<4;d++){let[m,x]=[[1,1],[1,-1],[-1,-1],[-1,1]][d],[p,g]=[[1,-1],[-1,-1],[-1,1],[1,1]][d];t.tube([e(m*l,x*l,h),e(m*u,x*u,c)],[.24,.24],f,4),t.tube([e(m*l,x*l,h),e(p*u,g*u,c)],[.13,.13],f,3),t.tube([e(m*u,x*u,c),e(p*u,g*u,c)],[.14,.14],f,3)}}for(let[o,h]of[[.7,s],[.78,r],[.86,s]])Oa(t,e,0,0,a*o,a*o+.5,4.6*n,h),t.tube([e(0,0,a*o+.5),e(0,0,a*o+2)],[4.6*n,4.6*n],h,12);t.tube([e(0,0,a),e(0,0,a*1.12)],[.3,.12],s,5)},tractor(i,t,e){let n=O("#b32a24"),s=O("#2a2b2d"),r=O("#c8bfae"),a=O("#6f6b63");for(let o of[-1,1])Wi(t,e,o*.72,-.95,.66,.17,s,r),Wi(t,e,o*.62,1.05,.42,.13,s,r),Rt(t,e,o*.72-.2,o*.72+.2,-1.5,-.35,1.32,1.42,n);Rt(t,e,-.33,.33,.1,1.75,.62,1.28,n),Rt(t,e,-.3,.3,1.75,1.8,.7,1.2,s);for(let o of[-.2,.2])Rt(t,e,o-.09,o+.09,1.8,1.83,.98,1.12,O("#f3f0dd"));Rt(t,e,-.4,.4,-1.35,.1,.55,.95,s),Rt(t,e,-.25,.25,-1,-.45,.95,1.1,s),Rt(t,e,-.25,.25,-1.1,-1,1.05,1.55,s);for(let o of[-.55,.55])for(let h of[-1.35,-.15])t.tube([e(o,h,1.35),e(o,h,2.25)],[.035,.035],s,5);Rt(t,e,-.68,.68,-1.6,.15,2.25,2.33,O("#34373a"));for(let o of[-.52,.52])t.tube([e(o,-.1,1.25),e(o,1.5,1.45),e(o,2.2,.55),e(o,2.5,.35)],[.07,.07,.07,.06],n,5);t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,2.55,.72),e(-.9,2.55,.72)],a),t.face([e(-.9,2.45,.08),e(.9,2.45,.08),e(.9,3.05,.04),e(-.9,3.05,.04)],a);for(let o of[-.9,.9])t.face([e(o,2.45,.08),e(o,3.05,.04),e(o,2.55,.72)],a)},tank(i,t,e,{color:n="#d9c04c"}){let s=O(n),r=12,a=(h,c)=>Array.from({length:r},(l,u)=>{let f=u/r*yt,d=m=>Math.sign(m)*Math.pow(Math.abs(m),.55);return e(d(Math.cos(f))*.42*c,h,.46+d(Math.sin(f))*.44*c)}),o=[[-.62,.82],[-.56,1],[-.22,1],[-.18,.93],[-.12,1],[.12,1],[.18,.93],[.22,1],[.56,1],[.62,.82]].map(h=>a(...h));o.slice(1).forEach((h,c)=>h.forEach((l,u)=>t.face([o[c][u],o[c][(u+1)%r],h[(u+1)%r],l],s))),t.face(o[0],s),t.face(o.at(-1),s),Oa(t,e,0,.1,.88,.97,.14,O("#2b2c2e"))},tub(i,t,e,{color:n="#b9d6da"}){let s=O(n),r=O("#7c4a33"),a=O("#dfeeee");Rt(t,e,-.52,.52,-.36,-.34,.06,.6,s),Rt(t,e,-.52,.52,.34,.36,.06,.6,s),Rt(t,e,-.52,-.5,-.36,.36,.06,.6,s),Rt(t,e,.5,.52,-.36,.36,.06,.6,s),Rt(t,e,-.5,.5,-.34,.34,.05,.16,a);for(let[o,h,c,l]of[[-.56,.56,-.4,-.32],[-.56,.56,.32,.4],[-.56,-.48,-.4,.4],[.48,.56,-.4,.4]])Rt(t,e,o,h,c,l,.6,.65,a);for(let o of[-.365,.365])t.face([e(-.1,o,.08),e(.5,o,.08),e(.5,o,.52),e(.12,o,.4),e(-.05,o,.22)],r)},well(i,t,e,{size:n=1,high:s=.86}){let r=(o,h,c)=>e(o*n,h*n,c/.86*s),a=O("#8d8576");t.tube([r(0,0,0),r(0,0,.86)],[.76*n,.76*n],a,20),t.tube([r(0,0,.86),r(0,0,.5)],[.66*n,.66*n],O("#6d675c"),20);for(let o=0;o<20;o++){let h=o/20*yt,c=(o+1)/20*yt,l=(u,f)=>r(Math.cos(u)*f,Math.sin(u)*f,.86);t.face([l(h,.66),l(c,.66),l(c,.76),l(h,.76)],O("#a39b8b"))}cs(t,r,0,0,.55,.68,O("#4b463d"),20)},hose(i,t,e,{size:n=1,color:s=null},r){let a=(l,u,f)=>e(l*n,u*n,f*n),o=.016*(n>1?1.4:1),h=s||"#8a8577",c=s||"#6b7880";for(let l=0;l<7;l++){let u=.36+r()*.34,f=(r()-.5)*.25,d=(r()-.5)*.25;t.tube(Array.from({length:19},(m,x)=>{let p=x/18*yt;return a(f+Math.cos(p)*u,d+Math.sin(p)*u*.72,.03+l*.018+.012*Math.sin(p*3+l))}),()=>o,et(h,c,r()),5)}t.tube(Array.from({length:12},(l,u)=>a(.6+u*.17,.2+.22*Math.sin(u*.8),.03)),()=>o,O(h),5)},reel(i,t,e){let n=O("#dcdad1"),s=O("#3b3f42");for(let r of[-.17,.17]){for(let a=0;a<16;a++){let o=a/16*yt,h=(a+1)/16*yt,c=(l,u)=>e(r,Math.cos(l)*u,.38+Math.sin(l)*u);t.face([c(o,.22),c(h,.22),c(h,.3),c(o,.3)],n)}t.tube([e(r,-.28,.02),e(r,0,.38),e(r,.28,.02)],[.022,.022,.022],n,5)}t.tube([e(-.16,0,.38),e(.16,0,.38)],[.24,.24],s,14)},tap(i,t,e){Rt(t,e,-.07,.07,-.07,.07,0,.95,O("#e3dfd2")),t.tube([e(0,.06,.82),e(0,.18,.82),e(0,.2,.74)],[.018,.018,.018],O("#b9a25a"),5),Rt(t,e,-.35,.35,.15,.65,0,.08,O("#a9a397"))},crate(i,t,e,{color:n="#e3961f",n:s=1},r){for(let a=0;a<s;a++){let o=a?(r()-.5)*.05:0;Yd(t,(h,c,l)=>e(h+o,c,l+a*.31),a%3===2?et(n,"#8d7a3a",.25):O(n))}},bin(i,t,e,{color:n="#cfcdbb",size:s=1}){let r=O(n),a=s;t.tube([e(0,0,0),e(0,0,.72*a)],[.24*a,.31*a],r,12),cs(t,e,0,0,.66*a,.29*a,O("#4d4a43"),12)},compost(i,t,e){let n=O("#5f9f90");t.tube([e(0,0,0),e(0,0,.55),e(0,0,.8)],[.46,.38,.31],n,14),Oa(t,e,0,0,.8,.88,.33,n)},pallet(i,t,e,{color:n="#2f62ad"}){let s=O(n);for(let r=0;r<6;r++)Rt(t,e,-.55+r*.19,-.55+r*.19+.15,-.55,.55,.1,.14,s);for(let r of[-.52,-.06,.4])Rt(t,e,-.55,.55,r,r+.12,0,.1,s)},bricks(i,t,e,{long:n=4},s){let r=Math.max(1,Math.round(n/.42));for(let a=0;a<r;a++)for(let o of a%3===2?[0]:[-.16,.16]){let h=-n/2+(a+.5)*n/r,c=2+Math.floor(s()*4);for(let l=0;l<c;l++){let u=(s()-.5)*.05;Rt(t,e,o-.15+u,o+.15+u,h-.19,h+.19,l*.062,l*.062+.056,et("#7d7e7c","#a3a39f",s()))}}},canes(i,t,e,{long:n=2.2,color:s="#3f9a72",n:r=12,tall:a=0},o){for(let h=0;h<r;h++){let c=(o()-.5)*.35,l=(o()-.5)*.35;t.tube(a?[e(c-.1,0,0),e(l*2.2+.25,.2,a)]:[e(c,-n/2,.03+o()*.08),e(l,n/2,.03+o()*.08)],[.011,.011],O(s),4)}},logs(i,t,e,{long:n=2.6},s){for(let r=0;r<26;r++){let a=.1+Math.floor(r/7)*.17,o=(r%7-3)*.2+(s()-.5)*.1,h=(s()-.5)*.6;t.tube([e(o*n/1.6,-.55+h*.4,a),e(o*n/1.6+(s()-.5)*.5,.55+h*.4,a+(s()-.5)*.16)],[.07+s()*.05,.05+s()*.05],et("#4c4238","#7b6c5c",s()),6)}for(let r=0;r<60;r++){let a=e((s()-.5)*n,(s()-.5)*1.1+.5,.35+s()*.35);i.straw.add(we(a.x,a.y,a.z,(s()-.5)*2,s()*yt,(s()-.5)*2,.55+s()*.4),et("#7b7163","#a39a88",s()))}},heap(i,t,e,{long:n=1.6},s){for(let r=0;r<34;r++){let a=s()*yt,o=.5+s()*.8,h=(s()-.5)*n,c=(s()-.5)*n*.6,l=.05+s()*.45;t.tube([e(h-Math.cos(a)*o/2,c-Math.sin(a)*o/2,l*.5),e(h,c,l+.05),e(h+Math.cos(a)*o/2,c+Math.sin(a)*o/2,l*.6)],[.018,.014,.006],et("#6b5442","#957a60",s()),4)}},cover(i,t,e){let n=O("#a9bcc0"),s=O("#80563f");t.face([e(-.85,-.6,.08),e(.85,-.6,.08),e(.72,-.5,.72),e(-.72,-.5,.72)],n),t.face([e(.85,.6,.08),e(-.85,.6,.08),e(-.72,.5,.72),e(.72,.5,.72)],n);for(let r of[-1,1])t.face([e(r*.85,-.6,.08),e(r*.85,.6,.08),e(r*.72,.5,.72),e(r*.72,-.5,.72)],n);Rt(t,e,-.95,.95,-.68,.68,0,.08,O("#c0c8c6"));for(let r of[-1,1])t.face([e(-1,r*.68,.72),e(1,r*.68,.72),e(1,0,.92),e(-1,0,.92)],s)},trays(i,t,e,{n=12,color:s="#2f3133"}){for(let r=0;r<n;r++)Rt(t,e,-.31,.31,-.16,.16,r*.055,r*.055+.045,O(s))},seedlings(i,t,e,{long:n=2.4},s){Rt(t,e,-.35,.35,-n/2,n/2,.02,.08,O("#3a3b3c"));for(let r=0;r<n*70;r++){let a=e((s()-.5)*.62,(s()-.5)*n,.08);i.dot.add(we(a.x,a.y+.05,a.z,-1+s()*2,s()*yt,s(),.07+s()*.04),et("#4d8a3a","#8dbb5a",s()))}},boards(i,t,e,n,s){for(let r=0;r<5;r++){let a=-.5+r*.16;t.face([e(a,-.75,0),e(a,.75,0),e(a-.45,.75,1.75+s()*.15),e(a-.45,-.75,1.75)],et("#64584f","#8f8073",s()))}},shelf(i,t,e,{long:n=2},s){let r=O("#cfd0c8");for(let a of[-.4,.4])for(let o of[-n/2,0,n/2])t.tube([e(a,o,0),e(a,o,1.45)],[.022,.022],r,5);for(let a=0;a<5;a++)for(let o of[-.4,.4])t.tube([e(o,-n/2,.2+a*.29),e(o,n/2,.2+a*.29)],[.018,.018],r,4)},bench(i,t,e,{long:n=2.2},s){Rt(t,e,-.6,.6,-n/2,n/2,.62,.7,O("#36506e"));for(let r of[-.5,.5])for(let a of[-n/2+.1,n/2-.1])Rt(t,e,r-.04,r+.04,a-.04,a+.04,0,.62,O("#3b3f42"));for(let r=0;r<9;r++){let a=(s()-.5)*.8,o=(s()-.5)*(n-.4),h=.12+s()*.14;Rt(t,e,a-h,a+h,o-h,o+h,.7,.8+s()*.35,et("#9a8464","#d8cfb8",s()))}},barrow(i,t,e){let n=O("#4b5a6e");t.face([e(-.3,-.45,.55),e(.3,-.45,.55),e(.24,.3,.35),e(-.24,.3,.35)],n);for(let s of[-1,1])t.face([e(s*.3,-.45,.55),e(s*.24,.3,.35),e(s*.36,.45,.68),e(s*.4,-.5,.75)],n);t.face([e(-.24,.3,.35),e(.24,.3,.35),e(.36,.45,.68),e(-.36,.45,.68)],n);for(let s of[-.25,.25])t.tube([e(s,-1,.62),e(s,-.3,.42),e(s*.4,.55,.2)],[.018,.018,.018],O("#4f6fa0"),5);Wi(t,e,0,.6,.19,.04,O("#2a2b2d"),O("#9a9a94"))},pot(i,t,e,{color:n="#d8577e",size:s=1,tall:r=0},a){let o=s;t.tube([e(0,0,.28*o),e(0,0,.62*o)],[.17*o,.23*o],O(n),12),cs(t,e,0,0,.58*o,.21*o,O("#4a3d33"),12);for(let c=0;c<4;c++){let l=c/4*yt;t.tube([e(Math.cos(l)*.17*o,Math.sin(l)*.17*o,.34*o),e(Math.cos(l)*.2*o,Math.sin(l)*.2*o,0)],[.008,.008],O("#35383a"),3)}if(r){for(let c=0;c<7;c++){let l=c*2.4,u=(.12+.3*a())*r,f=[0,.35,.7,1].map(d=>e(Math.cos(l)*u*Math.pow(d,1.2),Math.sin(l)*u*Math.pow(d,1.2),.56*o+r*d*(.62+.38*(c*.37%1))));t.tube(f,[.012,.01,.007,.004],O("#5f6048"),4);for(let d=0;d<13;d++){let m=.25+.75*a(),x=f[0].clone().lerp(f[3],m),p=[x.x+(a()-.5)*.17,x.y+(a()-.5)*.12,x.z+(a()-.5)*.17],g=et("#4a5f3c","#8f9c62",a());i.near.add(we(...p,a()*2-1,a()*yt,a()-.5,.075+a()*.04),g),d%3===0&&i.far.add(we(...p,a()*2-1,a()*yt,a()-.5,.17),g)}}return}let h=e(0,0,1.05*o);t.tube([e(0,0,.55*o),h],[.018,.012],O("#5d5140"),5),i.crown(t,h.x,h.y,h.z,.32*o,.34*o,.32*o,a,{lo:"#566b42",hi:"#98a566",size:.1,many:60,dark:"#455637"})},net(i,t,e,{long:n=2,color:s="#2a66b0"},r){for(let a=0;a<10;a++){let o=(r()-.5)*n;t.tube([e(o-.4,(r()-.5)*.6,.05),e(o,(r()-.5)*.5,.14+r()*.12),e(o+.4,(r()-.5)*.6,.05)],[.03,.08,.03],et(s,"#e8ecec",r()*.5),5)}},sheet(i,t,e,{long:n=1.6,color:s="#eceae4"},r){let h=r()*9,c=(l,u)=>{let f=l/9-.5,d=u/6-.5,m=1-Math.pow(Math.max(Math.abs(f),Math.abs(d))*2,3);return e(f*n*(1+.15*Math.sin(u*2+h)),d*n*.6*(1+.2*Math.sin(l*1.7+h)),.015+m*(.1+.12*Math.abs(Math.sin(l*2.3+h)*Math.cos(u*1.9+h))))};for(let l=0;l<9;l++)for(let u=0;u<6;u++)t.face([c(l,u),c(l+1,u),c(l+1,u+1),c(l,u+1)],et(s,"#8f9088",r()*.4))},panel(i,t,e,{long:n=1,high:s=1.9,color:r="#3f8088"},a){for(let o=0;o<5;o++){let h=-n/2+o*n/5;t.face([e(h,0,.03),e(h+n/5,0,.03),e(h+n/5,.03*(o%2),s-.05*a()),e(h,.03*((o+1)%2),s-.05*a())],et(r,"#26494e",a()*.35))}},ladder(i,t,e,{long:n=2.6,tall:s=0}){let r=O("#b9bcb8");for(let o of[-.24,.24]){let h=(c,l=0)=>s?e(o,c*n*.35,.04+c*s+l):e(o,-n/2+c*n,.12+l);t.tube([h(0),h(1)],[.028,.028],r,4)}let a=Math.round(n/.3);for(let o=1;o<a;o++){let h=o/a;t.tube(s?[e(-.24,h*n*.35,.04+h*s),e(.24,h*n*.35,.04+h*s)]:[e(-.24,-n/2+h*n,.12),e(.24,-n/2+h*n,.12)],[.02,.02],r,4)}},carrier(i,t,e){let n=O("#b2434a"),s=O("#2b2c2e"),r=O("#3a3936");for(let a of[-.42,.42])Rt(t,e,a-.13,a+.13,-1,1,.05,.42,r),Wi(t,e,a,.9,.22,.13,r,O("#77736a")),Wi(t,e,a,-.9,.22,.13,r,O("#77736a"));Rt(t,e,-.55,.55,-1.15,.35,.5,.6,n);for(let a of[-.55,.53])for(let o of[.62,.86,1.1])Rt(t,e,a,a+.03,-1.15,.35,o,o+.06,n);Rt(t,e,-.55,.55,-1.15,-1.12,.6,1.1,n),Rt(t,e,-.34,.34,.72,1.2,.42,.95,n),t.face([e(-.34,1.2,.95),e(.34,1.2,.95),e(.26,.8,1.12),e(-.26,.8,1.12)],n),Rt(t,e,-.52,.52,1.12,1.24,.4,.56,n);for(let a of[-.24,.24])Rt(t,e,a-.07,a+.07,1.2,1.23,.66,.8,O("#efeadb"));Rt(t,e,-.24,.24,.36,.62,.62,.98,s);for(let a of[-.48,.48])t.tube([e(a,.35,.6),e(a,.35,1.62)],[.028,.028],n,5);for(let a of[1.3,1.62])t.tube([e(-.48,.35,a),e(.48,.35,a)],[.028,.028],n,5);t.tube([e(0,.85,1.1),e(0,.72,1.28)],[.02,.02],s,4),cs(t,e,0,.72,1.29,.17,s,12)},crawler(i,t,e){let n=O("#b0705a"),s=O("#3a3836");for(let r of[-.38,.38])Rt(t,e,r-.12,r+.12,-.75,.75,.04,.32,s);Rt(t,e,-.42,.42,-.7,.7,.34,.62,n),Rt(t,e,-.4,.02,-.1,.6,.62,1.12,n),Rt(t,e,.1,.4,-.55,.25,.62,.98,n),Rt(t,e,.14,.36,.2,.5,.62,1.2,n),Rt(t,e,.16,.34,.46,.52,1,1.16,O("#ece8da"));for(let r of[-.3,.3])t.tube([e(r,-.6,.6),e(r,-1,1.05)],[.02,.02],s,4)},plow(i,t,e){let n=O("#4c4f52"),s=O("#d8bf3a");Rt(t,e,-.95,.95,-.06,.06,.72,.86,n);for(let r of[-.8,.8])Rt(t,e,r-.12,r+.12,-.12,.12,.7,.98,n),t.tube([e(r,0,.7),e(r*1.02,.12,.3)],[.05,.05],s,5),t.face([e(r-.05,.06,.34),e(r+.05,.06,.34),e(r+.03,.24,.03),e(r-.03,.24,.03)],O("#7a4a34"));for(let r of[-.38,.38])t.tube([e(r,0,.8),e(r*.9,-.1,.05)],[.035,.035],Hd(),5),t.tube([e(r*.9,-.35,.04),e(r*.9,.35,.04)],[.03,.03],Hd(),5);for(let r of[-.25,.25])t.tube([e(r,0,.86),e(r*.7,-.15,1.15)],[.04,.04],n,5)},van(i,t,e,{color:n="#24395c"}){Wd(i,t,e,{color:n,long:3.7,wide:1.62,floor:.24,wheels:[-1.22,1.2,.31],body:[[-1.8,.26],[-1.85,.5],[-1.83,1.02],[1.18,1.02],[1.62,.9],[1.82,.62],[1.8,.26]],cabin:[[-1.83,1.02],[-1.72,1.6],[-1.55,1.74],[.35,1.76],[.62,1.68],[1.18,1.02]],roof:.64,rear:[.08,.8],side:[[-1.45,1.08],[-1.42,1.54],[.32,1.6],[.86,1.08]],posts:[-.62,.18],lamp:[.8,1.1],band:"#b9241f",glow:"#e23a30"})},wagon(i,t,e,{color:n="#17191c"}){Wd(i,t,e,{color:n,long:4.45,wide:1.74,floor:.22,wheels:[-1.28,1.26,.32],body:[[-2.16,.3],[-2.22,.52],[-2.18,.92],[1.05,.92],[1.95,.8],[2.2,.6],[2.18,.24]],cabin:[[-2.18,.92],[-1.78,1.42],[-1.5,1.52],[.1,1.54],[.36,1.48],[1.05,.92]],roof:.62,rear:[.1,.86],side:[[-1.72,.98],[-1.42,1.38],[.12,1.42],[.72,.98]],posts:[-.86,-.06],lamp:[.66,.9],band:"#2a2c30",glow:"#c9302b"})},keitruck(i,t,e,{color:n="#dadad3"}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=O(n),o=O("#26282a"),h=O("#20272b"),c=O("#b52b24");tu(r,e,[[.18,.42],[.18,1.68],[.32,1.77],[1.02,1.77],[1.2,1.68],[1.56,.98],[1.64,.86],[1.64,.36],[1,.34]],l=>l<1?.735:dt(.735,.6,(l-1)/.77),a),oi(r,e,[[-.52,.168,1.18],[.52,.168,1.18],[.48,.168,1.56],[-.48,.168,1.56]],h),oi(r,e,[[-.62,1.545,1.02],[.62,1.545,1.02],[.56,1.225,1.64],[-.56,1.225,1.64]],h);for(let l of[-1,1])oi(r,e,[[l*.742,.42,1.02],[l*.742,1.38,1.02],[l*.655,1.12,1.6],[l*.655,.42,1.6]],h);for(let l of[-1,1]){for(let u of[.34,1.3])oi(r,e,[[l*.739,u,.42],[l*.739,u+.012,.42],[l*.739,u+.012,1],[l*.739,u,1]],O("#8f8f88"));oi(r,e,[[l*.744,.4,.88],[l*.744,.52,.88],[l*.744,.52,.91],[l*.744,.4,.91]],o)}Rt(r,e,-.71,.71,-1.65,.12,.6,.68,a);for(let l of[-1,1])Rt(r,e,l*.71-.02,l*.71+.02,-1.65,.12,.66,.95,a);Rt(r,e,-.73,.73,-1.68,-1.64,.62,.95,a),Rt(r,e,-.7,.7,-1.62,.1,.68,.69,O("#8d8d86"));for(let l of[.7,.8,.9])Rt(r,e,-.72,.72,-1.7,-1.68,l,l+.012,O("#b5b5ae"));for(let l of[-.55,.55])r.tube([e(l,.1,.68),e(l,.1,1.62)],[.022,.022],a,5);for(let l of[1.15,1.62])r.tube([e(-.55,.1,l),e(.55,.1,l)],[.022,.022],a,5);Rt(t,e,-.4,.4,-1.55,1.4,.34,.58,o),Rt(r,e,-.72,.72,-1.66,-1.6,.44,.58,a);for(let l of[-1,1])Rt(t,e,l*.6-.11,l*.6+.11,-1.7,-1.66,.46,.56,c),Rt(t,e,l*.4-.05,l*.4+.05,-1.7,-1.66,.46,.56,O("#d98a2b")),Rt(t,e,l*.63-.1,l*.63+.1,-1.52,-1.49,.1,.4,o);oi(t,e,[[-.165,-1.71,.4],[.165,-1.71,.4],[.165,-1.71,.565],[-.165,-1.71,.565]],O("#d9b52c"));for(let l of[-.62,.62])for(let u of[-1.12,1.02])Wi(t,e,l,u,.27,.07,O("#1d1e20"),O("#8f918f"))},aircon(i,t,e,{high:n=.12}){let s=O("#dcdad0"),r=O("#77797a"),a=n;Rt(t,e,-.4,.4,-.15,.15,a+.06,a+.62,s);for(let o of[-.3,.3])Rt(t,e,o-.03,o+.03,-.17,.17,a,a+.06,O("#8d8f8d"));t.face(Array.from({length:18},(o,h)=>e(-.09+Math.cos(h/18*yt)*.23,.156,a+.34+Math.sin(h/18*yt)*.23)),r);for(let o=1;o<9;o++){let h=a+.11+o*.051,c=Math.sqrt(Math.max(0,.053-(h-a-.34)**2));c>.02&&t.tube([e(-.09-c,.165,h),e(-.09+c,.165,h)],[.006,.006],s,3)}t.tube([e(.36,0,a+.6),e(.36,-.05,a+1.02),e(.3,-.12,a+1.14),e(.05,-.3,a+1.2)],[.035,.035,.035,.035],O("#e4e2d9"),7)},antenna(i,t,e,{high:n=6}){let s=O("#83878a"),r=n;t.tube([e(0,0,r-.6),e(0,0,r+2)],[.028,.022],s,6);let a=(o,h=0,c=0)=>e(h,-.45+o*1.35,r+1.55+o*1+c);t.tube([a(0),a(1)],[.02,.016],s,5);for(let o=0;o<13;o++){let h=o/12;t.tube([a(h,-.26+h*.1),a(h,.26-h*.1)],[.009,.009],s,3)}for(let o of[-.18,.18])t.tube([a(0,-.24,o),a(0,.24,o)],[.009,.009],s,3);t.face(Array.from({length:16},(o,h)=>e(Math.cos(h/16*yt)*.24,.16+Math.sin(h/16*yt)*.05,r+.32+Math.sin(h/16*yt)*.29)),O("#c9ccca")),t.tube([e(0,0,r+.3),e(0,.12,r+.32)],[.03,.03],s,5),t.tube([e(0,.14,r+.05),e(0,.44,r+.22)],[.012,.012],s,4);for(let[o,h]of[[1.9,.9],[-1.9,.9],[1.6,-1.8],[-1.6,-1.8]])t.tube([e(0,0,r+1.3),e(o,h,r-.25)],[.005,.005],s,3)},mailpost(i,t,e,n,s){let r=O("#3a3f44"),a=O("#b3b6b6"),o=O("#8b8f90");Rt(t,e,-.42,.42,-.22,.22,0,.2,O("#6d7275"));for(let c of[-.36,.36])for(let l of[-.13,.13])t.tube([e(c,l,.16),e(c,l,1.22)],[.012,.012],r,4);for(let c of[-.36,.36])for(let l=0;l<7;l++)t.tube([e(c,-.12,.34+l*.12),e(c,0,.42+l*.12),e(c,.12,.34+l*.12)],[.008,.012,.008],r,3);for(let c=0;c<6;c++)t.tube([e(-.36,-.12+c*.048,.66),e(.36,-.12+c*.048,.66)],[.006,.006],r,3);Rt(t,e,-.27,.27,-.15,.15,.92,1.32,a),Rt(t,e,-.28,.28,.15,.165,1.18,1.33,O("#c7cacb")),Rt(t,e,-.27,.27,.15,.158,1.155,1.175,o),Rt(t,e,.02,.2,.158,.162,1.09,1.15,O("#ecebe5")),t.tube([e(-.02,.02,.2),e(-.02,.02,.4)],[.085,.11],O("#c98a5b"),12);let h=e(-.02,.02,.52);i.crown(t,h.x,h.y,h.z,.2,.13,.17,s,{lo:"#3f5a35",hi:"#7d9a55",size:.055,many:240,dark:"#3d5233"});for(let c=0;c<4;c++){let l=e(-.18+c*.12,.06*(c%2),.62+c%3*.05);for(let u=0;u<4;u++)i.dot.add(we(l.x,l.y,l.z,u*1.5,u*2.1,u,.055),et("#d2264a","#ee5f7e",s()))}},tote(i,t,e,{color:n="#d98791"}){let s=O("#7f8284"),r=O(n),a=et(n,"#ffffff",.12),o=(h,c,l,u)=>[e(-l,-u,c),e(l,-u,c),e(l,u,c),e(-l,u,c)][h];for(let h=0;h<4;h++){let c=(h+1)%4;t.face([o(h,0,.19,.3),o(c,0,.19,.3),o(c,.4,.23,.35),o(h,.4,.23,.35)],s),t.face([o(h,.38,.255,.38),o(c,.38,.255,.38),o(c,.46,.245,.37),o(h,.46,.245,.37)],a),t.face([o(h,.46,.235,.36),o(c,.46,.235,.36),o(c,.56,.18,.3),o(h,.56,.18,.3)],r)}t.face([0,1,2,3].map(h=>o(h,.56,.18,.3)),a),Rt(t,e,-.11,.12,-.16,.06,.56,.565,O("#ddd6c4"))},boots(i,t,e){let n=O("#1f2123");for(let s of[-.1,.1])t.tube([e(s,-.03,.06),e(s,-.03,.3)],[.05,.062],n,9),cs(t,e,s,-.03,.3,.055,O("#3b3d3f"),9),t.tube([e(s,-.07,.045),e(s,.14,.045)],[.045,.04],n,8)},carton(i,t,e,{size:n=1}){let s=O("#9d8a72"),r=n;Rt(t,e,-.24*r,.24*r,-.18*r,.18*r,0,.4*r,s);for(let a of[-1,1])t.face([e(-.24*r,a*.18*r,.4*r),e(.24*r,a*.18*r,.4*r),e(.24*r,a*.3*r,.5*r),e(-.24*r,a*.3*r,.5*r)],et("#9d8a72","#cdbb9f",.35))},porchlight(i,t,e,{high:n=2.7}){let s=O("#d9d6c8"),r=n;t.tube([e(0,0,r),e(0,.1,r)],[.05,.05],O("#7a3b30"),8),t.tube([e(0,.08,r),e(0,.12,r),e(0,.2,r),e(0,.26,r),e(0,.285,r)],[.06,.1,.115,.08,.01],O("#efeee6"),10);for(let a=0;a<6;a++){let o=a/6*yt,h=c=>e(Math.cos(o)*.125*Math.sin(c),.2-Math.cos(c)*.1,r+Math.sin(o)*.125*Math.sin(c));t.tube([h(.7),h(1.5),h(2.4),h(3.1)],[.007,.007,.007,.007],s,3)}},shrine(i,t,e,n,s){let r=(o=.5)=>et("#5e6058","#8f8d82",o),a=(o,h,c,l,u)=>Rt(t,e,-o,o,-h,h,c,l,r(u),1);a(.62,.55,0,.3,.1),a(.5,.43,.3,.56,.25),a(.36,.32,.56,.66,.6),a(.3,.27,.66,.78,.35),a(.24,.21,.78,1.2,.7),Rt(t,e,-.12,.12,.205,.215,.84,1.14,O("#35352f")),a(.3,.27,1.2,1.27,.5);for(let o of[-1,1])t.face([e(-.46,o*.4,1.27),e(.46,o*.4,1.27),e(.36,0,1.62),e(-.36,0,1.62)],r(.3));for(let o of[-1,1])t.face([e(o*.46,-.4,1.27),e(o*.46,.4,1.27),e(o*.36,0,1.62)],r(.55));t.face([e(-.46,-.4,1.27),e(.46,-.4,1.27),e(.46,.4,1.27),e(-.46,.4,1.27)],r(0)),Rt(t,e,-.4,.4,-.06,.06,1.6,1.72,r(.6));for(let o of[-1,1])t.tube([e(o*.3,0,1.7),e(o*.38,0,1.82),e(o*.44,0,1.96)],[.05,.045,.02],r(.75),5),t.tube([e(o*.12,0,1.7),e(o*.12,0,1.84)],[.045,.045],r(.65),6);Rt(t,e,-.4,.4,.72,1.02,0,.09,r(.5))},statue(i,t,e,n,s){let r=O("#a9a48f"),a=h=>Fa(t,h.x,h.y,h.z,.115,.1,.11,r,()=>.02),o=(h,c,l,u)=>Fa(t,h.x,h.y,h.z,c,l,u,r,()=>.02);t.tube([e(0,0,0),e(0,0,.1),e(0,0,.12)],[.17,.15,.12],O("#7b776a"),10),o(e(0,0,.24),.13,.15,.13);for(let h of[-1,1])o(e(h*.07,.09,.15),.045,.05,.06),t.tube([e(h*.075,-.01,.52),e(h*.1,-.01,.6)],[.045,.008],r,5);o(e(0,.02,.44),.155,.125,.14),a(e(0,.1,.41));for(let h of[-1,1])cs(t,(c,l,u)=>e(c,.158,u+l),h*.055,0,.475,.016,O("#3d3b34"),8)},stones(i,t,e,{long:n=3,wide:s=2},r){let a=Math.round((n+s)*2/.34);for(let o=0;o<a;o++){let h=o/a*yt,c=Math.cos(h)*s/2*(.94+r()*.1),l=Math.sin(h)*n/2*(.94+r()*.1),u=e(c,l,.05),f=.12+r()*.1;Fa(t,u.x,u.y,u.z,f,.09+r()*.07,f*(.8+r()*.5),et("#54524a","#8a877b",r()),r)}for(let o=0;o<n*s*46;o++){let h=r()*yt,c=Math.sqrt(r())*.46,l=e(Math.cos(h)*c*s,Math.sin(h)*c*n,.012+r()*.05);i.dot.add(we(l.x,l.y,l.z,(r()-.5)*.9,r()*yt,(r()-.5)*.9,.075+r()*.06),et("#5d4334","#a9805c",r()))}for(let o=0;o<n*s*3;o++){let h=r()*yt,c=Math.sqrt(r())*.42,l=e(Math.cos(h)*c*s,Math.sin(h)*c*n,0);i.straw.add(we(l.x,l.y,l.z,(r()-.5)*2.4,r()*yt,(r()-.5)*2,.25+r()*.25),et("#6b5442","#9a8063",r()))}},laundry(i,t,e,{long:n=2.8}){let s=e(0,0,0),r=i.at(s.x,-s.z).get("steel"),a=O("#a9adad"),o=O("#8f8b80"),h=n/2-.45;for(let c of[-h,h]){for(let l=0;l<4;l++){let u=[[-1,-1],[1,-1],[1,1],[-1,1]],[f,d]=u[l],[m,x]=u[(l+1)%4];t.face([e(f*.27,c+d*.2,0),e(m*.27,c+x*.2,0),e(m*.15,c+x*.11,.12),e(f*.15,c+d*.11,.12)],o)}Rt(t,e,-.15,.15,c-.11,c+.11,.11,.12,o),r.tube([e(-.03,c,.1),e(-.03,c,1.22),e(-.09,c,1.33),e(-.22,c,1.38),e(-.46,c,1.39)],[.022,.022,.022,.022,.022],a,7),r.tube([e(.03,c,.1),e(.03,c,1.48),e(.09,c,1.59),e(.22,c,1.64),e(.5,c,1.65)],[.022,.022,.022,.022,.022],a,7)}for(let[c,l,u,f]of[[-.4,1.425,a,0],[.2,1.685,a,.1],[.44,1.69,O("#8a6b57"),-.15]])r.tube([e(c,-n/2+f,l),e(c,n/2+f,l)],[.017,.017],u,6)},coldroom(i,t,e,{wide:n=2.7,long:s=1.8,high:r=2}){let a=n/2,o=s/2,h=O("#bdb5a0"),c=O("#cfc9b7"),l=O("#9b9382"),u=O("#b9bcbd"),f=O("#4b4e4c");Rt(t,e,-a,a,-o,o,.04,r,h),Rt(t,e,-a-.015,a+.015,-o-.015,o+.015,r-.05,r,c),Rt(t,e,-a-.01,a+.01,-o-.01,o+.01,0,.07,l);for(let p of[-1,1])for(let g=1;g<Math.round(n/.9);g++){let _=-a+g*n/Math.round(n/.9);Rt(t,e,_-.006,_+.006,p*o-.006,p*o+.006,.07,r-.05,l)}for(let p of[-1,1])for(let g=1;g<Math.round(s/.9);g++){let _=-o+g*s/Math.round(s/.9);Rt(t,e,p*a-.006,p*a+.006,_-.006,_+.006,.07,r-.05,l)}let d=-.08*n,m=.42;Rt(t,e,d-m-.05,d+m+.05,o,o+.015,.05,r-.14,l),Rt(t,e,d-m,d+m,o,o+.055,.1,r-.18,O("#c8c0ab")),Rt(t,e,d+m-.02,d+m+.05,o+.05,o+.09,r*.47,r*.47+.07,u),Rt(t,e,d+m-.22,d+m+.02,o+.09,o+.115,r*.47+.015,r*.47+.055,u);for(let p of[.4,r-.5])Rt(t,e,d-m-.07,d-m+.05,o+.04,o+.075,p,p+.1,u);let x=d+m+.24;Rt(t,e,x-.07,x+.07,o,o+.05,r*.7,r*.7+.24,f),Rt(t,e,x-.045,x+.045,o+.05,o+.054,r*.7+.15,r*.7+.2,O("#e0402f")),Rt(t,e,x-.07,x+.07,o,o+.006,r*.7-.17,r*.7-.05,O("#ece8dc")),Rt(t,e,a*.35,a*.85,-o*.55,o*.05,r,r+.36,f);for(let p=0;p<6;p++)Rt(t,e,a*.36,a*.84,o*.05,o*.05+.012,r+.04+p*.05,r+.06+p*.05,O("#8b8f8d"));Rt(t,e,a*.02,a*.28,-o*.5,-o*.1,r,r+.2,O("#3b3e3d")),t.tube([e(a+.02,o*.2,r-.35),e(a+.1,o*.1,r-.42),e(a+.16,-o*.2,r-.95),e(a+.1,-o*.8,.75)],[.018,.018,.018,.018],O("#8c7a58"),5)},tyres(i,t,e,{long:n=2},s){let r=O("#2a2a29"),a=O("#7b7a74"),o=O("#34373a"),h=O("#a5463c"),c=n/2,l=(u,f,d,m,x)=>Wi(t,(p,g,_)=>e(u+p*Math.cos(d)-g*Math.sin(d),m+p*Math.sin(d)+g*Math.cos(d),_+f),0,0,.29,.09,x,a);for(let u of[-c,0,c])for(let f of[-.22,.22]){t.tube([e(u,f,0),e(u,f,1.32)],[.018,.018],o,6);for(let d of[.12,.8])Rt(t,e,u-.03,u+.03,f-.03,f+.03,d-.03,d+.03,h)}for(let u of[.12,.8])for(let f of[-.22,.22])t.tube([e(-c,f,u),e(c,f,u)],[.018,.018],o,6);for(let u of[.13,.81])for(let f=0;f<Math.floor(n/.3);f++)(u<.5||f%4!==3)&&l(-c+.18+f*.29,u,(s()-.5)*.16,0,et("#242423","#3d3b38",s()));for(let u=0;u<4;u++)l(-c-.26-u*.21,0,.1*u,.05,et("#5e5a56","#8a827b",s()))},icebox(i,t,e){let n=O("#e6e6e0");Rt(t,e,-.27,.27,-.28,.28,0,1.3,n),Rt(t,e,-.265,.265,.28,.31,.03,.74,n),Rt(t,e,-.265,.265,.28,.31,.77,1.28,n);for(let s of[.6,.84])Rt(t,e,.18,.22,.31,.335,s,s+.12,O("#a8aaa6"));Rt(t,e,-.24,.22,-.2,.18,1.3,1.56,O("#d4d5cf")),Rt(t,e,-.22,.06,.18,.185,1.33,1.53,O("#2b2e30"))},worktable(i,t,e,{long:n=1.8},s){let r=O("#b08e63"),a=n/2;Rt(t,e,-.45,.45,-a,a,.7,.725,O("#8c7259"));for(let o of[-.38,.38])t.face([e(o,-a,.62),e(o,a,.62),e(o,a,.7),e(o,-a,.7)],r);for(let o of[-.38,.38])for(let h of[-a+.08,a-.08])Rt(t,e,o-.045,o+.045,h-.045,h+.045,0,.7,r);for(let o=0;o<6;o++){let h=(s()-.5)*.6,c=(o/5-.5)*(n-.4),l=.07+s()*.1;Rt(t,e,h-l,h+l,c-l*1.2,c+l*1.2,.725,.75+s()*.1,O(["#c9a878","#dfe3e0","#2f5f9c","#d8b43a","#e2ddd0","#8fa27b"][o]))}},dried(i,t,e,{high:n=3,n:s=80},r){for(let a=0;a<s;a++){let o=r()*yt,h=Math.sqrt(r())*.62,c=Math.cos(o)*h*1.4,l=Math.sin(o)*h,u=.45+r()*.75,f=(r()-.5)*.3;t.tube([e(c*.6,l*.6,n),e(c,l,n-u*.5),e(c+f,l+f*.6,n-u)],[.004,.004,.009],et("#6f6245","#a3956e",r()),3)}},striplight(i,t,e,{high:n=2.6,long:s=1.25}){let r=s/2;Rt(t,e,-.06,.06,-r,r,n,n+.05,O("#d9dad2")),t.tube([e(0,-r+.04,n-.02),e(0,r-.04,n-.02)],[.016,.016],O("#f4f4ec"),6);for(let a of[-r+.1,r-.1])t.tube([e(0,a,n+.05),e(0,a,n+.45)],[.006,.006],O("#6d6a62"),3)},window(i,t,e,{wide:n=1.4,high:s=.95,tall:r=.95}){let a=e(0,0,0),o=i.at(a.x,-a.z).get("tarp"),h=n/2,c=r||.95,l=O("#a9a294");o.face([e(-h,.012,s),e(h,.012,s),e(h,.012,s+c),e(-h,.012,s+c)],O("#dbe5e8")),o.face([e(h,.012,s),e(-h,.012,s),e(-h,.012,s+c),e(h,.012,s+c)],O("#dbe5e8"));for(let u of[-h,0,h])Rt(t,e,u-.025,u+.025,0,.05,s-.03,s+c+.03,l);for(let u of[s-.05,s+c])Rt(t,e,-h-.03,h+.03,0,.06,u,u+.05,l)},deck(i,t,e,{long:n=1.6},s){for(let r=0;r<7;r++){let a=-.36+r*.105;Rt(t,e,a,a+.09,-n/2,n/2,.4,.44,et("#6e685e","#938c80",s()))}for(let r of[-n/2+.18,n/2-.18]){Rt(t,e,-.34,.34,r-.04,r+.04,.32,.4,O("#5d574d"));for(let a of[-.28,.28])Rt(t,e,a-.05,a+.05,r-.05,r+.05,0,.34,O("#5d574d"))}},niwaki(i,t,e,{high:n=3.6,color:s="dark"},r){let a=s==="gold",o=a?{lo:"#75823f",hi:"#c2b95c",dark:"#565f38"}:{lo:"#3d4d3c",hi:"#6f8258",dark:"#333f33"},h=O("#6b5b4c"),c=u=>e(.22*Math.sin(u*4+n),.16*Math.cos(u*5),u*n*.86);t.tube(Array.from({length:7},(u,f)=>c(f/6)),u=>.13*(1-.6*u),h,7);let l=[[0,0,1,.62],...Array.from({length:6},(u,f)=>{let d=.4+f*.09,m=f*2.4+n;return[Math.cos(m)*(1.25-d*.55),Math.sin(m)*(1.25-d*.55),d,.6-.18*d+r()*.12]})];for(let[u,f,d,m]of l){let x=e(u,f,d*n*.95);if(u||f){let p=c(he(d-.12,0,1));t.tube([p,F(dt(p.x,x.x,.5),dt(p.y,x.y,.35),dt(p.z,x.z,.5)),x],[.06,.05,.03],h,5)}i.crown(t,x.x,x.y+.08,x.z,m,m*.42,m,r,{...o,needle:!0,size:a?.13:.11,many:75})}},camellia(i,t,e,{high:n=2.8,wide:s=1.1,color:r=null},a){let o=e(0,0,n*.56);if(t.tube([e(0,0,0),o],[.07,.05],O("#6f6355"),6),i.crown(t,o.x,o.y,o.z,s,n*.46,s,a,{lo:"#36463a",hi:"#667a57",size:.12,many:48}),i.specks(o.x,o.y,o.z,s,n*.46,s,!r&&(i.month<5||i.month>10)?22:0,.09,["#b3202c","#e0485a"],a,-.35),r&&(i.month<5||i.month>10))for(let h=0;h<52;h++){let c=dt(-.8,.95,a()),l=a()*yt,u=Math.sqrt(1-c*c),f=et(r,"#f3c4c8",a()*.55),d=o.x+u*Math.cos(l)*s*1.02,m=o.y+c*n*.47,x=o.z+u*Math.sin(l)*s*1.02;t.tube([F(d,m-.034,x),F(d,m-.012,x),F(d,m+.02,x),F(d,m+.036,x)],[.012,.04,.034,.006],f,5);for(let p=0;p<3;p++)i.dot.add(we(d,m,x,p*2.1,a()*yt,p,.062),f)}},citrus(i,t,e,{high:n=2.2,wide:s=1},r){if(s>n*.6){for(let[o,h,c,l]of[[-.52,.05,.46,.62],[.05,.12,.56,.66],[.58,-.02,.44,.58]]){let u=e(o*s,h*s,c*n);t.tube([e(o*.2,0,0),u],[.05,.03],O("#6f6355"),5),i.crown(t,u.x,u.y,u.z,s*l,n*.42,s*l*.8,r,{lo:"#46603c",hi:"#93a85e",size:.11,many:46}),i.specks(u.x,u.y,u.z,s*l,n*.4,s*l*.8,i.month<3||i.month>9?3:0,.1,["#ee8a1c","#f6a93a"],r,-.6)}return}let a=e(0,0,n*.54);t.tube([e(0,0,0),a],[.06,.045],O("#6f6355"),6),i.crown(t,a.x,a.y,a.z,s,n*.46,s,r,{lo:"#46603c",hi:"#86a05c",size:.12,many:46}),i.specks(a.x,a.y-.1,a.z,s,n*.42,s,i.month<3||i.month>9?18:0,.1,["#ee8a1c","#f6a93a"],r,-.35)},evergreen(i,t,e,{high:n=5,wide:s=1.8},r){t.tube([e(0,0,0),e(.1,0,n*.5)],[.14,.09],O("#5d5145"),7);for(let[a,o,h,c]of[[0,0,.66,.86],[.5,.3,.48,.8],[-.5,-.2,.52,.78],[.1,-.5,.42,.7]]){let l=e(a*s*.7,o*s*.7,h*n);i.crown(t,l.x,l.y,l.z,s*c*.8,n*.3*c*1.1,s*c*.8,r,{lo:"#33433a",hi:"#617556",size:.17,many:24})}},bush(i,t,e,{high:n=.9,wide:s=.8,long:r=0,color:a="#5e7d3c"},o){let h=e(0,0,n*.42),c=e(1,0,0).sub(e(0,0,0)),l=r?Math.max(1,Math.round(r/s/1.1)):1;for(let u=0;u<l;u++){let f=l>1?(u/(l-1)-.5)*(r-s*1.6):0,d=et(a,"#34382f",.5),m=et(a,"#c9c795",.16);i.crown(t,h.x+c.x*f,h.y,h.z+c.z*f,s*(.95+o()*.1),n*.58*(.92+o()*.16),s*.95,o,{lo:"#"+d.getHexString(),hi:"#"+m.getHexString(),size:.078,many:84})}},mahonia(i,t,e,{high:n=1.6},s){for(let r=0;r<7;r++){let a=r*2.4,o=.15+s()*.45,h=e(Math.cos(a)*o,Math.sin(a)*o,n*(.5+s()*.42));if(t.tube([e(Math.cos(a)*o*.3,Math.sin(a)*o*.3,0),h],[.025,.018],O("#7b6a50"),4),i.crown(t,h.x,h.y-.12,h.z,.42,.34,.42,s,{lo:"#415a44",hi:"#86a067",size:.17,many:34}),i.month<4||i.month>10)for(let c=0;c<7;c++){let l=c*.9;for(let u=0;u<7;u++)i.dot.add(we(h.x+Math.cos(l)*(.05+u*.03),h.y+.2+u*.035,h.z+Math.sin(l)*(.05+u*.03),s()*3,s()*yt,s()*3,.055),et("#e3c21e","#f3e068",s()))}}},bare(i,t,e,{high:n=4,wide:s=1,color:r="#6a5d52"},a){let o=e(0,0,0),h=i.month;i.bare(t,o.x,o.z,n,a,{colour:r,wide:s,depth:n>3?4:3,leaves:h>3&&h<11?["#4c7a34","#93b552"]:h===11?["#c0672a","#dba23c"]:null})},fern(i,t,e,{high:n=1.6},s){for(let r=0;r<26;r++){let a=e((s()-.5)*1.1,(s()-.5)*1.1,-.02);i.straw.add(we(a.x,a.y,a.z,(s()-.5)*.3,s()*yt,(s()-.5)*.3,n*(.7+s()*.4)),et("#7f9a3a","#d0a83e",s()))}}};Object.assign(Zd,Gd({block:Rt,disc:cs,can:Oa,wheel:Wi,crate:Yd,pane:oi,core:Fa}));var Xd={concrete:["#c3bcae",0,()=>"#a9a398"],leaf:["#9c7d62",.1],lawn:["#cdb78c",.25,i=>i>4&&i<11?"#93a066":"#b5a68e"],moss:["#a6a588",.5],gravel:["#ded7c8",0],soil:["#d9c6ae",0],green:["#a3aa90",.8],leafy:["#97a492",1]};function Jd(i,t,e,n){if(!t?.length)return[];qd(e);let s=new Qh(i,e,n),r=[],a=0;if(t.forEach((o,h)=>{if(o.kind==="patch"&&o.tone==="puddle"){let p=hn(o.ring).at(0,0),g=o.ring.length,_=_n(Array.from({length:g*7},(y,M)=>{let S=Math.floor(M/7),v=M%7/7,[b,w,E,T]=[-1,0,1,2].map(R=>o.ring[(S+R+g)%g]),I=R=>.5*(2*w[R]+(E[R]-b[R])*v+(2*b[R]-5*w[R]+4*E[R]-T[R])*v*v+(3*w[R]-b[R]-3*E[R]+T[R])*v*v*v),L=.86+.3*Ba(M*.6+3,g);return[0,1].map(R=>p[R]+(I(R)-p[R])*L)}),-.008,e.mud,1);_.renderOrder=2,i.add(_);return}if(o.kind==="patch"){let[p,g,_]=Xd[o.tone]||Xd.soil,y=_n(o.ring,-.034+Math.min(a++,24)*.0011,e.soil(g,p),.3);_&&y.material.color.set(_(n)),y.material.polygonOffset=!0,y.material.polygonOffsetFactor=y.material.polygonOffsetUnits=-.5,i.add(y);return}if(o.kind==="hedge"){let{high:p=.85,wide:g=.9,color:_="#5c7440"}=o,y=De(900+h*13),M=et(_,"#34402f",.5),S=et(_,"#a3a869",.36);o.line.slice(1).forEach(([v,b],w)=>{let[E,T]=o.line[w],I=Math.hypot(v-E,b-T),L=he(Math.round(I/Math.max(.8,g*.7)),1,200);for(let R=0;R<L;R++){let A=(R+.5)/L,V=dt(E,v,A)+(y()-.5)*.16,z=dt(T,b,A)+(y()-.5)*.16,k=.88+y()*.26;s.crown(s.at(V,z).get("plain"),V,p*.44*k,-z,g*.56*k,p*.54*k,g*.56*k,y,{lo:"#"+M.getHexString(),hi:"#"+S.getHexString(),size:.088,many:Math.min(32,64/(g*g+p*p)),few:5})}});return}if(o.kind==="fence"){let{high:p=1.6,color:g="#cfd2d0"}=o;o.line.slice(1).forEach((_,y)=>{let M=o.line[y],S=rl(M,_),v=s.at(...M),b=O(g);Ze(v.get("siding"),S,0,S.l,.05,p,0,b,1.6);for(let w=0;w<=S.l+.01;w+=S.l/he(Math.round(S.l/2),1,300))Ee(v.get("plain"),S,w-.03,w+.03,0,p+.04,-.03,.03,O("#a7aaa8"));Ee(v.get("plain"),S,0,S.l,p-.03,p+.04,-.03,.03,O("#a7aaa8"))});return}if(o.kind==="canopy"){let{high:p=2.4,tall:g=2.9,color:_="#c9ccca",turn:y=0,n:M=1}=o,S=[Math.sin(y*Ls),Math.cos(y*Ls)],v=o.ring.map(([A,V])=>A*S[0]+V*S[1]),b=Math.min(...v),w=Math.max(...v),E=A=>dt(g||p,p,(v[A]-b)/(w-b||1)),T=s.at(...o.ring[0]),I=O(M?"#5a4c40":"#8b9092"),L=o.ring.map(([A,V],z)=>F(A,E(z),-V)),R=o.ring.map(([A,V],z)=>F(A,E(z)-.09,-V));T.get("siding").face(L,O(_)),T.get("plain").face(R,O("#5e5650"));{let A=[S[1],-S[0]],V=o.ring.map(([B,q])=>B*A[0]+q*A[1]),z=Math.min(...V),k=Math.max(...V),N=(B,q,W)=>{let H=B.flatMap((Q,ot)=>{let Z=(ot+1)%B.length;return(Q-W)*(B[Z]-W)<0?[dt(q[ot],q[Z],(W-Q)/(B[Z]-Q))]:[]});return H.length?[Math.min(...H),Math.max(...H)]:null},U=(B,q,W)=>F(A[0]*B+S[0]*q,dt(g||p,p,(q-b)/(w-b||1))-W,-(A[1]*B+S[1]*q)),G=O("#7a6c5e"),D=.035;if(w-b>1.2)for(let B=z+.3;B<k;B+=.62){let q=N(V,v,B);q&&q[1]-q[0]>.3&&T.get("plain").tube([U(B,q[0]+.05,.13),U(B,q[1]-.05,.13)],[D,D],G,4)}for(let B of[.28,.72]){let q=N(v,V,dt(b,w,B));q&&w-b>1.2&&T.get("plain").tube([U(q[0]+.05,dt(b,w,B),.24),U(q[1]-.05,dt(b,w,B),.24)],[.075,.07],O("#85776a"),6)}}o.ring.forEach((A,V)=>{let z=(V+1)%o.ring.length;if(T.get("plain").face([R[V],R[z],L[z],L[V]],I),!M||(v[V]+v[z])/2<dt(b,w,.8))return;let k=o.ring[z],N=Math.hypot(k[0]-A[0],k[1]-A[1]),U=M>1?Math.round(M):he(Math.round(N/3.4),1,40);for(let G=0;G<=U;G++){let D=dt(.03,.97,G/U),B=dt(A[0],k[0],D)-S[0]*.35,q=dt(A[1],k[1],D)-S[1]*.35;T.get("plain").tube([F(B,0,-q),F(B,p-.05,-q)],[.075,.07],O("#8d857b"),6)}});return}if(o.kind==="wire"){let p=O("#a7a9a6"),g=11,_=o.line.map(([y,M],S)=>{let[v,b]=o.line[S+1]?[o.line[S],o.line[S+1]]:[o.line[S-1]||[y-1,M],o.line[S]],w=Math.hypot(b[0]-v[0],b[1]-v[1])||1,E=[-(b[1]-v[1])/w,(b[0]-v[0])/w],T=s.at(y,M).get("plain"),I=(L,R)=>F(y+E[0]*L,R,-(M+E[1]*L));T.tube([I(0,0),I(0,g)],[.17,.11],p,8);for(let L of[g-.5,g-1.5])T.tube([I(-.9,L),I(.9,L)],[.05,.05],O("#7d8280"),4);return S%2&&T.tube([I(.42,g-3.1),I(.42,g-2.2)],[.24,.24],O("#b9bdbb"),10),[I(-.8,g-.45),I(0,g-.45),I(.8,g-.45),I(-.7,g-1.45),I(.7,g-1.45),I(.1,g-3.6),I(.1,g-4.2)]});_.slice(1).forEach((y,M)=>y.forEach((S,v)=>{let b=_[M][v],w=10,E=b.distanceTo(S)*.022;for(let T=0;T<w;T++)for(let I of[T/w,(T+1)/w])r.push(dt(b.x,S.x,I),dt(b.y,S.y,I)-E*4*I*(1-I),dt(b.z,S.z,I))}));return}let c=Zd[o.kind];if(!c)return;let[l,u]=o.at,f=(o.turn||0)*Ls,d=Math.sin(f),m=Math.cos(f),x=(p,g,_)=>F(l+g*d+p*m,_,-(u+g*m-p*d));c(s,s.at(l,u).get("plain"),x,o,De(1e3+h*37+Math.round(l*10)))}),r.length){let o=new tn;o.setAttribute("position",new Ye(new Float32Array(r),3));let h=new mi(o,e.cable);h.frustumCulled=!1,i.add(h)}return s.done()}var sn=F(0,1,0),Pe=(i,t)=>i.clone().multiplyScalar(t),Ne=(i,t,e,n,s,r,a=1)=>{let o=[i.clone()],h=i.clone();for(let c=0;c<r;c++){let l=e+(n-e)*Math.pow((c+.5)/r,a);h.add(F(Math.sin(l)*Math.cos(t),Math.cos(l),Math.sin(l)*Math.sin(t)).multiplyScalar(s/r)),o.push(h.clone())}return o},Mr=(i,t,e=.5)=>n=>(i+(1-i)*Et(.02,t,n))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(n-t)/(1.0001-t)),2.4)),e);function In(i,t,e,n,s,r,{rib:a=null,cup:o=.2,cols:h=1,wave:c=0,seed:l=0,soft:u=.3,ts:f=null}={}){let d=t.length-1,m=F(-Math.sin(e),0,Math.cos(e)),x=i.p.length/3,p=h===2?[-1,0,1]:[-1,1],g=p.length;t.forEach((_,y)=>{let M=f?f[y]:y/d,S=t[Math.min(y+1,d)].clone().sub(t[Math.max(y-1,0)]).normalize(),v=m.clone().cross(S),b=n(M)*(1+c*.45*Math.sin(M*23+l*2)),w=s.clone().lerp(r,Et(0,.6,M));p.forEach(E=>i.vertex(_.clone().addScaledVector(m,E*b).addScaledVector(v,Math.abs(E)*b*(o+c*Math.sin(M*9+l+E*1.7))),v.clone().addScaledVector(m,-E*(o+.12)).lerp(sn,u).normalize(),0,0,E||!a?w:w.clone().lerp(a,.42*(1-M*.6))))});for(let _=0;_<d;_++)for(let y=0;y<g-1;y++){let M=x+_*g+y;i.i.push(M,M+1,M+g,M+g,M+1,M+g+1)}}function yr(i,t,e,{n,L:s,W:r,tilt:a,prof:o,colors:h,rib:c,cup:l=.25,wave:u=.1,bend:f=1.3,y:d=0,foot:m=.03,inner:x=.7,fade:p=null}){let g=e?e>1?.45:.75:1,_=Math.max(3,Math.round(n*g)),y=e?e>1?1.55:1.18:1;for(let M=0;M<_;M++){let S=M/Math.max(1,_-1),v=M*2.4+(t()-.5)*.44,b=s*(1-(1-x)*S)*(.92+t()*.14),w=a[0]+(a[1]-a[0])*S+(t()-.5)*.12,E=wn(t,h).lerp(Tt(h[1]),S*.55);p&&S<p[1]&&E.lerp(Tt(p[0]),.3+t()*.5);let T=F(Math.cos(v)*m,d,Math.sin(v)*m),I=Pe(E,dt(.4,.72,S)),L=e?null:Ne(T,v,w*.55,w*f,b,20,1.2),R=L?$d.map(A=>L[Math.round(A*20)]):Ne(T,v,w*.55,w*f,b,e>1?2:3,1.2);In(i,R,v,A=>b*r*y*(e>1?[.35,1,.12][Math.round(A*2)]:o(A)),c?I.lerp(Tt(c),.16):I,E,{rib:c&&!e?Tt(c):null,cup:l,cols:e?1:2,wave:e?0:u,seed:t()*9,ts:e?null:$d})}}var $d=[0,.2,.4,.55,.7,.8,.9,.95,1],Tt=i=>i.isColor?i.clone():et(i,i,0);function Xn(i,t,e,n,s=F(0,0,0),r=null){let a=i.p.length/3,o=t.length-1;t.forEach(([h,c],l)=>{let[u,f]=t[Math.max(0,l-1)],[d,m]=t[Math.min(o,l+1)],x=Math.hypot(d-u,m-f)||1,p=(m-f)/x,g=-(d-u)/x;for(let _=0;_<=e;_++){let y=_/e*yt,M=F(Math.cos(y)*h,c,Math.sin(y)*h),S=F(Math.cos(y)*p,g,Math.sin(y)*p);r&&(M.applyAxisAngle(r[0],r[1]),S.applyAxisAngle(r[0],r[1])),i.vertex(M.add(s),S,0,0,n(l/o,y))}});for(let h=0;h<o;h++)for(let c=0;c<e;c++){let l=a+h*(e+1)+c,u=l+e+1;i.i.push(l,u,l+1,l+1,u,u+1)}}var qi=(i,t,e,n,s,r)=>{let a=r?r>1?3:4:6;Xn(i,Array.from({length:a+1},(o,h)=>[t*Math.sin(Math.PI*h/a),-t*e*Math.cos(Math.PI*h/a)]),r?r>1?5:7:10,s,n)};function eu(i,t,e,n,s,r,a,o,{span:h=1.25,low:c=2.5,high:l=.1,off:u=.03}={}){let f=i.p.length/3,d=4;for(let m=0;m<=d;m++)for(let x=0;x<=d;x++){let p=m/d,g=x/d*2-1,_=c+(l-c)*p,y=h*(.5+.5*Et(0,.4,p))*(1-.3*Et(.75,1,p))/Math.pow(Math.max(.42,Math.sin(_)),.6),M=Math.max(Math.abs(g),Et(.55,1,p)),S=e*(1+u+.1*M*M*M),v=r+g*y,b=F(Math.sin(_)*Math.cos(v),Math.cos(_)*n,Math.sin(_)*Math.sin(v));i.vertex(F(b.x*S,s+b.y*S,b.z*S),b.clone().addScaledVector(F(-Math.sin(v),0,Math.cos(v)),-g*.35).normalize(),0,0,a.clone().lerp(o,g===0?.42*(1-p*.5):.22*M).multiplyScalar(dt(.62,1,Et(0,.55,p))))}for(let m=0;m<d;m++)for(let x=0;x<d;x++){let p=f+m*(d+1)+x;i.i.push(p,p+1,p+d+1,p+d+1,p+1,p+d+2)}}function rn(i,t,e,n,s,r,a,o,h=.2,c=sn,l=!1){let u=i.p.length/3,f=t.clone().addScaledVector(e,s*.42),d=n.clone().multiplyScalar(.35);if(l){i.vertex(t,c,0,0,a);for(let m of[1,-1])for(let[x,p]of[[.3,.92],[.68,.8]])i.vertex(t.clone().addScaledVector(e,s*x).addScaledVector(n,r*p*m).addScaledVector(sn,-h*s*x*x),c.clone().addScaledVector(d,m).normalize(),0,0,o);i.vertex(t.clone().addScaledVector(e,s).addScaledVector(sn,-h*s),c,0,0,o),i.i.push(u,u+1,u+3,u+1,u+2,u+3,u+3,u+2,u+4,u+2,u+5,u+4);return}i.vertex(t,c,0,0,a),i.vertex(f.clone().addScaledVector(n,r),c.clone().add(d).normalize(),0,0,o),i.vertex(t.clone().addScaledVector(e,s).addScaledVector(sn,-h*s),c,0,0,o),i.vertex(f.clone().addScaledVector(n,-r),c.clone().sub(d).normalize(),0,0,o),i.i.push(u,u+1,u+2,u,u+2,u+3)}function vr(i,t,e,{pairs:n,size:s,slim:r=.42,start:a=.3,tip:o=1.4,thick:h=.003,c,stalk:l,droop:u=.25,ends:f=.45,tube:d=!0}){let m=e.length-1,x=e.slice(1).reduce((g,_,y)=>g+_.distanceTo(e[y]),0),p=Pe(c,.62);d&&i.tube(e,g=>h*(1-.65*g),g=>l.clone().lerp(c,g*.5),3);for(let g=0;g<=n;g++){let _=g===n,y=_?.97:a+(1-a)*(g+.3)/n,M=Math.min(m-1,Math.floor(y*m)),S=e[M].clone().lerp(e[M+1],y*m-M),v=e[M+1].clone().sub(e[M]).normalize(),b=v.clone().cross(sn);b.length()<.05&&b.set(1,0,0),b.normalize();let w=b.clone().cross(v).normalize().lerp(sn,.35).normalize(),E=x*s*(_?o:f+(1-f)*Math.sin(Math.PI*(.25+.6*g/Math.max(1,n-1))))*(.88+t()*.22);for(let T of _?[0]:[-1,1]){let I=v.clone().multiplyScalar(T?.5:1).addScaledVector(b,T).addScaledVector(sn,(t()-.4)*.2).normalize();rn(i,S,I,I.clone().cross(w).normalize(),E,E*r,p,c.clone().lerp(Tt("#9dbd68"),t()*.3),u,w,!0)}}}function Ds(i,t,e,n,s,r,a,o,h,c=.3,l=2){let u=F(Math.cos(e)*Math.cos(n),-Math.sin(n),Math.sin(e)*Math.cos(n)),f=F(-Math.sin(e),0,Math.cos(e)),d=f.clone().cross(u),m=i.p.length/3,x=(p,g,_)=>{let y=-c*Math.max(0,p)*Math.max(0,p)+.12*g*g-.1*Math.max(0,-p),M=d.clone().addScaledVector(u,2*c*Math.max(0,p)*.6).addScaledVector(f,-.3*g).lerp(sn,.2).normalize();i.vertex(t.clone().addScaledVector(u,p*s).addScaledVector(d,y*s).addScaledVector(f,g*s),M,0,0,_)};x(0,0,h);for(let p=1;p<=l;p++)for(let g=0;g<a;g++){let _=g/a*yt,y=_<Math.PI?_:_-yt,M=r(y)*p/l,S=g%2?0:.12;x(Math.cos(y)*M,Math.sin(y)*M,h.clone().lerp(o,he(.35+p/l*.65-S*2,0,1)))}for(let p=0;p<a;p++)i.i.push(m,m+1+p,m+1+(p+1)%a);for(let p=0;p<l-1;p++)for(let g=0;g<a;g++){let _=m+1+p*a+g,y=m+1+p*a+(g+1)%a;i.i.push(_,_+a,y,y,_+a,y+a)}}function ci(i,t,e,n,s,r,a=5){let o=t()*yt,h=F((t()-.5)*.8,1,(t()-.5)*.8).normalize(),c=F(1,0,0).addScaledVector(h,-h.x).normalize(),l=h.clone().cross(c);for(let u=0;u<a;u++){let f=o+u/a*yt,d=c.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)),m=c.clone().multiplyScalar(-Math.sin(f)).addScaledVector(l,Math.cos(f)),x=i.p.length/3;i.vertex(e,h,0,0,r),i.vertex(e.clone().addScaledVector(d,n*.7).addScaledVector(m,n*.42),h,0,0,s),i.vertex(e.clone().addScaledVector(d,n),h,0,0,s),i.vertex(e.clone().addScaledVector(d,n*.7).addScaledVector(m,-n*.42),h,0,0,s),i.i.push(x,x+1,x+2,x,x+2,x+3)}}function _r(i,t,{n:e,long:n,wide:s,tall:r,w:a,lean:o,low:h,high:c},l=1){a*=l;for(let u=0;u<e;u++){let f=(t()-.5)*n,d=(t()-.5)*s,m=t()*yt,x=Math.cos(m),p=Math.sin(m),g=F(x*.3,1,p*.3).normalize(),_=i.p.length/3,y=r*(.72+t()*.3),M=wn(t,c);i.vertex(F(f-p*a,0,d+x*a),g,0,0,h),i.vertex(F(f+p*a,0,d-x*a),g,0,0,h),i.vertex(F(f+x*o,y,d+p*o),g,0,0,M),i.i.push(_,_+1,_+2)}}var qn=(i,t)=>Xn(i,[[t,-.004],[t*.8,.008],[0,.012]],8,()=>et("#6b5541","#6b5541",0)),It=(i,t)=>i[t],ze=(i,t,e)=>n=>e*(1-Et(i,t,Math.abs(n))),i_=i=>t=>(t=Math.abs(t),i===0?.23*Et(.075,.21,t)-.055*Et(.32,.49,t):i===1?.17*Et(.075,.21,t)-.055*Et(.32,.49,t):i===2?.03+.025*Et(.04,.25,t)-.015*Et(.35,.5,t):i===3?.255*(1-Et(.075,.43,t)):.36*(1-Et(.075,.43,t)));function s_(i,t,e,n){let s=It([.165,.34,.42,.47,.52],e),r=It([.0026,.005,.0075,.01,.0118],e),a=It([2,4,5,6,6],e),o=It([.02,.035,.04,.045,.055],e),h=t()*yt;n||i.tube([F(0,-.02,0),F(0,o*1.2,0)],()=>r*1.05,c=>et("#e3e8c4","#9dbb7e",c),5);for(let c=0;c<a;c++){let l=c/Math.max(1,a-1),u=h+(c%2?0:Math.PI)+(t()-.5)*.8,f=(s-o)*(.8+.28*Math.sin(l*2.4))*(.92+t()*.16),d=(.52-.36*l)*(.8+t()*.4),m=et("#4a8655","#5f9c74",t()),x=Pe(et("#a8c088","#4f8c66",.55),n?.52:.66),p=m.clone().lerp(Tt("#86b070"),n?.15:.4).multiplyScalar(n?.88:1),g=e>1&&t()<.2?.55:0;n?kn(i,u,f*Math.cos(d*.8)+o,f*Math.sin(d)*1.05,r*1.5,0,0,g*.3,x,p,2):i.tube(Ne(F(Math.cos(u)*r*.3,o*(.6+.4*l),Math.sin(u)*r*.3),u,d*.35,d*1.25+g,f,4,1.5),[r*.72,r*1.05,r*1.02,r*.72,r*.06],_=>_<.5?x.clone().lerp(m,_*2):m.clone().lerp(p,_*2-1),3)}}function r_(i,t,e,n){let s=It([.032,.125,.25,.39,.44],e),r=It([2,3,6,9,10],e);if(!e){for(let o of[0,Math.PI])kn(i,o+.2,.012,s,.003,0,0,0,Tt("#6da23d"),Tt("#8fbf58"),1);return}!n&&e>2&&Xn(i,[[.018,-.01],[.016,.012],[.006,.022]],6,o=>et("#e58a3c","#8aa04a",o));let a=n?Math.round(r*1.5):r;for(let o=0;o<a;o++){let h=o/Math.max(1,a-1),c=o*2.4+(t()-.5)*.6,l=.88-.62*h+(t()-.5)*.16,u=s*(.78+.26*Math.sin(h*2.6))*(.9+t()*.18),f=et("#48852f","#86b651",(n?.12:.18)+.5*h*t()+t()*.2),d=Pe(f,n?.6:.5),m=Ne(F(0,0,0),c,l*.35,l*1.7+.15,u,n?2:4,1.3);if(In(i,m,c,x=>n?u*[.015,.075,.01][Math.round(x*2)]:.0022*(1-x*.6),d,f,{cup:.1}),!n)for(let x=0;x<5;x++){let p=.38+x*.145,g=Math.min(3,Math.floor(p*4)),_=m[g].clone().lerp(m[g+1],p*4-g),y=m[g+1].clone().sub(m[g]).normalize(),M=F(-Math.sin(c),0,Math.cos(c)),S=u*.26*Math.pow(Math.sin(Math.PI*(.24+.15*x)),.8);for(let v of[-1,1]){let b=y.clone().multiplyScalar(.6).addScaledVector(M,v*.85).addScaledVector(sn,(t()-.4)*.3).normalize(),w=f.clone().lerp(Tt("#93bd5c"),t()*.5);rn(i,_,b,b.clone().cross(sn).normalize(),S,S*.13,d,w,.12);for(let E of[-.7,.7]){let T=b.clone().addScaledVector(b.clone().cross(sn).normalize(),E).normalize();rn(i,_.clone().addScaledVector(b,S*.35),T,T.clone().cross(sn).normalize(),S*.6,S*.1,d,w,.12)}}}}}function a_(i,t,e,n){let s=It([.17,.23,.46,.66,.6],e),r=It([.0022,.004,.0075,.0095,.008],e),a=It([3,4,7,9,8],e),o=It([0,0,.014,.034,.043],e),h=e===4&&t()<.8,c=t()*yt,l=e===4?.35+t()*.4:e===3?.04:0;n<2&&qn(i,Math.max(.034,o*1.15)),o&&n<2&&qi(i,o,.9,F(0,o*.35,0),(f,d)=>et("#c79a62","#e6d3aa",Et(.4,1,f)*.6+.2*Math.abs(Math.sin(d*5))),n);let u=o?o*1.15:.01;for(let f=0;f<a;f++){let d=f/Math.max(1,a-1),m=(s-u)*(.7+.34*Math.sin(d*2.7))*(.9+t()*.18),x=et("#4a8138","#5a9163",t()).lerp(Tt("#c9b06a"),l*(.5+t()*.6)),p=Pe(et("#a9c26c","#5a9163",.6),.7),g=x.clone().lerp(Tt("#c3b56e"),e>3?.5:e>2?.2:.12);if(h){let M=c+(t()-.5)*.8,S=Ne(F(0,u,0),M,.5,1.75,m,4,.5);S.forEach(v=>{v.y=Math.max(v.y,.012+.012*d)}),n?In(i,[S[0],S[2],S[4]],M,v=>r*1.5*(1-v*.8),p,g,{cup:.1}):i.tube(S,[r*.8,r*1,r*.9,r*.6,r*.05],v=>x.clone().lerp(g,v),3);continue}let _=c+(f%2?0:Math.PI)+(t()-.5)*1.5,y=(.72-.55*d)*(e===1?1.25:1);n?kn(i,_,m*Math.cos(y*.8)+u,m*Math.sin(y),r*1.5,0,0,.06,p,g,2):i.tube(Ne(F(0,u*.8,0),_,y*.4,y*1.35+(t()<.25&&e>1?.8:0),m,4,1.6),[r*.72,r*1.1,r*1,r*.68,r*.05],M=>M<.4?p.clone().lerp(x,M*2.5):x.clone().lerp(g,(M-.4)*1.6),3)}}function o_(i,t,e,n){let s=It([0,0,0,.066,.097],e),r=It([.1,.2,.3,.31,.31],e),a=It([5,9,14,14,13],e);if(yr(i,t,n,{n:a,L:r,W:.45,tilt:It([[1,.35],[1.25,.3],[1.42,.22],[1.55,1],[1.6,1.25]],e),prof:Mr(.3,.56),colors:["#4f8162","#7da67f"],rib:"#d3dfc2",cup:.24,wave:.13,bend:e<3?1.1:1,y:.015,foot:.01+.005*e,inner:e<3?.62:.74,fade:e===4?["#a8a95e",.12]:null}),!s)return;let o=.016+s*.74;if(qi(i,s*.98,.76,F(0,o,0),h=>et("#658c66","#8db58a",Et(.2,.8,h)),n),!n)for(let h=0;h<5;h++)eu(i,t,s,.76,o,h*2.4+(t()-.5)*.4,et("#77a57a","#94bb90",t()),Tt("#c3d8b8"),{off:.02+.014*(5-h),high:-.42+.1*h,low:2.6})}function c_(i,t,e,n){let[s,r]=It([[0,0],[0,0],[0,0],[1.5,.078],[1.7,.1]],e),a=It([.11,.23,.34,.36,.37],e),o=It([5,11,17,16,16],e);if(yr(i,t,n,{n:o,L:a,W:.31,tilt:It([[.95,.3],[1.1,.25],[1.05,.12],[1.18,.34],[1.3,.4]],e),prof:Mr(.42,.66),colors:["#467f34","#7bad50"],rib:"#f1f2df",cup:.3,wave:.2,bend:1.2,y:.01,foot:.006+.0035*e,inner:.7,fade:e===4?["#b4ad62",.16]:null}),!r)return;let h=.01+r*s*.95;if(qi(i,r*.97,s,F(0,h,0),c=>et("#a7bd7e","#7fa856",Et(.2,.9,c)),n),!n)for(let c=0;c<6;c++)eu(i,t,r,s,h,c*2.4+(t()-.5)*.4,et("#689a46","#8ab463",t()),Tt("#d3dcb0"),{span:.95,low:2.75,high:-.3+.12*(c%3),off:.02+.012*(6-c)})}function l_(i,t,e,n){let s=It([0,0,0,.062,.084],e),r=It([.085,.145,.195,.205,.21],e),a=It([5,10,16,14,12],e);if(n<2&&qn(i,.042),yr(i,t,n,{n:a,L:r,W:.5,tilt:It([[1,.3],[1.15,.2],[1.25,.15],[1.4,.7],[1.48,.95]],e),prof:Mr(.25,.66,.42),colors:["#5d9340","#8bb95c"],rib:"#e3ebc3",cup:.26,wave:.34,bend:1.15,y:.008,foot:.004+.002*e,inner:.65}),!s)return;let o=.008+s*.74;if(qi(i,s*.97,.75,F(0,o,0),h=>et("#b4cc84","#9ac468",h),n),!n)for(let h=0;h<6;h++)eu(i,t,s,.75,o,h*2.4+(t()-.5)*.4,et("#8bbb54","#b0d27c",t()),Tt("#d3e1a8"),{off:.03+.014*(6-h),high:-.25+.12*(h%3),low:2.6})}function h_(i,t,e,n){let s=It([.04,.07,.14,.26,.33],e),r=It([.12,.26,.44,.53,.55],e),a=It([0,0,0,.04,.074],e),o=It([5,9,14,15,15],e),h=n?n>1?6:10:o,c=.009+.0035*e;n<2&&i.tube([F(0,-.01,0),F(0,s*.55,0),F(0,s+.02,0)],()=>c,f=>et("#8fae7d","#a9c49a",f),n?4:6);let l=f=>f<.3?.12+.08*Math.abs(Math.sin(f*22)):.2+.8*Et(.3,.55,f)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(f-.6)/.4001),2.3)))-.19*Et(.8,1,f);for(let f=0;f<h;f++){let d=f/Math.max(1,h-1),m=f*2.4+(t()-.5)*.4,x=r*(.8+.25*Math.sin(d*2.6))*(1-(e<3?.3:.42)*d),p=1.15-(e<3?.8:e===3?.5:.32)*d+(t()-.5)*.14,g=et("#46785f","#6f9a80",t()),_=Ne(F(Math.cos(m)*.01,s*(.25+.72*d),Math.sin(m)*.01),m,p*.7,p*1.25+.15,x,n?n>1?2:3:6,1.4);In(i,_,m,y=>x*.24*(n>1?[.25,1.35,.2][Math.round(y*2)]:l(y)*(n?1.2:1)),Pe(et("#a8bd98","#5b866a",.75),dt(.5,.85,d)),g,{rib:n?null:Tt("#c3d2ba"),cup:.2,cols:n?1:2,wave:n?0:.18,seed:t()*9})}if(!a)return;let u=s+a*.75;if(n)return qi(i,a,.8,F(0,u,0),f=>et("#33573a","#557f50",f),n);for(let f=0,d=e===4?15:9;f<d;f++){let m=Math.sqrt((f+.5)/d),x=f*2.4,p=m*1.35,g=F(Math.sin(p)*Math.cos(x),Math.cos(p)*.8,Math.sin(p)*Math.sin(x)),_=a*(e===4?.36:.42);Xn(i,Array.from({length:5},(y,M)=>[_*Math.sin(Math.PI*M/4)*(1+.1*(M%2)),-_*Math.cos(Math.PI*M/4)]),6,(y,M)=>et("#3b6643","#6d9763",y*.6+.25*Math.abs(Math.sin(M*3+f))),g.multiplyScalar(a-_*.55).add(F(0,u,0)))}}function u_(i,t,e,n){let s=It([.03,.075,.14,.22,.27],e),r=It([2,4,7,10,12],e);if(!e){for(let h of[0,Math.PI])kn(i,h+t()*.4,.012,s,.0028,0,0,0,Tt("#79b04c"),Tt("#9cc76a"),1);return}let a=n?Math.ceil(r*.5):r,o=It([0,[1,.3],[1,.2],[.95,.12],[.9,.1]],e);for(let h=0;h<a;h++){let c=h/Math.max(1,a-1),l=h*2.4+(t()-.5)*.44,u=s*(1-.25*c)*(.92+t()*.14),f=o[0]+(o[1]-o[0])*c,d=et("#3b7a3a","#5f9f4c",t()),m=Ne(F(0,.003,0),l,f*.55,f*1.35,u,n?2:4,1.2);In(i,m,l,x=>u*.25*(n?[.12,1.05,.25][Math.round(x*2)]:[.07,.09,.85,1,.1][Math.round(x*4)]),Pe(et("#8fbf62","#4f9440",.3),dt(.45,.8,c)),d,{cup:.16})}}function f_(i,t,e,n){let s=It([.035,.15,.28,.38,.41],e),r=It([2,5,9,14,17],e),a=It([0,0,.006,.05,.11],e),o=It([0,.003,.009,.028,.04],e);if(!e){for(let c of[0,Math.PI])rn(i,F(0,.012,0),F(Math.cos(c+.3),.35,Math.sin(c+.3)).normalize(),F(-Math.sin(c+.3),0,Math.cos(c+.3)),s,s*.45,Tt("#6aa53e"),Tt("#92c25c"),.2);return}a>.02&&Xn(i,[[o,-.03],[o*.99,a*.55],[o*.88,a*.92],[o*.4,a+.004]],n?n>1?5:7:12,c=>et("#f0efe2","#a9c67c",Et(.35,.95,c)*.75));let h=n?n>1?6:Math.round(r*.65):r;for(let c=0;c<h;c++){let l=c/Math.max(1,h-1),u=c*2.4+(t()-.5)*.5,f=1-.72*l+(t()-.5)*.16,d=s*(.8+.28*Math.sin(l*2.5))*(.9+t()*.16),m=et("#41803a","#6ba548",t()),x=Ne(F(Math.cos(u)*o*.3,a,Math.sin(u)*o*.3),u,f*.5,f*1.35+.1,d,n?n>1?2:3:6,1.3);n?In(i,x,u,p=>d*.17*(n>1?[.2,1,.3][Math.round(p*2)]:[.15,.7,1.05,.35][Math.round(p*3)]),Pe(m,.5),m,{cup:.12}):vr(i,t,x,{pairs:e===1?3:6,size:e>1?.18:.22,slim:.3,start:.2,tip:1.7,thick:.0012*(1+e*.55),c:m,stalk:Tt("#a9c77c"),droop:.12})}}function d_(i,t,e,n){let s=It([.035,.13,.29,.52,.42],e),r=It([1,3,4,5,4],e),a=It([2,5,8,10,9],e),o=e===4?.75:0;for(let h=0;h<(n>1?Math.min(3,r):r);h++){let c=yt*h/r+(t()-.5)*.8,l=(.12+t()*.28)*(e===4?2.4:1),u=Ne(F(Math.cos(c)*.012*(r>1),-.01,Math.sin(c)*.012*(r>1)),c,l*.5,l*1.3,s*(.88+t()*.2)+.01,4,1.4),f=et("#7ea257","#b9a566",o);n<2&&i.tube(u,m=>(.003+.0012*e)*(1-.5*m),()=>f,3);let d=n?n>1?3:Math.ceil(a*.6):a;for(let m=0;m<d;m++){let x=.22+.76*(m+.5)/d,p=Math.min(3,Math.floor(x*4)),g=u[p].clone().lerp(u[p+1],x*4-p),_=c+m*2.4,y=Math.min(.26,.055+s*.42)*(.75+.4*Math.sin(x*2.6))*(.85+t()*.25),M=1.05-.45*x+o*.8,S=et("#45803d","#73a955",t()).lerp(Tt("#ab9a58"),o*(.3+t()*.8)).multiplyScalar(dt(.72,1,x));if(n){let v=F(Math.sin(M*1.1)*Math.cos(_),Math.cos(M*1.1),Math.sin(M*1.1)*Math.sin(_));rn(i,g,v,F(-Math.sin(_),0,Math.cos(_)),y*(n>1?1.5:1.1),y*(n>1?.62:.42),Pe(S,.6),S,.3)}else vr(i,t,Ne(g,_,M*.7,M*1.4+.2,y,3,1.2),{pairs:2,size:.34,slim:.36,start:.35,tip:1.2,thick:.0022,c:S,stalk:Tt("#8fae62"),droop:.2,ends:.7,tube:!1})}if(e===3&&n<2)for(let m=0;m<(n?1:4);m++){let x=u[4].clone().add(F((t()-.5)*.08,.02+t()*.05,(t()-.5)*.08));ci(i,t,x,n?.03:.018,Tt("#f3eef8"),Tt("#e8c04a"),n?3:5)}}}function p_(i,t,e,n){let s=It([.06,.26,.56,1.3,.95],e),r=It([1,3,5,7,5],e),a=It([.035,.13,.23,.34,.28],e),o=e===4,h=c=>.62+.3*Math.exp(-((c/.38)**2))+.16*Math.cos(c)**2+.07*Math.exp(-(((Math.abs(c)-2.45)/.4)**2))-.5*Math.exp(-(((Math.abs(c)-Math.PI)/.2)**2));for(let c=0;c<r;c++){let l=c/Math.max(1,r-1),u=c*2.4+(t()-.5),f=(.42-.34*l)*(o?1.5:1),d=s*(.72+.32*Math.sin(.6+l*1.6))*(.92+t()*.14),m=Ne(F(Math.cos(u)*.012,-.01,Math.sin(u)*.012),u,f*.3,f*1.5,d,n?2:5,1.3),x=.004+.0032*(e+1),p=o?et("#7f9650","#bfa964",t()*.95):et("#4b9144","#80b862",t());i.tube(m,g=>x*(1.35-.95*g),g=>et("#b7c98a","#7fa65a",Et(.05,.5,g)).multiplyScalar(dt(.6,1,g)),n?3:5),Ds(i,m.at(-1),u+(t()-.5)*.5,.55+(t()-.4)*.4+(o?.3:0),a*(.85+t()*.23)*(.8+.3*Math.sin(.5+2.2*l)),h,n?n>1?7:9:16,p,Pe(p,.92).lerp(Tt("#cfe0ac"),.35),.32,n?1:2)}}function cl(i,t,e,n,s,r,a,o,h=.012){let c=t()*9,l=Array.from({length:s+1},(u,f)=>F(h*Math.sin(f*1.1+c)*(f?1:0),e*f/s,h*Math.cos(f*1.3+c)*(f?1:0)));return r<2&&i.tube(l,u=>n*(1.1-.6*u),u=>et(a,o,u),r?3:5),u=>{let f=Math.min(s-1,Math.floor(u*s));return l[f].clone().lerp(l[f+1],u*s-f)}}function m_(i,t,e,n){let s=It([.22,.55,1,1.5,1.75],e);n<2&&qn(i,.05);let r=cl(i,t,s,.004+.0022*e,n?5:12,n,"#7e9a55","#8fb560"),a=It([0,0,0,.12,.24],e),o=Math.max(5,Math.round(s/.078)),h=n?Math.max(4,Math.round(o*(n>1?.6:.8))):o;for(let c=0;c<h;c++){let l=(c+.7)/h;if(l<a)continue;let u=c*2.4+(t()-.5)*.6,f=Math.min(.4,.11+s*.36)*(.6+.5*Math.sin(Math.PI*Math.min(1,.28+.62*(1-l))))*(.88+t()*.22),d=et("#356b34","#5c8f45",t()*.8+l*.2).multiplyScalar(dt(.75,1,l)),m=Ne(r(l),u,1+(t()-.5)*.3,1.95,f,n?2:5,1.2);n?In(i,m,u,x=>f*(n>1?.34:.26)*[.25,1,.3][Math.round(x*2)],Pe(d,.65),d,{cup:.05}):vr(i,t,m,{pairs:4,size:.36,slim:.38,start:.2,tip:1.15,thick:.0032,c:d,stalk:Tt("#7f9f56"),droop:.15,ends:.6})}for(let c=0;c<It([0,1,3,5,6],e);c++){let l=.34+c*.255;if(l>s-.06)continue;let u=(t()<.5?0:Math.PI)+Math.PI/2+(t()-.5)*1.4,f=r(l/s).add(F(Math.cos(u)*.075,-.035,Math.sin(u)*.075)),d=It([0,0,1.1-c,3-c,5.2-c],e);for(let m=0;m<(n?2:4);m++){let x=u+(m-1.5)*1.5,p=f.clone().add(F(Math.cos(x)*.035,-.028*m,Math.sin(x)*.035));if(d<=0){n<2&&ci(i,t,p,n?.03:.02,Tt("#f0d24a"),Tt("#e0b030"),n?3:5);continue}let g=Math.min(.045,.022+.009*d)*(n?1.25:1),_=e===3?0:d>3.4?2:d>2.6&&m<2?1:0,y=["#a9c670","#dd8c42","#d23a26"][_];(n<2||_)&&qi(i,g,.84,p.add(F(0,-g,0)),M=>et(y,_?"#a8542c":"#8fae45",Et(.75,1,M)*.6),n?2:1)}}}function g_(i,t,e,n){let s=It([.16,.6,1.1,1.6,1.8],e);n<2&&qn(i,.05);let r=.21,a=m=>(m.z-=m.y*r,m),o=cl(i,t,.001,.001,1,2),h=26,c=t()*9,l=m=>a(F(.03*Math.sin(m*h*.55+c)*Math.min(1,m*4),m*s,0));n<2&&i.tube(Array.from({length:n?5:11},(m,x)=>l(x/(n?4:10))),m=>.0055*(1.1-.5*m),()=>Tt("#7ea257"),n?3:4);let u=Math.max(4,Math.round(s/.068)),f=n?Math.max(4,Math.round(u*(n>1?.55:.8))):u,d=m=>.78+.16*Math.cos(m*5)*(Math.abs(m)<2.3?1:.3)+.1*Math.cos(m)-.62*Math.exp(-(((Math.abs(m)-Math.PI)/.28)**2));for(let m=0;m<f;m++){let x=(m+.8)/f;if(e===4&&x<.14)continue;let p=l(Math.min(1,x)),g=Math.PI/2+(m%2?1.15:-1.15)*(.5+t()*.75),_=It([.075,.1,.122,.122,.122],e)*(.55+.5*Et(0,.3,1-x))*(.85+t()*.25)*(n>1?1.35:1),y=et("#4a8a40","#7bb258",t()).multiplyScalar(dt(.8,1,x)),M=p.clone().add(F(Math.cos(g)*_*.7,_*.1,Math.sin(g)*_*.7));if(Ds(i,M,g,.5+(t()-.4)*.5,_,d,n?n>1?5:8:15,y,Pe(y,.8).lerp(Tt("#b3cc85"),.3),.22,1),!(n>1)&&(e>1&&t()<(n?.25:.42)&&ci(i,t,p.clone().add(F((t()-.5)*.06,-.01,.05)),.028,Tt("#f2cf38"),Tt("#e09a22"),n?3:5),e>2&&x<(e===3?.5:.85)&&t()<(e===3?.3:.45))){let S=p.clone().add(F((t()-.5)*.07,.01,.1)),v=t()<.3?.6+t()*.4:1.1;i.tube([S,S.clone().add(F(.004,-.07*v,.004)),S.clone().add(F(.01,-.15*v,.01)),S.clone().add(F(.018,-.21*v,.016))],[.007*v,.016*v,.0165*v,.006*v],b=>et("#2f6934","#6f9f52",Et(.6,1,b)*.6),n?4:7)}}}function Kd(i,t,e,n,s){let r=s.H[e],a=Math.min(r*.55,s.fork),o=s.trunk*(.6+.4*(e+1));qn(i,.05),i.tube([F(0,-.01,0),F(.004,a*.5,.003),F(0,a,0)],c=>o*(1.15-.25*c),()=>Tt(s.bark),n?3:6);let h=(c,l,u,f)=>{let d=wn(t,s.leaf).multiplyScalar(dt(.72,1,f)),m=.95+(t()-.5)*.5;if(n>1)return rn(i,c,F(Math.sin(1.3)*Math.cos(l),Math.cos(1.3),Math.sin(1.3)*Math.sin(l)),F(-Math.sin(l),0,Math.cos(l)),u*1.25,u*s.W*1.3,Pe(d,.65),d,.35);let x=Ne(c,l,m*.9,m+1,u,n?2:4,1.2);In(i,x,l,p=>u*s.W*(n?[.15,1.1,.25][Math.round(p*2)]:[.05,.8,1.02,.66,.05][Math.round(p*4)]),Pe(d,.62),d,{rib:n?null:Tt(s.vein),cols:n?1:2,cup:.12,wave:n?0:.14,seed:t()*9})};if(e<2)for(let c=0,l=s.young[e];c<l;c++)h(F(0,a*(.25+.75*c/l),0),c*2.4+(t()-.5)*.6,s.size[e]*(.75+.3*c/l),.6+.4*c/l);for(let[c,l]of e?s.arms:[[t()*yt,.05]]){let u=c+(t()-.5)*.3,f=Ne(F(0,a,0),u,l*.9,l,r-a,6),d=(x,p)=>{let g=x.length-1,_=Math.min(g-1,Math.floor(p*g));return x[_].clone().lerp(x[_+1],p*g-_)},m=[];if(n<2&&i.tube(f,x=>o*.8*(1-.68*x),x=>et(s.bark,s.shoot,x),n?3:4),e>1)for(let x=0;x<(n>1?2:5);x++){let p=(x+1)/6,g=Ne(d(f,p),u+(x%2?1:-1)*(.9+t()*.8),.75,1.05,s.side[e]*(.7+t()*.4)*(1.1-p*.5),3);n<1&&i.tube(g,_=>o*.42*(1-.6*_),()=>Tt(s.shoot),3),m.push(g)}[f,...m].forEach((x,p)=>{let g=p?s.side[e]:r-a,_=Math.max(n>1?2:3,Math.round(g/(s.gap*(p?1.1:1))*(n?n>1?.45:.7:1)));for(let y=0;y<_;y++){let M=(y+.6)/_,S=d(x,M),v=y*2.4+(t()-.5)*.8+p;h(S,v,s.size[e]*(.75+t()*.35)*(1-.35*M)*(n>1?1.25:1),p?1:.8),n<2&&e&&t()<s.bloom*(e===1?3:1)&&ci(i,t,S.clone().add(F(Math.cos(v+1.6)*.03,-.012,Math.sin(v+1.6)*.03)),s.flower[1],Tt(s.flower[0]),Tt(s.flower[2]),n?3:5),e>2&&M<.8&&n<2&&t()<s.fruit[e]&&s.hang(i,t,S.clone().add(F(Math.cos(v+1.9)*s.out,-.02,Math.sin(v+1.9)*s.out)),n)}})}}var jd={out:.06,trunk:.0042,young:[5,6],H:[.27,.52,.8,1.15,1.45],fork:.26,arms:[[Math.PI,.52],[0,.52],[-Math.PI/2,.16]],side:[0,0,.16,.24,.3],gap:.062,size:[.16,.24,.29,.31,.31],W:.31,bloom:.09,fruit:[0,0,0,.18,.26],bark:"#5a4550",shoot:"#6a4a72",vein:"#8a8e8c",leaf:["#3c6e40","#669653"],flower:["#a582c8",.024,"#eec23a"],hang:(i,t,e,n)=>{let s=.7+t()*.4;i.tube([e,e.clone().add(F(0,-.02*s,0)),e.clone().add(F(.004,-.07*s,.003)),e.clone().add(F(.012,-.13*s,.008)),e.clone().add(F(.02,-.165*s,.012))],[.006,.019*s,.026*s,.031*s,.008*s],r=>et("#4b3a5c","#2c1a3c",Et(0,.25,r)),n?5:9)}},x_={out:.085,trunk:.0032,young:[7,7],H:[.26,.4,.58,.78,1],fork:.19,arms:[[.2,.5],[Math.PI+.2,.5],[Math.PI/2,.42],[-Math.PI/2,.42]],side:[0,0,.12,.2,.25],gap:.042,size:[.11,.14,.17,.18,.18],W:.28,bloom:.12,fruit:[0,0,0,.09,.15],bark:"#6d8a4a",shoot:"#7ea257",vein:"#a5c57e",leaf:["#33743a","#5b9f4b"],flower:["#f6f5ec",.016,"#c9c7a8"],hang:(i,t,e,n)=>{let s=.8+t()*.35,r=et("#3f8a38","#5da844",t()*.7);Xn(i,n?[[.012,.004],[.026*s,-.02],[.004,-.086*s]]:[[.003,.008],[.012,.001],[.0235*s,-.012],[.0235*s,-.032*s],[.017*s,-.068*s],[.004,-.086*s]],n?5:9,(a,o)=>Pe(r,.82+.18*Math.abs(Math.cos(o*1.5))),e)}},__=(i,t,e,n)=>Kd(i,t,e,n,jd),M_=(i,t,e,n)=>Kd(i,t,e,n,x_),y_=()=>Tt("#4f8a64"),Xi=(i,t,e,n=.0055)=>i.tube([t,e],()=>n,y_,4),ol={tomato:(i,t)=>Xi(i,F(.016,-.02,0),F(.016,t?1.9:.5,0)),cucumber:i=>Xi(i,F(.1,-.05,.04),F(.1,1.95,-.43)),nasu:(i,t)=>{if(!t)return Xi(i,F(.018,-.02,0),F(.018,.34,0),.005);for(let[e,n]of jd.arms){let s=F(Math.sin(n)*Math.cos(e),Math.cos(n),Math.sin(n)*Math.sin(e)),r=F(0,.27,0);Xi(i,r.clone().addScaledVector(s,-.27/s.y),r.clone().addScaledVector(s,1.34/s.y),.005)}},piman:(i,t)=>Xi(i,F(.018,-.02,0),F(.018,t?1.05:.34,0),.005)},Be=(...i)=>i;var Qd={negi:{shape:s_,pitch:1,rows:Be(0),step:()=>.05,bed:i_,lod:[2.6,8.5],k:14,far:(i,t,e,n,s)=>_r(i,t,{n:22,long:n,wide:.06,tall:It([.165,.34,.42,.47,.52],e),w:It([.006,.01,.014,.017,.019],e),lean:It([.03,.06,.09,.11,.13],e),low:Pe(Tt("#4f8c66"),.5),high:["#477f55","#6b9c6b"]},s)},carrot:{shape:r_,pitch:.6,rows:Be(-.05,.05),step:i=>It([.025,.05,.1,.1,.1],i),bed:i=>ze(.115,.27,It([.085,.09,.115,.12,.115],i)),lod:[1.9,6],k:i=>It([24,12,8,7,7],i),cover:3,far:(i,t,e,n,s)=>_r(i,t,{n:It([16,20,26,32,34],e),long:n,wide:.05+It([0,.06,.15,.27,.31],e),tall:It([.02,.11,.21,.32,.36],e),w:It([.004,.012,.018,.024,.026],e),lean:It([.015,.05,.09,.13,.15],e),low:Pe(Tt("#4a8436"),.7),high:["#5f9448","#86b063"]},s)},onion:{shape:a_,pitch:1.5,rows:Be(-.36,-.12,.12,.36),step:()=>.15,bed:()=>ze(.5,.63,.1),film:.56,lod:[2.4,8],k:4,far:(i,t,e,n,s)=>_r(i,t,e===4?{n:26,long:n,wide:.26,tall:.2,w:.011,lean:.3,low:Tt("#8f8f52"),high:["#9aa85a","#c9bb74"]}:{n:14,long:n,wide:.05,tall:It([.16,.22,.44,.62,0],e),w:It([.004,.007,.011,.014,0],e),lean:It([.05,.08,.13,.16,0],e),low:Pe(Tt("#4f8a48"),.55),high:["#548a48","#93ad6c"]},s)},hakusai:{shape:c_,pitch:.6,rows:Be(0),step:()=>.42,bed:i=>ze(.125,.275,i?.115:.1),lod:[3.6,10],k:2,cover:3},cabbage:{shape:o_,pitch:.6,rows:Be(0),step:()=>.36,bed:i=>ze(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:3},broccoli:{shape:h_,pitch:.6,rows:Be(0),step:()=>.4,bed:i=>ze(.125,.275,i?.115:.1),lod:[3.4,10],k:2,cover:2},lettuce:{shape:l_,pitch:1.31,rows:Be(-.3,0,.3),step:()=>.3,bed:()=>ze(.4,.52,.1),film:.46,lod:[3,9],k:2},spinach:{shape:u_,pitch:1.43,rows:Be(-.4,-.24,-.08,.08,.24,.4),step:i=>It([.025,.04,.06,.06,.06],i),bed:()=>ze(.47,.6,.055),lod:[2,5.5],k:i=>It([24,16,10,10,10],i),cover:3,far:(i,t,e,n,s)=>_r(i,t,{n:It([12,12,12,14,14],e),long:n,wide:.04+It([0,.03,.06,.09,.11],e),tall:It([.02,.06,.12,.18,.22],e),w:It([.004,.018,.032,.045,.052],e),lean:It([.01,.03,.05,.08,.09],e),low:Pe(Tt("#3f7d3c"),.7),high:["#4f8d47","#79b362"]},s)},daikon:{shape:f_,pitch:.6,rows:Be(0),step:i=>It([.09,.135,.27,.27,.27],i),bed:i=>ze(.11,.26,It([.1,.105,.125,.135,.135],i)),lod:[2.5,8],k:i=>i<2?4:2,cover:3},potato:{shape:d_,pitch:.7,rows:Be(0),step:()=>.3,bed:i=>ze(.07,.31,It([.075,.09,.17,.21,.195],i)),lod:[3.4,9],k:2,cover:3},satoimo:{shape:p_,pitch:1,rows:Be(0),step:()=>.45,bed:i=>ze(.09,.4,It([.07,.08,.16,.22,.21],i)),lod:[4.5,12],k:1,cover:3,wall:3,clear:.75},tomato:{shape:m_,clear:.68,pitch:1.75,rows:Be(-.29,.29),step:()=>.49,bed:()=>ze(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:1,pole:ol.tomato,stay:!0,bar:i=>i?[[-.29,1.84],[.29,1.84]]:[]},cucumber:{shape:g_,clear:.55,pitch:1.85,rows:Be(-.43,.43),step:()=>.49,bed:()=>ze(.5,.62,.15),film:.57,lod:[3.8,11],k:1,wall:0,pole:ol.cucumber,stay:!0,face:!0,bar:()=>[[0,1.92]],net:.4},nasu:{shape:__,clear:.55,pitch:1.7,rows:Be(0),step:()=>.6,bed:()=>ze(.46,.58,.15),film:.53,lod:[3.2,9],k:1,wall:2,pole:ol.nasu,stay:!0,along:!0},piman:{shape:M_,clear:.55,pitch:1.35,rows:Be(0),step:()=>.49,bed:()=>ze(.32,.44,.15),film:.39,lod:[2.7,8],k:1,wall:3,pole:ol.piman,stay:!0}};var Ci=(i,t)=>{let e=i.length-1,n=Math.min(e-1,Math.max(0,Math.floor(t*e)));return i[n].clone().lerp(i[n+1],t*e-n)},dn=(i,t)=>F(Math.sin(t)*Math.cos(i),Math.cos(t),Math.sin(t)*Math.sin(i));var nu=(i,t,e,n,s,r,a,o,h,c,l)=>i.tube(Ne(t,e,n,s,r,l?2:c?c*2:5),u=>Math.max(8e-4,a*Math.pow(Math.sin(Math.PI*he(.06+.9*u,0,1)),.45)*(c&&!l?.8+.2*Math.abs(Math.sin(Math.PI*c*u)):1)),u=>et(o,h,u),l?4:5),Ii=!1,iu=i=>{Ii=i},ll=i=>i.filter((t,e)=>e%2===0||e===i.length-1);function ep(i,t,e,n,s,r,a,{n:o=3,W:h=.32,low:c,high:l,rib:u,wave:f=0,cup:d=.14,prof:m=Mr(.25,.42,.8)}){if(a>1)return rn(i,e,dn(n,s),F(-Math.sin(n),0,Math.cos(n)),r*1.7,r*h*2.4,c,l,.3);for(let[x,p,g]of o===4?[[.42,1,.3],[-.42,1,.3],[1.5,.92,0],[-1.5,.92,0]]:[[0,1.08,.28],[1.35,.95,0],[-1.35,.95,0]]){let _=n+x+(t()-.5)*.2,y=e.clone().addScaledVector(dn(n,s),r*g),M=r*p*(.92+t()*.14),S=l.clone().multiplyScalar(.93+t()*.12);if(a){rn(i,y,dn(_,s+.1),F(-Math.sin(_),0,Math.cos(_)),M,M*h*1.15,c,S,.25,sn,!0);continue}In(i,Ne(y,_,s*.9,s+.55,M,Ii?2:4),_,v=>M*h*m(v),c,S,{rib:u,cup:d,cols:2,wave:f,seed:t()*9,soft:.4})}}function su(i,t,e,n,s){let r=s.H[e],a=e===4&&s.dry||0,o=f=>et(s.leaf[0],s.leaf[1],f).lerp(Tt("#b9a950"),a*(.4+t()*.9)),h=et(s.stem[0],s.stem[1],a);if(s.hole&&n<2&&qn(i,.045),!e){i.tube([F(0,-.01,0),F(.002,r*.7,0)],()=>.0022,()=>h,4);for(let f of[.3,.3+Math.PI])rn(i,F(0,r*.62,0),dn(f,1.25),F(-Math.sin(f),0,Math.cos(f)),r*.42,r*.17,Tt("#86a94c"),Tt("#a7c766"),.1,sn,!0);for(let f of[1.9,1.9+Math.PI])rn(i,F(0,r*.72,0),dn(f,1),F(-Math.sin(f),0,Math.cos(f)),r*.62,r*.26,Tt(s.leaf[0]),Tt(s.leaf[1]),.25,sn,!0);return}let c=Ne(F(0,-.01,0),t()*yt,.02,.12,r*.96,6),l=[[c,1,0]],u=s.arms[e];for(let f=0;f<u;f++){let d=f*2.4+t()*.7,m=(s.fork||.08)+.42*f/u,x=r*(s.flat?1:(1-m)*(.78+t()*.2))/Math.cos(Math.min(1.1,s.open*.8));l.push([Ne(Ci(c,m),d,s.open*.75,s.open*(s.flat?1.45:.8),x,5),.62,d])}l.forEach(([f,d,m],x)=>{n<2&&i.tube(n||Ii?ll(f):f,_=>s.rad*(.45+.14*e)*d*(1.1-.65*_),()=>h,n||Ii?3:5);let p=Math.max(2,Math.round(s.nodes[e]*(x?.62:1)*(n?n>1?.55:.52:1))),g=n===1?1.2:1;for(let _=0;_<p;_++){let y=.12+.88*(_+.7)/p,M=Ci(f,Math.min(1,y)),S=m+(_%2?Math.PI:0)+(t()-.5)*1.7+(x?Math.PI/2:0),v=s.size[e]*g*(.72+.42*Math.sin(Math.PI*(.12+.62*y)))*(.86+t()*.26),b=(s.flat?.55:.95)-.35*y+t()*.3,w=M.clone().addScaledVector(dn(S,b),v*s.stalk),E=e===4&&s.bare&&y<s.bare&&t()<.7;n<1&&!E&&i.tube([M,w],()=>.0013,()=>h,3);let T=o(.2+.6*y*t()+t()*.25).multiplyScalar(dt(.74,1,y));if(E||ep(i,t,w,S,(s.flat?.95:1.15)+(t()-.4)*.5,v,n,{...s,low:Pe(T,.66),high:T,rib:Tt(s.rib)}),n<2&&(e===3||s.long&&e===4)&&t()<s.bloom&&ci(i,t,M.clone().add(F(Math.cos(S)*.012,.008,Math.sin(S)*.012)),s.flower[1]*(n?1.5:1),Tt(s.flower[0]),Tt(s.flower[2]),n?3:5),n<2&&e===4&&s.hang&&y>.1&&t()<s.fruit)for(let I=0;I<(n?1:s.bunch);I++)s.hang(i,t,M.clone(),S+1.6+I*.7+(t()-.5)*.5,n)}})}var v_=(i,t,e,n)=>su(i,t,e,n,{hole:!0,H:[.05,.17,.42,.58,.7],arms:[0,0,3,5,5],nodes:[2,4,8,11,12],open:.52,size:[.03,.06,.088,.1,.1],stalk:.95,W:.33,rad:.0062,leaf:["#4b8a3a","#86b75a"],rib:"#b4cf8a",stem:["#86a85a","#a8a45c"],dry:.12,bloom:.3,flower:["#e6dcf0",.011,"#b58cc4"],fruit:.75,bunch:2,bare:.62,hang:(s,r,a,o,h)=>nu(s,a,o,1.5,2.75,.052*(.85+r()*.25),.0074,"#a3c765","#bcd97f",3,h)}),S_=(i,t,e,n)=>su(i,t,e,n,{hole:!0,H:[.05,.13,.28,.4,.44],arms:[0,0,3,5,5],nodes:[2,3,6,8,9],open:.6,size:[.035,.075,.105,.118,.118],stalk:.85,W:.42,rad:.0055,leaf:["#4a8c3c","#82b856"],rib:"#b2d08a",stem:["#8bb062","#9db068"],dry:.05,bloom:.34,flower:["#f7f4ee",.014,"#e9dfb8"],fruit:.72,bunch:2,bare:.5,hang:(s,r,a,o,h)=>nu(s,a,o,1.6,3,.135*(.8+r()*.3),.0046,"#6fa548","#8cbf5c",0,h)}),b_=(i,t,e,n)=>su(i,t,e,n,{n:4,flat:!0,H:[.035,.1,.21,.29,.29],arms:[0,2,6,9,9],nodes:[2,4,8,10,10],open:.92,fork:.02,size:[.02,.032,.041,.045,.045],stalk:1,W:.33,rad:.005,leaf:["#4a8a3e","#86b75c"],rib:"#a9c987",stem:["#8fae60","#a59c5c"],dry:.42,bloom:.42,flower:["#f0b428",.012,"#e07f1e"]});function w_(i,t,e,n){let s=It([.1,.15,.52,.95,1.02],e),r=It([1,3,6,7,7],e),a=It([3,4,8,12,12],e),o=It([.035,.042,.062,.072,.072],e);for(let h=0;h<r;h++){let c=h*2.4+t()*.5,l=Ne(F(Math.cos(c)*.02*(r>1),-.01,Math.sin(c)*.02*(r>1)),c,e===1?.5:.13,e===1?.95:.18+t()*.1,s*(.86+t()*.16),5),u=et("#8fa672","#a6b57e",t());n<2&&i.tube(n?ll(l):l,m=>(.0022+.0011*e)*(1.1-.4*m),()=>u,n?3:4);let f=n?Math.max(3,Math.round(a*(n>1?.45:.55))):a,d=e>2?.1:0;for(let m=0;m<f;m++){let x=d+(1-d)*(m+.8)/f,p=Ci(l,Math.min(1,x)),g=c+m*2.6+(t()-.5)*.7,_=et("#5d8f68","#93b98a",t()*.7+.25*x),y=o*(.78+.4*Math.sin(Math.PI*(.15+.6*x)))*2.1*(n?1.2:1);if(n>1?rn(i,p,dn(g,1.05),F(-Math.sin(g),0,Math.cos(g)),y,y*.42,Pe(_,.68),_,.2):vr(i,t,Ne(p,g,.75,1.35,y,3),{pairs:n?1:2,size:.48,slim:.36,start:.18,tip:.95,thick:.0016,c:_,stalk:u,droop:.12,ends:.85,tube:!n}),e===3&&x>.25&&x<.85&&n<2)for(let M=0;M<(n?1:3);M++){let S=g+Math.PI+(M-1)*.6;ci(i,t,p.clone().add(F(Math.cos(S)*.018,.012,Math.sin(S)*.018)),.017,Tt("#f1ecee"),Tt("#3a2b40"),n?3:4)}if(e===4&&x>.2&&x<.72&&n<2&&t()<.5)for(let M=0;M<(n?1:2);M++)nu(i,p,g+Math.PI*.8+M*.5,.7,.28,.125*(.8+t()*.35),.0118,"#6fa04a","#8fbd62",4,n)}}}function np(i,t,e,n,s){let r=s.H[e];s.hole&&n<2&&qn(i,.05);for(let a=0,o=s.stems[e];a<o;a++){let h=t()*9,c=(a-(o-1)/2)*s.spread,l=d=>F(c*Et(0,.35,d)*1+s.sway*Math.sin(d*8+h)*Math.min(1,d*3),d*r*(1-.12*(a%2)),.022*Math.sin(d*17+h)*Math.min(1,d*5));n<2&&i.tube(Array.from({length:n?6:Ii?9:13},(d,m)=>l(m/(n?5:Ii?8:12))),d=>s.rad*(1.1-.5*d),()=>Tt(s.stem),n?3:4);let u=Math.max(3,Math.round(r/s.gap)),f=n?Math.max(3,Math.round(u*(n>1?.55:.6))):u;for(let d=0;d<f;d++){let m=(d+.8)/f,x=l(Math.min(1,m)),p=(d+a)%2?1:-1,g=p*Math.PI/2+(t()-.5)*1.7,_=s.size[e]*(.62+.5*Et(0,.3,1-m))*(.84+t()*.28)*(n?n>1?1.35:1.22:1),y=wn(t,s.leaf).multiplyScalar(dt(.8,1.02,m));if(s.put(i,t,x,g,_,y,n),n>1)continue;let M=x.clone().add(F((t()-.5)*.05,0,p*.05));e>=s.from&&m>.25&&t()<s.bloom*(n?.7:1)*(e===4?.6:1)&&s.flower(i,t,M,n),e>2&&s.hang&&m>.12&&m<(e===3?.55:.9)&&t()<s.fruit[e]&&s.hang(i,t,M,p*Math.PI/2+(t()-.5),n,e===3?.45:.75+t()*.35)}}}var E_=(i,t,e,n)=>np(i,t,e,n,{H:[.05,.13,.75,1.45,1.55],stems:[1,3,3,3,3],spread:.09,sway:.03,rad:.0026,gap:.062,size:[.022,.03,.05,.056,.056],stem:"#93b777",leaf:["#6a9d5c","#9cc288"],from:3,bloom:.55,fruit:[0,0,0,0,.62],put(s,r,a,o,h,c,l){if(l>1)return rn(s,a,dn(o,1.1),F(-Math.sin(o),0,Math.cos(o)),h*1.9,h*.95,Pe(c,.7),c,.2);for(let f of[.7,-.7])rn(s,a,dn(o+f,1),F(-Math.sin(o+f),0,Math.cos(o+f)),h*.85,h*.36,Pe(c,.72),c,.1,sn,!0);let u=Ne(a,o,.8,1.3,h*2,3);l||s.tube(u,()=>.001,()=>Pe(c,.95),3);for(let f of l?[.75]:[.5,.9])for(let d of[1.15,-1.15])rn(s,Ci(u,f),dn(o+d,1.2),F(-Math.sin(o+d),0,Math.cos(o+d)),h*.8,h*.3,Pe(c,.72),c,.1,sn,!0);l||s.tube(Array.from({length:7},(f,d)=>u[3].clone().add(F(Math.cos(o)*.008*d+Math.cos(d*1.5)*.004*(d>2),.006*d,Math.sin(o)*.008*d+Math.sin(d*1.5)*.004*(d>2)))),()=>6e-4,()=>Tt("#b4cf98"),3)},flower:(s,r,a,o)=>{for(let h of[0,1.2,-1.2]){let c=h+r()*.4;rn(s,a,dn(Math.PI/2*(a.z>0?1:-1)+c,.5),F(1,0,0),.019,.0105,Tt("#eef0e2"),Tt("#fdfcf6"),-.1,sn,!0)}},hang:(s,r,a,o,h,c)=>{let l=.064*c*1.1,u=o+(r()-.5)*.6,f=Ne(a,u,2.5,2.95,l,h?2:6);In(s,f,u,d=>.0072*Math.pow(Math.sin(Math.PI*he(.05+.92*d,0,1)),.5),Tt("#7fb052"),Tt("#a3cb74"),{cup:.35,cols:2})}}),T_=i=>.5+.46*Math.pow(Math.abs(Math.cos(i*2.5)),.8)*(Math.abs(i)<2.4?1:.35)-.4*Math.exp(-(((Math.abs(i)-Math.PI)/.26)**2)),A_=(i,t,e,n)=>np(i,t,e,n,{hole:!0,H:[.13,.55,1.25,1.72,1.75],stems:[1,2,4,5,5],spread:.22,sway:.05,rad:.0036,gap:.066,size:[.045,.068,.094,.1,.1],stem:"#86ad5e",leaf:["#4f963f","#8cc65c"],from:2,bloom:.3,fruit:[0,0,0,.13,.17],put:(s,r,a,o,h,c,l)=>Ds(s,a.clone().add(F(Math.cos(o)*h*.75,h*.15,Math.sin(o)*h*.75)),o,.55+(r()-.4)*.6,h,T_,l?l>1?6:10:20,c,Pe(c,.78).lerp(Tt("#bcd98c"),.25),.25,1),flower:(s,r,a,o)=>ci(s,r,a,.021,Tt("#f3cf35"),Tt("#e8a41f"),o?3:5),hang:(s,r,a,o,h,c)=>{let l=.2*c,u=a.clone().add(F(0,-.05*c,0));s.tube([a,u],()=>.0016,()=>Tt("#8fb35f"),3),Xn(s,Array.from({length:h?5:15},(f,d)=>{let m=d/(h?4:14);return[.026*Math.pow(c,.5)*Math.pow(Math.sin(Math.PI*he(.05+.92*(1-m),0,1)),.62)*(h?1:1+.13*(d%2)),-l*(1-m)]}),h?6:12,(f,d)=>et("#5f9c3c","#7db652",.35+.5*Math.abs(Math.sin(d*4+f*22))),u)}});function ru(i,t,e,n,s){let r=s.L[e],a=s.arms[e],o=l=>s.bed(Math.min(s.half,Math.abs(l)))-s.bed(0),h=e===4&&s.dry||0;n<2&&qn(i,.05);let c=(l,u,f,d)=>{let m=wn(t,s.leaf).lerp(Tt("#b5a552"),h*t()*.8),x=l.clone().add(F(Math.cos(u)*f*.35,f,Math.sin(u)*f*.35));n<2&&i.tube(n?[l,x]:[l,l.clone().lerp(x,.55).add(F(-Math.cos(u)*f*.06,f*.08,-Math.sin(u)*f*.06)),x],()=>s.rad*.62,()=>Tt(s.stem),n?3:4),Ds(i,x,u,.28+(t()-.4)*.45,d*(n?n>1?1.35:1.15:1),s.rim,n?n>1?6:s.fine?10:8:Ii?Math.min(14,s.fine||12):s.fine||16,m,Pe(m,.8).lerp(Tt(s.vein),.3),.22,n?1:2)};for(let l=0,u=s.young[e];l<u;l++)c(F((t()-.5)*.03,0,(t()-.5)*.03),l*2.4+t()*.6,s.stalk[e]*(.7+t()*.4),s.size[e]*(.8+t()*.25));for(let l=0;l<a;l++){let u=(l%2?-1:1)*Math.PI/2+((l>>1)-(a>2?.5:0))*1*(l%2?1:-1)+(t()-.5)*.6,f=F(0,.01,0),d=[f.clone()],m=Math.max(4,Math.round(r/.09)),x=r/m*(.85+t()*.2);for(let g=0;g<m;g++)u+=(t()-.5)*.35,Math.abs(f.z)>s.half*.86&&Math.sign(Math.sin(u))===Math.sign(f.z)&&(u+=(Math.cos(u)>0?-1:1)*Math.sign(f.z)*.7),f.x+=Math.cos(u)*x,f.z+=Math.sin(u)*x,d.push(F(f.x,o(f.z)+.012+.008*Math.sin(g*1.3+l),f.z));n<2&&i.tube(n||Ii?ll(d):d,g=>s.rad*(1.15-.6*g),()=>Tt(s.stem),n||Ii?3:5);let p=Math.max(2,Math.round(r/s.gap*(n?n>1?.5:.6:1)));for(let g=0;g<p;g++){let _=(g+.6)/p,y=Ci(d,_),M=.62+.5*Et(0,.35,1-_),S=t()*yt;c(y,S,s.stalk[e]*M*(.75+t()*.5),s.size[e]*M*(.85+t()*.25)),n<2&&s.flower&&e>1&&e<4&&t()<s.bloom*(e===2?1:.4)&&ci(i,t,y.clone().add(F((t()-.5)*.06,s.stalk[e]*.55,(t()-.5)*.06)),s.flower[1]*(n?1.3:1),Tt(s.flower[0]),Tt(s.flower[2]),n?3:5)}s.fruit&&e>2&&l<s.fruit&&n<2?s.hang(i,t,Ci(d,.45+.12*l).add(F(.06,0,.02)),n,e===3?.55:1):s.fruit&&e===4&&l<s.fruit&&s.hang(i,t,Ci(d,.45+.12*l),2,1)}}var au=(i,t,e)=>ze(t,e,i),R_=i=>.86+.1*Math.cos(i*5)*(Math.abs(i)<2.3?1:.3)-.62*Math.exp(-(((Math.abs(i)-Math.PI)/.26)**2)),C_=i=>{let t=Math.abs(i);return(.34+.66*Math.pow(Math.abs(Math.cos(t*1.5+0)),1.3)*(t<2.6?1:.5))*(1+.13*Math.cos(t*11))-.18*Math.exp(-(((t-Math.PI)/.3)**2))},I_=i=>{let t=Math.abs(i);return .66+.34*Math.exp(-((t/.42)**2))+.12*Math.exp(-(((t-2.3)/.5)**2))-.55*Math.exp(-(((t-Math.PI)/.24)**2))},P_=(i,t,e,n)=>ru(i,t,e,n,{bed:au(.12,.38,.55),half:1.15,L:[0,.45,1.5,2.1,2.1],arms:[0,2,3,3,3],young:[3,5,5,4,3],stalk:[.06,.12,.2,.24,.22],size:[.045,.085,.125,.14,.135],gap:.105,rad:.0048,stem:"#9bb86c",leaf:["#477f3b","#7aa957"],vein:"#cfdcae",rim:R_,bloom:.3,flower:["#f2b62c",.055,"#dd8a1c"],fruit:3,dry:.35,hang(s,r,a,o,h){let c=.095*h,l=.72,u=o?8:20,f=h<1?["#86b063","#5f9350"]:["#35643b","#55835a"];Xn(s,Array.from({length:o?5:9},(d,m)=>{let x=m/(o?4:8);return[c*Math.pow(Math.sin(Math.PI*he(.03+.94*x,0,1)),.72),c*l*(1-Math.cos(Math.PI*x))]}),u,(d,m)=>et(f[0],f[1],.25+.7*Math.abs(Math.sin(m*5))).lerp(Tt("#c9cfa0"),.1*Math.abs(Math.sin(m*13+d*9))),a.clone().add(F(0,-.012,0))),s.tube([a.clone().add(F(0,c*l*1.9,0)),a.clone().add(F(.012*h,c*l*1.9+.03*h,.004))],d=>.01*h*(1.2-.5*d),()=>Tt("#b6a87a"),5)}}),L_=(i,t,e,n)=>ru(i,t,e,n,{bed:au(.1,.38,.55),half:1.15,L:[0,.45,1.5,2.1,2.1],arms:[0,2,4,4,4],young:[3,5,4,3,3],stalk:[.04,.07,.11,.12,.11],size:[.045,.08,.115,.12,.115],gap:.088,rad:.0034,stem:"#a3bd80",leaf:["#54875a","#87b083"],vein:"#cfe0be",rim:C_,fine:20,bloom:.24,flower:["#f1d04c",.018,"#dba22a"],fruit:2,dry:.3,hang(s,r,a,o,h){let c=.108*h,l=o?10:40;Xn(s,Array.from({length:o?6:13},(u,f)=>{let d=f/(o?5:12);return[c*Math.sin(Math.PI*he(.02+.96*d,0,1)),c*(1-Math.cos(Math.PI*d))]}),l,(u,f)=>{let d=Math.sin(f*6+.55*Math.sin(u*26+f*2));return et("#6fa552","#1f3a26",Et(.35,.75,d))},a.clone().add(F(0,-.01,0)))}}),D_=(i,t,e,n)=>ru(i,t,e,n,{bed:au(.22,.13,.42),half:.46,L:[0,.4,.85,1.15,1.15],arms:[0,2,4,5,5],young:[4,4,4,4,4],stalk:[.05,.09,.14,.17,.16],size:[.04,.055,.068,.074,.072],gap:.075,rad:.003,stem:"#9a8a6c",leaf:["#4a8a42","#86b660"],vein:"#b99a9a",rim:I_,dry:.22});function ip(i,t,e,n,s){let r=n>1?Math.ceil(s.n[e]*.7):s.n[e],a=e===4&&s.dry||0;s.hole&&n<2&&qn(i,.06);for(let o=0;o<r;o++){let h=o/Math.max(1,r-1),c=o*2.4+(t()-.5)*.5,l=s.tilt[0]+(s.tilt[1]-s.tilt[0])*h,u=s.H[e]*(.78+.26*Math.sin(.6+h*1.7))*(.92+t()*.14),f=Ne(F(Math.cos(c)*s.foot,s.y?.02*e:-.01,Math.sin(c)*s.foot),c,l*.5,l*1.3,u,n?2:5,1.2),d=wn(t,s.leaf).lerp(Tt("#c0a955"),a*(.2+t()*.9)),m=s.rad*(.4+.15*e);i.tube(f,p=>m*(1.3-.7*p),p=>et(s.stem[0],s.stem[1],Et(.05,.6,p)).multiplyScalar(dt(.68,1,p)),n?3:5);let x=d.clone();Ds(i,f.at(-1),c+(t()-.5)*.4,s.pitch+(t()-.4)*.4+a*.3,s.size[e]*(.82+t()*.22)*(.8+.28*Math.sin(.6+2.1*h)),s.rim,n?n>1?7:11:s.fine,x,Pe(d,.86).lerp(Tt(s.vein),s.pale),s.sag,n?1:3)}s.more?.(i,t,e,n)}var N_=i=>{let t=Math.abs(i);return(.62+.36*Math.pow(Math.abs(Math.cos(t*2.45)),.75)*(t<2.5?1:.4))*(1+.06*Math.cos(t*17))-.42*Math.exp(-(((t-Math.PI)/.28)**2))},U_=i=>{let t=Math.abs(i);return(.7+.3*Math.exp(-((t/.5)**2))+.1*Math.exp(-(((t-2.3)/.5)**2)))*(1+.03*Math.cos(t*21))-.5*Math.exp(-(((t-Math.PI)/.24)**2))},O_=(i,t,e,n)=>ip(i,t,e,n,{hole:!0,H:[.09,.21,.4,.54,.56],n:[3,7,11,13,12],size:[.05,.12,.18,.2,.2],tilt:[.98,.14],foot:.018,rad:.011,pitch:.3,sag:.24,rim:N_,fine:34,leaf:["#4b8544","#7bab5e"],vein:"#d3dfc6",pale:.34,stem:["#c7d6a0","#8fb566"],more(s,r,a,o){if(!(a<2||o>1)){for(let h=0;h<(a===2?4:3);h++){let c=h*2.1+r(),l=F(Math.cos(c)*.07,.06+.04*r(),Math.sin(c)*.07);s.tube([F(Math.cos(c)*.03,.02,Math.sin(c)*.03),l],()=>.004,()=>Tt("#9fbc72"),4),ci(s,r,l,.05,Tt("#f2ae24"),Tt("#e08a1a"),o?4:5)}for(let h=0;h<It([0,0,0,3,4],a);h++){let c=.9+h*1.7+r()*.4,l=a===3?.55:1.1-.12*h,u=Ne(F(Math.cos(c)*.04,.05,Math.sin(c)*.04),c,1.05,1.65,.22*l,o?3:7);s.tube(u,f=>.021*Math.sqrt(l)*(f<.12?.55+3.2*f:f>.93?.86:1),f=>et("#7aa352","#2f5f33",Et(.02,.16,f)).lerp(Tt("#7fa86a"),.22*Math.abs(Math.sin(f*37))),o?5:9),qi(s,.017*Math.sqrt(l),.5,u.at(-1),()=>Tt("#5c7f3f"),1)}}}}),F_=(i,t,e,n)=>ip(i,t,e,n,{H:[.03,.11,.24,.46,.4],n:[2,3,4,6,5],size:[.018,.07,.125,.2,.17],tilt:[.62,.1],foot:.006,rad:.0062,pitch:.55,sag:.3,rim:U_,fine:30,leaf:["#4c7f45","#86ac66"],vein:"#cdddb4",pale:.3,stem:["#a98a86","#9fb878"],dry:.7});function B_(i,t,e,n){let s=It([1,2,6,10,9],e),r=It([.05,.2,.42,.62,.6],e),a=e===4?.35:0;for(let o=0;o<s;o++){let h=o*2.4+t(),c=.018*Math.sqrt(o),l=Ne(F(Math.cos(h)*c*1.5+(t()-.5)*.03,-.01,Math.sin(h)*c),h,.06,.12+t()*.22,r*(o?.72+t()*.3:1),4),u=t()*yt,f=et("#8fb565","#a9c47a",t());n<2&&i.tube(n?ll(l):l,m=>(.0024+8e-4*e)*(1.15-.6*m),m=>m<.12?et("#d9a9a0","#a9c47a",m*8):f,n?3:4);let d=Math.max(1,Math.round(It([1,5,9,12,12],e)*(n?n>1?.45:.55:1)));for(let m=0;m<d;m++){let x=.22+.78*(m+.7)/d,p=Ci(l,Math.min(1,x)),g=u+(m%2?Math.PI:0)+(t()-.5)*.35,_=It([.03,.12,.17,.2,.2],e)*(.75+.35*Math.sin(Math.PI*x*.8))*(.88+t()*.2),y=et("#4f9a3e","#8cc45c",.2+.5*t()+.2*x).lerp(Tt("#c9b75c"),a*t()*1.4);if(n>1){rn(i,p,dn(g,1.05),F(-Math.sin(g),0,Math.cos(g)),_*1.2,_*.13,Pe(y,.7),y,.25);continue}In(i,Ne(p,g,.7-.3*x,1.45,_,n?2:Ii?3:5,1.2),g,M=>_*(n?[.05,.115,.01][Math.round(M*2)]:.108*Math.pow(Math.sin(Math.PI*he(.1+.86*M,0,1)),.8)),Pe(y,.7),y,{rib:n?null:Tt("#c2dc95"),cup:.18,cols:n?1:2})}}}function z_(i,t,e,n){let s=It([.05,.22,.72,1.52,1.55],e),r=It([2,5,8,11,11],e),a=It([.06,.26,.56,.78,.78],e),o=e===4?.18:0,h=Math.PI/2+(t()-.5)*1.3;n<2&&qn(i,.05);let c=Ne(F(0,-.01,0),t()*yt,.01,.05,s,6);i.tube(c,f=>(.0028+.0034*e)*(1.15-.62*f),f=>et("#a3bd6c","#83ab56",f),n?n>1?3:4:7);for(let f=0;f<r;f++){let d=e?.06+.9*(f+.5)/r:.3+.4*f,m=h+(f%2?Math.PI:0)+(t()-.5)*.55,x=a*(.55+.55*Math.sin(Math.PI*(.18+.6*d)))*(.9+t()*.16),p=et("#4f8f3a","#86b650",t()*.6+.3*d).lerp(Tt("#c0b164"),o*(1-d)*(1+t())),g=(.012+.0075*e)*(.7+.4*Math.sin(Math.PI*(.2+.6*d)))*(e?1:.45);In(i,Ne(Ci(c,Math.min(1,d)),m,.22+.15*t(),1.75+.65*(1-d)+t()*.3,x,n?n>1?3:4:9,1.15),m,_=>g*(n>1?1.5:1.1)*Math.pow(Math.sin(Math.PI*he(.2+.78*_,0,1)),.7),Pe(p,.68),p,{rib:n?null:Tt("#d2dfa0"),cup:.32,cols:n?1:2,wave:n?0:.22,seed:t()*9})}if(e<3)return;let l=c.at(-1),u=o?["#b9985a","#cdb27a"]:["#c6b765","#dccf8e"];for(let f=0,d=n?n>1?3:5:9;f<d;f++){let m=f*2.4,x=(f?.17:.26)*(.85+t()*.3),p=Ne(l.clone().add(F(0,f?.05+.012*f:0,0)),m,f?.35:.02,f?.95:.06,x,3);n?kn(i,m,x*.8+(f?.05:0),x*(f?.55:.05),.006,l.x,l.z,.1,Tt(u[0]),Tt(u[1]),1):i.tube(p,g=>.0042*(1-.55*g),g=>et(u[0],u[1],g),4)}if(n)for(let f=0;f<(n>1?3:5);f++)rn(i,l,dn(f*2.4,f?.5:.05),F(-Math.sin(f*2.4),0,Math.cos(f*2.4)),f?.19:.27,.007,Tt(u[0]),Tt(u[1]),.1);for(let f=0;f<(e===4?2:1);f++){let d=h+(f?Math.PI:0)+1.1,m=Ci(c,.44-.1*f),x=(e===3?.62:1)*(f?.72:1),p=[F(Math.sin(d),0,-Math.cos(d)),.42],g=m.clone().add(F(Math.cos(d)*.012,0,Math.sin(d)*.012)),_=n?4:8;Xn(i,Array.from({length:_+1},(S,v)=>{let b=v/_;return[.031*x**.6*Math.pow(Math.sin(Math.PI*he(.16+.8*b,0,1)),.62),.215*x*b]}),n?5:10,(S,v)=>et("#a9c86a","#d8e4a4",.5+.4*Math.sin(v*6)).lerp(Tt("#c9c98a"),o*1.5*S),g,p);let y=g.clone().add(F(0,.21*x,0).applyAxisAngle(p[0],p[1])),M=e===4?["#8a5a34","#5f3a22"]:["#e2d79a","#c98f7a"];for(let S=0;S<(n?3:11);S++){let v=S*2.4;n?rn(i,y,dn(v,.9),F(-Math.sin(v),0,Math.cos(v)),.05,.012,Tt(M[0]),Tt(M[1]),.6):i.tube(Ne(y,v,.25,2.5,.075*(.7+t()*.5),4),()=>.0011,b=>et(M[0],M[1],b),3)}}}function k_(i,t,e,n){let s=It([.03,.11,.2,.31,.34],e),r=It([2,4,6,9,10],e),a=It([0,0,.007,.02,.031],e),o=a*.95;if(!e){for(let h of[.3,.3+Math.PI])rn(i,F(0,.01,0),dn(h,1.15),F(-Math.sin(h),0,Math.cos(h)),s,s*.42,Tt("#6aa53e"),Tt("#97c662"),.15,sn,!0);return}a>.01&&qi(i,a,.86,F(0,a*.42,0),h=>et("#f4f3ea","#e9efd6",Et(.75,1,h)),n),yr(i,t,n,{n:r,L:s,W:.17,tilt:It([0,[.95,.3],[.85,.2],[.8,.12],[.85,.12]],e),prof:h=>h<.34?.11+.1*Math.abs(Math.sin(h*26))*(h>.18):.2+.8*Et(.34,.66,h)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(h-.7)/.3001),2.3))),colors:["#4c8f3d","#86ba55"],rib:"#d8e5b0",cup:.22,wave:.22,bend:1.35,y:o,foot:.003,inner:.72})}var V_=(i,t,e,n)=>{let s=It([.028,.055,.11,.2,.265],e),r=It([2,3,5,8,9],e);if(!e){for(let a of[.2,.2+Math.PI])rn(i,F(0,.012,0),dn(a,1.1),F(-Math.sin(a),0,Math.cos(a)),s,s*.44,Tt("#71ab45"),Tt("#9ccb68"),.15,sn,!0);return}yr(i,t,n,{n:r,L:s,W:.24,tilt:It([0,[1,.4],[.85,.25],[.62,.1],[.58,.06]],e),prof:a=>a<.4?.13+.03*a:.15+.85*Et(.38,.66,a)*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(a-.7)/.3001),2.3))),colors:["#2f7440","#5f9f55"],rib:"#cfe2ae",cup:.26,wave:.1,bend:1.5,y:.004,foot:.004+.001*e,inner:.72})};function G_(i,t,e,n){let s=It([.02,.055,.105,.16,.175],e),r=It([2,4,7,11,14],e),a=It([0,0,.01,.05,.085],e);if(!e){for(let h of[.2,.2+Math.PI])rn(i,F(0,.008,0),dn(h,1.1),F(-Math.sin(h),0,Math.cos(h)),s,s*.34,Tt("#7ab04c"),Tt("#a2cb6c"),.1,sn,!0);return}a&&n<2&&i.tube([F(0,-.01,0),F(0,a,0)],()=>.0036,()=>Tt("#9bbf72"),4);let o=n?Math.ceil(r*(n>1?.55:.75)):r;for(let h=0;h<o;h++){let c=h/Math.max(1,o-1),l=h*2.4+(t()-.5)*.5,u=.95-.68*c,f=s*(1-.22*c)*(.9+t()*.16),d=et("#4a8f47","#83bb62",t()*.7+.3*c),m=Ne(F(0,a*c,0),l,u*.6,u*1.4,f,n?2:4,1.2);n?In(i,m,l,x=>f*(n>1?.24:.2)*[.2,1,.5][Math.round(x*2)],Pe(d,.58),d,{cup:.12}):(In(i,m,l,x=>f*(.03+.035*Math.sin(Math.PI*x)),Pe(d,.7),d,{cup:.1}),vr(i,t,m,{pairs:5,size:.27,slim:.3,start:.16,tip:1.25,thick:.0014,c:d,stalk:Tt("#a7c980"),droop:.06,ends:.5,tube:!1}))}}function sp(i,t,e,n,s){let r=n>1?Math.ceil(s.n[e]*.6):n?Math.ceil(s.n[e]*.8):s.n[e],a=s.L[e],o=s.neck[e],h=t()*yt,c=e===4&&s.dry||0;s.hole&&n<2&&qn(i,.032),o&&n<2&&i.tube([F(0,-.02,0),F(0,o,0)],l=>s.R[e]*(1.1-.25*l),l=>et("#e9e6cf","#a9c48c",Et(.1,.8,l)),n?4:6);for(let l=0;l<r;l++){let u=l/Math.max(1,r-1),f=s.fan?h+(l%2?0:Math.PI)+(t()-.5)*.5:l*2.4+(t()-.5),d=s.fan?0:s.clump[e]*Math.sqrt(t()),m=a*(.78+.28*Math.sin(u*2.6))*(.88+t()*.2),x=s.fan?.75-.55*u:.12+.55*t(),p=wn(t,s.leaf).lerp(Tt("#c9b866"),c*(u<.4?.9:.35)*(.4+t()*.8)),g=s.W[e],_=F(Math.cos(f)*d,o*(.45+.55*u),Math.sin(f)*d);if(n>1){kn(i,f,_.y+m*Math.cos(x)*.86,m*Math.sin(x)*1.2,g*1.7,_.x,_.z,.12,Pe(p,.62),p,1);continue}In(i,Ne(_,f,x*.4,x*1.5+(t()<.3?.7:.2),m,n?3:6,1.6),f,y=>g*(1-.15*y)*Math.pow(Math.max(0,1-Math.pow(y,3)),.8)+4e-4,Pe(p,.62),p,{rib:n?null:Pe(p,.86),cup:s.cup,cols:n?1:2})}if(s.stalk&&e===3&&n<2){let l=Ne(F(0,o,0),t()*yt,.02,.1,a*.95,5);i.tube(l,()=>.0032,()=>Tt("#8fb96a"),4),Xn(i,[[.002,0],[.0075,.012],[.005,.03],[8e-4,.075]],6,u=>et("#a9c98a","#d5dcae",u),l.at(-1))}}var H_=(i,t,e,n)=>sp(i,t,e,n,{fan:!0,hole:!0,stalk:!0,n:[1,3,5,9,8],L:[.03,.15,.24,.5,.5],neck:[0,.03,.06,.13,.12],R:[.003,.004,.006,.0095,.0095],W:[.003,.006,.009,.0135,.0135],leaf:["#5f9468","#93b886"],cup:.35,dry:.75}),W_=(i,t,e,n)=>sp(i,t,e,n,{clump:[.006,.014,.028,.02,.045],n:[4,12,26,14,38],L:[.1,.2,.3,.13,.31],neck:[0,0,0,0,0],R:[0,0,0,0,0],W:[.0014,.0026,.0034,.0028,.0042],leaf:["#3f8038","#6fae4c"],cup:.12}),X_=i=>{let t=Math.abs(i);return .3+.7*Math.pow(Math.abs(Math.cos(t*2.5)),1.4)*(t<2.35?1:.45)-.24*Math.exp(-(((t-Math.PI)/.25)**2))};function q_(i,t,e,n){let s=It([.045,.13,.42,.85,1.35],e),r=It([.018,.055,.115,.15,.15],e),a=It([0,0,0,.1,.36],e),o=It([2,4,7,11,16],e);n<2&&qn(i,.05);let h=cl(i,t,s,.0026+.0017*e,n?4:9,n,"#8f9a62","#8db565",.006),c=n?Math.max(3,Math.round(o*(n>1?.6:.8))):o;for(let l=0;l<c;l++){let u=(l+.8)/c;if(u<a)continue;let f=h(Math.min(1,u)),d=l*2.4+(t()-.5)*.5,m=.55+.5*Math.sin(Math.PI*Math.min(1,.22+.75*(1-u))),x=r*m*(.88+t()*.2),p=x*1.25,g=f.clone().addScaledVector(dn(d,.95),p),_=et("#4a8a42","#83b75a",t()*.7+.3*u);if(n<2&&i.tube([f,f.clone().lerp(g,.5).add(F(0,p*.05,0)),g],()=>.0021,()=>Tt("#9bb870"),3),Ds(i,g,d,.42+(t()-.4)*.4,x*(n>1?1.25:1),e?X_:()=>.8,n?n>1?6:10:25,_,Pe(_,.8).lerp(Tt("#c5dba0"),.25),.22,n?1:2),n>1)continue;let y=f.clone().add(F(Math.cos(d+.7)*.02,.015,Math.sin(d+.7)*.02));e>2&&u>.62&&t()<.42?ci(i,t,y.clone().add(F(Math.cos(d+.7)*.02,.02,Math.sin(d+.7)*.02)),.04,Tt("#f3e79c"),Tt("#6a2436"),n?4:5):e===4&&u>.42&&u<.94&&t()<.75&&Xn(i,[[.004,0],[.0095,.008],[.0088,.035],[.006,.068],[6e-4,.092]].map(([M,S])=>[M,S*(.8+t()*.05)*1.05]),5,(M,S)=>et("#6fa84a","#93c564",.4+.4*Math.cos(S*5)),y,[F(Math.sin(d+.7),0,-Math.cos(d+.7)),.38])}}function Y_(i,t,e,n){let s=It([4,5,9,12,12],e),r=It([.08,.05,.12,.17,.18],e),a=It([.038,.034,.052,.062,.064],e),o=e===1;e!==0&&!o&&n<2&&qn(i,.05);for(let h=0,c=n>1?Math.ceil(s*.65):s;h<c;h++){let l=h/Math.max(1,c-1),u=h*2.4+(t()-.5)*.5,f=(o?1.35:1.05)-(o?.45:.8)*l,d=r*(.8+.3*t()),m=Ne(F(Math.cos(u)*.008,.004,Math.sin(u)*.008),u,f*.7,f*1.25,d,3),x=et("#3f8038","#74ad4e",.15+.5*t()+.25*l).lerp(Tt("#a4553c"),o?.25+t()*.4:0);n<2&&i.tube(m,()=>.0016,()=>Tt("#a5b978"),3),ep(i,t,m.at(-1),u,o?1.35:1.15,a*(.85+t()*.25),n,{W:.4,low:Pe(x,.66),high:x,rib:Tt("#a9cb84"),wave:.16,cup:.18,prof:Mr(.18,.55,.45)})}if(!(e<3))for(let h=0,c=n?n>1?2:4:e===3?6:8;h<c;h++){let l=h*yt/c+t()*.7,u=.075+t()*.06;if(!(e===4&&h%4!==3)){if(n<2){let x=F(Math.cos(l)*u*.8,.1+t()*.05,Math.sin(l)*u*.8);i.tube(Ne(F(0,.01,0),l,.3,1,x.length(),3),()=>.0013,()=>Tt("#a5b978"),3),ci(i,t,x,.017,Tt("#fbfaf4"),Tt("#eec23f"),5)}continue}let d=F(Math.cos(l)*(u+.05),.03,Math.sin(l)*(u+.05)),m=h%4===2?["#e4e6bd","#cfd8a0"]:["#d4322a","#b81f1c"];if(n<2&&i.tube([F(0,.02,0),F(Math.cos(l)*u*.7,.085,Math.sin(l)*u*.7),d.clone().add(F(0,.012,0))],()=>.0013,()=>Tt("#a5b978"),3),Xn(i,n?[[6e-4,-.038],[.017,-.008],[.01,.008]]:[[6e-4,-.04],[.0088,-.03],[.0156,-.015],[.0185,-.001],[.015,.009],[.005,.012]],n?5:9,(x,p)=>et(m[1],m[0],.5+.5*Math.sin(p*5+x*19)),d,[F(Math.sin(l),0,-Math.cos(l)),-1-t()*.4]),!n)for(let x=0;x<5;x++){let p=x/5*yt;rn(i,d.clone().add(F(-Math.cos(l)*.007,.008,-Math.sin(l)*.007)),dn(p,1.3),F(-Math.sin(p),0,Math.cos(p)),.013,.004,Tt("#5f9a42"),Tt("#7fb85a"),.2)}}}var tp=i=>(t,e)=>{for(let n of[0])Xi(t,F(0,-.05,n),F(0,i,n),.007)},Z_=(i,t)=>Xi(i,F(.03,-.05,0),F(.03,.34,0),.005),rp={corn:{shape:z_,clear:.6,pitch:1.3,rows:Be(-.23,.23),step:()=>.3,bed:()=>ze(.38,.5,.1),film:.45,lod:[3.2,9],mid:14,k:1,wall:2,cover:9},edamame:{shape:v_,pitch:.75,rows:Be(0),step:()=>.25,bed:()=>ze(.22,.34,.09),film:.29,lod:[1.7,5.5],k:2},soramame:{shape:w_,clear:.45,pitch:1.2,rows:Be(0),step:()=>.4,bed:()=>ze(.3,.44,.12),film:.37,lod:[2,6.5],k:1,wall:3,pole:(i,t)=>{if(t>1)for(let e of[-.27,.27])Xi(i,F(.2,-.12,e),F(.2,.9,e),.006)},span:4,bar:i=>i>1?[[-.27,.55],[.27,.55]]:[]},peanut:{shape:b_,pitch:1.1,rows:Be(-.23,.23),step:()=>.3,bed:()=>ze(.38,.5,.1),lod:[1.6,5],k:2,cover:3},ingen:{shape:S_,pitch:1,rows:Be(-.22,.22),step:()=>.3,bed:()=>ze(.34,.46,.1),film:.42,lod:[1.7,5.5],k:2},endo:{shape:E_,clear:.5,pitch:1.2,rows:Be(0),step:()=>.3,bed:()=>ze(.3,.45,.15),lod:[1.9,6],k:1,wall:2,pole:(i,t)=>{t>1&&tp(1.75)(i,t)},span:5,stay:!0,bar:i=>i>1?[[0,1.72]]:[],net:i=>i>1?1.7:0},kabocha:{shape:P_,clear:.5,pitch:2.5,rows:Be(0),step:()=>.9,bed:()=>ze(.38,.55,.12),film:.46,lod:[3.8,12],k:1,cover:3},suika:{shape:L_,clear:.4,pitch:2.5,rows:Be(0),step:()=>.85,bed:()=>ze(.38,.55,.1),film:.46,lod:[3,9],k:1,cover:3},zucchini:{shape:O_,clear:.5,pitch:1.2,rows:Be(0),step:()=>.8,bed:()=>ze(.34,.47,.12),film:.42,lod:[4,11],k:1,wall:3,pole:Z_,stay:!0},goya:{shape:A_,clear:.5,pitch:1.5,rows:Be(0),step:()=>1,bed:()=>ze(.36,.5,.13),film:.44,lod:[2.8,8.5],k:1,wall:1,pole:tp(1.85),span:2,stay:!0,bar:()=>[[0,1.8]],net:()=>1.78},kansho:{shape:D_,pitch:.95,rows:Be(0),step:()=>.33,bed:()=>ze(.13,.42,.22),film:.32,lod:[1.9,6],mid:10,k:2,cover:2},shoga:{shape:B_,pitch:1,rows:Be(-.2,.2),step:()=>.3,bed:i=>ze(.3,.46,It([.08,.08,.12,.14,.14],i)),lod:[1.9,6],mid:12,k:2,cover:3},gobo:{shape:F_,pitch:.65,rows:Be(0),step:()=>.1,bed:()=>ze(.12,.29,.1),lod:[2,6],mid:9,k:4,cover:3},kabu:{shape:k_,pitch:1.1,rows:Be(-.27,-.09,.09,.27),step:i=>It([.03,.05,.11,.11,.11],i),bed:()=>ze(.37,.49,.08),lod:[1.6,5],mid:8,k:i=>It([16,10,6,6,6],i),cover:3},ninniku:{shape:H_,pitch:1.1,rows:Be(-.3,-.15,0,.15,.3),step:()=>.15,bed:()=>ze(.4,.52,.1),film:.46,lod:[2.3,7],k:4},okra:{shape:q_,clear:.45,pitch:1.4,rows:Be(-.22,.22),step:()=>.3,bed:()=>ze(.36,.48,.1),film:.43,lod:[2.8,8],k:1,wall:3,stay:!0},ichigo:{shape:Y_,pitch:1.1,rows:Be(-.22,.22),step:()=>.3,bed:()=>ze(.34,.48,.2),film:.42,lod:[2,6],k:2,stay:!0},komatsuna:{shape:V_,pitch:1,rows:Be(-.225,-.075,.075,.225),step:i=>It([.02,.03,.05,.05,.05],i),bed:()=>ze(.31,.44,.09),lod:[1.5,4.5],mid:7.5,k:i=>It([20,14,10,10,10],i),cover:3},shungiku:{shape:G_,pitch:1.15,rows:Be(-.3,-.1,.1,.3),step:i=>It([.02,.04,.12,.12,.12],i),bed:()=>ze(.38,.52,.05),lod:[1.6,5],k:i=>It([20,12,6,6,6],i),cover:3},nira:{shape:W_,pitch:.65,rows:Be(0),step:()=>.22,bed:i=>ze(.1,.28,It([.02,.05,.09,.1,.1],i)),lod:[2.6,8],k:3,stay:!0}};var za={...Qd,...rp};var ou=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],J_=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],cu=(i,t)=>typeof i=="function"?i(t):i,hl=on(64,51),lu=on(32,37),hu=new WeakMap,op=new WeakMap;function ul(i,t){let e=t.filter(n=>n!==i&&(n.some(([s,r])=>$e(i,s,r))||i.some(([s,r])=>$e(n,s,r))));e.length&&op.set(i,e)}function uu(i,t,e=!1,n=hu.get(i)?.flip){let s=t.join(),r=hu.get(i);if(r?.key===s&&r.flip===n)return r;let a=hn(i),o=he(Math.min(a.L,a.W)*.09,.35,1),h=t.length,c=a.W-o*2,l=a.L-(e?1.1:o)*2,u=h===1||c/h>=2,f=h>1?.3:0,d=op.get(i)||[],m=(_,y)=>!d.some(M=>$e(M,_,y)||Sn(M,_,y)<.7),x=d.length&&u&&h>1?(()=>{let y=Array.from({length:Math.floor(c/.25)},(M,S)=>S).filter(M=>{let S=0;for(let v=-l/2;v<=l/2;v+=.5){let[b,w]=a.at(v,-c/2+(M+.5)*.25);$e(i,b,w)&&m(b,w)&&(S+=.5)}return S>l*.4});return t.map((M,S)=>{let v=y.slice(Math.round(S*y.length/h),Math.round((S+1)*y.length/h)),b=v.reduce((E,T)=>{let I=E.at(-1);return I&&T-I.at(-1)===1?I.push(T):E.push([T]),E},[]),w=b.sort((E,T)=>T.length-E.length)[0];return w?[-c/2+w[0]*.25,w.length*.25]:null})})():null,p=t.map((_,y)=>{let{pitch:M,film:S,rows:v}=za[_],b=x?.[y]?.[1]??(u?c/h:c),w=u?l:l/h,E=S||Math.max(...v)+.12,T=Math.max(1,Math.floor((b-(u?f:0))/M+.12)),I=-l/2+(u?0:(n?h-1-y:y)*w)+(u?0:f),L=I+w-(u?0:f*2),R=(x?.[y]?.[0]??-c/2+(u?y*b:0))+(b-T*M)/2,A=Array.from({length:T},(V,z)=>{let k=R+(z+.5)*M,N=[],U=D=>[-E,0,E].every(B=>{let[q,W]=a.at(D,k+B);return $e(i,q,W)&&Sn(i,q,W)>o*.85&&m(q,W)}),G=null;for(let D=I;D<=L+.24;D+=.25){let B=D<=L&&U(D);B&&G===null&&(G=D),!B&&G!==null&&(D-.25-G>1.2&&N.push([G,D-.25]),G=null)}return G!==null&&L-G>1.2&&N.push([G,L]),{q:k,spans:N}});return{crop:_,pitch:M,lines:A,band:{p0:I,p1:L,q0:R,q1:R+T*M}}}),g={key:s,box:a,edge:o,beds:p,side:u,flip:n};return hu.set(i,g),g}var $_=(i,[t,e])=>Et(t-.12,t+.42,i)*Et(e+.12,e-.42,i),K_=(i,t)=>(hl(i*1.7+20,t*1.7+20)-.5)*.026+(hl(i*.45,t*.45+9)-.5)*.02,Sr=(i,t,e,n,s)=>Math.max(0,i(n)*$_(t,s)+K_(t,e+n)*Et(0,.05,i(n)));function j_(i,t,{box:e,lines:n,pitch:s,bed:r,film:a,lift:o,long:h}){let c=Math.max(...[0,.1,.2,.3,.4,.5].map(m=>r(m*s))),l=[-.5,-.42,-.34,-.27,-.2,-.13,-.06,0,.06,.13,.2,.27,.34,.42,.5].map(m=>m*s),u=(m,x,p,g,_,y,M=()=>0)=>{let[S,v]=[g[0]-.15,g[1]+.15],b=Math.max(4,Math.ceil((v-S)/_)),w=[S,S+.2,S+.42,...Array.from({length:b-1},(I,L)=>dt(S+.42,v-.42,(L+1)/b)),v-.42,v-.2,v],E=m.p.length/3,T=x.length;for(let I of w)for(let L of x){let R=Sr(r,I,p,L,g),A=(Sr(r,I,p,L+.02,g)-Sr(r,I,p,L-.02,g))/.04,V=(Sr(r,I+.06,p,L,g)-Sr(r,I-.06,p,L,g))/.12,[z,k]=e.at(I,p+L),N=-V*e.u[0]-A*e.v[0],U=V*e.u[1]+A*e.v[1],G=Math.hypot(N,1,U);m.vertex(F(z,R+o+M(Math.abs(L)),-k),F(N/G,1/G,U/G),z*.42,-k*.42,y(R,I,p+L))}for(let I=0;I<w.length-1;I++)for(let L=0;L<T-1;L++){let R=E+I*T+L;m.i.push(R,R+T,R+1,R+1,R+T,R+T+1)}},f=(m,x,p)=>{let g=dt(.8,1.04,Et(0,c*.8,m))*(.92+hl(x*2.3,p*2.3+30)*.16);return new mt(g,g*.99,g*.97)},d=(m,x,p)=>{let g=.8+hl(x*5+7,p*9)*.4;return new mt(g,g,g)};for(let{q:m,spans:x}of n)for(let p of x){if(!a){u(i,h>3?l.filter((_,y)=>y%2===1||y===0||y===14||y===7):l,m,p,h,f);continue}let g=Math.min(h,.8);for(let _ of[-1,1])u(i,[s/2,dt(a,s/2,.6),dt(a,s/2,.25),a-.01,a-.05].map(y=>y*_).sort((y,M)=>y-M),m,p,g,f,y=>y<a-.03?-.03:.006);u(t,[-1,-.93,-.8,-.55,-.25,0,.25,.55,.8,.93,1].map(_=>_*a),m,p,g,d,_=>_>a*.97?-.02:.002)}}function Q_(i,t,e,n,s){let r=new xe,a=new xe,o=De(s);i(r,De(5),t,2);let h=[],c=[],l=new mt(0,0,0),u=new mt(0,0,0),f=0,d=0;for(let g=0;g<r.p.length;g+=3)h.push(r.p[g+1]),c.push(Math.hypot(r.p[g],r.p[g+2]));let m=(g,_)=>[...g].sort((y,M)=>y-M)[Math.floor((g.length-1)*_)],x=m(h,.93),p=m(c,.88);return h.forEach((g,_)=>{let y=new mt(r.c[_*3],r.c[_*3+1],r.c[_*3+2]);g>x*.45?(u.add(y),f++):(l.add(y),d++)}),u.multiplyScalar(1/Math.max(1,f)),l.multiplyScalar(.7/Math.max(1,d)),_r(a,o,{n,long:e,wide:p*1.25,tall:x,w:Math.max(.02,p*.42),lean:p*.35,low:d?l:u.clone().multiplyScalar(.6),high:[u.clone().multiplyScalar(.9),u.clone().multiplyScalar(1.12)]}),a.done()}function ap(i,t,e,n,s,r){let a=new xe,o=De(r);for(let h=0;h<n;h++){let c=a.p.length;i(a,o,t,e);for(let l=c;l<a.p.length;l+=3)a.p[l]+=(h-(n-1)/2)*s}return a.done()}function tM(i,t,{box:e,edge:n},s,{stage:r,state:a,kit:o,light:h,focus:c,lift:l,group:u,cold:f,seed:d}){let m=za[s.crop],x=r===5,p=x?0:r,{band:g,pitch:_,lines:y}=s,M=m.bed(p),S=cu(m.step,p),v=De(d),b=!x||!!a.ready,w=x?a.mulch&&(m.film||_*.36):m.film||a.mulch&&_*.36,E=x&&!a.ready&&!!a.tilled,T=o.earth("#"+(a.dry?et("#9a8d7e","#e4dac8",.9):a.wet?et("#9a8d7e","#62564b",.6):new mt("#9a8d7e")).getHexString()),I=U=>u.push(new os(i,t,e,{band:g,margin:n*.6,...U})),L=new mt,R=(U,G,D,B,q,W=0)=>{let H=.88+le(U,G,7)*.18+(lu(B*.21+50,q*.21+50)-.5)*.16;L.setRGB(H*(1+W*.1),H,H*(1-W*.06)),D.c=L},A=y.reduce((U,G)=>U+G.spans.reduce((D,[B,q])=>D+q-B,0),0),V=m.rows.length,z=(U,G,D)=>y[U]?.spans.find(([B,q])=>G>B+D&&G<q-D);if(b){let U=new xe,G=new xe;j_(U,G,{box:e,lines:y,pitch:_,bed:M,film:w,lift:l,long:Math.max(c?.9:3.2,A*30/9e4)});let D=new me(U.done(),new Ie({map:o.soil(0,T).map,color:T,vertexColors:!0,side:Re}));if(D.receiveShadow=!0,D.castShadow=!0,i.add(D),w){let B=new me(G.done(),new Fn({color:"#2b2d30",vertexColors:!0,specular:"#2c3033",shininess:11,side:Re}));B.receiveShadow=!0,i.add(B)}}else E&&gr(I,{map:o.soil(0,T).map,color:T,litter:o.grass,lift:l,seed:d,size:.55});let k=(U,G)=>{let D=Math.floor((G-g.q0)/_),B=y[D];return B&&b?Sr(M,U,B.q,G-B.q,B.spans.find(([q,W])=>U>q-.2&&U<W+.2)||[1e9,1e9])+l:l},N=(U,G)=>w&&b&&Math.abs(G-g.q0-(Math.floor((G-g.q0)/_)+.5)*_)<w+.03;if(c&&!E){let U=o.soil(0,T).map,G=new Ie({map:U,vertexColors:!0,side:Re}),D=(q,W)=>(H,Q,ot,Z,K)=>{let[st,nt]=e.to(Z,K);if(le(H,Q,4)>W||N(st,nt))return!1;ot.s=q*(.4+le(H,Q,5)*.9),ot.t=ot.s*(.55+le(H,Q,6)*.4);let ft=1+le(H,Q,7)*.2;L.set(T).multiplyScalar(ft),ot.c=L},B=[1,2,3].map(q=>Kh(q*7+1));I({dp:.13,dq:.13,jitter:1,seed:d+31,put:D(.013,.8),y:k,tiers:[{shapes:B,material:G,from:0,to:4.2}]}),I({dp:.36,dq:.36,jitter:1,seed:d+35,put:D(.024,.45),y:k,tiers:[{shapes:B,material:G,from:0,to:11}]}),b||I({dp:.55,dq:.55,jitter:1,seed:d+39,put:(q,W,H,Q,ot)=>{if(le(q,W,4)>.22)return!1;R(q,W,H,Q,ot),L.multiplyScalar(.62)},y:k,tiers:[{shapes:[1,2].map(q=>pr(q*5,!1)),material:o.grass,from:0,to:10}]})}if(!x){let U=a.reaped&&!m.stay&&p===4?.55:2,G=(pt,xt,ut,ht,_t)=>{a.sick&&le(pt,xt,9)<Et(.36,.54,lu(ht*.36+20,_t*.36+20))?(L.multiply(new mt(1.45,.78,.4)),ut.t*=.78):a.dry&&(L.multiply(new mt(1.18,1.02,.74)),ut.t*=.84)},D=(pt,xt=.02)=>(ut,ht,_t,zt,Gt)=>{let Lt=Math.floor(ht/V),Ct=g.p0+(ut+.5)*S*pt;if(!z(Lt,Ct,.32)||pt===1&&le(ut,ht,4)<xt||(Lt+(Ct-g.p0)/(g.p1-g.p0))/y.length>U)return!1;let Ht=pt===1?ut:ut*pt,Y=.9+le(Ht,ht,5)*.18;_t.s=pt>4?1:Y,_t.t=pt>4?.94+le(ut,ht,5)*.12:Y*(.95+le(Ht,ht,6)*.1),R(ut,ht,_t,zt,Gt,le(ut,ht,8)-.5),G(ut,ht,_t,zt,Gt)},B=m.face?(pt,xt)=>xt%V?Math.PI:0:m.along?(pt,xt)=>le(pt,xt,d+3)<.5?Math.PI:0:null,[q,W]=m.lod,H=cu(m.k,p),Q={dq:_,rows:m.rows,seed:d,y:k,soft:.36},ot=_>1?.03:.02,Z=(pt,xt)=>{iu(!0);try{return Array.from({length:xt},(ut,ht)=>ap(m.shape,p,pt,1,S,d*3+ht*17+pt*7))}finally{iu(!1)}};c&&I({...Q,dp:S,jitter:.22,wide:ot,put:D(1),tiers:[{shapes:Z(0,p?4:3),material:o.grass,from:m.clear||0,to:q,aim:B,plain:!0},{shapes:Z(1,3),material:o.grass,from:q,to:W,aim:B,plain:!0}]});let K=()=>0,st=c?m.far?25:m.mid||21:12,nt=(pt,xt)=>[1,2,3].map(ut=>{let ht=new xe;return m.far(ht,De(ut*31),p,S*pt*1.12,xt),ht.done()}),ft=m.far?nt(H,1):[1,2,3].map(pt=>ap(m.shape,p,2,H,S,pt*31));if(I({...Q,dp:S*H,jitter:H>1?.05:.22,wide:ot,put:D(H),cast:!0,tiers:[{shapes:ft,material:o.grass,from:c?W*.93:0,to:st,aim:H>1?K:B,plain:!0}]}),m.far)I({...Q,dp:S*H*3,jitter:.05,wide:ot,put:D(H*3),tiers:[{shapes:nt(H*3,1.7),material:o.grass,from:st,to:1/0,aim:K,plain:!0}]});else{let pt=Math.max(1,Math.round(1.3/S)),xt=Math.ceil(12*Math.max(1,cu(za[s.crop].wall!==void 0?1.6:1,p)));I({...Q,dp:S*pt,jitter:.05,wide:ot,put:D(pt),tiers:[{shapes:[1,2,3].map(ut=>Q_(m.shape,p,S*pt*1.1,xt,ut*41)),material:o.grass,from:st,to:1/0,aim:K,plain:!0}]})}if(m.pole){let pt=Ct=>{let Pt=new xe;if(m.pole(Pt,p),Ct)for(let Ht=0;Ht<Pt.p.length;Ht+=3)for(let Y of[0,2])Pt.p[Ht+Y]+=Pt.n[Ht+Y]*.004;return Pt.done()},xt=S*(m.span||1),ut=m.span?K:B,ht=(Ct,Pt,Ht)=>{let Y=g.p0+(Ct+.5)*xt;if(!z(Math.floor(Pt/V),Y,.32))return!1;Ht.c=Is};I({...Q,dp:xt,jitter:m.span?.02:.22,wide:ot,put:ht,cast:!0,tiers:[{shapes:[pt(!1)],material:o.plain,from:c?0:1/0,to:c?9:1/0,aim:ut},{shapes:[pt(!0)],material:o.plain,from:c?9:0,to:1/0,aim:ut}]});let _t=m.bar?.(p)||[],zt=new xe,Gt=[],Lt=M(0);for(let{q:Ct,spans:Pt}of y)for(let[Ht,Y]of Pt){let ge=(fe,At,se)=>{let[Nt,Jt]=e.at(fe,Ct+At);return F(Nt,se+Lt+l,-Jt)};for(let[fe,At]of _t)zt.tube(Array.from({length:Math.ceil((Y-Ht)/6)+1},(se,Nt)=>ge(dt(Ht+.4,Y-.4,Nt/Math.ceil((Y-Ht)/6)),fe,At)),()=>.0075,et("#4f8a64","#4f8a64",0),5);let ee=typeof m.net=="function"?m.net(p):1.9;if(m.net&&ee)for(let fe of typeof m.net=="function"?[0]:[-1,1]){let At=(Nt,Jt)=>ge(Nt,fe*(.43-Jt*.44),Jt*ee),se=(Nt,Jt)=>Gt.push(Nt.x,Nt.y,Nt.z,Jt.x,Jt.y,Jt.z);for(let Nt=1;Nt<=8;Nt++)se(At(Ht+.4,Nt/8.2),At(Y-.4,Nt/8.2));for(let Nt=Ht+.4;Nt<Y-.4;Nt+=.24)se(At(Nt,.03),At(Nt,1))}}if(_t.length){let Ct=new me(zt.done(),o.plain);Ct.castShadow=!0,i.add(Ct)}if(Gt.length){let Ct=new tn;Ct.setAttribute("position",new Ye(new Float32Array(Gt),3)),i.add(new mi(Ct,new ri({color:"#e8efe6",transparent:!0,opacity:.34})))}}}if(a.wet){let U=Pa(o,h,"#7d6a52",1),G=b?.028:.012,D=(B,q,W,H)=>{let ot=v()*9,Z=Array.from({length:26},(K,st)=>{let nt=st/26*yt,ft=1+.16*Math.sin(nt*2+ot)+.1*Math.sin(nt*3+ot*2)+.05*Math.sin(nt*7+ot);return e.at(B+Math.cos(nt)*ft*W,q+Math.sin(nt)*ft*H)});Z.every(([K,st])=>$e(t,K,st))&&i.add(La(Z,G+l+v()*6e-4,U))};if(b)for(let B=0;B<=y.length;B++){let q=y[Math.min(B,y.length-1)];for(let[W,H]of q.spans)for(let Q=W+v()*3;Q<H;Q+=2.5+v()*6){let ot=1+v()*2.2;Q+ot<H&&D(Q+ot*.5,g.q0+B*_,ot,_*.32)}}else for(let B=0;B<(g.p1-g.p0)*(g.q1-g.q0)*.05;B++){let q=.5+v()*v()*2.2;D(dt(g.p0,g.p1,v()),dt(g.q0,g.q1,v()),q*1.5,q*.8)}}if(a.weedy){let U=(q,W)=>Et(.28,.62,lu(q*.33+10,W*.33+10)),G=f?.2:[.24,.34,.44,.5,.5,.4][r],D=f?["#7f9450","#b9b272"]:["#5a8a3c","#a3c468"],B=(q,W)=>(H,Q,ot,Z,K)=>{let[st,nt]=e.to(Z,K),ft=U(Z,K);if(le(H,Q,4)>q*(.45+ft*.85)||N(st,nt))return!1;ot.s=W*(.6+le(H,Q,5)*.5),ot.t=ot.s*(.65+le(H,Q,6)*.6)*(.8+ft*.4),L.copy(et(D[0],D[1],le(H,Q,7))),ot.c=L};I({dp:.34,dq:.34,jitter:1,seed:d+61,put:B(.95,G),y:k,tiers:[{shapes:[o.weed],material:o.grass,from:.3,to:6},{shapes:[o.weedFar],material:o.grass,from:6,to:17}]}),I({dp:.75,dq:.75,jitter:1,seed:d+65,put:B(1.1,G*1.5),y:k,tiers:[{shapes:[o.weedFar],material:o.grass,from:17,to:45}]}),c&&I({dp:.15,dq:.15,jitter:1,seed:d+71,put:B(.8,.12),y:k,tiers:[{shapes:[o.tuft],material:o.grass,from:0,to:6}]})}}function ka(i,t,{parts:e,kit:n,light:s,month:r,focus:a,own:o,house:h=!1}){let c=uu(t,e.map(M=>M.crop),h),{box:l}=c,u=[],f=De(41+Math.round(l.L*10)),d=r<3||r===12,m=a?0:-.008,x=e[0].state||{},p=x.dry,g=x.wet,_="#"+(p?et("#9a8d7e","#e4dac8",.9):g?et("#9a8d7e","#62564b",.6):new mt("#998c7d")).getHexString();if(i.add(_n(t,m-.002,n.soil(h?0:.1,_),.42)),e.forEach((M,S)=>tM(i,t,c,c.beds[S],{stage:M.stage,state:{...M.state},kit:n,light:s,focus:a,lift:m,group:u,cold:d,seed:101+S*400})),h&&o)al(i,t,"house",{...o,floor:!1},n);else if(h)tl(i,t,"house",{...n,film:new si({color:"#f1f4f0",side:Re,transparent:!0,opacity:.52,depthWrite:!1})});else{let M=new Ve(i,n.tuft,n.grass,{to:8}),S=new Ve(i,n.tuft,n.grass,{from:8,to:a?55:1/0}),[v,b]=d?["#93905e","#bdae80"]:r>9?["#7f8a54","#b2ab72"]:["#648a4a","#9db873"],w=(d?.09:.14)*(x.weedy?2:1),E=(T,I)=>t.forEach(([L,R],A)=>{let[V,z]=t[(A+1)%t.length],k=Math.hypot(V-L,z-R)||1,N=zn(t)>0?1:-1;for(let U=0;U<k*T;U++){let G=f(),D=-.45+(f()+f())*.42,B=dt(L,V,G)-(z-R)/k*D*N,q=dt(R,z,G)+(V-L)/k*D*N;I(B,-q)}});a&&E(30,(T,I)=>M.add(we(T,m-.01,I,0,f()*yt,0,w*(.6+f()*.8),w*(.5+f()*.9)),et(v,b,f()))),E(a?9:4,(T,I)=>S.add(we(T,m-.01,I,0,f()*yt,0,w*2*(.7+f()*.6),w*(.7+f()*.7)),et(v,b,f()))),u.push(M,S)}u.forEach(M=>M.ready());let y=Math.max(...e.map((M,S)=>M.stage===5&&!M.state?.ready?0:za[M.crop].bed(M.stage===5?0:M.stage)(c.beds[S].pitch/2)));return{group:u,low:y}}function eM(i,t,e){let n=i.L/2-.6,s=Math.max(1,Math.round(n*2/5)),r=[...t].sort((d,m)=>d-m).reduce((d,m)=>d.length&&m-d.at(-1)<1.2?d:[...d,m],[]),a=(d,m)=>{d&&m&&(d.links.push(m),m.links.push(d))},o=r.map(d=>Array.from({length:s+1},(m,x)=>{let[p,g]=i.at(dt(-n,n,x/s),d);return{x:p,z:-g,y:0,within:x>0&&x<s,links:[],off:e(p,g)}}));o.forEach((d,m)=>d.forEach((x,p)=>{a(x,d[p+1]),(p===0||p===s)&&a(x,o[m+1]?.[p])}));let h=o.flatMap(d=>[d[0],d[s]]),c=Math.abs,[l,u]=i.at(0,0),f=d=>({spot:h.map(x=>[x,(x.x-l)*d[0]+(-x.z-u)*d[1],c((x.x-l)*d[1]-(-x.z-u)*d[0])]).filter(x=>x[1]<0).sort((x,p)=>x[2]-p[2])[0][0],yaw:Math.atan2(-d[0],d[1])+.05});return{box:i,spots:o.flat(),start:f}}function cp({crop:i,parts:t,months:e,field:{house:n=!1}={}}){let s=t||[{crop:i}],r=s.some(o=>za[o.crop].wall!==void 0),a=(o,h,c,l)=>t?{crop:o.crop,stage:l?o.now:o.steps[h],state:l?{...o.state,...c}:{}}:{crop:i,stage:h,state:c};return{months:e,airs:e.map(ou),air:ou,land:e.map(o=>J_[ou(o)]),grow:(o,h,{stage:c,state:l,now:u=!1,...f})=>ka(o,h,{...f,house:n,parts:s.map(d=>a(d,c,l,u))}),stands(o,h){let{box:c,beds:l,side:u}=uu(o,s.map(x=>x.crop),n),f=l.flatMap(x=>x.lines.map((p,g)=>g?p.q-x.pitch/2:null)).filter(x=>x!==null);l.slice(1).forEach((x,p)=>{x.band.q0>=l[p].band.q1-.01&&f.push((x.band.q0+l[p].band.q1)/2)});let d=n?eM(c,f.length?f:[l[0].band.q1+.05],h):nl(o,h,{lanes:f,across:!r,every:t?4:7});return{...d,start:x=>{let p=d.start(x);return u||uu(o,s.map(g=>g.crop),n,c.to(p.spot.x,-p.spot.z)[0]>0),p},pitch:()=>r?-.12:-.24}}}}var up=8,fu=34,fp=on(32,37),fl=i=>[0,0,1,1,2,3,3,3,4,4,4,0][i-1],nM=[["#d0bf98",.25],["#c6c096",.6],["#b4bd8c",.9],["#a9b886",.9],["#c4b283",.5]],iM=i=>i===5?0:i===6||i===7?1:i===8?2:i===9?3:5,sM=i=>hn(i).at(0,0);function hp(i){let t=i.filter(o=>o.walk!==!1).map(o=>({...o,line:o.line.map(h=>[...h])})),e=t.map(()=>[]),n=[],s=(o,[h,c])=>{let l={d:1/0};return o.slice(1).forEach(([u,f],d)=>{let[m,x]=o[d],p=u-m,g=f-x,_=he(((h-m)*p+(c-x)*g)/(p*p+g*g||1),0,1),y=Math.hypot(h-m-p*_,c-x-g*_);y<l.d&&(l={d:y,k:d,t:_,p:[m+p*_,x+g*_]})}),l};t.forEach((o,h)=>{for(let c of[0,o.line.length-1]){let[l,u]=t.map((f,d)=>[d,d===h?{d:1/0}:s(f.line,o.line[c])]).sort((f,d)=>f[1].d-d[1].d)[0]||[0,{d:1/0}];u.d<Math.max(4,(t[l]?.wide||0)/2+2)&&(o.line[c]=u.p,e[l].push(u.p),(c===0||c===o.line.length-1)&&e[h].push(u.p))}}),t.forEach((o,h)=>t.slice(h+1).forEach((c,l)=>{o.line.slice(1).forEach((u,f)=>c.line.slice(1).forEach((d,m)=>{let x=o.line[f],p=c.line[m],g=u[0]-x[0],_=u[1]-x[1],y=d[0]-p[0],M=d[1]-p[1],S=g*M-_*y;if(Math.abs(S)<1e-9)return;let v=((p[0]-x[0])*M-(p[1]-x[1])*y)/S,b=((p[0]-x[0])*_-(p[1]-x[1])*g)/S;if(v>=0&&v<=1&&b>=0&&b<=1){let w=[x[0]+g*v,x[1]+_*v];e[h].push(w),e[h+1+l].push(w)}}))}));let r=([o,h],c)=>{let l=n.find(u=>Math.hypot(u.x-o,u.z+h)<1.3);return l||n.push(l={x:o,z:-h,y:0,within:!1,links:[]}),c==="yard"&&(l.yard=!0),l},a=(o,h)=>{o!==h&&!o.links.includes(h)&&(o.links.push(h),h.links.push(o))};return t.forEach(({line:o,kind:h},c)=>{let l=[0];o.slice(1).forEach((x,p)=>l.push(l[p]+Math.hypot(x[0]-o[p][0],x[1]-o[p][1])));let u=l.at(-1),f=x=>{let p=Math.max(0,Math.min(o.length-2,l.findIndex(_=>_>=x-1e-9)-1)),g=he((x-l[p])/(l[p+1]-l[p]||1),0,1);return[dt(o[p][0],o[p+1][0],g),dt(o[p][1],o[p+1][1],g)]},d=[0,u,...e[c].map(x=>{let p=s(o,x);return l[p.k]+(l[p.k+1]-l[p.k])*p.t})].sort((x,p)=>x-p).filter((x,p,g)=>!p||x-g[p-1]>1.3);u-d.at(-1)>0&&d.length>1&&u-d.at(-1)<=1.3&&(d[d.length-1]=u);let m=r(f(d[0]),h);d.slice(1).forEach((x,p)=>{let g=d[p],_=Math.max(1,Math.round((x-g)/up));for(let y=1;y<=_;y++){let M=r(f(dt(g,x,y/_)),h);a(m,M),m=M}})}),n}function rM(i){let t=[];for(;;){let e=new Set([i[0]]),n=[i[0]];for(;n.length;)for(let u of n.pop().links)e.has(u)||(e.add(u),n.push(u));let s=i.filter(u=>!e.has(u));if(!s.length)return t;let r=null;for(let u of e)for(let f of s){let d=Math.hypot(u.x-f.x,u.z-f.z);(!r||d<r.d)&&(r={d,a:u,b:f})}let{a,b:o,d:h}=r,c=Math.max(1,Math.round(h/up)),l=a;for(let u=1;u<=c;u++){let f=u===c?o:{x:dt(a.x,o.x,u/c),z:dt(a.z,o.z,u/c),y:0,within:!1,links:[]};u<c&&i.push(f),l.links.push(f),f.links.push(l),l=f}t.push({kind:"path",wide:1.6,line:[[a.x,-a.z],[o.x,-o.z]]})}}var aM=i=>i.map(t=>{let e=mr(t,-1.7);return{kind:"path",wide:1.6,line:[...e,e[0]]}}),oM={path:[[-.62,"#a9ad80"],[-.46,"#b3ae87"],[-.36,"#cfc0a0"],[-.18,"#cdbd9c"],[-.08,"#b2ae84"],[.08,"#b2ae84"],[.18,"#cdbd9c"],[.36,"#cfc0a0"],[.46,"#b3ae87"],[.62,"#a9ad80"]],yard:[[-.62,"#b9b08e"],[-.44,"#c9bda2"],[-.2,"#cdc3ab"],[.2,"#cdc3ab"],[.44,"#c9bda2"],[.62,"#b9b08e"]],road:[[-.5,"#8e979e"],[-.2,"#949da3"],[.2,"#949da3"],[.5,"#8e979e"]],side:[[-.5,"#b3b8bb"],[.5,"#b3b8bb"]]},cM={path:-.024,yard:-.021,road:-.017,side:-.012};function lM(i){let t=i.length,e=n=>{let[s,r]=i[n],[a,o]=i[n+1],h=Math.hypot(a-s,o-r)||1;return[-(o-r)/h,(a-s)/h]};return i.map((n,s)=>{let r=e(Math.max(0,s-1)),a=e(Math.min(t-2,s)),o=Math.max(.5,1+r[0]*a[0]+r[1]*a[1]);return[(r[0]+a[0])/o,(r[1]+a[1])/o]})}var hM=i=>i.flatMap((t,e)=>{let n=i[e+1];if(!n)return[t];let s=Math.max(1,Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/3));return Array.from({length:s},(r,a)=>[dt(t[0],n[0],a/s),dt(t[1],n[1],a/s)])});function uM(i,t,e,n){let s=new xe,r=new xe,a=new xe,o=F(0,1,0),h=new mt("#eceeea"),c=(f,d,m,x,p,g)=>{let _=f.p.length/3,y=x.length;d.forEach(([M,S],v)=>x.forEach(([b,w])=>{let E=M+m[v][0]*b,T=S+m[v][1]*b,I=.94+(fp(E*.7+30,T*.7+30)-.5)*.2;f.vertex(F(E,p,-T),o,E*g,-T*g,w.clone().multiplyScalar(I))}));for(let M=0;M<d.length-1;M++)for(let S=0;S<y-1;S++){let v=_+M*y+S;f.i.push(v,v+y,v+1,v+1,v+y,v+y+1)}};t.forEach(({kind:f,wide:d,line:m},x)=>{if(f==="foot")return;if(f==="cross"){let[[S,v],[b,w]]=[m[0],m.at(-1)],E=Math.hypot(b-S,w-v),T=[(b-S)/E,(w-v)/E];for(let I=.6;I<E-.6;I+=.9)c(a,[[S+T[0]*I,v+T[1]*I],[S+T[0]*(I+.45),v+T[1]*(I+.45)]],[[-T[1],T[0]],[-T[1],T[0]]],[[-d/2,h],[d/2,h]],-.006,1);return}let p=hM(m),g=lM(p),_=cM[f]+x*2e-5,y=S=>/^#[ab][39a]/.test("#"+S.getHexString()),M=S=>{let v=f==="path"?S.clone().lerp(n,y(S)?.45:.06):S;return f==="path"||f==="yard"?new mt(e.earth("#"+v.getHexString(),f==="path"&&y(S)?.8:.28)):v};if(c(f==="road"||f==="side"?r:s,p,g,oM[f].map(([S,v])=>[S*d,M(new mt(v))]),_,.42),f==="road"){for(let S of d>5?[-1,1]:[])c(a,p,g,[[S*(d/2-.55)-.07,h],[S*(d/2-.55)+.07,h]].sort((v,b)=>v[0]-b[0]),-.0075,1);if(d>8)for(let S=0;S+1<p.length;S+=2)c(a,p.slice(S,S+2),g.slice(S,S+2),[[-.07,h],[.07,h]],-.0075,1)}});let l=e.soil(0,"#fff").map,u=(f,d,m)=>{if(!f.i.length)return;let x=new me(f.done(),new Ie({vertexColors:!0,side:Re,polygonOffset:!0,polygonOffsetFactor:-m,polygonOffsetUnits:-m,...d}));x.receiveShadow=!0,x.renderOrder=m,i.add(x)};u(s,{map:l},1),u(r,{map:l},2),u(a,{},3)}function fM(i,t,e,n,s){let r=n<3||n===12,[a,o]=r?["#8d8e6c","#b9b093"]:n>9?["#7f8a54","#b2ab72"]:["#5f8a45","#9db873"],h=r?.13:.2,c=De(77),l=new Ve(i,e.tuft,e.grass,{to:13}),u=new Ve(i,e.tuft,e.grass,{from:13,to:60}),f=t.flatMap((g,_)=>g.line.slice(1).map((y,M)=>({k:_,a:g.line[M],b:y,half:g.wide/2-.25}))),d=g=>[0,1].flatMap(_=>[Math.min(...g.map(y=>y[_])),Math.max(...g.map(y=>y[_]))]),m=(g,_,y)=>g[0]<_[1]+y&&g[1]>_[0]-y&&g[2]<_[3]+y&&g[3]>_[2]-y,x=s.map(g=>({q:g,s:d(g)}));f.forEach(g=>g.s=d([g.a,g.b]));let p=(g,_,y,M)=>y.every(({a:S,b:v,half:b})=>{let w=v[0]-S[0],E=v[1]-S[1],T=he(((g-S[0])*w+(_-S[1])*E)/(w*w+E*E||1),0,1);return Math.hypot(g-S[0]-w*T,_-S[1]-E*T)>b})&&!M.some(({q:S})=>$e(S,g,_));return t.forEach(({kind:g,wide:_,line:y},M)=>{if(g==="foot"||g==="cross"||g==="road"&&_>8)return;let S=g==="path";y.slice(1).forEach((v,b)=>{let w=y[b],E=Math.hypot(v[0]-w[0],v[1]-w[1]),T=[-(v[1]-w[1])/E,(v[0]-w[0])/E],I=d([w,v]),L=f.filter(A=>A.k!==M&&m(A.s,I,_+A.half)),R=x.filter(A=>m(A.s,I,_));for(let A=0;A<E*(S?15:9);A++){let V=c(),z=S&&c()<.22,k=z?(c()-.5)*_*.2:(c()<.5?-1:1)*_*(.44+c()*c()*.34),N=dt(w[0],v[0],V)+T[0]*k,U=dt(w[1],v[1],V)+T[1]*k;if(!p(N,U,L,R))continue;let G=h*(z?.42:.55+c()*.9),D=et(a,o,c());l.add(we(N,-.03,-U,0,c()*yt,0,G*1.1,G),D),A%4===0&&u.add(we(N,-.03,-U,0,c()*yt,0,G*2.6,G*1.1),D)}})}),[l.ready(),u.ready()]}function dM(i,t,{kit:e,month:n,rest:s,focus:r,state:a}){let o=hn(t),h=[],c=n<3||n===12,l=s?["#bdb98d",.75]:["#a8997f",0];i.add(_n(t,-.01,e.soil(l[1],l[0]),.35));let u=d=>h.push(new os(i,t,o,{margin:.3,...d})),f=new mt;if(!s&&r&&gr(u,{map:e.soil(0,l[0]).map,color:e.earth(l[0]),litter:e.grass,lift:-.01,size:.5}),s||a?.weedy){let d=c?.42:.66,[m,x]=c?["#8f9258","#c6b581"]:n>9?["#7d8a4e","#c2b072"]:["#5c8c40","#a3c06a"],p=(g,_)=>(y,M,S,v,b)=>{let w=Et(.25,.7,fp(v*.3+10,b*.3+10));if(le(y,M,4)>g*(.3+w*.8))return!1;S.s=d*_*(.55+le(y,M,5)*.5),S.t=S.s*(.45+w*.5)*(.7+le(y,M,6)*.5),f.copy(et(m,x,le(y,M,7))),S.c=f};r&&u({dp:.5,dq:.5,jitter:1,seed:61,put:p(.85,1),tiers:[{shapes:[e.weed],material:e.grass,from:0,to:7},{shapes:[e.weedFar],material:e.grass,from:7,to:20}]}),u({dp:1.1,dq:1.1,jitter:1,seed:65,put:p(1,1.7),tiers:[{shapes:[e.weedFar],material:e.grass,from:r?20:0,to:110}]})}return h.forEach(d=>d.ready()),h}function dp({site:i,houses:t,fields:e}){let n=i.roads.filter(x=>x.line.length>1),s=n.some(x=>x.walk!==!1)?hp(n):[];if(s.length||(n=aM(i.rings),s=hp(n)),!s.length)throw Error("\u6B69\u3051\u308B\u9053\u304C\u3042\u308A\u307E\u305B\u3093");n=[...n,...rM(s)];let r=s.map(x=>x.x),a=s.map(x=>-x.z),o=[Math.min(...r),Math.min(...a)],h=[Math.max(...r),Math.max(...a)],c={L:h[0]-o[0],W:h[1]-o[1],at:()=>[(o[0]+h[0])/2,(o[1]+h[1])/2]},l=[4,6,8,10,1],u=t.map(x=>x.ring);i.plots.forEach(x=>ul(x.ring,u));let f=new Map([...t,...i.plots].flatMap(x=>{let p=x.look?.ends?.find(g=>g.gap);return p?[[x.ring,p.to*Math.PI/180]]:[]}));function d(x){let[p,g]=sM(x),_=(L,R,A,V)=>{let z=(k,N,U)=>(N[0]-k[0])*(U[1]-k[1])-(N[1]-k[1])*(U[0]-k[0]);return z(L,R,A)*z(L,R,V)<0&&z(A,V,L)*z(A,V,R)<0},y=L=>u.some(R=>R!==x&&!$e(R,p,g)&&R.some((A,V)=>_([L.x,-L.z],[p,g],A,R[(V+1)%R.length]))),M=s.map(L=>({s:L,gap:$e(x,L.x,-L.z)?0:Sn(x,L.x,-L.z),far:Math.hypot(L.x-p,-L.z-g)})),S=Math.min(...M.map(L=>L.gap)),v=f.get(x),b=L=>{let R=Math.atan2(L.x-p,-L.z-g)-v;return Math.abs(Math.atan2(Math.sin(R),Math.cos(R)))};if(v!==void 0){let L=M.map(R=>({...R,off:b(R.s)})).filter(R=>R.gap<16&&R.off<.6).sort((R,A)=>Math.abs(R.gap-4)+R.off*9-Math.abs(A.gap-4)-A.off*9)[0];if(L)return{spot:L.s,yaw:Math.atan2(-(p-L.s.x),g+L.s.z)}}let w=M.filter(L=>L.gap<S+(u.includes(x)?20:9)).map(L=>({...L,cost:(u.includes(x)?Math.abs(L.gap-7)*1.5+(L.s.yard?0:8)+(-L.s.z>g?5:0):L.gap*1.5+L.far*.6)+(y(L.s)?14:0)})).sort((L,R)=>L.cost-R.cost)[0],E=(L,R)=>Math.atan2(-(L-w.s.x),-(R-w.s.z)),T=E(p,-g),I=w.s.links.map(L=>{let R=E(L.x,L.z)-T;return Math.atan2(Math.sin(R),Math.cos(R))}).sort((L,R)=>Math.abs(L)-Math.abs(R))[0]||0;return{spot:w.s,yaw:T+(u.includes(x)?0:he(I,-.62,.62))}}function m(x,p,{kit:g,light:_,month:y,now:M}){let S=new Set(Object.values(g)),v=new pi,b=new Ei,w=new Le,E=i.plots.map(N=>{let U=hn(N.ring),[G,D]=U.at(0,0);return{p:N,b:U,x:G,y:D,r:Math.hypot(U.L,U.W)/2+1,full:!1,rough:!1,group:[],holder:null,last:null}}),T=(N,U)=>$e(N.p.ring,U.x,-U.z)?0:Sn(N.p.ring,U.x,-U.z),I=(N,U)=>Math.min(...U.map(G=>T(N,G))),L=N=>{N.holder&&(N.holder.traverse(U=>{U.isInstancedMesh&&U.dispose(),U.geometry&&!S.has(U.geometry)&&!Object.values(g).includes(U.geometry)&&U.geometry.dispose()}),x.remove(N.holder))};function R(N,U,G=!1){let{p:D}=N,B=new gn,q=M?D.state||{}:{},W=U?[{x:N.x,z:-N.y,y:0,within:!0}]:null,H={kit:g,light:_,month:y,focus:W,own:D.look};L(N),G?(B.add(_n(D.ring,-.01,g.soil(D.rest?.75:.15,D.rest?"#bdb98d":"#c4b192"),.35)),N.group=[]):D.crop==="kiwi"?N.group=Ca(B,D.ring,{...H,stage:M?D.now:Ra(y),state:M?q:{pruned:!0}}).group:D.crop==="rice"?N.group=Ua(B,D.ring,{...H,stage:M?D.now:iM(y),state:q}).group:D.parts?N.group=ka(B,D.ring,{...H,house:!!D.house,parts:D.parts.map(Q=>M?{crop:Q.crop,stage:Q.now,state:{...Q.state,...q}}:{crop:Q.crop,stage:Q.year[y-1],state:{}})}).group:N.group=dM(B,D.ring,{...H,rest:!!D.rest,state:q}),Object.assign(N,{holder:B,full:U,rough:!G,last:null}),x.add(B)}let A=new mt(["#b3a77c","#a5ad74","#8fae62","#86a860","#aaa870"][fl(y)]);uM(x,n,g,A);let V=fM(x,n,g,y,[...i.plots.map(N=>N.ring),...u]),z=!1;return{group:[],fill:N=>{for(let U of V)U.fill(N);for(let U of E){let G=I(U,N);if(!(U.last!==null&&U.last>112&&G>112)){U.last=G;for(let D of U.group)D.fill(N)}}},start(N){for(let U of E){let G=I(U,[N]);R(U,G<fu*.5,G>=fu*.5)}z=!0},near(N){let U=0;for(let G of E)!G.full&&I(G,[N])<fu*.5&&(R(G,!0),U++);return U},next(N){let U=z?E.map(B=>({i:B,d:I(B,[N])})).filter(({i:B,d:q})=>!B.full&&(q<110||!B.rough)).sort((B,q)=>B.d-q.d):[];if(!U.length)return!1;let{i:G,d:D}=U[0];R(G,D<110);for(let B of G.group)B.fill([N]);return G.last=I(G,[N]),!0},bodies:(N,U)=>E.filter(G=>G.rough&&I(G,[N])<U).map(G=>G.holder),renew(N,U,G){let D=E[N];if(D){D.p=U,R(D,!0);for(let B of D.group)B.fill([G])}},bare(N,U){for(let G of E)if(I(G,[N])<U){G.last=null;for(let D of G.group)D.cast?D.fill(null):D.back?(D.mesh.castShadow=!0,D.fill([N],[9,1/0])):D.shadow&&D.fill([N],[0,9])}},cull(N,U){b.setFromProjectionMatrix(w.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));for(let G of E)G.holder.visible=U||b.intersectsSphere(v.set(F(G.x,1,-G.y),G.r))}}}return{months:l,airs:l.map(fl),air:fl,land:l.map(x=>nM[fl(x)]),grow:m,stop:d,roads:n,stands:()=>({box:c,spots:s,pitch:()=>-.05})}}var ls=Math.PI/180,US=on(24,77),du=Math.sqrt,Pn=([i,t,e],[n,s,r],a,o)=>{let h=n-i,c=s-t,l=r-e,u=h*h+c*c+l*l||1,f=(d,m,x)=>{let p=d-i,g=m-t,_=x-e,y=Math.min(1,Math.max(0,(p*h+g*c+_*l)/u)),M=p-h*y,S=g-c*y,v=_-l*y;return f.t=y,du(M*M+S*S+v*v)-a-(o-a)*y};return f},Ln=([i,t,e],[n,s,r])=>{let a=(o,h,c)=>{let l=(o-i)/n,u=(h-t)/s,f=(c-e)/r,d=du(l*l+u*u+f*f),m=l/n,x=u/s,p=f/r,g=du(m*m+x*x+p*p);return g<1e-6?-Math.min(n,s,r):d*(d-1)/g};return a.t=.5,a},_p=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/e/4:Math.min(i,t)},pu=(i,t,e,n,s)=>{let r=9;for(let a=0;a<i.length;a++)r=_p(r,i[a](e,n,s),t[a]);return r};function mu(i,[t,e],n){let s=[0,1,2].map(_=>Math.ceil((e[_]-t[_])/n)+1),[r,a,o]=s,h=new Float32Array(r*a*o),c=(_,y,M)=>_+r*(y+a*M),l=new Int32Array(r*a*o).fill(-1),u=[],f=[],d=4,m=d*n*1.45;for(let _=0;_<o;_+=d)for(let y=0;y<a;y+=d)for(let M=0;M<r;M+=d){let S=i(t[0]+(M+1.5)*n,t[1]+(y+1.5)*n,t[2]+(_+1.5)*n),v=Math.abs(S)>m;for(let b=_;b<Math.min(o,_+d);b++)for(let w=y;w<Math.min(a,y+d);w++)for(let E=M;E<Math.min(r,M+d);E++)h[c(E,w,b)]=v?S:i(t[0]+E*n,t[1]+w*n,t[2]+b*n)}let x=[];for(let _=0;_<8;_++)for(let y of[1,2,4])_&y||x.push([_,_|y]);for(let _=0;_<o-1;_++)for(let y=0;y<a-1;y++)for(let M=0;M<r-1;M++){let S=w=>h[c(M+(w&1),y+(w>>1&1),_+(w>>2&1))],v=[0,0,0],b=0;for(let[w,E]of x){let T=S(w),I=S(E);if(T<0==I<0)continue;let L=T/(T-I);for(let R=0;R<3;R++)v[R]+=dt(w>>R&1,E>>R&1,L);b++}b&&(l[c(M,y,_)]=u.length/3,u.push(t[0]+(M+v[0]/b)*n,t[1]+(y+v[1]/b)*n,t[2]+(_+v[2]/b)*n))}for(let _=1;_<o-1;_++)for(let y=1;y<a-1;y++)for(let M=1;M<r-1;M++){let S=h[c(M,y,_)]<0,v=(b,w,E,T,I)=>{h[b]<0!==S&&(S?f.push(w,E,T,w,T,I):f.push(w,T,E,w,I,T))};v(c(M+1,y,_),l[c(M,y-1,_-1)],l[c(M,y,_-1)],l[c(M,y,_)],l[c(M,y-1,_)]),v(c(M,y+1,_),l[c(M-1,y,_-1)],l[c(M-1,y,_)],l[c(M,y,_)],l[c(M,y,_-1)]),v(c(M,y,_+1),l[c(M-1,y-1,_)],l[c(M,y-1,_)],l[c(M,y,_)],l[c(M-1,y,_)])}let p=n*.5,g=new Float32Array(u.length);for(let _=0;_<u.length;_+=3){let[y,M,S]=[u[_],u[_+1],u[_+2]],v=[i(y+p,M,S)-i(y-p,M,S),i(y,M+p,S)-i(y,M-p,S),i(y,M,S+p)-i(y,M,S-p)],b=Math.hypot(...v)||1;v.forEach((w,E)=>g[_+E]=w/b)}return{p:new Float32Array(u),n:g,faces:f}}var dl=[20.8,26.2,.6],pl=[.24,.96,.12],pp=(i,t,e,n)=>n[0]*.18-n[1]*.3+n[2]*.93,Pi=(i,t,e,n,s={})=>({coat:(r,a,o)=>{let h=dt(i,t,r),c=s.inner?s.inner(h,a,o):0;return[n+h*e,(s.dark??.85)*(1-c),c*(s.cream??.8),s.tone??.3]},...s});function mM(){let i=(r,a)=>({len:1.5,comb:[-.7,-.6,0],k:5,coat:(o,h,c)=>{let l=dt(r,a,o),u=pp(...h,c),f=Et(.62,.9,l);return[l*4.6+h[2]*.05,(1-Et(.42,.92,u)*Et(18,12.5,h[1]))*(1-f*.6),Et(.55,.95,u)*Et(17,11,h[1])*(1-f*.7),dt(.55,.2,Et(-.5,.7,u))*(1-f*.35)]}}),t=[.92,-.25,.2],e=(r,a,o)=>Et(.25,.95,o[0]*t[0]+o[1]*t[1]+o[2]*t[2])*(1-r*.55),n=(r,a,o)=>Et(-.2,.55,-o[0]*.5+o[1]*.55-o[2]*.1)*.9;return[[Ln([0,8.2,0],[9.6,8.3,9]),i(0,.1)],[Pn([0,8.8,0],[9,14.2,0],8.8,9),i(0,.45)],[Pn([9,14.2,0],[18.5,19,-.2],9,7.4),i(.45,.86)],[Ln([9,9.2,5],[9.4,7.4,6.2]),{len:1.7,comb:[-.3,-.8,.1],k:5,coat:(r,a,o)=>{let h=pp(...a,o),c=Et(15.5,11,a[1]);return[a[0]*.24,.75*(1-Et(.1,.7,h)*c),Et(0,.55,h)*c,.18]}}],[Ln([19.2,17.4,1],[7,8,7]),i(.86,.95)],[Pn([19.4,20,0],[21.4,28,.8],6.7,5.9),{len:1.3,comb:[-.1,-1,0],k:4,coat:(r,a,o)=>[r*2.2+.2,.42*(1-Et(.2,.8,o[2])),.14*Et(0,.7,o[2]),.26]}],[Ln([17.6,15.2,5.2],[4.5,6,3.9]),Pi(0,.2,5,.1,{len:1.1,comb:[.3,-.9,.1],k:3.5})],[Pn([18.2,14.6,5.8],[24.2,8.6,8.4],3.7,2.75),Pi(.1,.55,5,.1,{len:.8,comb:[.6,-.7,.2],k:2.5})],[Pn([24.2,8.6,8.4],[29.2,3.1,10],2.7,2.15),Pi(.55,1,5,.1,{len:.55,comb:[.6,-.7,.2],k:1.4,dark:.9})],[Ln([30.2,2.2,10.3],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,.2],k:1.6,coat:()=>[0,0,.08,.24]}],[Ln([22,16,-4.4],[4.3,6,3.8]),Pi(0,.2,5,.4,{len:1.1,comb:[.3,-.9,0],k:3.5})],[Pn([22.4,15,-5],[26.4,8.6,-7.4],3.5,2.7),Pi(.1,.55,5,.4,{len:.8,comb:[.5,-.8,-.2],k:2.5})],[Pn([26.4,8.6,-7.4],[29.4,3,-8.4],2.6,2.1),Pi(.55,1,5,.4,{len:.55,comb:[.5,-.8,-.2],k:1.4,dark:.9})],[Ln([30.4,2.2,-8.5],[2,1.6,1.9]),{len:.35,comb:[.9,-.3,0],k:1.6,coat:()=>[0,0,.08,.24]}],[Pn([.6,9.6,3.6],[.8,9,13],7,4.7),Pi(0,.5,6,.15,{len:1.3,comb:[-.1,-.2,.9],k:3.5,dark:1,tone:.24,inner:e})],[Pn([.8,9,13],[-1.8,3.7,21.8],4.5,2.5),Pi(.5,1,6,.15,{len:.8,comb:[-.1,-.4,.9],k:1.8,dark:.85,tone:.22,inner:e})],[Pn([-1.8,3.4,21.6],[-2.7,3.5,25.6],2.3,1.9),{len:.4,comb:[0,0,1],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}],[Pn([9.4,6.4,5],[13,5.4,13],5.8,3.9),Pi(0,.5,6,.6,{len:1.3,comb:[.2,-.2,.9],k:3.5,inner:n,tone:.12})],[Pn([13,5.4,13],[11.6,3.3,20.2],3.7,2.4),Pi(.5,1,6,.6,{len:.8,comb:[0,-.3,.9],k:1.8,dark:.6,inner:n,tone:.12})],[Pn([11.6,3.1,20.2],[11.3,4.6,23.2],2.2,1.9),{len:.4,comb:[0,.4,.9],k:1.6,coat:(r,a,o)=>[0,0,.05,.2]}]]}function gM(i,t,e,n,s){let r=F(...t).normalize(),a=F().crossVectors(r,F(...e)).normalize(),o=F().crossVectors(a,r),h=F(),c=[[-1.62,-.35],[-.58,.25],[.58,.25],[1.62,-.35]],l=[[Ln([0,0,-.4],[2.25,1.6,2.5]),1],...c.map(([S,v])=>[Ln([S,-.22,1.75+v],[.86,.98,1.15]),.42])],u=l.map(S=>S[0]),f=l.map(S=>S[1]),d=(S,v,b)=>pu(u,f,S,v,b),x=mu((S,v,b)=>(h.set(S-i[0],v-i[1],b-i[2]).divideScalar(n),d(h.dot(a),h.dot(o),h.dot(r))*n),[i.map(S=>S-4.2*n),i.map(S=>S+4.2*n)],.46),p=x.p.length/3,g=new Float32Array(p*4),_=new Float32Array(p*4),y=new Float32Array(p*3),M=new Float32Array(p);for(let S=0;S<p;S++){h.set(x.p[S*3]-i[0],x.p[S*3+1]-i[1],x.p[S*3+2]-i[2]).divideScalar(n);let v=h.dot(a),b=h.dot(o),w=h.dot(r),E=-(x.n[S*3]*o.x+x.n[S*3+1]*o.y+x.n[S*3+2]*o.z),T=Et(.3,.1,Math.min(...[-1.1,0,1.1].map(L=>Math.abs(v-L))))*Et(1.2,1.9,w),I=Et(.35,.6,E)*Math.max(...c.map(([L,R])=>Et(.82,.55,Math.hypot((v-L)*1.15,(w-1.75-R)*.8))),Et(1.4,1.1,Math.hypot(v*.95,(w+.75)*1.25)));g.set([0,T*.75,.1*(1-I),dt(.1,s?.42:.2,Et(-.1,.6,E))+1.6*I],S*4),_.set([r.x,r.y,r.z,dt(.38,.05,Math.max(I,T))],S*4),y.set([r.x,r.y,r.z],S*3)}return{...x,coat:g,comb:_,axis:y,sway:M}}var xM=[[[31.2,1.9,10.5],[.96,-.12,.26],[.1,1,0],1.16,0],[[31.4,1.85,-8.6],[.99,-.12,-.05],[.1,1,0],1.14,0],[[-2.9,3.9,27.2],[-.12,.86,.5],[-.02,.5,-.86],1.05,1],[[11.1,5.4,24.4],[0,.9,.42],[.04,.42,-.9],1.02,1]];function _M(i){let t={faces:[]},e=0;for(let n of["p","n","coat","comb","axis","sway"]){let s=new Float32Array(i.reduce((a,o)=>a+o[n].length,0)),r=0;for(let a of i)s.set(a[n],r),r+=a[n].length;t[n]=s}for(let n of i){for(let s of n.faces)t.faces.push(s+e);e+=n.p.length/3}return t}var Mp=null;function MM(){let i=mM(),t=i.map(l=>l[0]),e=i.map(l=>l[1].k),n=Mp=(l,u,f)=>Math.max(pu(t,e,l,u,f),.15-u),s=mu(n,[[-12,-.6,-14],[36,33,31]],.95),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),h=new Float32Array(r*3),c=new Float32Array(r);for(let l=0;l<r;l++){let u=[s.p[l*3],s.p[l*3+1],s.p[l*3+2]],f=[s.n[l*3],s.n[l*3+1],s.n[l*3+2]],d=[];for(let S=0;S<t.length;S++){let v=t[S](u[0],u[1],u[2]);if(d.length>3&&v>=d[3].d)continue;let b=d.length;for(;b&&d[b-1].d>v;)b--;d.splice(b,0,{d:v,t:t[S].t,o:i[S][1]}),d.length>4&&d.pop()}let m=[0,0,0,0],x=[0,0,0,0],p=0;d.forEach((S,v)=>{let b=Math.exp(-(S.d-d[0].d)*1.5),w=S.o.coat(S.t,u,f);p+=b,v||(m[0]=w[0]*1e3);for(let E=1;E<4;E++)m[E]+=w[E]*b;S.o.comb.forEach((E,T)=>x[T]+=E*b),x[3]+=S.o.len*b}),a.set([m[0]/1e3,m[1]/p*(d[1].o.coat===d[0].o.coat?1:Et(0,1.1,d[1].d-d[0].d)*.45+.55),m[2]/p,m[3]/p],l*4);let g=(u[0]-dl[0])*pl[0]+(u[1]-dl[1])*pl[1]+(u[2]-dl[2])*pl[2],_=Math.hypot(u[0]-20.6,u[2]-.4)<11?1:0,y=d[0].o.comb,M=Math.hypot(...y)||1;c[l]=Et(-6.5,1.6,g)*_,h.set(y.map(S=>S/M),l*3),o.set([x[0]/p,x[1]/p,x[2]/p,x[3]/p*(_?dt(.12,1,Et(.5,1.5,Math.abs(g+1.4))):1)*Et(0,1.6,u[1]+.3)],l*4)}return _M([{...s,coat:a,comb:o,axis:h,sway:c},...xM.map(l=>gM(...l))])}var yM=[21.4,31.6,1.6],Li=[2.75,.1,4.05];function vM(){let i=[[Ln([0,.3,-.4],[6.3,5.5,5.9]),2],[Ln([3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Ln([-3.7,-1.8,1],[3.7,3.3,3.5]),2.4],[Ln([0,-3.6,-1.6],[5.5,4.6,5]),3],[Pn([0,1.6,4.1],[0,-1.1,6.1],2.2,1.1),1.8],[Ln([1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Ln([-1.3,-2.15,5.55],[1.8,1.35,1.6]),.8],[Ln([0,-3.5,4.7],[1.7,1.1,1.5]),1.2],[Pn([1.6,1.5,4.2],[4.1,1.2,3],1.15,1),1],[Pn([-1.6,1.5,4.2],[-4.1,1.2,3],1.15,1),1]],t=i.map(l=>l[0]),e=i.map(l=>l[1]),s=mu((l,u,f)=>{let d=pu(t,e,l,u,f),m=Math.abs(l)-Li[0],x=(1-Math.hypot(m/1.22,(u-Li[1]-m*.24)/.66,(f-Li[2]-.7)/1.5))*.7;return-_p(-d,-x,.25)},[[-8.4,-9,-8.5],[8.4,7.5,8.5]],.4),r=s.p.length/3,a=new Float32Array(r*4),o=new Float32Array(r*4),h=new Float32Array(r).fill(1),c=new Float32Array(r*3);for(let l=0;l<r;l++)c.set([0,.28,-.96],l*3);for(let l=0;l<r;l++){let[u,f,d]=[s.p[l*3],s.p[l*3+1],s.p[l*3+2]],m=Math.abs(u)-Li[0],x=d>2.5?Math.hypot(m/1.22,(f-Li[1]-m*.24)/.66):9,p=Math.hypot(u,f+1,d-6)||1;o.set([u/p,(f+1)/p,(d-6)/p,dt(.22,.95,Et(6,-1,d))*Et(1.05,2.2,x)*(f<-2.4&&d<3?1.25:1)],l*4)}return{...s,coat:a,comb:o,sway:h,axis:c}}var SM=(i,t)=>{let e=new mt(t);return`const vec3 ${i}=vec3(${[e.r,e.g,e.b].map(n=>n.toFixed(4))});`},bM=[["LIGHT","#9f958a"],["GREY","#716962"],["DARK","#1f1b19"],["CREAM","#c9b698"],["WHITE","#c4baac"],["TAN","#806a58"],["SOLE","#231d1b"],["RIM","#211b19"]].map(i=>SM(...i)).join(`
`),yp=`uniform mat4 uHead; attribute vec4 comb; attribute float sway;
  vec3 bend(vec3 p,float w){return mix(p,(uHead*vec4(p,1.)).xyz,w);} vec3 turn(vec3 n,float w){return normalize(mix(n,mat3(uHead)*n,w));}`;function wM(i,t){let e=Qn(new Ie({side:Re}),{glow:.16,warm:[1,.98,.94]}),n=e.onBeforeCompile;return e.defines={[i]:1},e.alphaToCoverage=!0,e.onBeforeCompile=s=>{n(s),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${yp} attribute float layer; attribute vec4 coat; attribute vec3 axis; flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=turn(normal,sway);").replace("#include <begin_vertex>",`float h=layer*comb.w; vec3 lay=turn(comb.xyz+vec3(0.,-.15,0.),sway); lay-=objectNormal*dot(lay,objectNormal)*.8;
        vec3 transformed=bend(position,sway)+objectNormal*h*(1.-.35*layer)+lay*h*layer*.75;
        vRoot=position; vAxis=axis; vLayer=layer; vCoat=coat; vLong=comb.w;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      flat varying vec3 vAxis; varying vec3 vRoot; varying float vLayer; varying vec4 vCoat; varying float vLong; uniform float uCell;
      ${bM}
      float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float cloud(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 face(vec3 p){
        float ax=abs(p.x), w=cloud(p*1.1)-.5, bx=ax-${Li[0]}, e=p.z>2.5?length(vec2(bx/1.22,(p.y-${Li[1]}-bx*.24)/.66)):9.;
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
      diffuseColor.rgb=hue;`)},e}function mp(i,t){let e=new si({color:"#0f1012",transparent:!0,opacity:.4,side:Re,depthWrite:!1,stencilWrite:!0,stencilRef:0,stencilFunc:yh,stencilZPass:Mh});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,{sunDir:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${yp} uniform vec3 sunDir;`).replace("#include <begin_vertex>","vec3 transformed=bend(position,sway);").replace("#include <project_vertex>","vec4 onLand=modelMatrix*vec4(transformed,1.);onLand.xyz-=sunDir*((onLand.y+.018)/sunDir.y);vec4 mvPosition=viewMatrix*onLand;gl_Position=projectionMatrix*mvPosition;")},e}var Ga=16;function EM({p:i,n:t,faces:e,coat:n,comb:s,sway:r,axis:a}){let o=new ha,h=(c,l,u)=>o.setAttribute(c,new Ye(l,u));return h("position",i,3),h("normal",t,3),h("coat",n,4),h("comb",s,4),h("axis",a,3),h("sway",r,1),o.setIndex(e),o.setAttribute("layer",new Ms(new Float32Array(Ga).map((c,l)=>l/(Ga-1)),1)),o.instanceCount=Ga,o}var hs=26,ti=12;function TM(){let i=(hs+1)*(ti+1),t={p:new Float32Array(i*3),n:new Float32Array(i*3),coat:new Float32Array(i*4),comb:new Float32Array(i*4),sway:new Float32Array(i),axis:new Float32Array(i*3),faces:[]};for(let e=0;e<i;e++)t.axis[e*3]=1;for(let e=0;e<=hs;e++)for(let n=0;n<=ti;n++){let s=e*(ti+1)+n,r=e/hs;t.coat.set([r*6.2+.45,r>.76?0:1,0,r>.76?.8+1.05*Et(.76,.84,r):.26],s*4),t.comb[s*4+3]=2.3*Et(1.03,.88,r)+.3,e<hs&&n<ti&&t.faces.push(s,s+1,s+ti+1,s+1,s+ti+2,s+ti+1)}t.root=new Float32Array(i*3);for(let e=0;e<=hs;e++)for(let n=0;n<=ti;n++){let s=n/ti*Math.PI*2;t.root.set([e*1.15,Math.cos(s)*2,Math.sin(s)*2],(e*(ti+1)+n)*3)}return t}function gp(i,t,e){let n=F(-7.2,4.6,-2.5),s=30/hs,r=Math.sin(t*2.5)*e,a=Math.sin(t*2.5-1.1)*e,o=Math.max(0,Math.sin(t*1.25+.6))*e,h=F(0,1,0),c=F(),l=F(),u=F();for(let f=0;f<=hs;f++){let d=f/hs,m=(-168+d*62+r*d*30+a*d*d*46)*ls,x=dt(2,1.6,d)*Et(1.03,.9,d)*Et(-.12,.05,d)+.05,p=(-26*Et(.35,0,d)+(o*78-4)*Et(.55,1,d))*ls;c.set(Math.cos(p)*Math.cos(m),Math.sin(p),-Math.cos(p)*Math.sin(m)),l.crossVectors(c,h).normalize(),u.crossVectors(l,c);for(let g=0;g<=ti;g++){let _=g/ti*Math.PI*2,y=Math.cos(_),M=Math.sin(_),S=f*(ti+1)+g,v=[u.x*y+l.x*M,u.y*y+l.y*M,u.z*y+l.z*M];i.n.set(v,S*3),i.p.set([n.x+v[0]*x,Math.max(.1,n.y+v[1]*x),n.z+v[2]*x],S*3),i.comb[S*4]=c.x*.9,i.comb[S*4+1]=c.y*.9,i.comb[S*4+2]=c.z*.9}n.addScaledVector(c,s),n.y=Math.max(n.y,2.3)}}var AM=()=>bn("cat-eye",96,96,()=>(i,t)=>{let e=(i-.5)*2,n=(t-.5)*2,s=Math.hypot(e,n),r=Math.abs(e)<.17*Math.sqrt(Math.max(0,1-n*n/.62));if(Math.hypot(e+.22,n-.34)<.12)return[1,1,1];if(r)return[.03,.03,.03];if(s>.9)return[.1,.08,.07];let o=Et(.2,.9,s);return[dt(.62,.36,o),dt(.62,.42,o),dt(.3,.18,o)]}),RM=()=>bn("cat-collar",256,32,()=>(i,t)=>{let e=i*14%1-.5,n=e*2.6,s=(t-.46)*2.7,r=n*n+s*s-.42;return r*r*r-n*n*s*s*s*1.6<0?[.95,.9,.86]:[.7,.05,.1]});function xp(i,t){let e=O("#77716a"),n=O("#4a4541"),s=O("#a59b91"),r=O("#8d7a70"),a=3.05,o=4.7,h=F(t*3.95,3.7,-.5),c=F(t*.42,.89,-.06).normalize(),l=F(t*.34,-.05,.94).normalize(),u=F().crossVectors(c,l).normalize().multiplyScalar(-t),f=10,d=7,m=(p,g,_)=>{let y=p/f*2-1,M=g/d,S=a*(1-Math.pow(M,1.25))*(1+.1*Math.sin(M*3.1)),v=y*1.45;return h.clone().addScaledVector(u,Math.sin(v)*S).addScaledVector(l,-Math.cos(v)*S*.62+S*.36+_*.16).addScaledVector(c,M*o-(1-M)*Math.abs(y)*.9)};for(let p=0;p<f;p++)for(let g=0;g<d;g++){let _=Math.abs((p+.5)/f*2-1),y=(g+.5)/d;i.face([m(p,g,0),m(p+1,g,0),m(p+1,g+1,0),m(p,g+1,0)],e.clone().lerp(n,Et(.35,1,y)*.55)),i.face([m(p+1,g,1),m(p,g,1),m(p,g+1,1),m(p+1,g+1,1)],r.clone().lerp(s,Et(.35,.85,_)).lerp(n,Et(.55,1,y)*.45))}let x=De(t>0?3:8);for(let p=0;p<16;p++){let g=(x()-.5)*1.3,_=h.clone().addScaledVector(u,g*a*.8+t*-.4).addScaledVector(l,.5).addScaledVector(c,.3+x()*.8),y=_.clone().addScaledVector(c,1.6+x()*1.6).addScaledVector(u,(x()-.3)*1.4).addScaledVector(l,.35);i.tube([_,_.clone().lerp(y,.6).addScaledVector(l,.12),y],[.09,.06,.015],O("#e2dacd"),3)}}var Va=[],gu=()=>(Va.length<2&&Va.push(Va.length?vM():MM()),Va.length>1);function vp(i,{at:t,turn:e=0,size:n=1},{dir:s}){let r=new gn,a=new gn;r.position.set(t[0],-.03,-t[1]),r.rotation.y=Math.PI-e*ls,r.scale.setScalar(.0112*n),r.add(a),a.position.set(-12,0,-6),i.add(r);let o=new Le,h={value:new Le},c={uHead:h},l=ut=>({uCell:{value:ut}}),u=s.clone().normalize();u.y<.12&&(u.y=.12);let f={body:{uHead:{value:o},...l(.19)},head:{uHead:{value:new Le},...l(.135)},tail:{uHead:h,...l(.21)}};for(;!gu(););let[d,m]=Va,x=TM(),p=[],g=(ut,ht,_t,zt)=>{let Gt=EM(ut),Lt=new me(Gt,wM(ht,_t));Lt.frustumCulled=!1,Lt.receiveShadow=!0,zt.add(Lt);let Ct=new me(Gt,mp(_t,u));return Ct.frustumCulled=!1,Ct.renderOrder=-.5,zt.add(Ct),Ct.onBeforeRender=()=>{Gt.instanceCount=1},Ct.onAfterRender=()=>{Gt.instanceCount=Gt.userData.layers},Gt.userData.layers=Ga,p.push(Lt),Lt};g(d,"BODY",f.body,a);let _=new gn,y=new gn;_.matrixAutoUpdate=!1,a.add(_),y.position.set(...yM),y.scale.setScalar(1.1),_.add(y),g(m,"FACE",f.head,y),gp(x,0,1);let M=g({...x,p:x.p},"TAIL",f.tail,a),S=M.geometry;S.setAttribute("root",new Ye(x.root,3));{let ut=M.material.onBeforeCompile;M.material.onBeforeCompile=ht=>{ut(ht),ht.vertexShader=ht.vertexShader.replace("attribute float layer;","attribute float layer; attribute vec3 root;").replace("vRoot=position;","vRoot=root;")},M.material.customProgramCacheKey=()=>"cat-tail"}let v=new xe;xp(v,1),xp(v,-1);let b=(ut,ht,_t)=>{let zt=v.p.length/3,Gt=10,Lt=7;for(let Ct=0;Ct<=Lt;Ct++)for(let Pt=0;Pt<=Gt;Pt++){let Ht=Ct/Lt*Math.PI,Y=Pt/Gt*Math.PI*2,ge=F(Math.sin(Ht)*Math.cos(Y),Math.cos(Ht),Math.sin(Ht)*Math.sin(Y));v.vertex(F(ut[0]+ge.x*ht[0],ut[1]+ge.y*ht[1],ut[2]+ge.z*ht[2]),ge,0,0,_t)}for(let Ct=0;Ct<Lt;Ct++)for(let Pt=0;Pt<Gt;Pt++){let Ht=zt+Ct*(Gt+1)+Pt,Y=Ht+Gt+1;v.i.push(Ht,Ht+1,Y,Y,Ht+1,Y+1)}},w=O("#85503f");b([0,-1,7],[.86,.44,.46],w),b([0,-1.32,7.06],[.42,.4,.38],w);let E=O("#3a2b28");v.tube([F(0,-1.55,7.12),F(0,-2.15,7.1)],[.06,.06],E,4);for(let ut of[-1,1])v.tube([F(0,-2.15,7.1),F(ut*.55,-2.55,6.98),F(ut*1.25,-2.62,6.62),F(ut*1.9,-2.35,6.05)],[.07,.07,.06,.03],E,4);let T=new Ie({vertexColors:!0,side:Re}),I=new me(v.done(),T);I.receiveShadow=!0,y.add(I);let L=new me(I.geometry,mp(c,u));L.frustumCulled=!1,L.renderOrder=-.5,y.add(L);let R=De(12),A=[];for(let ut of[-1,1])for(let ht=0;ht<7;ht++){let _t=-1.75-ht%4*.28,zt=6.5+R()*3,Gt=(ht-3)*.11,Lt=F(ut*(1.5+R()*.8),_t,6.3),Ct=Lt.clone().add(F(ut*zt*.55,zt*(Gt*.5+.03),-.6)),Pt=Lt.clone().add(F(ut*zt,zt*(Gt-.1),-2.2));A.push(...Lt,...Ct,...Ct,...Pt)}let V=new tn;V.setAttribute("position",new Ye(new Float32Array(A),3));let z=new mi(V,new ri({color:"#f4f1ea",transparent:!0,opacity:.75}));y.add(z);let k=[],N=new Fn({map:AM(),shininess:120,specular:"#8a8a80"}),U=new Ie({color:"#6f675f",side:Re}),G=new Ie({color:"#2a2523",side:Re});for(let ut of[-1,1]){let ht=new gn;ht.position.set(ut*Li[0],Li[1],Li[2]),ht.rotation.y=ut*.3,y.add(ht);let _t=new bs(1.12,20,14),zt=_t.attributes.uv,Gt=_t.attributes.position;for(let Ht=0;Ht<zt.count;Ht++)zt.setXY(Ht,Gt.getX(Ht)/2.1+.5,Gt.getY(Ht)/2.1+.5);ht.add(new me(_t,N));let Lt=(Ht,Y,ge)=>new bs(Ht,18,8,Math.PI,Math.PI,Y,ge),Ct=new gn,Pt=new gn;Ct.add(new me(Lt(1.2,0,Math.PI/2),U),new me(Lt(1.225,Math.PI/2-.17,.17),G)),Pt.add(new me(Lt(1.19,Math.PI/2,Math.PI/2),U),new me(Lt(1.215,Math.PI/2,.14),G)),Ct.children.concat(Pt.children).forEach(Ht=>Ht.scale.z=-1),Ct.rotation.order=Pt.rotation.order="ZXY",Ct.rotation.z=ut*.17,Pt.rotation.z=ut*.12,ht.add(Ct,Pt),k.push({up:Ct,low:Pt})}let D=new gn;D.matrixAutoUpdate=!1,a.add(D);{let ut=new tn,ht=[],_t=[],zt=[],Gt=[],Lt=new rt(...pl).normalize(),Ct=F().crossVectors(Lt,F(0,0,1)).normalize(),Pt=F().crossVectors(Ct,Lt).normalize(),Ht=F(20.55,24.8,.45),Y=40,ge=(At,se)=>{let Nt=3;for(;Nt<11&&Mp(At.x+se.x*Nt,At.y+se.y*Nt,At.z+se.z*Nt)<0;)Nt+=.1;return Nt};for(let At=0;At<=Y;At++)for(let se=0;se<2;se++){let Nt=At/Y*Math.PI*2,Jt=Ct.clone().multiplyScalar(Math.cos(Nt)).addScaledVector(Pt,Math.sin(Nt)),X=Ht.clone().addScaledVector(Jt,ge(Ht,Jt)+.42).addScaledVector(Lt,(se-.5)*1.45);if(ht.push(...X),_t.push(...Jt),zt.push(At/Y,se),At<Y&&se<1){let P=At*2;Gt.push(P,P+1,P+2,P+2,P+1,P+3)}}ut.setAttribute("position",new Ye(new Float32Array(ht),3)),ut.setAttribute("normal",new Ye(new Float32Array(_t),3)),ut.setAttribute("uv",new Ye(new Float32Array(zt),2)),ut.setIndex(Gt);let ee=new me(ut,new Fn({map:RM(),side:Re,shininess:30,specular:"#442222"}));ee.receiveShadow=!0,D.add(ee);let fe=new me(new bs(.85,14,10),new Fn({color:"#b9aa9a",shininess:90,specular:"#ffffff"}));fe.position.copy(Ht).addScaledVector(Pt,ge(Ht,Pt)+.9).addScaledVector(Lt,-1.3),D.add(fe)}let B=new On,q=new On,W=new Gn,H=new rt(...dl),Q=new Le,ot=F(),Z={yaw:0,pitch:0,roll:0,x:0,y:0,z:0,lid:.56},K=null,st=(ut,ht,_t)=>ut.makeTranslation(H.x+Z.x*_t,H.y+Z.y*_t,H.z+Z.z*_t).multiply(Q.makeRotationFromQuaternion(ht)).multiply(Q.makeTranslation(-H.x,-H.y,-H.z));function nt(ut,ht,_t){ot.copy(ht.position),a.worldToLocal(ot).sub(H);let zt=ut%19,Gt={yaw:he(Math.atan2(ot.x,ot.z)/ls,-62,72),pitch:he(-Math.atan2(ot.y-6,Math.hypot(ot.x,ot.z))/ls*.75,-38,8),roll:4,x:0,y:0,z:0,lid:.56};if(!_t&&zt>6&&zt<13.5){let Ct=Math.sin(ut*7.2);Object.assign(Gt,{yaw:-60,pitch:46+Ct*7,roll:-14,x:-3.4,y:-3.2+Ct*.5,z:2.6,lid:.92})}else!_t&&zt>=13.5&&zt<16.5&&Object.assign(Gt,{yaw:66,pitch:-4,roll:0,lid:.36});!_t&&ut%4.3<.16&&(Gt.lid=1);let Lt=K===null||_t?1:1-Math.exp(-Math.min(.1,Math.max(0,ut-K))*(Gt.lid===1?40:5.5));K=ut;for(let Ct in Z)Z[Ct]=dt(Z[Ct],Gt[Ct],Ct==="lid"?Math.min(1,Lt*2.2):Lt);B.setFromEuler(W.set(Z.pitch*ls,Z.yaw*ls,Z.roll*ls,"YXZ")),q.identity().slerp(B,.69),st(o,B,1),_.matrix.copy(o),_.matrixWorldNeedsUpdate=!0,st(D.matrix,q,.69),D.matrixWorldNeedsUpdate=!0,k.forEach(({up:Ct,low:Pt})=>{Ct.rotation.x=dt(-.95,.42,Z.lid),Pt.rotation.x=dt(.8,.36,Z.lid)}),gp(x,_t?1.1:ut,1);for(let Ct of["position","normal","comb"])S.attributes[Ct].needsUpdate=!0;a.scale.set(1,1+(_t?0:.006*Math.sin(ut*2.1)),1)}let ft=F(),pt=.62+.5*Math.min(1.6,Math.hypot(u.x,u.z)/u.y),xt=F(-u.x,0,-u.z).normalize().multiplyScalar(pt-.62);return{move(ut,ht,_t,zt=1){ft.set(r.position.x,.2,r.position.z);let Gt=ft.distanceTo(ht.position),Lt=Gt/zt;if(r.visible=Gt<60,!r.visible)return!1;let Ct=Lt<2.4?Ga:Lt<4.5?10:Lt<9?6:Lt<18?4:2;p.forEach(Ht=>{Ht.geometry.instanceCount=Ht.geometry.userData.layers=Ct,Ht.geometry.attributes.layer.array.forEach((Y,ge,ee)=>ee[ge]=ge/(Ct-1)),Ht.geometry.attributes.layer.needsUpdate=Ht.userData.n!==Ct,Ht.userData.n=Ct}),z.visible=Lt<4.5,nt(ut,ht,_t);let Pt=ft.clone().project(ht);return!_t&&Gt<22&&Pt.z<1&&Math.abs(Pt.x)<1.25&&Math.abs(Pt.y)<1.4},middle:()=>F(r.position.x,.15,r.position.z).add(xt),reach:pt,size:()=>({triangles:p.reduce((ut,ht)=>ut+ht.geometry.index.count/3*ht.geometry.instanceCount,0),vertices:p.map(ut=>ut.geometry.attributes.position.count)})}}var CM={cloud:{top:"#93a1ad",low:"#cfd6da",light:"#eef2f4",power:1.5,fill:2.5,fog:1.3,haze:.34},rain:{top:"#76838e",low:"#aeb8be",light:"#dfe7ec",power:.85,fill:2.15,fog:2.5,haze:.62},snow:{top:"#a2adb7",low:"#d2d8dd",light:"#eef3f8",power:1.1,fill:2.2,fog:3.2,haze:.72}},Sp=F(.1,1,.07).normalize(),ml=i=>i==="rain"||i==="snow";function bp(i,t){let e=CM[t];if(!e)return{...i,cover:0,fog:1,haze:.18};let n=(s,r,a)=>"#"+new mt(s).lerp(new mt(r),a).getHexString();return{...i,top:n(i.top,e.top,.9),low:n(i.low,e.low,.92),sun:n(i.sun,e.light,.9),disc:"#000000",ground:n(i.ground,t==="snow"?"#c9ced4":"#a5a69f",.5),power:e.power,fill:e.fill,cover:1,fog:e.fog,haze:e.haze}}var IM=be.shadowmap_pars_fragment,PM=be.normal_fragment_maps;function wp(i,t){ii.prototype.defines=ml(i)?{["AIR_"+i.toUpperCase()]:""}:void 0;let e=ml(i),n=new mt(t.low),s=r=>`vec3(${[r.r,r.g,r.b].map(a=>a.toFixed(4)).join()})`;be.shadowmap_pars_fragment=IM+(e?`
    float airH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float airN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(airH(i),airH(i+vec2(1,0)),f.x),mix(airH(i+vec2(0,1)),airH(i+vec2(1,1)),f.x),f.y);}`:""),be.normal_fragment_maps=PM+(e?`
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
    #endif`:"")}var LM=(i,t,e)=>(t[0]-i[0])*(e[2]-i[2])-(t[2]-i[2])*(e[0]-i[0]);function DM(i){for(let[t,e]of[[.42,1],[1.7,-1]]){let n=[];if(i.forEach((s,r)=>{let a=i[(r+1)%i.length],o=(s[1]-t)*e,h=(a[1]-t)*e;if(o>=0&&n.push(s),o>=0!=h>=0){let c=o/(o-h);n.push([s[0]+(a[0]-s[0])*c,t,s[2]+(a[2]-s[2])*c])}}),n.length<2)return[];i=n}return i}function xu(i,t=[],e=()=>!0){let n=new Map,s=(o,h)=>{let c=Math.floor(o/.16),l=Math.floor(h/.16),u=(c>>5)*65536+(l>>5),f=n.get(u);f||n.set(u,f=new Uint8Array(1024)),f[(c&31)*32+(l&31)]=1};function r(o,h,c){let l=Math.min(o[1],h[1],c[1]),u=Math.max(o[1],h[1],c[1]);if(u<.42||l>1.7||!e(Math.min(o[0],h[0],c[0]),Math.min(o[2],h[2],c[2]),Math.max(o[0],h[0],c[0]),Math.max(o[2],h[2],c[2])))return;let f=l>=.42&&u<=1.7?[o,h,c]:DM([o,h,c]);for(let d=1;d<f.length-1||d===1&&f.length===2;d++){let m=[f[0],f[d],f[d+1]||f[d]],x=0,p=0;for(let v=0;v<3;v++){let b=Math.hypot(m[(v+1)%3][0]-m[v][0],m[(v+1)%3][2]-m[v][2]);b>x&&(x=b,p=v)}let g=m[p],_=m[(p+1)%3],y=m[(p+2)%3],M=Math.ceil(x/.16/.9)||1,S=Math.ceil(Math.abs(LM(g,_,y))/(x||1)/.16/.9);for(let v=0;v<=S;v++)for(let b=0;b<=M;b++){let w=S?v/S:0,E=b/M;s((g[0]*(1-E)+_[0]*E)*(1-w)+y[0]*w,(g[2]*(1-E)+_[2]*E)*(1-w)+y[2]*w)}if(f.length===2)break}}let a=o=>{let h=o.geometry?.attributes.position,c=o.geometry?.index;if(!o.isMesh||o.isInstancedMesh||!h)return;o.updateMatrixWorld();let l=o.matrixWorld.elements,u=h.array,f=h.itemSize,d=c?c.count:h.count,m=o.position.lengthSq()||o.rotation.x||o.rotation.y||o.scale.x!==1,x=p=>{let g=(c?c.array[p]:p)*f,_=u[g],y=u[g+1],M=u[g+2];return m?[l[0]*_+l[4]*y+l[8]*M+l[12],l[1]*_+l[5]*y+l[9]*M+l[13],l[2]*_+l[6]*y+l[10]*M+l[14]]:[_,y,M]};for(let p=0;p+2<d;p+=3)r(x(p),x(p+1),x(p+2))};for(let o of i)o.traverse(a);for(let o of t)for(let h=0;h<o.n;h++){let c=o.m[h*16+12],l=o.m[h*16+13],u=o.m[h*16+14];l>.42&&l<1.7&&e(c,u,c,u)&&s(c,u)}return{hit(o,h,c){let l=Math.floor((o-c)/.16),u=Math.floor((o+c)/.16),f=Math.floor((h-c)/.16),d=Math.floor((h+c)/.16);for(let m=l;m<=u;m++)for(let x=f;x<=d;x++)if(n.get((m>>5)*65536+(x>>5))?.[(m&31)*32+(x&31)]&&Math.hypot((m+.5)*.16-o,(x+.5)*.16-h)<=c)return!0;return!1},cells:()=>[...n].flatMap(([o,h])=>{let c=Math.floor((o+32768)/65536),l=o-c*65536,u=[];return h.forEach((f,d)=>{f&&u.push([(c*32+(d>>5)+.5)*.16,(l*32+(d&31)+.5)*.16])}),u})}}var NM={kiwi:Ia,rice:il},Ep=(i,t,e)=>Math.min(...i.slice(1).map(([n,s],r)=>{let[a,o]=i[r],h=n-a,c=s-o,l=he(((t-a)*h+(e-o)*c)/(h*h+c*c||1),0,1);return Math.hypot(t-a-h*l,e-o-c*l)})),UM=[{top:"#6f9fd2",low:"#dde8ee",sun:"#ffe6c4",power:4.2,fill:2.6,ground:"#cfc4ae",trees:"#8b8f86"},{top:"#7aaadb",low:"#e3eef3",sun:"#fff0d2",power:4.4,fill:2.8,ground:"#c3cba9",trees:"#86a07c"},{top:"#72a8de",low:"#e1edf4",sun:"#fff4dd",power:4.6,fill:2.7,ground:"#bac7a0",trees:"#6f9470"},{top:"#6fa5dc",low:"#deebf2",sun:"#fff5e2",power:4.6,fill:2.6,ground:"#b4c29b",trees:"#648a66"},{top:"#729fd4",low:"#e2eaed",sun:"#ffe6bf",power:4.4,fill:2.6,ground:"#cac3a4",trees:"#87906f"}];function OM(i,t,e={}){let n=new Kc({canvas:i,antialias:!0,stencil:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.shadowMap.enabled=!0,n.shadowMap.type=ws,n.shadowMap.autoUpdate=!1,n.toneMapping=fa,n.toneMappingExposure=.98;let s=t.site?dp(t):null,r=new Un(80,1,s?.18:.05,s?1700:900),a=1.5,o=Rd(),h=new Map,c=s||(NM[t.crop||"kiwi"]??cp(t)),l={trim:s?new mt("#cfcac0"):null,steel:new Fn({vertexColors:!0,shininess:60,specular:"#8a9094"}),wire:new ri({color:"#6f777a",transparent:!0,opacity:.7}),tuft:Cd(De(4)),weed:Yh(De(12)),weedFar:Yh(De(12),!0),water:new Fn({color:"#6d7f8a",specular:"#ffffff",shininess:220,transparent:!0,opacity:.8}),grass:Qn(new Ie({vertexColors:!0,side:Re}),{glow:.6,warm:[1.2,1.2,.6]}),plain:new Ie({vertexColors:!0,side:Re}),roof:new Ie({vertexColors:!0,map:o,side:Re}),film:new Ie({vertexColors:!0,side:Re,transparent:!0,opacity:.72,depthWrite:!1}),soil:(tt,lt)=>{let Vt=Math.round(tt*4)/4;return h.has(Vt)||h.set(Vt,Ta(Vt)),new Ie({map:h.get(Vt),color:l.earth(lt,tt)})},earth:(tt,lt=0)=>{if(t.soil!=="dark")return tt;let Vt=new mt(tt),Zt=1-he(lt,0,1)*.62,ie=Vt.r*.3+Vt.g*.6+Vt.b*.1;return Vt.lerp(new mt(ie,ie*1.02,ie*1.18),Zt*.86).multiplyScalar(dt(1,.31,Zt)),"#"+Vt.getHexString()}},u=null,f=null,d=0,m=new WeakMap,x=[],p=[],g=[],_=0,y=0,M=!1,S=[0,0],v=null,b=null,w=null,E=!0,T=0,I=1,L=[],R=null,A=null,V=0,z=0,k=1,N=0,U=0,G=0,D=0,B=t.stage,q=null,W=0;[t.field,...t.vegs||[]].forEach(tt=>tt&&ul(tt.ring,t.houses.map(lt=>lt.ring)));let{box:H,grid:Q,spots:ot,start:Z,pitch:K}=c.stands(t.field?.ring,(tt,lt)=>t.houses.some(Vt=>$e(Vt.ring,tt,lt)||Sn(Vt.ring,tt,lt)<.9));L=ot||Q.flat().filter(Boolean);function st(){u=null,clearTimeout(d),d=setTimeout(()=>{E&&!u&&!A&&Jt(R)},700),v?.traverse(St=>{St.isInstancedMesh&&St.dispose(),St.geometry&&!Object.values(l).includes(St.geometry)&&St.geometry.dispose()});let tt=B===t.stage,lt=tt?t.month:c.months[B],Vt=tt?t.weather:"",Zt=bp(UM[tt&&c.air?c.air(lt):c.airs[B]],Vt),ie=tt?t.state:{pruned:!0};v=new Gr;let _e=Zt.cover?Sp:Ld(lt),ue=new mt(Zt.low);wp(Vt,Zt),l.wet=ml(Vt),v.fog=new Vr(ue,(s?.0038:.0052)*Zt.fog);let ce=Pd(Zt.top,Zt.low,_e,Zt.disc||Zt.sun,Zt.cover);ce.frustumCulled=!1,ce.renderOrder=-1,v.add(ce),v.userData.dome=ce;let Ue=new aa(new mt(Zt.top).lerp(new mt("#ffffff"),.55),new mt(Zt.ground),Zt.fill);v.add(Ue),w=new la(Zt.sun,Zt.power);let Te=s?ft:Math.hypot(H.L,H.W)/2+4;w.position.copy(_e).multiplyScalar(120),w.castShadow=!0,w.shadow.mapSize.set(2048,2048),w.shadow.bias=-6e-4,w.shadow.normalBias=.012,Object.assign(w.shadow.camera,{left:-Te,right:Te,top:Te,bottom:-Te,near:20,far:220}),w.shadow.camera.updateProjectionMatrix(),v.add(w,w.target),w.userData.dir=_e;let C=s?1100:400,J=t.soil==="dark",ct=_n([[-C,-C],[C,-C],[C,C],[-C,C]],-.05,l.soil(J?.5:c.airs[B]?.6:.25,Zt.ground),.12);J&&ct.material.color.set(Zt.ground).lerp(new mt("#a9a79c"),.5).multiplyScalar(.62),v.add(ct),t.fields.forEach(St=>{let[Dt,Bt]=St.around&&c.land?.[B]||[St.color,St.grass??0];v.add(_n(St.ring,-.03,l.soil(Bt,Dt),.2))}),t.houses.forEach(St=>{try{if(St.look)return al(v,St.ring,St.type,St.look,l)}catch(Dt){console.warn(Dt)}tl(v,St.ring,St.type,l)});try{x=Jd(v,t.things,l,lt)}catch(St){x=[],console.warn(St)}p=[],g=l.wet?[]:(t.things||[]).filter(St=>St.kind==="cat"),Id(v,"#"+new mt(Zt.trees).lerp(ue,Zt.haze).getHexString(),F(0,0,0),...s?[430,1.7]:[]);let j={dir:_e,air:Zt},it={kit:l,month:lt,light:j};if(t.kiwis?.forEach((St,Dt)=>Ca(v,St,{...it,own:t.kiwiLooks?.[Dt],stage:c===Ia?B:Ra(lt),state:{pruned:!0},focus:null})),b=c.grow(v,t.field?.ring,{...it,own:t.field?.look,stage:B,state:ie,now:tt,focus:L.filter(St=>St.within)}),s){xt=!1,b.start(R),pt(),ht(),gt=null,vt>=0&&Xt(vt);return}b.low!==void 0&&L.forEach(St=>{St.within&&(St.y=b.low)}),t.vegs?.forEach(St=>b.group.push(...ka(v,St.ring,{...it,parts:St.parts.map(Dt=>tt?{crop:Dt.crop,stage:Dt.now,state:Dt.state}:{crop:Dt.crop,stage:Dt.year[lt-1],state:{}}),focus:null}).group)),t.rices?.forEach(St=>b.group.push(...Ua(v,St,{...it,stage:B,state:{},focus:null}).group)),n.shadowMap.needsUpdate=!0,_t(),n.render(v,r),nt()}let nt=()=>{let tt=[R,A?.next].filter(Boolean);for(let lt of x)lt.fill(tt);if(s)return b.fill(tt);b.group.forEach(lt=>lt.fill(tt))},ft=52;function pt(){q=R,w.target.position.set(R.x,0,R.z),w.position.copy(w.userData.dir).multiplyScalar(120).add(w.target.position),b.bare([R],ft),_t(),r.updateMatrixWorld(),b.cull(r,!0),n.shadowMap.needsUpdate=!0,n.render(v,r),nt()}let xt=!1,ut=tt=>!q||Math.hypot(R.x-q.x,R.z-q.z)>tt;function ht(){clearTimeout(W),!(!s||!E)&&(W=setTimeout(()=>{if(E){if(A||Ot.size||N||document.hidden)return ht();b.next(R)?(Pt(),ht()):xt||(xt=!0,pt(),Pt())}},xt?140:30))}function _t(){let tt=A?A.now:R;r.position.set(tt.x,tt.y+a+(A&&!t.still?.016*Math.sin(A.s*4.2)*Math.min(1,A.v):0),tt.z),r.rotation.set(z,V,0,"YXZ");let lt=he(2*Math.atan(Math.tan(31*Math.PI/180)/Math.max(.4,r.aspect))*180/Math.PI,62,88);r.fov=lt/k,r.updateProjectionMatrix(),v.userData.dome.position.copy(r.position)}function zt(tt){if(T=0,!E)return;let lt=Math.min(.05,(tt-D)/1e3||.016),Vt=M&&!A&&!N&&!U;if(D=tt,M=!1,A&&Ft(lt),N||U){let ue=Math.exp(-lt*5),ce=(1-ue)/5;V+=N*ce,z=he(z+U*ce,-1.35,1.35),N*=ue,U*=ue,Math.hypot(N,U)<.02&&(N=U=0)}_t(),s&&r.updateMatrixWorld(),!_&&g.some(Gt)&&Lt();let Zt=p.filter(ue=>ue.move(tt/1e3,r,t.still,k)),ie=Vt&&Zt.length===1?Ct(Zt[0]):null;if(ie){let[ue,ce,Ue,Te]=ie,C=i.clientWidth,J=i.clientHeight;r.setViewOffset(C,J,ue,ce,Ue,Te),n.setViewport(ue,J-ce-Te,Ue,Te),n.setScissor(ue,J-ce-Te,Ue,Te),n.setScissorTest(!0)}s&&b.cull(r);let _e=performance.now();n.render(v,r),S[ie?1:0]++,ie?(r.clearViewOffset(),n.setViewport(0,0,i.clientWidth,i.clientHeight),n.setScissorTest(!1)):e.turn?.(Y()),(A||N)&&(G=lt>.045&&performance.now()-_e<400?G+1:Math.max(0,G-1),G>14&&I>.6&&(I-=.2,G=0,Ht())),A||N||U?Pt():Zt.length&&(clearTimeout(y),y=setTimeout(()=>{T||!E||(Pt(),M=!0)},34))}let Gt=tt=>Math.hypot(tt.at[0]-r.position.x,tt.at[1]+r.position.z)<60;function Lt(){_=setTimeout(()=>{if(_=0,!E||!g.some(Gt))return;if(A||Ot.size||N||!gu())return Lt();let tt=g.find(Gt);g.splice(g.indexOf(tt),1),p.push(vp(v,tt,{dir:w.userData.dir})),Pt()},30)}function Ct(tt){let lt=i.clientWidth,Vt=i.clientHeight,Zt=n.getPixelRatio(),ie=tt.middle(),_e=ie.distanceTo(r.position),ue=ie.project(r),ce=tt.reach/Math.max(.3,Math.sqrt(Math.max(.01,_e*_e-tt.reach*tt.reach)))/Math.tan(r.fov*Math.PI/360)*Vt/2*1.25+6,Ue=St=>Math.floor(Math.max(0,St)*Zt)/Zt,Te=(ue.x+1)/2*lt,C=(1-ue.y)/2*Vt,J=Ue(Te-ce),ct=Ue(C-ce),j=Math.min(lt,Ue(Te+ce)),it=Math.min(Vt,Ue(C+ce));return j-J>4&&it-ct>4?[J,ct,j-J,it-ct]:null}let Pt=()=>{M=!1,!T&&E&&(!A&&!N&&!U&&(D=performance.now()-16),T=requestAnimationFrame(zt))};function Ht(){let tt=i.clientWidth||1,lt=i.clientHeight||1;n.setPixelRatio(Math.min(devicePixelRatio||1,2)*I*(tt*lt>9e5?.8:1)),n.setSize(tt,lt,!1),r.aspect=tt/lt,v&&_t(),Pt()}let Y=()=>({x:A?A.now.x:R.x,y:-(A?A.now.z:R.z),yaw:V,pitch:z,within:R.within,moving:!!A,roof:ee(A?A.now:R)}),ge=[...t.houses,...t.site?.plots.filter(tt=>tt.house)||[],...(t.things||[]).filter(tt=>tt.kind==="canopy"),...t.field?.house?[t.field]:[]].map(tt=>tt.ring),ee=({x:tt,z:lt})=>ge.some(Vt=>$e(Vt,tt,-lt)),fe=.4,At=.42,se=14;function Nt(tt,lt){if(!f){let Zt=new Map(L.map((ie,_e)=>[ie,_e]));f=L.flatMap((ie,_e)=>ie.links.filter(ue=>Zt.get(ue)>_e).map(ue=>[ie,ue])),f.length||(f=L.map(ie=>[ie,ie]))}let Vt={d:1/0};for(let[Zt,ie]of f){let _e=ie.x-Zt.x,ue=ie.z-Zt.z,ce=he(((tt-Zt.x)*_e+(lt-Zt.z)*ue)/(_e*_e+ue*ue||1),0,1),Ue=Math.hypot(tt-Zt.x-_e*ce,lt-Zt.z-ue*ce);Ue<Vt.d&&(Vt={d:Ue,a:Zt,b:ie,t:ce})}return Vt}function Jt(tt){if(!u){let lt=L.map(ce=>ce.x),Vt=L.map(ce=>ce.z),Zt=s?se+4:6,ie=[Math.min(...lt)-Zt,Math.min(...Vt)-Zt],_e=[Math.max(...lt)+Zt,Math.max(...Vt)+Zt],ue=(ce,Ue,Te,C)=>Te>ie[0]&&ce<_e[0]&&C>ie[1]&&Ue<_e[1]&&Te-ce<300&&C-Ue<300;u=xu(v.children.filter(ce=>ce.isMesh&&ce!==v.userData.dome),x,ue)}return[u,...s?b.bodies(tt,3).map(lt=>(m.has(lt)||m.set(lt,xu([lt])),m.get(lt))):[]]}let X=(tt,lt)=>t.field?$e(t.field.ring,tt,-lt):!1;function P(tt,lt,Vt){let{d:Zt}=Nt(tt,lt);return Zt<At?!0:(s?Zt<se||t.site.rings.some(ie=>$e(ie,tt,-lt)||Sn(ie,tt,-lt)<2.5):Zt<.9||X(tt,lt))?!Vt.some(ie=>ie.hit(tt,lt,fe)):!1}let at=({x:tt,z:lt,y:Vt=0})=>({x:tt,z:lt,y:Vt,within:!s&&X(tt,lt)});function Ft(tt){let lt=A,[Vt,Zt]=lt.hold,ie=1-Math.exp(-tt*9),_e=Math.sin(V),ue=Math.cos(V);!Ot.size&&Vt&&(V-=Vt*he(Zt+.6,0,1)*1.5*tt),lt.vx=dt(lt.vx,(ue*Vt-_e*Zt)*lt.top,ie),lt.vz=dt(lt.vz,(-_e*Vt-ue*Zt)*lt.top,ie);let ce=Math.hypot(lt.vx,lt.vz)*tt,Ue=Math.atan2(lt.vz,lt.vx),{x:Te,z:C}=lt.now,J=Jt(lt.now),ct=!P(Te,C,J),j=null;for(let Qt of ce>1e-5?[0,.3,.6,.9,1.15,1.35]:[]){for(let de of Qt?[Qt*lt.side,-Qt*lt.side]:[0]){let Ae=ce*Math.cos(de),te=[Te+Math.cos(Ue+de)*Ae,C+Math.sin(Ue+de)*Ae];if(ct||P(...te,J)){j=te,de&&(lt.side=Math.sign(de));break}}if(j)break}let it=j?Math.hypot(j[0]-Te,j[1]-C):0,[St,Dt]=j||[Te,C],Bt=Nt(St,Dt),Kt=dt(Bt.a.y||0,Bt.b.y||0,Bt.t);if(j||(lt.vx=lt.vz=0),lt.s+=it,lt.v=it/tt/lt.top*1.2,lt.now={x:St,z:Dt,y:dt(lt.now.y,Kt,1-Math.exp(-tt*6))},!Vt&&!Zt&&Math.hypot(lt.vx,lt.vz)<.12)return Wt(at(lt.now));if(Math.hypot(St-R.x,Dt-R.z)>1.8){let Qt=Math.hypot(lt.vx,lt.vz)||1;R=at(lt.now),lt.next={x:St+lt.vx/Qt*3,z:Dt+lt.vz/Qt*3},b.near?.(R),ut(26)&&s?pt():nt()}}function wt(tt,lt){if(!A){if(!tt&&!lt)return;N=U=0,A={hold:[0,0],vx:0,vz:0,s:0,v:0,side:1,top:s?4:2.6,now:{x:R.x,y:R.y,z:R.z}},e.move?.(Y())}A.hold=[tt,lt],Pt()}function Wt(tt){R=tt,A=null,b.near?.(R),s&&ut(11)?pt():nt(),vt>=0&&Xt(vt),ht(),Pt()}function Yt(tt,lt){let Vt=F(tt/i.clientWidth*2-1,1-lt/i.clientHeight*2,.5).unproject(r).sub(r.position),Zt=Math.hypot(Vt.x,Vt.z)||1,[ie,_e,ue]=[Vt.x/Zt,-Vt.z/Zt,Vt.y/Zt],[ce,Ue,Te]=[r.position.x,-r.position.z,r.position.y],C=(j,it)=>{let St=[0,it].map(Dt=>(Dt-Te)/ue).filter(Dt=>Dt>0&&Dt<90&&$e(j,ce+ie*Dt,Ue+_e*Dt));return j.forEach(([Dt,Bt],Kt)=>{let[Qt,de]=j[(Kt+1)%j.length],Ae=Qt-Dt,te=de-Bt,Ce=ie*te-_e*Ae,Ke=((Dt-ce)*te-(Bt-Ue)*Ae)/Ce,qe=((Dt-ce)*_e-(Bt-Ue)*ie)/Ce,We=Te+ue*Ke;Ce&&Ke>0&&Ke<90&&qe>=0&&qe<=1&&We>=0&&We<=it&&St.push(Ke)}),Math.min(...St)},J=t.site.picks.map((j,it)=>({i:it,t:C(j.ring,j.high),own:j.own})).filter(j=>j.t<90).sort((j,it)=>j.t-it.t)[0],ct=Math.min(...t.houses.map(j=>C(j.ring,3)));if(!J&&ue<0){let j=-Te/ue,it=[ce+ie*j,Ue+_e*j],St=j<22&&ct>j&&!s.roads.some(Dt=>Dt.walk!==!1&&Ep(Dt.line,...it)<Dt.wide/2)?t.site.picks.findIndex(Dt=>Dt.own&&Ep([...Dt.ring,Dt.ring[0]],...it)<1.3):-1;if(St>=0)return{i:St,x:it[0],y:it[1],h:0}}return J?.own&&ct>J.t-.3?{i:J.i,x:ce+ie*J.t,y:Ue+_e*J.t,h:Math.max(0,Te+ue*J.t)}:null}let gt=null,vt=-1;function Xt(tt=-1){if(gt&&(gt.removeFromParent(),gt.geometry.dispose(),gt.material.dispose(),gt=null),vt=tt,tt<0||!s)return Pt();let lt=new xe,Vt=new mt(1,1,1),Zt=F(0,1,0),{ring:ie}=t.site.picks[tt],_e=.045+.006*Math.min(60,Math.min(...ie.map(([ue,ce])=>Math.hypot(ue-R.x,ce+R.z))));ie.forEach(([ue,ce],Ue)=>{let[Te,C]=ie[(Ue+1)%ie.length],J=Math.hypot(Te-ue,C-ce)||1,ct=(Te-ue)/J*_e,j=(C-ce)/J*_e,it=lt.p.length/3;[[ue-ct,ce-j,1],[Te+ct,C+j,1],[Te+ct,C+j,-1],[ue-ct,ce-j,-1]].forEach(([St,Dt,Bt])=>lt.vertex(F(St-j*Bt,.06,-(Dt+ct*Bt)),Zt,0,0,Vt)),lt.i.push(it,it+1,it+2,it,it+2,it+3)}),gt=new me(lt.done(),new si({color:"#ffc23d",transparent:!0,opacity:.9,depthTest:!1,side:Re,fog:!1,toneMapped:!1})),gt.renderOrder=19,gt.frustumCulled=!1,v.add(gt),Pt()}function $(tt,lt){if(!s||!e.pick)return;let Vt=Yt(tt,lt);if(e.held?.())return e.pick(Vt);Vt&&(A&&(A.hold=[0,0]),e.pick(Vt))}let bt=([tt,lt])=>P(tt,-lt,Jt({x:tt,z:-lt}))?at({x:tt,z:-lt,y:Nt(tt,-lt).a.y||0}):null;function Mt({ring:tt,at:lt,same:Vt}){let Zt=Vt&&bt(Vt),ie=Zt?{spot:Zt,yaw:V}:tt?s.stop(tt):(([_e,ue])=>{let ce=[...L].sort((Te,C)=>Math.hypot(Te.x-_e,Te.z+ue)-Math.hypot(C.x-_e,C.z+ue))[0],Ue=ce.links.map(Te=>({q:Te,d:Math.abs(qt(ce,Te))})).sort((Te,C)=>Te.d-C.d)[0]?.q;return{spot:ce,yaw:Ue?Math.atan2(-(Ue.x-ce.x),-(Ue.z-ce.z)):V}})(lt||Vt);return A=null,N=U=0,V=ie.yaw,z=K(),k=1,Wt(ie.spot),Y()}let qt=(tt,lt)=>{let Vt=Math.atan2(-(lt.x-tt.x),-(lt.z-tt.z))-V;return Math.atan2(Math.sin(Vt),Math.cos(Vt))},Ot=new Map,kt=0,ae=0,Me=null,Ut=[],oe=[0,0],ve=()=>r.fov*Math.PI/180/(i.clientHeight||1),$t=tt=>{i.setPointerCapture?.(tt.pointerId),Ot.set(tt.pointerId,[tt.clientX,tt.clientY]),Ot.size===1?(kt=0,ae=performance.now(),Ut=[],oe=[tt.clientX,tt.clientY]):kt=99,N=U=0,Me=null},Ge=tt=>{let lt=Ot.get(tt.pointerId);if(!lt)return;if(Ot.set(tt.pointerId,[tt.clientX,tt.clientY]),Ot.size===2){let[ie,_e]=[...Ot.values()],ue=Math.hypot(ie[0]-_e[0],ie[1]-_e[1]);Me?k=he(Me.zoom*ue/Me.l,.85,3):Me={l:ue,zoom:k},Pt();return}let Vt=tt.clientX-lt[0],Zt=tt.clientY-lt[1];kt=Math.max(kt,Math.hypot(tt.clientX-oe[0],tt.clientY-oe[1])),V+=Vt*ve(),z=he(z+Zt*ve(),-1.35,1.35),Ut.push([performance.now(),Vt*ve(),Zt*ve()]),Ut=Ut.filter(ie=>performance.now()-ie[0]<90),Pt()},an=tt=>{if(Ot.delete(tt.pointerId)&&(Me=null,!(Ot.size||tt.type==="pointercancel"))){if(kt<14){let lt=i.getBoundingClientRect();performance.now()-ae<700&&$(tt.clientX-lt.left,tt.clientY-lt.top);return}if(Ut.length>1){let lt=Math.max(.02,(performance.now()-Ut[0][0])/1e3);N=he(Ut.reduce((Vt,Zt)=>Vt+Zt[1],0)/lt,-6,6),U=he(Ut.reduce((Vt,Zt)=>Vt+Zt[2],0)/lt,-4,4),t.still&&(N=U=0),Pt()}}},Mi=tt=>{tt.preventDefault(),k=he(k*Math.exp(-tt.deltaY*.0012),.85,3),Pt()},Ha=tt=>{tt.preventDefault(),e.lost?.()};i.addEventListener("pointerdown",$t),i.addEventListener("pointermove",Ge),i.addEventListener("pointerup",an),i.addEventListener("pointercancel",an),i.addEventListener("wheel",Mi,{passive:!1}),i.addEventListener("webglcontextlost",Ha);let Ns=new ResizeObserver(Ht);Ns.observe(i);let br=s&&(t.visit?.ring?s.stop(t.visit.ring):null),[Wa,Xa]=t.start||t.visit?.at||[0,0],yi=tt=>Math.hypot(tt.x-Wa,tt.z+Xa),us=(tt=>tt.sort((lt,Vt)=>yi(lt)-yi(Vt))[0]);if(R=br?br.spot:Z||s?us([...L]):us(L.filter(tt=>tt.within))||us([...L]),!R)throw Error("\u7ACB\u3066\u308B\u5834\u6240\u304C\u3042\u308A\u307E\u305B\u3093");let qa=[H.a,H.a+Math.PI].map(tt=>[Math.cos(tt),Math.sin(tt)]),Ya=(s?[]:t.houses).map(tt=>[tt.ring.reduce((lt,Vt)=>lt+Vt[0],0)/tt.ring.length,tt.ring.reduce((lt,Vt)=>lt+Vt[1],0)/tt.ring.length]),Yi=qa.sort((tt,lt)=>{let Vt=Zt=>Ya.reduce((ie,_e)=>ie+(_e[0]*Zt[0]+_e[1]*Zt[1])/Math.hypot(..._e,1),0);return Vt(lt)-Vt(tt)})[0];if(V=t.yaw??br?.yaw??Math.atan2(-Yi[0],Yi[1])+.12,Z&&!t.start){let tt=Z(Yi);R=tt.spot,V=tt.yaw}if(z=t.pitch??(i.clientWidth>i.clientHeight?Math.min(0,K(t.stage)):K(t.stage)),Ht(),st(),!s&&t.start){let tt=bt(t.start);tt&&(R=tt,nt(),Pt())}return e.turn?.(Y()),{where:Y,redraw:Pt,visit:Mt,stick:wt,solid:()=>Jt(R).flatMap(tt=>tt.cells()).map(([tt,lt])=>[tt,-lt]),free:(tt,lt)=>P(tt,-lt,Jt({x:tt,z:-lt})),renew(tt,lt){t.site.plots[tt]=lt,B!==t.stage?(B=t.stage,st()):(b.renew(tt,lt,R),pt()),Pt()},put(tt,lt){R={x:tt,z:-lt,y:0,within:!1},A=null,b.near(R),pt(),Pt()},mark:Xt,face({x:tt,y:lt,h:Vt=0},Zt=.5){let ie=A?.now||R,_e=Math.max(.6,Math.hypot(tt-ie.x,lt+ie.z)),ue=Math.atan2(-(tt-ie.x),lt+ie.z)-V,ce=Math.atan2(Math.sin(ue),Math.cos(ue)),Ue=he(Math.atan2(Vt-a,_e)-Math.atan((1-2*Zt)*Math.tan(r.fov*Math.PI/360)),-1.1,.3);return t.still?(V+=ce,z=Ue,N=U=0):(N=ce*5,U=(Ue-z)*5),Pt(),Ue},grab(tt){$t(tt),kt=99},busy:()=>!!A,roads:s?.roads,box:s?H:null,look(tt,lt,Vt=k){V=tt,z=lt,k=Vt,N=U=0,Pt()},point(tt,lt,Vt=2){let Zt=F(tt,Vt,-lt).project(r);return{x:(Zt.x+1)/2*i.clientWidth,y:(1-Zt.y)/2*i.clientHeight,seen:Zt.z<1&&Math.abs(Zt.x)<1&&Math.abs(Zt.y)<1}},turn(tt){t.still?V+=tt:N+=tt*5,Pt()},stand(tt,lt){return R=Q?.[tt]?.[lt]||L[tt]||R,A=null,nt(),Pt(),Y()},size:()=>({pace:A?Math.hypot(A.vx,A.vz):0,grid:Q?Q.map(tt=>tt.map(lt=>lt?lt.within?2:1:0)):L.map(tt=>[tt.x,-tt.z,tt.within?2:1,tt.links.map(lt=>L.indexOf(lt))]),here:L.indexOf(R),info:n.info.render,drawn:[...S],pets:p.map(tt=>tt.size()),memory:n.info.memory,quality:I}),stage(tt){tt!==B&&(B=tt,st(),Pt())},weather(tt){if((tt||"")!==(t.weather||"")){t.weather=tt,v.traverse(lt=>{lt.material&&[lt.material].flat().forEach(Vt=>Vt.dispose())});for(let lt of Object.values(l))lt?.isMaterial&&lt.dispose();st(),Pt()}},update(tt){t.state=tt,B=t.stage,st(),Pt()},close(){E=!1,clearTimeout(W),clearTimeout(d),clearTimeout(y),clearTimeout(_),cancelAnimationFrame(T),Ns.disconnect(),n.dispose(),n.forceContextLoss()}}}return Ip(FM);})();
