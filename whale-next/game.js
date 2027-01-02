var op="188";var lp=0,Lh=1,cp=2;var Ba=1,hp=2,Kr=3,jr=0,Pn=1,rn=2,tr=0,ka=1,za=2,Dh=3,Nh=4,wl=5;var ys=100,up=101,fp=102,dp=103,pp=104,mp=200,Tl=201,gp=202,_p=203,vp=204,Al=205,xp=206,yp=207,Mp=208,Sp=209,bp=210,wp=211,Tp=212,Ap=213,Ep=214,Rp=0,Cp=1,Pp=2,Uh=3,Ip=4,Lp=5,Dp=6,Np=7,Up=0,Fp=1,Op=2,Ai=0,Fh=1,Oh=2,Bh=3,Ga=4,kh=5,zh=6,Gh=7;var er=301,Ms=302,Ha=303,Va=304,Bp=1000,El=1001,kp=1002,$n=1003,Rl=1004;var Hh=1005;var Mn=1006,zp=1007;var Ss=1008;var gi=1009,Gp=1010,Hp=1011,Wa=1012,Vh=1013,bs=1014,Ei=1015,Ri=1016,Wh=1017,qh=1018,nr=1020,Vp=35902,Wp=35899,qp=1021,Xp=1022,Yi=1023,ir=1026,Zi=1027,$p=1028,Xh=1029,sr=1030,$h=1031;var Yh=1033,Cl=33776,Pl=33777,Il=33778,Ll=33779,Zh=35840,Jh=35841,Kh=35842,jh=35843,Qh=36196,tu=37492,eu=37496,nu=37488,iu=37489,Dl=37490,su=37491,ru=37808,au=37809,ou=37810,lu=37811,cu=37812,hu=37813,uu=37814,fu=37815,du=37816,pu=37817,mu=37818,gu=37819,_u=37820,vu=37821,xu=36492,yu=36494,Mu=36495,Su=36283,bu=36284,Nl=36285,wu=36286;var Tu=0,Yp=1,rr="",Ji="srgb",Au="srgb-linear",Eu="linear",Oe="srgb";var Zp=512,Jp=513,Kp=514,Ru=515,jp=516,Qp=517,Cu=518,Pu=519;var ws=35048;var Iu="300 es",Lu=2000;function f_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var d_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")d_.Float16Array=Float16Array;function p_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function $r(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function tm(){let t=$r("canvas");return t.style.display="block",t}var Md={},Yr=null;function Du(...t){let e="THREE."+t.shift();if(Yr)Yr("log",e,...t);else console.log(e,...t)}function em(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ie(...t){t=em(t);let e="THREE."+t.shift();if(Yr)Yr("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Kt(...t){t=em(t);let e="THREE."+t.shift();if(Yr)Yr("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function ni(...t){let e=t.join(" ");if(e in Md)return;Md[e]=!0,ie(...t)}function nm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var im={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ki{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,Ia=Math.PI/180,Zr=180/Math.PI;function ar(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[t&255]+Rn[t>>8&255]+Rn[t>>16&255]+Rn[t>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[n&63|128]+Rn[n>>8&255]+"-"+Rn[n>>16&255]+Rn[n>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function me(t,e,n){return Math.max(e,Math.min(n,t))}function Nu(t,e){return(t%e+e)%e}function m_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function g_(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function La(t,e,n){return(1-n)*t+n*e}function __(t,e,n,i){return La(t,e,1-Math.exp(-n*i))}function v_(t,e=1){return e-Math.abs(Nu(t,e*2)-e)}function x_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function y_(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function M_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function S_(t,e){return t+Math.random()*(e-t)}function b_(t){return t*(0.5-Math.random())}function w_(t){if(t!==void 0)Sd=t;let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T_(t){return t*Ia}function A_(t){return t*Zr}function E_(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function R_(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function qa(t){return Math.pow(2,Math.floor(Math.log2(t)))}function C_(t,e,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":t.set(o*h,l*f,l*u,o*c);break;case"YZY":t.set(l*u,o*h,l*f,o*c);break;case"ZXZ":t.set(l*f,l*u,o*h,o*c);break;case"XZX":t.set(o*h,l*_,l*d,o*c);break;case"YXY":t.set(l*d,o*h,l*_,o*c);break;case"ZYZ":t.set(l*_,l*d,o*h,o*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Uu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function rm(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Uu(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Xa={DEG2RAD:Ia,RAD2DEG:Zr,generateUUID:ar,clamp:me,euclideanModulo:Nu,mapLinear:m_,inverseLerp:g_,lerp:La,damp:__,pingpong:v_,smoothstep:x_,smootherstep:y_,randInt:M_,randFloat:S_,randFloatSpread:b_,seededRandom:w_,degToRad:T_,radToDeg:A_,isPowerOfTwo:E_,ceilPowerOfTwo:R_,floorPowerOfTwo:qa,setQuaternionFromProperEuler:C_,normalize:rm,denormalize:sm};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ji{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],f=s[r+0],u=s[r+1],d=s[r+2],_=s[r+3];if(h!==_||o!==f||l!==u||c!==d){let x=o*f+l*u+c*d+h*_;if(x<0)f=-f,u=-u,d=-d,_=-_,x=-x;let g=1-a;if(x<0.9995){let m=Math.acos(x),S=Math.sin(m);g=Math.sin(g*m)/S,a=Math.sin(a*m)/S,o=o*g+f*a,l=l*g+u*a,c=c*g+d*a,h=h*g+_*a}else{o=o*g+f*a,l=l*g+u*a,c=c*g+d*a,h=h*g+_*a;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],f=s[r+1],u=s[r+2],d=s[r+3];return t[e]=a*d+c*h+o*u-l*f,t[e+1]=o*d+c*f+l*h-a*u,t[e+2]=l*d+c*u+a*f-o*h,t[e+3]=c*d-a*h-o*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),f=o(n/2),u=o(i/2),d=o(s/2);switch(r){case"XYZ":this._x=f*c*h+l*u*d,this._y=l*u*h-f*c*d,this._z=l*c*d+f*u*h,this._w=l*c*h-f*u*d;break;case"YXZ":this._x=f*c*h+l*u*d,this._y=l*u*h-f*c*d,this._z=l*c*d-f*u*h,this._w=l*c*h+f*u*d;break;case"ZXY":this._x=f*c*h-l*u*d,this._y=l*u*h+f*c*d,this._z=l*c*d+f*u*h,this._w=l*c*h-f*u*d;break;case"ZYX":this._x=f*c*h-l*u*d,this._y=l*u*h+f*c*d,this._z=l*c*d-f*u*h,this._w=l*c*h+f*u*d;break;case"YZX":this._x=f*c*h+l*u*d,this._y=l*u*h+f*c*d,this._z=l*c*d-f*u*h,this._w=l*c*h-f*u*d;break;case"XZY":this._x=f*c*h-l*u*d,this._y=l*u*h-f*c*d,this._z=l*c*d+f*u*h,this._w=l*c*h+f*u*d;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],f=n+a+h;if(f>0){let u=0.5/Math.sqrt(f+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ih=new B,bd=new ji;class ce{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],f=n[2],u=n[5],d=n[8],_=i[0],x=i[3],g=i[6],m=i[1],S=i[4],b=i[7],M=i[2],w=i[5],E=i[8];return s[0]=r*_+a*m+o*M,s[3]=r*x+a*S+o*w,s[6]=r*g+a*b+o*E,s[1]=l*_+c*m+h*M,s[4]=l*x+c*S+h*w,s[7]=l*g+c*b+h*E,s[2]=f*_+u*m+d*M,s[5]=f*x+u*S+d*w,s[8]=f*g+u*b+d*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*r-a*l,f=a*o-c*s,u=l*s-r*o,d=e*h+n*f+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=h*_,t[1]=(i*l-c*n)*_,t[2]=(a*n-i*r)*_,t[3]=f*_,t[4]=(c*e-i*o)*_,t[5]=(i*s-a*e)*_,t[6]=u*_,t[7]=(n*o-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var sh=new ce,wd=new ce().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Td=new ce().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function P_(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:wd,fromXYZ:Td,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:wd,fromXYZ:Td,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var Ee=P_();function Xi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Xr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Ir;class Fu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Ir===void 0)Ir=$r("canvas");Ir.width=t.width,Ir.height=t.height;let i=Ir.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Xi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Xi(e[n]/255)*255);else e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var I_=0;class $a{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(rh(i[r].image));else s.push(rh(i[r]))}else s=rh(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function rh(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Fu.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return ie("Texture: Unable to serialize Texture."),{}}var L_=0,ah=new B;class xn extends Ki{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=xn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=ar(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=300;xn.DEFAULT_ANISOTROPY=1;class Ue{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],c=o[4],h=o[8],f=o[1],u=o[5],d=o[9],_=o[2],x=o[6],g=o[10];if(Math.abs(c-f)<0.01&&Math.abs(h-_)<0.01&&Math.abs(d-x)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(h+_)<0.1&&Math.abs(d+x)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,b=(u+1)/2,M=(g+1)/2,w=(c+f)/4,E=(h+_)/4,p=(d+x)/4;if(S>b&&S>M)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=w/n,s=E/n;else if(b>M)if(b<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(b),n=w/i,s=p/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=E/s,i=p/s;return this.set(n,i,s,e),this}let m=Math.sqrt((x-d)*(x-d)+(h-_)*(h-_)+(f-c)*(f-c));if(Math.abs(m)<0.001)m=1;return this.x=(x-d)/m,this.y=(h-_)/m,this.z=(f-c)/m,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ou extends Ki{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new xn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new $a(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Ou{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Ul extends xn{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bu extends xn{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Ie{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,h,f,u,d,_,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,h,f,u,d,_,x)}set(t,e,n,i,s,r,a,o,l,c,h,f,u,d,_,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=f,g[3]=u,g[7]=d,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Lr.setFromMatrixColumn(t,0).length(),s=1/Lr.setFromMatrixColumn(t,1).length(),r=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=r*c,u=r*h,d=a*c,_=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=u+d*l,e[5]=f-_*l,e[9]=-a*o,e[2]=_-f*l,e[6]=d+u*l,e[10]=r*o}else if(t.order==="YXZ"){let f=o*c,u=o*h,d=l*c,_=l*h;e[0]=f+_*a,e[4]=d*a-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=u*a-d,e[6]=_+f*a,e[10]=r*o}else if(t.order==="ZXY"){let f=o*c,u=o*h,d=l*c,_=l*h;e[0]=f-_*a,e[4]=-r*h,e[8]=d+u*a,e[1]=u+d*a,e[5]=r*c,e[9]=_-f*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let f=r*c,u=r*h,d=a*c,_=a*h;e[0]=o*c,e[4]=d*l-u,e[8]=f*l+_,e[1]=o*h,e[5]=_*l+f,e[9]=u*l-d,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let f=r*o,u=r*l,d=a*o,_=a*l;e[0]=o*c,e[4]=_-f*h,e[8]=d*h+u,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=u*h+d,e[10]=f-_*h}else if(t.order==="XZY"){let f=r*o,u=r*l,d=a*o,_=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=f*h+_,e[5]=r*c,e[9]=u*h-d,e[2]=d*h-u,e[6]=a*c,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D_,t,N_)}lookAt(t,e,n){let i=this.elements;if(qn.subVectors(t,e),qn.lengthSq()===0)qn.z=1;if(qn.normalize(),ms.crossVectors(n,qn),ms.lengthSq()===0){if(Math.abs(n.z)===1)qn.x+=0.0001;else qn.z+=0.0001;qn.normalize(),ms.crossVectors(n,qn)}return ms.normalize(),qo.crossVectors(qn,ms),i[0]=ms.x,i[4]=qo.x,i[8]=qn.x,i[1]=ms.y,i[5]=qo.y,i[9]=qn.y,i[2]=ms.z,i[6]=qo.z,i[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],f=n[9],u=n[13],d=n[2],_=n[6],x=n[10],g=n[14],m=n[3],S=n[7],b=n[11],M=n[15],w=i[0],E=i[4],p=i[8],v=i[12],y=i[1],T=i[5],A=i[9],P=i[13],L=i[2],D=i[6],z=i[10],H=i[14],U=i[3],Y=i[7],W=i[11],Q=i[15];return s[0]=r*w+a*y+o*L+l*U,s[4]=r*E+a*T+o*D+l*Y,s[8]=r*p+a*A+o*z+l*W,s[12]=r*v+a*P+o*H+l*Q,s[1]=c*w+h*y+f*L+u*U,s[5]=c*E+h*T+f*D+u*Y,s[9]=c*p+h*A+f*z+u*W,s[13]=c*v+h*P+f*H+u*Q,s[2]=d*w+_*y+x*L+g*U,s[6]=d*E+_*T+x*D+g*Y,s[10]=d*p+_*A+x*z+g*W,s[14]=d*v+_*P+x*H+g*Q,s[3]=m*w+S*y+b*L+M*U,s[7]=m*E+S*T+b*D+M*Y,s[11]=m*p+S*A+b*z+M*W,s[15]=m*v+S*P+b*H+M*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],f=t[10],u=t[14],d=t[3],_=t[7],x=t[11],g=t[15],m=o*u-l*f,S=a*u-l*h,b=a*f-o*h,M=r*u-l*c,w=r*f-o*c,E=r*h-a*c;return e*(_*m-x*S+g*b)-n*(d*m-x*M+g*w)+i*(d*S-_*M+g*E)-s*(d*b-_*w+x*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],f=t[10],u=t[11],d=t[12],_=t[13],x=t[14],g=t[15],m=e*a-n*r,S=e*o-i*r,b=e*l-s*r,M=n*o-i*a,w=n*l-s*a,E=i*l-s*o,p=c*_-h*d,v=c*x-f*d,y=c*g-u*d,T=h*x-f*_,A=h*g-u*_,P=f*g-u*x,L=m*P-S*A+b*T+M*y-w*v+E*p;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(a*P-o*A+l*T)*D,t[1]=(i*A-n*P-s*T)*D,t[2]=(_*E-x*w+g*M)*D,t[3]=(f*w-h*E-u*M)*D,t[4]=(o*y-r*P-l*v)*D,t[5]=(e*P-i*y+s*v)*D,t[6]=(x*b-d*E-g*S)*D,t[7]=(c*E-f*b+u*S)*D,t[8]=(r*A-a*y+l*p)*D,t[9]=(n*y-e*A-s*p)*D,t[10]=(d*w-_*b+g*m)*D,t[11]=(h*b-c*w-u*m)*D,t[12]=(a*v-r*T-o*p)*D,t[13]=(e*T-n*v+i*p)*D,t[14]=(_*S-d*M-x*m)*D,t[15]=(c*M-h*S+f*m)*D,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,h=a+a,f=s*l,u=s*c,d=s*h,_=r*c,x=r*h,g=a*h,m=o*l,S=o*c,b=o*h,{x:M,y:w,z:E}=n;return i[0]=(1-(_+g))*M,i[1]=(u+b)*M,i[2]=(d-S)*M,i[3]=0,i[4]=(u-b)*w,i[5]=(1-(f+g))*w,i[6]=(x+m)*w,i[7]=0,i[8]=(d+S)*E,i[9]=(x-m)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Lr.set(i[0],i[1],i[2]).length(),a=Lr.set(i[4],i[5],i[6]).length(),o=Lr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;fi.copy(this);let l=1/r,c=1/a,h=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,e.setFromRotationMatrix(fi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),d,_;if(o)d=s/(r-s),_=r*s/(r-s);else if(a===2000)d=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)d=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),d,_;if(o)d=1/(r-s),_=r/(r-s);else if(a===2000)d=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)d=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Lr=new B,fi=new Ie,D_=new B(0,0,0),N_=new B(1,1,1),ms=new B,qo=new B,qn=new B,Ad=new Ie,Ed=new ji;class $i{constructor(t=0,e=0,n=0,i=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],f=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(me(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-me(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(me(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(f,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(me(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-me(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Ya{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var U_=0,Rd=new B,Dr=new ji,zi=new Ie,Xo=new B,wa=new B,F_=new B,O_=new ji,Cd=new B(1,0,0),Pd=new B(0,1,0),Id=new B(0,0,1),Ld={type:"added"},B_={type:"removed"},Nr={type:"childadded",child:null},oh={type:"childremoved",child:null},lh=!0,ch=!0;class cn extends Ki{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();let t=new B,e=new $i,n=new ji,i=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ce}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=ch,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Cd,t)}rotateY(t){return this.rotateOnAxis(Pd,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cd,t)}translateY(t){return this.translateOnAxis(Pd,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Xo.copy(t);else Xo.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)zi.lookAt(wa,Xo,this.up);else zi.lookAt(Xo,wa,this.up);if(this.quaternion.setFromRotationMatrix(zi),i)zi.extractRotation(i.matrixWorld),Dr.setFromRotationMatrix(zi),this.quaternion.premultiply(Dr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Kt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null;else Kt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(B_),oh.child=t,this.dispatchEvent(oh),oh.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld);return t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,F_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,O_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),f=r(t.skeletons),u=r(t.animations),d=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(f.length>0)n.skeletons=f;if(u.length>0)n.animations=u;if(d.length>0)n.nodes=d}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch=t}}cn.DEFAULT_UP=new B(0,1,0);class ze extends cn{constructor(){super();this.isGroup=!0,this.type="Group"}}var k_={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),g=this._getHandJoint(l,_);if(x!==null)g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius;g.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),u=0.02,d=0.005;if(l.inputState.pinching&&f>u+d)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&f<=u-d)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(k_)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function hh(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ee.workingColorSpace){if(t=Nu(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=hh(r,s,t+0.3333333333333333),this.g=hh(r,s,t),this.b=hh(r,s,t-0.3333333333333333)}return Ee.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=am[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else ie("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Ee.workingToColorSpace(Cn.copy(this),t),Math.round(me(Cn.r*255,0,255))*65536+Math.round(me(Cn.g*255,0,255))*256+Math.round(me(Cn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Cn.copy(this),e);let{r:n,g:i,b:s}=Cn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t="srgb"){Ee.workingToColorSpace(Cn.copy(this),t);let{r:e,g:n,b:i}=Cn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(di),t.getHSL(Xs),di.s===0)di.h=Xs.h;if(Xs.s===0)Xs.h=di.h;let n=La(di.h,Xs.h,e),i=La(di.s,Xs.s,e),s=La(di.l,Xs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Cn=new Bt;Bt.NAMES=am;class Ci extends cn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var pi=new B,Gi=new B,uh=new B,Hi=new B,Ur=new B,Fr=new B,Dd=new B,fh=new B,dh=new B,ph=new B,mh=new Ue,gh=new Ue,_h=new Ue;class qi{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pi.subVectors(t,e),i.cross(pi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){pi.subVectors(i,e),Gi.subVectors(n,e),uh.subVectors(t,e);let r=pi.dot(pi),a=pi.dot(Gi),o=pi.dot(uh),l=Gi.dot(Gi),c=Gi.dot(uh),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,u=(l*o-a*c)*f,d=(r*c-a*o)*f;return s.set(1-u-d,d,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Hi)===null)return!1;return Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Hi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Hi.x),o.addScaledVector(r,Hi.y),o.addScaledVector(a,Hi.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return mh.setScalar(0),gh.setScalar(0),_h.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,n),_h.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(mh,s.x),r.addScaledVector(gh,s.y),r.addScaledVector(_h,s.z),r}static isFrontFacing(t,e,n,i){return pi.subVectors(n,e),Gi.subVectors(t,e),pi.cross(Gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),pi.cross(Gi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return qi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return qi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return qi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Ur.subVectors(i,n),Fr.subVectors(s,n),fh.subVectors(t,n);let o=Ur.dot(fh),l=Fr.dot(fh);if(o<=0&&l<=0)return e.copy(n);dh.subVectors(t,i);let c=Ur.dot(dh),h=Fr.dot(dh);if(c>=0&&h<=c)return e.copy(i);let f=o*h-c*l;if(f<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(Ur,r);ph.subVectors(t,s);let u=Ur.dot(ph),d=Fr.dot(ph);if(d>=0&&u<=d)return e.copy(s);let _=u*l-o*d;if(_<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Fr,a);let x=c*d-u*h;if(x<=0&&h-c>=0&&u-d>=0)return Dd.subVectors(s,i),a=(h-c)/(h-c+(u-d)),e.copy(i).addScaledVector(Dd,a);let g=1/(x+_+f);return r=_*g,a=f*g,e.copy(n).addScaledVector(Ur,r).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Qi{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,mi);else mi.fromBufferAttribute(s,r);mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();$o.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();$o.copy(n.boundingBox)}$o.applyMatrix4(t.matrixWorld),this.union($o)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Ta),Yo.subVectors(this.max,Ta),Or.subVectors(t.a,Ta),Br.subVectors(t.b,Ta),kr.subVectors(t.c,Ta),!vh(z_,Or,Br,kr,Yo))return!1;gs.subVectors(Br,Or),_s.subVectors(kr,Br),$s.subVectors(Or,kr);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-$s.z,$s.y,gs.z,0,-gs.x,_s.z,0,-_s.x,$s.z,0,-$s.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-$s.y,$s.x,0];if(!vh(e,Or,Br,kr,Yo))return!1;return Zo.crossVectors(gs,_s),e=[Zo.x,Zo.y,Zo.z],vh(e,Or,Br,kr,Yo)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(mi).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Vi=[new B,new B,new B,new B,new B,new B,new B,new B],mi=new B,$o=new Qi,Or=new B,Br=new B,kr=new B,gs=new B,_s=new B,$s=new B,Ta=new B,Yo=new B,Zo=new B,Ys=new B,z_=[1,0,0,0,1,0,0,0,1];function vh(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Ys.fromArray(t,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=e.dot(Ys),c=n.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new B,Jo=new ht,G_=0;class yn extends Ki{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Uu(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rm(t,this.array)}}class Fl extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ol extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Se extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var H_=new Qi,Aa=new B,xh=new B;class Pi{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else H_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Aa,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(xh)),this.expandByPoint(Aa.copy(t.center).sub(xh));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var V_=0,ei=new Ie,yh=new cn,zr=new B,Xn=new Qi,Ea=new Qi,bi=new B,Ko=new B,jo=new B;class Be extends Ki{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((f_(t))?Ol:Fl)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Qi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Xn.setFromBufferAttribute(s),this.morphTargetsRelative)Ko.addVectors(this.boundingBox.min,Xn.min),jo.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(jo);else this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Pi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(Ea.setFromBufferAttribute(a),this.morphTargetsRelative)Ko.addVectors(Xn.min,Ea.min),jo.addVectors(Xn.max,Ea.max),Xn.expandByPoint(Ko),Xn.expandByPoint(jo);else Xn.expandByPoint(Ea.min),Xn.expandByPoint(Ea.max)}Xn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)bi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(bi));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(bi.fromBufferAttribute(a,l),o)zr.fromBufferAttribute(t,l),bi.add(zr);i=Math.max(i,n.distanceToSquared(bi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new B,o[v]=new B;let c=new B,h=new B,f=new B,u=new ht,d=new ht,_=new ht,x=new B,g=new B;function m(v,y,T){l[v]=l[y]=l[T]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),f.fromBufferAttribute(n,T),u.fromBufferAttribute(s,v),d.fromBufferAttribute(s,y),_.fromBufferAttribute(s,T),h.sub(c),f.sub(c),d.sub(u),_.sub(u);let A=1/(d.x*_.y-_.x*d.y);if(!isFinite(A))return;x.copy(h).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(A),a[v].add(x),a[y].add(x),a[T].add(x),o[v].add(g),o[y].add(g),o[T].add(g)}let S=this.groups;if(S.length===0)S=[{start:0,count:t.count}];for(let v=0,y=S.length;v<y;++v){let T=S[v],{start:A,count:P}=T;for(let L=A,D=Math.min(t.count,A+P);L<D;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new B,M=new B,w=new B,E=new B;function p(v){w.fromBufferAttribute(i,v),E.copy(w);let y=a[v];if(b.copy(y),b.sub(w.multiplyScalar(w.dot(y))).normalize(),b.lengthSq()===0){if(Math.abs(E.x)<0.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(E,b).normalize()}M.crossVectors(E,y);let A=M.dot(o[v])<0?-1:1;r.setXYZW(v,b.x,b.y,b.z,A)}for(let v=0,y=n.count;v<y;++v)if(l[v])p(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new B,s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),_=t.getX(f+1),x=t.getX(f+2);i.fromBufferAttribute(e,d),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:h}=a,f=new l.constructor(o.length*c),u=0,d=0;for(let _=0,x=o.length;_<x;_++){if(a.isInterleavedBufferAttribute)u=o[_]*a.data.stride+a.offset;else u=o[_]*c;for(let g=0;g<c;g++)f[d++]=l[u++]}return new yn(f,c,h)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Be,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let f=l[c],u=t(f,n);o.push(u)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,u=h.length;f<u;f++)c.push(h[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Mh=new B,W_=new B,q_=new ce;class Ti{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Mh.subVectors(n,e).cross(W_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Mh),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||q_.getNormalMatrix(t),i=this.coplanarPoint(Mh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var X_=0;class Ts extends Ki{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Bt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Ti().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ht().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Wi=new B,Sh=new B,Qo=new B,tl=new B;class Ja{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Sh.copy(t).add(e).multiplyScalar(0.5),Qo.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Sh);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Qo),a=tl.dot(this.direction),o=-tl.dot(Qo),l=tl.lengthSq(),c=Math.abs(1-r*r),h,f,u,d;if(c>0)if(h=r*o-a,f=r*a-o,d=s*c,h>=0)if(f>=-d)if(f<=d){let _=1/c;h*=_,f*=_,u=h*(h+r*f+2*a)+f*(r*h+f+2*o)+l}else f=s,h=Math.max(0,-(r*f+a)),u=-h*h+f*(f+2*o)+l;else f=-s,h=Math.max(0,-(r*f+a)),u=-h*h+f*(f+2*o)+l;else if(f<=-d)h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+f*(f+2*o)+l;else if(f<=d)h=0,f=Math.min(Math.max(-s,-o),s),u=f*(f+2*o)+l;else h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+f*(f+2*o)+l;else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),u=-h*h+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Sh).addScaledVector(Qo,f);return u}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;if(l>=0)n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l;else n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l;if(c>=0)s=(t.min.y-f.y)*c,r=(t.max.y-f.y)*c;else s=(t.max.y-f.y)*c,r=(t.min.y-f.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(t.min.z-f.z)*h,o=(t.max.z-f.z)*h;else a=(t.max.z-f.z)*h,o=(t.min.z-f.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=t.x-r.x,f=t.y-r.y,u=t.z-r.z,d=e.x-r.x,_=e.y-r.y,x=e.z-r.z,g=n.x-r.x,m=n.y-r.y,S=n.z-r.z,b=Math.abs(o),M=Math.abs(l),w=Math.abs(c),E,p,v,y,T,A,P,L,D,z,H,U;if(b>=M&&b>=w)if(v=o,A=h,D=d,U=g,o>=0)E=l,p=c,y=f,T=u,P=_,L=x,z=m,H=S;else E=c,p=l,y=u,T=f,P=x,L=_,z=S,H=m;else if(M>=w)if(v=l,A=f,D=_,U=m,l>=0)E=c,p=o,y=u,T=h,P=x,L=d,z=S,H=g;else E=o,p=c,y=h,T=u,P=d,L=x,z=g,H=S;else if(v=c,A=u,D=x,U=S,c>=0)E=o,p=l,y=h,T=f,P=d,L=_,z=g,H=m;else E=l,p=o,y=f,T=h,P=_,L=d,z=m,H=g;if(v===0)return null;let Y=E/v,W=p/v,Q=1/v,wt=y-Y*A,K=T-W*A,Z=P-Y*D,lt=L-W*D,Dt=z-Y*U,qt=H-W*U,kt=Dt*lt-qt*Z,Tt=wt*qt-K*Dt,Te=Z*K-lt*wt;if(i){if(kt<0||Tt<0||Te<0)return null}else if((kt<0||Tt<0||Te<0)&&(kt>0||Tt>0||Te>0))return null;let fe=kt+Tt+Te;if(fe===0)return null;let xt=Q*(kt*A+Tt*D+Te*U);if(fe>0?xt<0:xt>0)return null;return this.at(xt/fe,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class As extends Ts{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Nd=new Ie,Zs=new Ja,el=new Pi,Ud=new B,nl=new B,il=new B,sl=new B,Fd=new B,Od=new B,Bd=new B,rl=new ht,al=new ht,ol=new ht,bh=new Ue,ll=new Ue,kd=new B,cl=new B;class ae extends cn{constructor(t=new Be,e=new As){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ll.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(bh.fromBufferAttribute(r[l],e),a)ll.addScaledVector(bh,h);else ll.addScaledVector(bh.sub(n),h)}n.add(ll)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(el.copy(n.boundingSphere),el.applyMatrix4(s),Zs.copy(t.ray).recast(t.near),el.containsPoint(Zs.origin)===!1){if(Zs.intersectSphere(el,Ud)===null)return;if(Zs.origin.distanceToSquared(Ud)>(t.far-t.near)**2)return}if(Nd.copy(s).invert(),Zs.copy(t.ray).applyMatrix4(Nd),n.boundingBox!==null){if(Zs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Zs)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:f,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let d=0,_=f.length;d<_;d++){let x=f[d],g=r[x.materialIndex],m=Math.max(x.start,u.start),S=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let b=m,M=S;b<M;b+=3){let w=a.getX(b),E=a.getX(b+1),p=a.getX(b+2);if(i=hl(this,g,t,n,l,c,h,w,E,p),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let d=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let x=d,g=_;x<g;x+=3){let m=a.getX(x),S=a.getX(x+1),b=a.getX(x+2);if(i=hl(this,r,t,n,l,c,h,m,S,b),i)i.faceIndex=Math.floor(x/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let d=0,_=f.length;d<_;d++){let x=f[d],g=r[x.materialIndex],m=Math.max(x.start,u.start),S=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let b=m,M=S;b<M;b+=3){let w=b,E=b+1,p=b+2;if(i=hl(this,g,t,n,l,c,h,w,E,p),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let d=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let x=d,g=_;x<g;x+=3){let m=x,S=x+1,b=x+2;if(i=hl(this,r,t,n,l,c,h,m,S,b),i)i.faceIndex=Math.floor(x/3),e.push(i)}}}}function $_(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;cl.copy(o),cl.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(cl);if(c<n.near||c>n.far)return null;return{distance:c,point:cl.clone(),object:t}}function hl(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,nl),t.getVertexAttribute("position",l,il),t.getVertexAttribute("position",c,sl);let h=$_(t,e,n,i,nl,il,sl,kd);if(h){let f=new B;if(qi.getBarycoord(kd,nl,il,sl,f),s)t.getVertexAttribute("uv",o,rl),t.getVertexAttribute("uv",l,al),t.getVertexAttribute("uv",c,ol),h.uv=new ht().addScaledVector(rl,f.x).addScaledVector(al,f.y).addScaledVector(ol,f.z);if(r)t.getVertexAttribute("uv1",o,rl),t.getVertexAttribute("uv1",l,al),t.getVertexAttribute("uv1",c,ol),h.uv1=new ht().addScaledVector(rl,f.x).addScaledVector(al,f.y).addScaledVector(ol,f.z);if(a){if(t.getVertexAttribute("normal",o,Fd),t.getVertexAttribute("normal",l,Od),t.getVertexAttribute("normal",c,Bd),h.normal=new B().addScaledVector(Fd,f.x).addScaledVector(Od,f.y).addScaledVector(Bd,f.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new B,materialIndex:0};qi.getNormal(nl,il,sl,u.normal),h.face=u,h.barycoord=f}return h}class Bl extends xn{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,h,f){super(null,r,a,o,l,c,i,s,h,f);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xs extends yn{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Gr=new Ie,zd=new Ie,ul=[],Gd=new Qi,Y_=new Ie,Ra=new ae,Ca=new Pi;class Qr extends ae{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Y_)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Qi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Gd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Pi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Ca.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),t.ray.intersectsSphere(Ca)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Gr),zd.multiplyMatrices(n,Gr),Ra.matrixWorld=zd,Ra.raycast(t,ul);for(let r=0,a=ul.length;r<a;r++){let o=ul[r];o.instanceId=s,o.object=this,e.push(o)}ul.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Bl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Js=new Pi,Z_=new ht(0.5,0.5),fl=new B;class js{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,s=new Ti,r=new Ti){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],_=s[9],x=s[10],g=s[11],m=s[12],S=s[13],b=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,g-d,M-m).normalize(),i[1].setComponents(l+r,u+c,g+d,M+m).normalize(),i[2].setComponents(l+a,u+h,g+_,M+S).normalize(),i[3].setComponents(l-a,u-h,g-_,M-S).normalize(),n)i[4].setComponents(o,f,x,b).normalize(),i[5].setComponents(l-o,u-f,g-x,M-b).normalize();else if(i[4].setComponents(l-o,u-f,g-x,M-b).normalize(),e===2000)i[5].setComponents(l+o,u+f,g+x,M+b).normalize();else if(e===2001)i[5].setComponents(o,f,x,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=Z_.distanceTo(t.center);return Js.radius=0.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(fl.x=i.normal.x>0?t.max.x:t.min.x,fl.y=i.normal.y>0?t.max.y:t.min.y,fl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Hd=new Ie;class kl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Hd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new js;n[i].setFromProjectionMatrix(Hd,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new js;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new kl().copy(this)}}class ku extends Ts{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Vd=new Ie,Rh=new Ja,dl=new Pi,pl=new B;class zl extends cn{constructor(t=new Be,e=new ku){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(dl.copy(n.boundingSphere),dl.applyMatrix4(i),dl.radius+=s,t.ray.intersectsSphere(dl)===!1)return;Vd.copy(i).invert(),Rh.copy(t.ray).applyMatrix4(Vd);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let d=f,_=u;d<_;d++){let x=l.getX(d);pl.fromBufferAttribute(h,x),Wd(pl,x,o,i,t,e,this)}}else{let f=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let d=f,_=u;d<_;d++)pl.fromBufferAttribute(h,d),Wd(pl,d,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wd(t,e,n,i,s,r,a){let o=Rh.distanceSqToPoint(t);if(o<n){let l=new B;Rh.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Gl extends xn{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Es extends xn{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Hl extends Es{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Vl extends xn{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ta extends Be{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],f=0,u=0;d("z","y","x",-1,-1,n,e,t,r,s,0),d("z","y","x",1,-1,n,e,-t,r,s,1),d("x","z","y",1,1,t,n,e,i,r,2),d("x","z","y",1,-1,t,n,-e,i,r,3),d("x","y","z",1,-1,t,e,n,i,s,4),d("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2));function d(_,x,g,m,S,b,M,w,E,p,v){let y=b/E,T=M/p,A=b/2,P=M/2,L=w/2,D=E+1,z=p+1,H=0,U=0,Y=new B;for(let W=0;W<z;W++){let Q=W*T-P;for(let wt=0;wt<D;wt++){let K=wt*y-A;Y[_]=K*m,Y[x]=Q*S,Y[g]=L,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[x]=0,Y[g]=w>0?1:-1,c.push(Y.x,Y.y,Y.z),h.push(wt/E),h.push(1-W/p),H+=1}}for(let W=0;W<p;W++)for(let Q=0;Q<E;Q++){let wt=f+Q+D*W,K=f+Q+D*(W+1),Z=f+(Q+1)+D*(W+1),lt=f+(Q+1)+D*W;o.push(wt,K,lt),o.push(K,Z,lt),U+=6}a.addGroup(u,U,v),u+=U,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Wl extends Be{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],u=[],d=0,_=[],x=n/2,g=0;if(m(),r===!1){if(t>0)S(!0);if(e>0)S(!1)}this.setIndex(c),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(u,2));function m(){let b=new B,M=new B,w=0,E=(e-t)/n;for(let p=0;p<=s;p++){let v=[],y=p/s,T=y*(e-t)+t;for(let A=0;A<=i;A++){let P=A/i,L=P*o+a,D=Math.sin(L),z=Math.cos(L);M.x=T*D,M.y=-y*n+x,M.z=T*z,h.push(M.x,M.y,M.z),b.set(D,E,z).normalize(),f.push(b.x,b.y,b.z),u.push(P,1-y),v.push(d++)}_.push(v)}for(let p=0;p<i;p++)for(let v=0;v<s;v++){let y=_[v][p],T=_[v+1][p],A=_[v+1][p+1],P=_[v][p+1];if(t>0||v!==0)c.push(y,T,P),w+=3;if(e>0||v!==s-1)c.push(T,A,P),w+=3}l.addGroup(g,w,0),g+=w}function S(b){let M=d,w=new ht,E=new B,p=0,v=b===!0?t:e,y=b===!0?1:-1;for(let A=1;A<=i;A++)h.push(0,x*y,0),f.push(0,y,0),u.push(0.5,0.5),d++;let T=d;for(let A=0;A<=i;A++){let L=A/i*o+a,D=Math.cos(L),z=Math.sin(L);E.x=v*z,E.y=x*y,E.z=v*D,h.push(E.x,E.y,E.z),f.push(0,y,0),w.x=D*0.5+0.5,w.y=z*0.5*y+0.5,u.push(w.x,w.y),d++}for(let A=0;A<i;A++){let P=M+A,L=T+A;if(b===!0)c.push(L,L+1,P);else c.push(L+1,L,P);p+=3}l.addGroup(g,p,b===!0?1:2),g+=p}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ka extends Wl{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ka(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],f=n[i+1]-c,u=(r-c)/f;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new ht:new B);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,i=[],s=[],r=[],a=new B,o=new Ie;for(let u=0;u<=t;u++){let d=u/t;i[u]=this.getTangentAt(d,new B)}s[0]=new B,r[0]=new B;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(f<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(me(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,d))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(me(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)u=-u;for(let d=1;d<=t;d++)s[d].applyMatrix4(o.makeRotationAxis(i[d],u*d)),r[d].crossVectors(i[d],s[d])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class ja extends ii{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=o-this.aX,u=l-this.aY;o=f*c-u*h+this.aX,l=f*h+u*c+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zu extends ja{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Gu(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var qd=new B,Xd=new B,wh=new Gu,Th=new Gu,Ah=new Gu;class Qa extends ii{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Xd.subVectors(i[0],i[1]).add(i[0]),l=Xd;let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else qd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=qd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,d=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(c),u);if(_<0.0001)_=1;if(d<0.0001)d=_;if(x<0.0001)x=_;wh.initNonuniformCatmullRom(l.x,h.x,f.x,c.x,d,_,x),Th.initNonuniformCatmullRom(l.y,h.y,f.y,c.y,d,_,x),Ah.initNonuniformCatmullRom(l.z,h.z,f.z,c.z,d,_,x)}else if(this.curveType==="catmullrom")wh.initCatmullRom(l.x,h.x,f.x,c.x,this.tension),Th.initCatmullRom(l.y,h.y,f.y,c.y,this.tension),Ah.initCatmullRom(l.z,h.z,f.z,c.z,this.tension);return n.set(wh.calc(o),Th.calc(o),Ah.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $d(t,e,n,i,s){let r=(i-e)*0.5,a=(s-n)*0.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function J_(t,e){let n=1-t;return n*n*e}function K_(t,e){return 2*(1-t)*t*e}function j_(t,e){return t*t*e}function Da(t,e,n,i){return J_(t,e)+K_(t,n)+j_(t,i)}function Q_(t,e){let n=1-t;return n*n*n*e}function tv(t,e){let n=1-t;return 3*n*n*t*e}function ev(t,e){return 3*(1-t)*t*t*e}function nv(t,e){return t*t*t*e}function Na(t,e,n,i,s){return Q_(t,e)+tv(t,n)+ev(t,i)+nv(t,s)}class ql extends ii{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Na(t,i.x,s.x,r.x,a.x),Na(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hu extends ii{constructor(t=new B,e=new B,n=new B,i=new B){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Na(t,i.x,s.x,r.x,a.x),Na(t,i.y,s.y,r.y,a.y),Na(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xl extends ii{constructor(t=new ht,e=new ht){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vu extends ii{constructor(t=new B,e=new B){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends ii{constructor(t=new ht,e=new ht,n=new ht){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Da(t,i.x,s.x,r.x),Da(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yl extends ii{constructor(t=new B,e=new B,n=new B){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Da(t,i.x,s.x,r.x),Da(t,i.y,s.y,r.y),Da(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends ii{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set($d(a,o.x,l.x,c.x,h.x),$d(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Sl=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:Qa,CubicBezierCurve:ql,CubicBezierCurve3:Hu,EllipseCurve:ja,LineCurve:Xl,LineCurve3:Vu,QuadraticBezierCurve:$l,QuadraticBezierCurve3:Yl,SplineCurve:Zl});class Wu extends ii{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Sl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class bl extends Wu{constructor(t){super();if(this.type="Path",this.currentPoint=new ht,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xl(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new $l(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new ql(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new ja(t,e,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class to extends bl{constructor(t){super(t);this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new bl().fromJSON(i))}return this}}function iv(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=om(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=lv(t,e,r,n);if(t.length>80*n){o=t[0],l=t[1];let h=o,f=l;for(let u=n;u<s;u+=n){let d=t[u],_=t[u+1];if(d<o)o=d;if(_<l)l=_;if(d>h)h=d;if(_>f)f=_}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ua(r,a,n,o,l,c,0),a}function om(t,e,n,i,s){let r;if(s===xv(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Yd(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Yd(a/i|0,t[a],t[a+1],r);if(r&&Jr(r,r.next))Oa(r),r=r.next;return r}function Qs(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Jr(n,n.next)||Ye(n.prev,n,n.next)===0)){if(Oa(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ua(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)dv(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?rv(t,i,s,r):sv(t)){e.push(l.i,t.i,c.i),Oa(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!a)Ua(Qs(t),e,n,i,s,r,1);else if(a===1)t=av(Qs(t),e),Ua(t,e,n,i,s,r,2);else if(a===2)ov(t,e,n,i,s,r);break}}}function sv(t){let e=t.prev,n=t,i=t.next;if(Ye(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),_=i.next;while(_!==e){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=d&&Pa(s,o,r,l,a,c,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function rv(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),_=Math.min(h,f,u),x=Math.max(o,l,c),g=Math.max(h,f,u),m=Ch(d,_,e,n,i),S=Ch(x,g,e,n,i),{prevZ:b,nextZ:M}=t;while(b&&b.z>=m&&M&&M.z<=S){if(b.x>=d&&b.x<=x&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&Pa(o,h,l,f,c,u,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,M.x>=d&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&Pa(o,h,l,f,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(b&&b.z>=m){if(b.x>=d&&b.x<=x&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&Pa(o,h,l,f,c,u,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(M&&M.z<=S){if(M.x>=d&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&Pa(o,h,l,f,c,u,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function av(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Jr(i,s)&&cm(i,n,n.next,s)&&Fa(i,s)&&Fa(s,i))e.push(i.i,n.i,s.i),Oa(n),Oa(n.next),n=t=s;n=n.next}while(n!==t);return Qs(n)}function ov(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&gv(a,o)){let l=hm(a,o);a=Qs(a,a.next),l=Qs(l,l.next),Ua(a,e,n,i,s,r,0),Ua(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function lv(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=om(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(mv(c))}s.sort(cv);for(let r=0;r<s.length;r++)n=hv(s[r],n);return n}function cv(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function hv(t,e){let n=uv(t,e);if(!n)return e;let i=hm(n,t);return Qs(i,i.next),Qs(n,n.next)}function uv(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(Jr(t,n))return n;do{if(Jr(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let f=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=i&&f>r){if(r=f,a=n.x<n.next.x?n:n.next,f===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&lm(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let f=Math.abs(s-n.y)/(i-n.x);if(Fa(n,t)&&(f<h||f===h&&(n.x>a.x||n.x===a.x&&fv(a,n))))a=n,h=f}n=n.next}while(n!==o);return a}function fv(t,e){return Ye(t.prev,t,e.prev)<0&&Ye(e.next,t,t.next)<0}function dv(t,e,n,i){let s=t;do{if(s.z===0)s.z=Ch(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,pv(s)}function pv(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function Ch(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function mv(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function lm(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Pa(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&lm(t,e,n,i,s,r,a,o)}function gv(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!_v(t,e)&&(Fa(t,e)&&Fa(e,t)&&vv(t,e)&&(Ye(t.prev,t,e.prev)||Ye(t,e.prev,e))||Jr(t,e)&&Ye(t.prev,t,t.next)>0&&Ye(e.prev,e,e.next)>0)}function Ye(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Jr(t,e){return t.x===e.x&&t.y===e.y}function cm(t,e,n,i){let s=gl(Ye(t,e,n)),r=gl(Ye(t,e,i)),a=gl(Ye(n,i,t)),o=gl(Ye(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&ml(t,n,e))return!0;if(r===0&&ml(t,i,e))return!0;if(a===0&&ml(n,t,i))return!0;if(o===0&&ml(n,e,i))return!0;return!1}function ml(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function gl(t){return t>0?1:t<0?-1:0}function _v(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&cm(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Fa(t,e){return Ye(t.prev,t,t.next)<0?Ye(t,e,t.next)>=0&&Ye(t,t.prev,e)>=0:Ye(t,e,t.prev)<0||Ye(t,t.next,e)<0}function vv(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function hm(t,e){let n=Ph(t.i,t.x,t.y),i=Ph(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Yd(t,e,n,i){let s=Ph(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Oa(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Ph(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xv(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class um{static triangulate(t,e,n=2){return iv(t,e,n)}}class Ks{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Ks.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Zd(t),Jd(n,t);let r=t.length;e.forEach(Zd);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,Jd(n,e[o]);let a=um.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Zd(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Jd(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class eo extends Be{constructor(t=new to([new ht(0.5,0.5),new ht(-0.5,0.5),new ht(-0.5,-0.5),new ht(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new Se(i,3)),this.setAttribute("uv",new Se(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,d=e.bevelSize!==void 0?e.bevelSize:u-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,m=e.UVGenerator!==void 0?e.UVGenerator:yv,S,b=!1,M,w,E,p;if(g){S=g.getSpacedPoints(c),b=!0,f=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(c,rt),w=new B,E=new B,p=new B}if(!f)x=0,u=0,d=0,_=0;let v=a.extractPoints(l),{shape:y,holes:T}=v;if(!Ks.isClockWise(y))y=y.reverse();for(let rt=0,ft=T.length;rt<ft;rt++){let pt=T[rt];if(Ks.isClockWise(pt))T[rt]=pt.reverse()}function P(rt){let Pt=rt[0];for(let Nt=1;Nt<=rt.length;Nt++){let Xt=Nt%rt.length,Ht=rt[Xt],de=Ht.x-Pt.x,ue=Ht.y-Pt.y,Re=de*de+ue*ue,O=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Pt.x),Math.abs(Pt.y)),Je=0.000000000000000000010000000000000001*O*O;if(Re<=Je){rt.splice(Xt,1),Nt--;continue}Pt=Ht}}P(y),T.forEach(P);let L=T.length,D=y;for(let rt=0;rt<L;rt++){let ft=T[rt];y=y.concat(ft)}function z(rt,ft,pt){if(!ft)Kt("ExtrudeGeometry: vec does not exist");return rt.clone().addScaledVector(ft,pt)}let H=y.length;function U(rt,ft,pt){let Pt,Nt,Xt,Ht=rt.x-ft.x,de=rt.y-ft.y,ue=pt.x-rt.x,Re=pt.y-rt.y,O=Ht*Ht+de*de,Je=Ht*Re-de*ue;if(Math.abs(Je)>Number.EPSILON){let ee=Math.sqrt(O),en=Math.sqrt(ue*ue+Re*Re),yt=ft.x-de/ee,De=ft.y+Ht/ee,ne=pt.x-Re/en,oe=pt.y+ue/en,on=((ne-yt)*Re-(oe-De)*ue)/(Ht*Re-de*ue);Pt=yt+Ht*on-rt.x,Nt=De+de*on-rt.y;let I=Pt*Pt+Nt*Nt;if(I<=2)return new ht(Pt,Nt);else Xt=Math.sqrt(I/2)}else{let ee=!1;if(Ht>Number.EPSILON){if(ue>Number.EPSILON)ee=!0}else if(Ht<-Number.EPSILON){if(ue<-Number.EPSILON)ee=!0}else if(Math.sign(de)===Math.sign(Re))ee=!0;if(ee)Pt=-de,Nt=Ht,Xt=Math.sqrt(O);else Pt=Ht,Nt=de,Xt=Math.sqrt(O/2)}return new ht(Pt/Xt,Nt/Xt)}let Y=[];for(let rt=0,ft=D.length,pt=ft-1,Pt=rt+1;rt<ft;rt++,pt++,Pt++){if(pt===ft)pt=0;if(Pt===ft)Pt=0;Y[rt]=U(D[rt],D[pt],D[Pt])}let W=[],Q,wt=Y.concat();for(let rt=0,ft=L;rt<ft;rt++){let pt=T[rt];Q=[];for(let Pt=0,Nt=pt.length,Xt=Nt-1,Ht=Pt+1;Pt<Nt;Pt++,Xt++,Ht++){if(Xt===Nt)Xt=0;if(Ht===Nt)Ht=0;Q[Pt]=U(pt[Pt],pt[Xt],pt[Ht])}W.push(Q),wt=wt.concat(Q)}let K;if(x===0)K=Ks.triangulateShape(D,T);else{let rt=[],ft=[];for(let pt=0;pt<x;pt++){let Pt=pt/x,Nt=u*Math.cos(Pt*Math.PI/2),Xt=d*Math.sin(Pt*Math.PI/2)+_;for(let Ht=0,de=D.length;Ht<de;Ht++){let ue=z(D[Ht],Y[Ht],Xt);if(Tt(ue.x,ue.y,-Nt),Pt===0)rt.push(ue)}for(let Ht=0,de=L;Ht<de;Ht++){let ue=T[Ht];Q=W[Ht];let Re=[];for(let O=0,Je=ue.length;O<Je;O++){let ee=z(ue[O],Q[O],Xt);if(Tt(ee.x,ee.y,-Nt),Pt===0)Re.push(ee)}if(Pt===0)ft.push(Re)}}K=Ks.triangulateShape(rt,ft)}let Z=K.length,lt=d+_;for(let rt=0;rt<H;rt++){let ft=f?z(y[rt],wt[rt],lt):y[rt];if(!b)Tt(ft.x,ft.y,0);else E.copy(M.normals[0]).multiplyScalar(ft.x),w.copy(M.binormals[0]).multiplyScalar(ft.y),p.copy(S[0]).add(E).add(w),Tt(p.x,p.y,p.z)}for(let rt=1;rt<=c;rt++)for(let ft=0;ft<H;ft++){let pt=f?z(y[ft],wt[ft],lt):y[ft];if(!b)Tt(pt.x,pt.y,h/c*rt);else E.copy(M.normals[rt]).multiplyScalar(pt.x),w.copy(M.binormals[rt]).multiplyScalar(pt.y),p.copy(S[rt]).add(E).add(w),Tt(p.x,p.y,p.z)}for(let rt=x-1;rt>=0;rt--){let ft=rt/x,pt=u*Math.cos(ft*Math.PI/2),Pt=d*Math.sin(ft*Math.PI/2)+_;for(let Nt=0,Xt=D.length;Nt<Xt;Nt++){let Ht=z(D[Nt],Y[Nt],Pt);Tt(Ht.x,Ht.y,h+pt)}for(let Nt=0,Xt=T.length;Nt<Xt;Nt++){let Ht=T[Nt];Q=W[Nt];for(let de=0,ue=Ht.length;de<ue;de++){let Re=z(Ht[de],Q[de],Pt);if(!b)Tt(Re.x,Re.y,h+pt);else Tt(Re.x,Re.y+S[c-1].y,S[c-1].x+pt)}}}Dt(),qt();function Dt(){let rt=i.length/3;if(f){let ft=0,pt=H*ft;for(let Pt=0;Pt<Z;Pt++){let Nt=K[Pt];Te(Nt[2]+pt,Nt[1]+pt,Nt[0]+pt)}ft=c+x*2,pt=H*ft;for(let Pt=0;Pt<Z;Pt++){let Nt=K[Pt];Te(Nt[0]+pt,Nt[1]+pt,Nt[2]+pt)}}else{for(let ft=0;ft<Z;ft++){let pt=K[ft];Te(pt[2],pt[1],pt[0])}for(let ft=0;ft<Z;ft++){let pt=K[ft];Te(pt[0]+H*c,pt[1]+H*c,pt[2]+H*c)}}n.addGroup(rt,i.length/3-rt,0)}function qt(){let rt=i.length/3,ft=0;kt(D,ft),ft+=D.length;for(let pt=0,Pt=T.length;pt<Pt;pt++){let Nt=T[pt];kt(Nt,ft),ft+=Nt.length}n.addGroup(rt,i.length/3-rt,1)}function kt(rt,ft){let pt=rt.length;while(--pt>=0){let Pt=pt,Nt=pt-1;if(Nt<0)Nt=rt.length-1;for(let Xt=0,Ht=c+x*2;Xt<Ht;Xt++){let de=H*Xt,ue=H*(Xt+1),Re=ft+Pt+de,O=ft+Nt+de,Je=ft+Nt+ue,ee=ft+Pt+ue;fe(Re,O,Je,ee)}}}function Tt(rt,ft,pt){o.push(rt),o.push(ft),o.push(pt)}function Te(rt,ft,pt){xt(rt),xt(ft),xt(pt);let Pt=i.length/3,Nt=m.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);le(Nt[0]),le(Nt[1]),le(Nt[2])}function fe(rt,ft,pt,Pt){xt(rt),xt(ft),xt(Pt),xt(ft),xt(pt),xt(Pt);let Nt=i.length/3,Xt=m.generateSideWallUV(n,i,Nt-6,Nt-3,Nt-2,Nt-1);le(Xt[0]),le(Xt[1]),le(Xt[3]),le(Xt[1]),le(Xt[2]),le(Xt[3])}function xt(rt){i.push(o[rt*3+0]),i.push(o[rt*3+1]),i.push(o[rt*3+2])}function le(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mv(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Sl[i.type]().fromJSON(i);return new eo(n,t.options)}}var yv={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],_=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ht(a,1-l),new ht(c,1-f),new ht(u,1-_),new ht(x,1-m)];else return[new ht(o,1-l),new ht(h,1-f),new ht(d,1-_),new ht(g,1-m)]}};function Mv(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class no extends Be{constructor(t=[new ht(0,-0.5),new ht(0.5,0),new ht(0,0.5)],e=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=me(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/e,h=new B,f=new ht,u=new B,d=new B,_=new B,x=0,g=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:x=t[m+1].x-t[m].x,g=t[m+1].y-t[m].y,u.x=g*1,u.y=-x,u.z=g*0,_.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:x=t[m+1].x-t[m].x,g=t[m+1].y-t[m].y,u.x=g*1,u.y=-x,u.z=g*0,d.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),o.push(u.x,u.y,u.z),_.copy(d)}for(let m=0;m<=e;m++){let S=n+m*c*i,b=Math.sin(S),M=Math.cos(S);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*b,h.y=t[w].y,h.z=t[w].x*M,r.push(h.x,h.y,h.z),f.x=m/e,f.y=w/(t.length-1),a.push(f.x,f.y);let E=o[3*w+0]*b,p=o[3*w+1],v=o[3*w+0]*M;l.push(E,p,v)}}for(let m=0;m<e;m++)for(let S=0;S<t.length-1;S++){let b=S+m*t.length,M=b,w=b+t.length,E=b+t.length+1,p=b+1;s.push(M,w,p),s.push(E,p,w)}this.setIndex(s),this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new no(t.points,t.segments,t.phiStart,t.phiLength)}}class si extends Be{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,f=e/o,u=[],d=[],_=[],x=[];for(let g=0;g<c;g++){let m=g*f-r;for(let S=0;S<l;S++){let b=S*h-s;d.push(b,-m,0),_.push(0,0,1),x.push(S/a),x.push(1-g/o)}}for(let g=0;g<o;g++)for(let m=0;m<a;m++){let S=m+l*g,b=m+l*(g+1),M=m+1+l*(g+1),w=m+1+l*g;u.push(S,b,w),u.push(b,M,w)}this.setIndex(u),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ge extends Be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new B,f=new B,u=[],d=[],_=[],x=[];for(let g=0;g<=n;g++){let m=[],S=g/n,b=r+S*a,M=t*Math.cos(b),w=Math.sqrt(t*t-M*M),E=0;if(g===0&&r===0)E=0.5/e;else if(g===n&&o===Math.PI)E=-0.5/e;for(let p=0;p<=e;p++){let v=p/e,y=i+v*s;h.x=-w*Math.cos(y),h.y=M,h.z=w*Math.sin(y),d.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),x.push(v+E,1-S),m.push(l++)}c.push(m)}for(let g=0;g<n;g++)for(let m=0;m<e;m++){let S=c[g][m+1],b=c[g][m],M=c[g+1][m],w=c[g+1][m+1];if(g!==0||r>0)u.push(S,b,w);if(g!==n-1||o<Math.PI)u.push(b,M,w)}this.setIndex(u),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ri extends Be{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],f=new B,u=new B,d=new B;for(let _=0;_<=n;_++){let x=r+_/n*a;for(let g=0;g<=i;g++){let m=g/i*s;u.x=(t+e*Math.cos(x))*Math.cos(m),u.y=(t+e*Math.cos(x))*Math.sin(m),u.z=e*Math.sin(x),l.push(u.x,u.y,u.z),f.x=t*Math.cos(m),f.y=t*Math.sin(m),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(g/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let g=(i+1)*_+x-1,m=(i+1)*(_-1)+x-1,S=(i+1)*(_-1)+x,b=(i+1)*_+x;o.push(g,m,b),o.push(m,S,b)}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class io extends Be{constructor(t=new Yl(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new B,o=new B,l=new ht,c=new B,h=[],f=[],u=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(u,2));function _(){for(let S=0;S<e;S++)x(S);x(s===!1?e:0),m(),g()}function x(S){c=t.getPointAt(S/e,c);let b=r.normals[S],M=r.binormals[S];for(let w=0;w<=i;w++){let E=w/i*Math.PI*2,p=Math.sin(E),v=-Math.cos(E);o.x=v*b.x+p*M.x,o.y=v*b.y+p*M.y,o.z=v*b.z+p*M.z,o.normalize(),f.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let b=1;b<=i;b++){let M=(i+1)*(S-1)+(b-1),w=(i+1)*S+(b-1),E=(i+1)*S+b,p=(i+1)*(S-1)+b;d.push(M,w,p),d.push(w,E,p)}}function m(){for(let S=0;S<=e;S++)for(let b=0;b<=i;b++)l.x=S/e,l.y=b/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new io(new Sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function or(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Kd(s))if(s.isRenderTargetTexture)ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function In(t){let e={};for(let n=0;n<t.length;n++){let i=or(t[n]);for(let s in i)e[s]=i[s]}return e}function Kd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Sv(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function qu(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return Ee.workingColorSpace}var fm={clone:or,merge:In},bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends Ts{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Sv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Xu extends We{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ts extends Ts{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yn extends ts{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){if(this._diffuseRoughness>0!==t>0)this.version++;this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get reflectivity(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+0.4*t)/(1-0.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){if(this._retroreflectivity>0!==t>0)this.version++;this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $u extends Ts{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yu extends Ts{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Hr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function _l(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class lr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Zu extends lr{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(n-e)/(i-e),_=d*d,x=_*d,g=-f*x+2*f*_-f*d,m=(1+f)*x+(-1.5-2*f)*_+(-0.5+f)*d+1,S=(-1-u)*x+(1.5+u)*_+0.5*d,b=u*x-u*_;for(let M=0;M!==a;++M)s[M]=g*r[c+M]+m*r[l+M]+S*r[o+M]+b*r[h+M];return s}}class Ju extends lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let f=0;f!==a;++f)s[f]=r[l+f]*h+r[o+f]*c;return s}}class Ku extends lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ju extends lr{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let d=(n-e)/(i-e),_=1-d;for(let x=0;x!==a;++x)s[x]=r[l+x]*_+r[o+x]*d;return s}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let _=r[l+d],x=r[o+d],g=u*f+d*2,m=h[g],S=h[g+1],b=t*f+d*2,M=c[b],w=c[b+1],E=Av(n,e,m,M,i);s[d]=dm(E,_,S,w,x)}return s}}function dm(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Tv(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Av(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=dm(r,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=Tv(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ai{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(_l(t.settings))n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ku(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ju(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ju(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(_l(this.settings))jd(this.settings.inTangents,t),jd(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(_l(this.settings))Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Kt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Kt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Kt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){Kt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(p_(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let h=a*n,f=h-n,u=h+n;for(let d=0;d!==n;++d){let _=e[h+d];if(_!==e[f+d]||_!==e[u+d]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let h=a*n,f=r*n;for(let u=0;u!==n;++u)e[f+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,_l(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function jd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Qd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=2301;class cr extends ai{constructor(t,e,n){super(t,e,n)}}cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=2300;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;class Qu extends ai{constructor(t,e,n,i){super(t,e,n,i)}}Qu.prototype.ValueTypeName="color";class tf extends ai{constructor(t,e,n,i){super(t,e,n,i)}}tf.prototype.ValueTypeName="number";class ef extends lr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)ji.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Jl extends ai{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ef(this.times,this.values,this.getValueSize(),t)}}Jl.prototype.ValueTypeName="quaternion";Jl.prototype.InterpolantFactoryMethodSmooth=void 0;class hr extends ai{constructor(t,e,n){super(t,e,n)}}hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=2300;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;class nf extends ai{constructor(t,e,n,i){super(t,e,n,i)}}nf.prototype.ValueTypeName="vector";var Ml={enabled:!1,files:{},add:function(t,e){if(this.enabled===!1)return;if(tp(t))return;this.files[t]=e},get:function(t){if(this.enabled===!1)return;if(tp(t))return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function tp(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}class sf{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],d=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var pm=new sf;class so{constructor(t){if(this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=new WeakMap;class rf extends so{constructor(t){super(t)}load(t,e,n,i){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let s=this,r=Ml.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){if(e)e(r);s.manager.itemEnd(t)},0);else{let h=Vr.get(r);if(h===void 0)h=[],Vr.set(r,h);h.push({onLoad:e,onError:i})}return r}let a=$r("img");function o(){if(c(),e)e(this);let h=Vr.get(this)||[];for(let f=0;f<h.length;f++){let u=h[f];if(u.onLoad)u.onLoad(this)}Vr.delete(this),s.manager.itemEnd(t)}function l(h){if(c(),i)i(h);Ml.remove(`image:${t}`);let f=Vr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];if(d.onError)d.onError(h)}Vr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return Ml.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class ea extends so{constructor(t){super(t)}load(t,e,n,i){let s=new xn,r=new rf(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){if(s.image=a,s.needsUpdate=!0,e!==void 0)e(s)},n,i),s}}class Kl extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class jl extends Kl{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var Eh=new Ie,ep=new B,np=new B;class af{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ep.setFromMatrixPosition(t.matrixWorld),e.position.copy(ep),np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var vl=new B,xl=new ji,wi=new B;class Ii extends cn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(vl,xl,wi),wi.x===1&&wi.y===1&&wi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(vl,xl,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(vl,xl,wi),wi.x===1&&wi.y===1&&wi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(vl,xl,wi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var vs=new B,ip=new ht,sp=new ht;class zn extends Ii{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ia*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Ia*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,ip,sp),e.subVectors(sp,ip)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ia*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ql extends Ii{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class mm extends af{constructor(){super(new Ql(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class na extends Kl{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new mm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class tc extends Be{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}var Wr=-90,qr=1;class ro extends cn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zn(Wr,qr,t,e);i.layers=this.layers,this.add(i);let s=new zn(Wr,qr,t,e);s.layers=this.layers,this.add(s);let r=new zn(Wr,qr,t,e);r.layers=this.layers,this.add(r);let a=new zn(Wr,qr,t,e);a.layers=this.layers,this.add(a);let o=new zn(Wr,qr,t,e);o.layers=this.layers,this.add(o);let l=new zn(Wr,qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(t.isWebGLRenderer===!0)x=t.state.buffers.depth.getReversed();else x=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),x&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,f,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class of extends zn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var lf="\\[\\]\\.:\\/",Ev=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",Rv="[^"+lf.replace("\\.","")+"]",Cv=/((?:WC+[\/:])*)/.source.replace("WC",cf),Pv=/(WCOD+)?/.source.replace("WCOD",Rv),Iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),Dv=new RegExp("^"+Cv+Pv+Iv+Lv+"$"),Nv=["material","materials","bones","map"],yl=["__proto__","constructor","prototype"];class gm{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ne(t,e,n);else return new Ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ev,"")}static parseTrackName(t){let e=Dv.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Nv.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(yl.includes(n)||yl.includes(e.objectIndex)||yl.includes(i)||yl.includes(s)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=gm;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dw=new Float32Array(1);var rp=new Ie;class ec{constructor(t,e,n=0,i=1/0){this.ray=new Ja(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rp),this}intersectObject(t,e=!0,n=[]){return Ih(t,this,n,e),n.sort(ap),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Ih(t[i],this,n,e);return n.sort(ap),n}}function ap(t,e){return t.distance-e.distance}function Ih(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)Ih(r[a],e,n,!0)}}class _m{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function hf(t,e,n,i){let s=Uv(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Uv(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ie("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function km(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Fv(t){let e=new WeakMap;function n(l,c){let{array:h,usage:f}=l,u=h.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:f,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let _=1;_<u.length;_++){let x=u[d],g=u[_];if(g.start<=x.start+x.count+1)x.count=Math.max(x.count,g.start+g.count-x.start);else++d,u[d]=g}u.length=d+1;for(let _=0,x=u.length;_<x;_++){let g=u[_];t.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=e.get(l);if(!f||f.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ov=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bv=`#ifdef USE_ALPHAHASH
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
#endif`,kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qv=`#ifdef USE_BATCHING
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
#endif`,Xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$v=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Kv=`#ifdef USE_BUMPMAP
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a1=`#define PI 3.141592653589793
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
} // validated`,o1=`vec3 transformedNormal = objectNormal;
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
#endif`,l1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f1="gl_FragColor = linearToOutputTexel( gl_FragColor );",d1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,w1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,R1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,C1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D1=`PhysicalMaterial material;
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
#endif`,N1=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,U1=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,O1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,k1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J1=`#if defined( USE_MORPHCOLORS )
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
#endif`,K1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`#ifdef USE_MORPHTARGETS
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
#endif`,Q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ey=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Ov,alphahash_pars_fragment:Bv,alphamap_fragment:kv,alphamap_pars_fragment:zv,alphatest_fragment:Gv,alphatest_pars_fragment:Hv,aomap_fragment:Vv,aomap_pars_fragment:Wv,batching_pars_vertex:qv,batching_vertex:Xv,begin_vertex:$v,beginnormal_vertex:Yv,bsdfs:Zv,iridescence_fragment:Jv,bumpmap_pars_fragment:Kv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:t1,clipping_planes_vertex:e1,color_fragment:n1,color_pars_fragment:i1,color_pars_vertex:s1,color_vertex:r1,common:a1,defaultnormal_vertex:o1,displacementmap_pars_vertex:l1,displacementmap_vertex:c1,emissivemap_fragment:h1,emissivemap_pars_fragment:u1,colorspace_fragment:f1,colorspace_pars_fragment:d1,envmap_fragment:p1,envmap_common_pars_fragment:m1,envmap_pars_fragment:g1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:R1,envmap_vertex:v1,fog_vertex:x1,fog_pars_vertex:y1,fog_fragment:M1,fog_pars_fragment:S1,gradientmap_pars_fragment:b1,lightmap_pars_fragment:w1,lights_lambert_fragment:T1,lights_lambert_pars_fragment:A1,lights_pars_begin:E1,lights_toon_fragment:C1,lights_toon_pars_fragment:P1,lights_phong_fragment:I1,lights_phong_pars_fragment:L1,lights_physical_fragment:D1,lights_physical_pars_fragment:N1,lights_fragment_begin:U1,lights_fragment_maps:F1,lights_fragment_end:O1,lightprobes_pars_fragment:B1,logdepthbuf_fragment:k1,logdepthbuf_pars_fragment:z1,logdepthbuf_pars_vertex:G1,logdepthbuf_vertex:H1,map_fragment:V1,map_pars_fragment:W1,map_particle_fragment:q1,map_particle_pars_fragment:X1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:Y1,morphinstance_vertex:Z1,morphcolor_vertex:J1,morphnormal_vertex:K1,morphtarget_pars_vertex:j1,morphtarget_vertex:Q1,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:fx,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:xx,shadowmap_vertex:yx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Ex,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Ux,background_vert:Fx,background_frag:Ox,backgroundCube_vert:Bx,backgroundCube_frag:kx,cube_vert:zx,cube_frag:Gx,depth_vert:Hx,depth_frag:Vx,distance_vert:Wx,distance_frag:qx,equirect_vert:Xx,equirect_frag:$x,linedashed_vert:Yx,linedashed_frag:Zx,meshbasic_vert:Jx,meshbasic_frag:Kx,meshlambert_vert:jx,meshlambert_frag:Qx,meshmatcap_vert:ty,meshmatcap_frag:ey,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:ay,meshphysical_frag:oy,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:hy,points_frag:uy,shadow_vert:fy,shadow_frag:dy,sprite_vert:py,sprite_frag:my};class rc extends Sn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ta(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:tr});s.uniforms.tEquirect.value=e;let r=new ae(i,s),a=e.minFilter;if(e.minFilter===Ss)e.minFilter=Mn;return new ro(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class pf{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ro(1,10,null),this._boxMesh=new ae(new ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===er||t.mapping===Ms){if(this._cubemapMaterial===null)this._cubemapMaterial=xm(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=vm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xm(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=vm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function sc(t,e,n){return new rc(t,{minFilter:Ss,generateMipmaps:e,type:Ri,colorSpace:Au,depthBuffer:n})}function sa(t,e,n){return new We({name:t,uniforms:e,vertexShader:_e.cube_vert,fragmentShader:n,side:Pn,blending:tr,depthTest:!1,depthWrite:!1})}function vm(t){return sa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xm(t){return sa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gy=256,ym=256,_y=512;class zm{constructor(t){this._cubeMapGenerator=new pf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(qa(6/s),16),gy),a=Math.min(2*r,ym),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=sc(r,!1,!1),n.texture.minFilter=Mn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=vy();let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-0.5/(c*c),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===er||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(qa(i),ym),_y);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=sc(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function vy(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ht(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Di={basic:{uniforms:In([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:In([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:In([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:In([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:In([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:In([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:In([Rt.points,Rt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:In([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:In([Rt.common,Rt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:In([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:In([Rt.sprite,Rt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:In([Rt.common,Rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:In([Rt.lights,Rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Di.physical={uniforms:In([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var nc={r:0,b:0,g:0},xy=new Ie,Gm=new ce;Gm.set(-1,0,0,0,1,0,0,0,1);function yy(t,e,n,i,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,_=null;function x(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let p=E.mapping;if((p===er||p===Ms||p===Ha||p===Va)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=g(w);else E=e.get(E)}return E}function g(w){let E=w.background,p=d.get(w);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(w,p);let v=w.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==v){let y=E.image;if(!(y&&(E.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;if(_===null)_=new zm(t);if(p.renderTarget=_.fromTexture(E,v,p.renderTarget),p.texture!==E){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);E.addEventListener("dispose",p.onTextureDispose),p.texture=E}p.version=E.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function m(w){let E=!1,p=x(w);if(p===null)b(a,o);else if(p&&p.isColor)b(p,1),E=!0;let v=t.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(w,E){let p=x(E);if(p&&p.isCubeTexture){if(c===void 0)c=new ae(new ta(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:or(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Gm);if(c.material.toneMapped=Ee.getTransfer(p.colorSpace)!==Oe,h!==p||f!==p.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=p,f=p.version,u=t.toneMapping;c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new ae(new si(2,2),new We({name:"BackgroundMaterial",uniforms:or(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(p.colorSpace)!==Oe,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),h!==p||f!==p.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=p,f=p.version,u=t.toneMapping;l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)}}function b(w,E){w.getRGB(nc,qu(t)),n.buffers.color.setClear(nc.r,nc.g,nc.b,E,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(d=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(a,o)},render:m,addToRenderList:S,dispose:M}}function My(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(A,P,L,D,z){let H=!1,U=f(A,D,L,P);if(r!==U)r=U,c(r.object);if(H=d(A,D,L,z),H)_(A,D,L,z);if(z!==null)e.update(z,t.ELEMENT_ARRAY_BUFFER);if(H||a){if(a=!1,M(A,P,L,D),z!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(z).buffer)}}function l(){return t.createVertexArray()}function c(A){return t.bindVertexArray(A)}function h(A){return t.deleteVertexArray(A)}function f(A,P,L,D){let z=D.wireframe===!0,H=i[P.id];if(H===void 0)H={},i[P.id]=H;let U=A.isInstancedMesh===!0?A.id:0,Y=H[U];if(Y===void 0)Y={},H[U]=Y;let W=Y[L.id];if(W===void 0)W={},Y[L.id]=W;let Q=W[z];if(Q===void 0)Q=u(l()),W[z]=Q;return Q}function u(A){let P=[],L=[],D=[];for(let z=0;z<n;z++)P[z]=0,L[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:D,object:A,attributes:{},index:null}}function d(A,P,L,D){let z=r.attributes,H=P.attributes,U=0,Y=L.getAttributes();for(let W in Y)if(Y[W].location>=0){let wt=z[W],K=H[W];if(K===void 0){if(W==="instanceMatrix"&&A.instanceMatrix)K=A.instanceMatrix;if(W==="instanceColor"&&A.instanceColor)K=A.instanceColor}if(wt===void 0)return!0;if(wt.attribute!==K)return!0;if(K&&wt.data!==K.data)return!0;U++}if(r.attributesNum!==U)return!0;if(r.index!==D)return!0;return!1}function _(A,P,L,D){let z={},H=P.attributes,U=0,Y=L.getAttributes();for(let W in Y)if(Y[W].location>=0){let wt=H[W];if(wt===void 0){if(W==="instanceMatrix"&&A.instanceMatrix)wt=A.instanceMatrix;if(W==="instanceColor"&&A.instanceColor)wt=A.instanceColor}let K={};if(K.attribute=wt,wt&&wt.data)K.data=wt.data;z[W]=K,U++}r.attributes=z,r.attributesNum=U,r.index=D}function x(){let A=r.newAttributes;for(let P=0,L=A.length;P<L;P++)A[P]=0}function g(A){m(A,0)}function m(A,P){let L=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;if(L[A]=1,D[A]===0)t.enableVertexAttribArray(A),D[A]=1;if(z[A]!==P)t.vertexAttribDivisor(A,P),z[A]=P}function S(){let A=r.newAttributes,P=r.enabledAttributes;for(let L=0,D=P.length;L<D;L++)if(P[L]!==A[L])t.disableVertexAttribArray(L),P[L]=0}function b(A,P,L,D,z,H,U){if(U===!0)t.vertexAttribIPointer(A,P,L,z,H);else t.vertexAttribPointer(A,P,L,D,z,H)}function M(A,P,L,D){x();let z=D.attributes,H=L.getAttributes(),U=P.defaultAttributeValues;for(let Y in H){let W=H[Y];if(W.location>=0){let Q=z[Y];if(Q===void 0){if(Y==="instanceMatrix"&&A.instanceMatrix)Q=A.instanceMatrix;if(Y==="instanceColor"&&A.instanceColor)Q=A.instanceColor}if(Q!==void 0){let wt=Q.normalized,K=Q.itemSize,Z=e.get(Q);if(Z===void 0)continue;let{buffer:lt,type:Dt,bytesPerElement:qt}=Z,kt=Dt===t.INT||Dt===t.UNSIGNED_INT||Q.gpuType===Vh;if(Q.isInterleavedBufferAttribute){let Tt=Q.data,Te=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,fe=Q.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt,Tt.meshPerAttribute);if(A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Tt.meshPerAttribute*Tt.count}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let xt=0;xt<W.locationSize;xt++)b(W.location+xt,K/W.locationSize,Dt,wt,Te*qt,(fe+K/W.locationSize*xt)*qt,kt)}else{if(Q.isInstancedBufferAttribute){for(let Tt=0;Tt<W.locationSize;Tt++)m(W.location+Tt,Q.meshPerAttribute);if(A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Q.meshPerAttribute*Q.count}else for(let Tt=0;Tt<W.locationSize;Tt++)g(W.location+Tt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Tt=0;Tt<W.locationSize;Tt++)b(W.location+Tt,K/W.locationSize,Dt,wt,K*qt,K/W.locationSize*Tt*qt,kt)}}else if(U!==void 0){let wt=U[Y];if(wt!==void 0)switch(wt.length){case 2:t.vertexAttrib2fv(W.location,wt);break;case 3:t.vertexAttrib3fv(W.location,wt);break;case 4:t.vertexAttrib4fv(W.location,wt);break;default:t.vertexAttrib1fv(W.location,wt)}}}}S()}function w(){y();for(let A in i){let P=i[A];for(let L in P){let D=P[L];for(let z in D){let H=D[z];for(let U in H)h(H[U].object),delete H[U];delete D[z]}}delete i[A]}}function E(A){if(i[A.id]===void 0)return;let P=i[A.id];for(let L in P){let D=P[L];for(let z in D){let H=D[z];for(let U in H)h(H[U].object),delete H[U];delete D[z]}}delete i[A.id]}function p(A){for(let P in i){let L=i[P];for(let D in L){let z=L[D];if(z[A.id]===void 0)continue;let H=z[A.id];for(let U in H)h(H[U].object),delete H[U];delete z[A.id]}}}function v(A){for(let P in i){let L=i[P],D=A.isInstancedMesh===!0?A.id:0,z=L[D];if(z===void 0)continue;for(let H in z){let U=z[H];for(let Y in U)h(U[Y].object),delete U[Y];delete z[H]}if(delete L[D],Object.keys(L).length===0)delete i[P]}}function y(){if(T(),a=!0,r===s)return;r=s,c(r.object)}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function Sy(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function by(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==Yi&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let v=p===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(p!==gi&&p!==Ei&&!v&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:E}}function wy(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Ti,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){n=h(f,u,0)},this.setState=function(f,u,d){let{clippingPlanes:_,clipIntersection:x,clipShadows:g}=f,m=t.get(f);if(!s||_===null||_.length===0||r&&!g)if(r)h(null);else c();else{let S=r?0:i,b=S*4,M=m.clippingState||null;l.value=M,M=h(_,u,b,d);for(let w=0;w!==b;++w)M[w]=n[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(f,u,d,_){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,_!==!0||g===null){let m=d+x*4,S=u.matrixWorldInverse;if(o.getNormalMatrix(S),g===null||g.length<m)g=new Float32Array(m);for(let b=0,M=d;b!==x;++b,M+=4)a.copy(f[b]).applyMatrix4(S,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Mm=256,Ty=3,Ay=20,Hm=256,Vm=16,Ey=3,Ry=new B,Cy=new Bt;class ia{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Ry}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:f,autoClearDepth:u,autoClearStencil:d}=o,_=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)t.background=o.getClearColor(Cy);let x=new ro(n,i,c);if(x.position.copy(a),x.update(o,t),o.autoClear=h,o.autoClearColor=f,o.autoClearDepth=u,o.autoClearStencil=d,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mm,qa(t))}_fromTexture(t,e){if(t.mapping===er||t.mapping===Ms)this._setSize(t.image.length===0?Mm:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-Ty;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=sc(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Py(),this._integrationMaterial=Iy();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Vm);for(let r=0;r<=n;r++){let a=ia.lodToRoughness(r,n);if(r>n-Ey)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+0.5*Math.log2(6/(Hm*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Ly();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Py(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hm}u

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
	`)}function Iy(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vm}},`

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
	`)}function Ly(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ay}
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
	`)}function Dy(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){if(u===null||u===void 0)return null;if(d)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ha||d===Va)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let x=new rc(_.height);return x.fromEquirectangularTexture(t,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===Ha||d===Va,x=d===er||d===Ms;if(_||x){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new ia(t);return g=_?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let S=u.image;if(_&&S&&S.height>0||x&&S&&l(S)){if(i===null)i=new ia(t);return g=_?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture}else return null}}}return u}function o(u,d){if(d===Ha)u.mapping=er;else if(d===Va)u.mapping=Ms;return u}function l(u){let d=0,_=6;for(let x=0;x<_;x++)if(u[x]!==void 0)d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=e.get(d);if(_!==void 0)e.delete(d),_.dispose()}function h(u){let d=u.target;d.removeEventListener("dispose",h);let _=n.get(d);if(_!==void 0)n.delete(d),_.dispose()}function f(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function Ny(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ni("WebGLRenderer: "+i+" extension not supported.");return s}}}function Uy(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);if(x)e.remove(x),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(_){let x=_.attributes;for(let g in x)e.update(x[g],t.ARRAY_BUFFER)}function f(_){let x=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.count:g.count-1,M=new(g.count>=65535?Ol:Fl)(Math.ceil(S/3)*6,1),w=M.array;if(x!==null){let p=x.array;m=x.version;for(let v=0,y=0;v<S;v+=3){let T=p[v+0],A=p[v+1],P=p[v+2];w[y++]=T,w[y++]=A,w[y++]=A,w[y++]=P,w[y++]=P,w[y++]=T}}else{m=g.version;for(let p=0,v=0;p<S;p+=3){let y=p+0,T=p+1,A=p+2;w[v++]=y,w[v++]=T,w[v++]=T,w[v++]=A,w[v++]=A,w[v++]=y}}M.version=m;let E=r.get(_);if(E)e.remove(E);r.set(_,M)}function u(_){let x=r.get(_);if(x){let g=_.index;if(g!==null){if(x.version<g.version)f(_)}}else f(_);return r.get(_)}function d(){for(let _ in s){let x=s[_].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Fy(t,e,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){t.drawElements(i,u,r,f*a),n.update(u,i,1)}function c(f,u,d){if(d===0)return;t.drawElementsInstanced(i,u,r,f*a,d),n.update(u,i,d)}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Oy(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function By(t,e,n){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let y=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",y)};if(u!==void 0)u.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;if(d===!0)b=1;if(_===!0)b=2;if(x===!0)b=3;let M=o.attributes.position.count*b,w=1;if(M>e.maxTextureSize)w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let E=new Float32Array(M*w*4*f),p=new Ul(E,M,w,f);p.type=Ei,p.needsUpdate=!0;let v=b*4;for(let T=0;T<f;T++){let A=g[T],P=m[T],L=S[T],D=M*w*4*T;for(let z=0;z<A.count;z++){let H=z*v;if(d===!0)s.fromBufferAttribute(A,z),E[D+H+0]=s.x,E[D+H+1]=s.y,E[D+H+2]=s.z,E[D+H+3]=0;if(_===!0)s.fromBufferAttribute(P,z),E[D+H+4]=s.x,E[D+H+5]=s.y,E[D+H+6]=s.z,E[D+H+7]=0;if(x===!0)s.fromBufferAttribute(L,z),E[D+H+8]=s.x,E[D+H+9]=s.y,E[D+H+10]=s.z,E[D+H+11]=L.itemSize===4?s.w:1}}u={count:f,texture:p,size:new ht(M,w)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function ky(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let d=c.skeleton;if(r.get(d)!==h)d.update(),r.set(d,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var zy={[Fh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Ga]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function Gy(t,e,n,i,s,r){let a=new Sn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Se([0,2,0,0,2,0],2));let f=new Xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,f),d=new Ql(-1,1,1,-1,0,1),_=null,x=null,g=!1,m,S=null,b=[],M=!1,w=performance.now();this.setSize=function(E,p){if(a.setSize(E,p),o!==null)o.setSize(E,p);if(l!==null)l.setSize(E,p);for(let v=0;v<b.length;v++){let y=b[v];if(y.setSize)y.setSize(E,p)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;let{width:p,height:v}=a;if(b.length>0&&o===null)o=new Sn(p,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(p,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1});let y=s===!0&&b.some((T)=>T.needsDepthTexture===!0);if(y!==(a.depthTexture!==null)){if(y===!0&&c===null){if(c=new Es(p,v),r===!0)c.format=Zi,c.type=nr}a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y}for(let T=0;T<b.length;T++){let A=b[T];if(A.setSize)A.setSize(p,v);if(y&&A.needsDepthTexture===!0&&A.setDepthTexture)A.setDepthTexture(c)}},this.begin=function(E,p){if(g)return!1;if(E.toneMapping===Ai&&b.length===0)return!1;if(S=p,p!==null){let{width:v,height:y}=p;if(a.width!==v||a.height!==y)this.setSize(v,y)}if(M===!1)E.setRenderTarget(a);return m=E.toneMapping,E.toneMapping=Ai,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,g=!0;let p=performance.now(),v=(p-w)/1000;w=p;let y=a,T=o;for(let A=0;A<b.length;A++){let P=b[A];if(P.enabled===!1)continue;if(P.render(E,T,y,v),P.needsSwap!==!1)y=T,T=T===o?l:o}if(_!==E.outputColorSpace||x!==E.toneMapping){if(_=E.outputColorSpace,x=E.toneMapping,f.defines={},Ee.getTransfer(_)===Oe)f.defines.SRGB_TRANSFER="";let A=zy[x];if(A)f.defines[A]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(S),E.render(u,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),f.dispose()}}var Wm=new xn,qm=new Es(1,1),Xm=new Hl(1),$m=new Ul,Ym=new Bu,Zm=new Gl,Sm=[],bm=[],wm=new Float32Array(16),Tm=new Float32Array(9),Am=new Float32Array(4);function ra(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Sm[s];if(r===void 0)r=new Float32Array(s),Sm[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function hn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function un(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ac(t,e){let n=bm[e];if(n===void 0)n=new Int32Array(e),bm[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Hy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Vy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(hn(n,e))return;t.uniform2fv(this.addr,e),un(n,e)}}function Wy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(hn(n,e))return;t.uniform3fv(this.addr,e),un(n,e)}}function qy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(hn(n,e))return;t.uniform4fv(this.addr,e),un(n,e)}}function Xy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),un(n,e)}else{if(hn(n,i))return;Am.set(i),t.uniformMatrix2fv(this.addr,!1,Am),un(n,i)}}function $y(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),un(n,e)}else{if(hn(n,i))return;Tm.set(i),t.uniformMatrix3fv(this.addr,!1,Tm),un(n,i)}}function Yy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),un(n,e)}else{if(hn(n,i))return;wm.set(i),t.uniformMatrix4fv(this.addr,!1,wm),un(n,i)}}function Zy(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Jy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(hn(n,e))return;t.uniform2iv(this.addr,e),un(n,e)}}function Ky(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(hn(n,e))return;t.uniform3iv(this.addr,e),un(n,e)}}function jy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(hn(n,e))return;t.uniform4iv(this.addr,e),un(n,e)}}function Qy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function tM(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(hn(n,e))return;t.uniform2uiv(this.addr,e),un(n,e)}}function eM(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(hn(n,e))return;t.uniform3uiv(this.addr,e),un(n,e)}}function nM(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(hn(n,e))return;t.uniform4uiv(this.addr,e),un(n,e)}}function oc(t){if(t.version===0)t.compareFunction=Pu,t.needsUpdate=!0;return t}function iM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=oc(qm);else r=Wm;n.setTexture2D(e||r,s)}function sM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Ym,s)}function rM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=oc(Xm);else r=Zm;n.setTextureCube(e||r,s)}function aM(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||$m,s)}function oM(t){switch(t){case 5126:return Hy;case 35664:return Vy;case 35665:return Wy;case 35666:return qy;case 35674:return Xy;case 35675:return $y;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return Jy;case 35668:case 35672:return Ky;case 35669:case 35673:return jy;case 5125:return Qy;case 36294:return tM;case 36295:return eM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return rM;case 36289:case 36303:case 36311:case 36292:return aM}}function lM(t,e){t.uniform1fv(this.addr,e)}function cM(t,e){let n=ra(e,this.size,2);t.uniform2fv(this.addr,n)}function hM(t,e){let n=ra(e,this.size,3);t.uniform3fv(this.addr,n)}function uM(t,e){let n=ra(e,this.size,4);t.uniform4fv(this.addr,n)}function fM(t,e){let n=ra(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function dM(t,e){let n=ra(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function pM(t,e){let n=ra(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function mM(t,e){t.uniform1iv(this.addr,e)}function gM(t,e){t.uniform2iv(this.addr,e)}function _M(t,e){t.uniform3iv(this.addr,e)}function vM(t,e){t.uniform4iv(this.addr,e)}function xM(t,e){t.uniform1uiv(this.addr,e)}function yM(t,e){t.uniform2uiv(this.addr,e)}function MM(t,e){t.uniform3uiv(this.addr,e)}function SM(t,e){t.uniform4uiv(this.addr,e)}function bM(t,e,n){let i=this.cache,s=e.length,r=ac(n,s);if(!hn(i,r))t.uniform1iv(this.addr,r),un(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=oc(qm);else a=Wm;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function wM(t,e,n){let i=this.cache,s=e.length,r=ac(n,s);if(!hn(i,r))t.uniform1iv(this.addr,r),un(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Ym,r[a])}function TM(t,e,n){let i=this.cache,s=e.length,r=ac(n,s);if(!hn(i,r))t.uniform1iv(this.addr,r),un(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=oc(Xm);else a=Zm;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function AM(t,e,n){let i=this.cache,s=e.length,r=ac(n,s);if(!hn(i,r))t.uniform1iv(this.addr,r),un(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||$m,r[a])}function EM(t){switch(t){case 5126:return lM;case 35664:return cM;case 35665:return hM;case 35666:return uM;case 35674:return fM;case 35675:return dM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return _M;case 35669:case 35673:return vM;case 5125:return xM;case 36294:return yM;case 36295:return MM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return AM}}class Jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=oM(e.type)}}class Km{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=EM(e.type)}}class jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var uf=/(\w+)(\])?(\[|\.)?/g;function Em(t,e){t.seq.push(e),t.map[e.id]=e}function RM(t,e,n){let i=t.name,s=i.length;uf.lastIndex=0;while(!0){let r=uf.exec(i),a=uf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Em(n,c===void 0?new Jm(o,t,e):new Km(o,t,e));break}else{let f=n.map[o];if(f===void 0)f=new jm(o),Em(n,f);n=f}}}class lo{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);RM(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Rm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var CM=37297,PM=0;function IM(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Cm=new ce;function LM(t){Ee._getMatrix(Cm,Ee.workingColorSpace,t);let e=`mat3( ${Cm.elements.map((n)=>n.toFixed(4))} )`;switch(Ee.getTransfer(t)){case Eu:return[e,"LinearTransferOETF"];case Oe:return[e,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Pm(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+IM(t.getShaderSource(e),o)}else return r}function DM(t,e){let n=LM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var NM={[Fh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[Ga]:"ACESFilmic",[zh]:"AgX",[Gh]:"Neutral",[kh]:"Custom"};function UM(t,e){let n=NM[e];if(n===void 0)return ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ic=new B;function FM(){Ee.getLuminanceCoefficients(ic);let t=ic.x.toFixed(4),e=ic.y.toFixed(4),n=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function OM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function BM(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function kM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function oo(t){return t!==""}function Im(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(t){return t.replace(zM,GM)}function GM(t,e){let n=_e[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return df(n)}var HM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(t){return t.replace(HM,VM)}function VM(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nm(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var WM={[Ba]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function qM(t){return WM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XM={[Ms]:"ENVMAP_MODE_REFRACTION"};function $M(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return XM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YM={[Up]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Op]:"ENVMAP_BLENDING_ADD"};function ZM(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return YM[t.combine]||"ENVMAP_BLENDING_NONE"}function JM(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=qM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$M(n),f=ZM(n),u=OM(n),d=BM(r),_=s.createProgram(),x,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(oo).join(`
`),x.length>0)x+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(oo).join(`
`),g.length>0)g+=`
`}else x=[Nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),g=[Nm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ai?"#define TONE_MAPPING":"",n.toneMapping!==Ai?_e.tonemapping_pars_fragment:"",n.toneMapping!==Ai?UM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,DM("linearToOutputTexel",n.outputColorSpace),FM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(oo).join(`
`);if(a=df(a),a=Im(a,n),a=Lm(a,n),o=df(o),o=Im(o,n),o=Lm(o,n),a=Dm(a),o=Dm(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let S=m+x+a,b=m+g+o,M=Rm(s,s.VERTEX_SHADER,S),w=Rm(s,s.FRAGMENT_SHADER,b);if(s.attachShader(_,M),s.attachShader(_,w),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(T){if(t.debug.checkShaderErrors){let A=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(w)||"",D=A.trim(),z=P.trim(),H=L.trim(),U=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,M,w);else{let W=Pm(s,M,"vertex"),Q=Pm(s,w,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+W+`
`+Q)}else if(D!=="")ie("WebGLProgram: Program Info Log:",D);else if(z===""||H==="")Y=!1;if(Y)T.diagnostics={runnable:U,programLog:D,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:g}}}s.deleteShader(M),s.deleteShader(w),p=new lo(s,_),v=kM(s,_)}let p;this.getUniforms=function(){if(p===void 0)E(this);return p};let v;this.getAttributes=function(){if(v===void 0)E(this);return v};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(y===!1)y=s.getProgramParameter(_,CM);return y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=PM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}var KM=0;class Qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new t0(t),e.set(t,n);return n}}class t0{constructor(t){this.id=KM++,this.code=t,this.usedTimes=0}}function jM(t){return t===sr||t===Dl||t===Nl}function QM(t,e,n,i,s,r){let a=new Ya,o=new Qm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function _(p,v,y,T,A,P){let L=T.fog,D=A.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=e.get(p.envMap||z,H),Y=u[p.type],W=i.precision;if(p.precision!==null){if(W=i.getMaxPrecision(p.precision),W!==p.precision)ie("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead.")}let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,wt=Q!==void 0?Q.length:0,K=0;if(D.morphAttributes.position!==void 0)K=1;if(D.morphAttributes.normal!==void 0)K=2;if(D.morphAttributes.color!==void 0)K=3;let Z,lt,Dt,qt;if(Y){let Et=Di[Y];Z=Et.vertexShader,lt=Et.fragmentShader}else{Z=p.vertexShader,lt=p.fragmentShader;let Et=o.getVertexShaderStage(p),ve=o.getFragmentShaderStage(p);o.update(p,Et,ve),Dt=Et.id,qt=ve.id}let kt=t.getRenderTarget(),Tt=t.state.buffers.depth.getReversed(),Te=A.isInstancedMesh===!0,fe=A.isBatchedMesh===!0,xt=!!p.map,le=!!p.matcap,rt=!!U,ft=rt&&U.isPMREMTexture===!0,pt=!!p.aoMap,Pt=!!p.lightMap,Nt=!!p.bumpMap&&p.wireframe===!1,Xt=!!p.normalMap,Ht=!!p.displacementMap,de=!!p.emissiveMap,ue=!!p.metalnessMap,Re=!!p.roughnessMap,O=p.anisotropy>0,Je=p.clearcoat>0,ee=p.diffuseRoughness>0,en=p.dispersion>0,yt=p.retroreflectivity>0,De=p.iridescence>0,ne=p.sheen>0,oe=p.transmission>0,on=O&&!!p.anisotropyMap,I=Je&&!!p.clearcoatMap,R=Je&&!!p.clearcoatNormalMap,V=Je&&!!p.clearcoatRoughnessMap,ct=ee&&!!p.diffuseRoughnessMap,at=De&&!!p.iridescenceMap,mt=De&&!!p.iridescenceThicknessMap,Mt=ne&&!!p.sheenColorMap,j=ne&&!!p.sheenRoughnessMap,nt=!!p.specularMap,vt=!!p.specularColorMap,Zt=!!p.specularIntensityMap,N=oe&&!!p.transmissionMap,et=oe&&!!p.thicknessMap,ot=!!p.gradientMap,dt=!!p.alphaMap,At=p.alphaTest>0,Ct=!!p.alphaHash,Ot=!!p.extensions,_t=Ai;if(p.toneMapped){if(kt===null||kt.isXRRenderTarget===!0)_t=t.toneMapping}let pe=ft?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Wt={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:Z,fragmentShader:lt,defines:p.defines,customVertexShaderID:Dt,customFragmentShaderID:qt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:fe,batchingColor:fe&&A._colorsTexture!==null,instancing:Te,instancingColor:Te&&A.instanceColor!==null,instancingMorph:Te&&A.morphTexture!==null,outputColorSpace:kt===null?t.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:xt,matcap:le,envMap:rt,envMapMode:rt&&U.mapping,envMapPMREM:ft,envMapMaxLod:ft?pe.length-1:null,envMapSize:ft?pe[0].width:null,aoMap:pt,lightMap:Pt,bumpMap:Nt,normalMap:Xt,displacementMap:Ht,emissiveMap:de,normalMapObjectSpace:Xt&&p.normalMapType===Yp,normalMapTangentSpace:Xt&&p.normalMapType===Tu,packedNormalMap:Xt&&p.normalMapType===Tu&&jM(p.normalMap.format),metalnessMap:ue,roughnessMap:Re,anisotropy:O,anisotropyMap:on,clearcoat:Je,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:V,diffuseRoughness:ee,diffuseRoughnessMap:ct,dispersion:en,retroreflection:yt,iridescence:De,iridescenceMap:at,iridescenceThicknessMap:mt,sheen:ne,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:nt,specularColorMap:vt,specularIntensityMap:Zt,transmission:oe,transmissionMap:N,thicknessMap:et,gradientMap:ot,opaque:p.transparent===!1&&p.blending===ka&&p.alphaToCoverage===!1,alphaMap:dt,alphaTest:At,alphaHash:Ct,combine:p.combine,mapUv:xt&&d(p.map.channel),aoMapUv:pt&&d(p.aoMap.channel),lightMapUv:Pt&&d(p.lightMap.channel),bumpMapUv:Nt&&d(p.bumpMap.channel),normalMapUv:Xt&&d(p.normalMap.channel),displacementMapUv:Ht&&d(p.displacementMap.channel),emissiveMapUv:de&&d(p.emissiveMap.channel),metalnessMapUv:ue&&d(p.metalnessMap.channel),roughnessMapUv:Re&&d(p.roughnessMap.channel),anisotropyMapUv:on&&d(p.anisotropyMap.channel),clearcoatMapUv:I&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(p.sheenRoughnessMap.channel),specularMapUv:nt&&d(p.specularMap.channel),specularColorMapUv:vt&&d(p.specularColorMap.channel),specularIntensityMapUv:Zt&&d(p.specularIntensityMap.channel),transmissionMapUv:N&&d(p.transmissionMap.channel),thicknessMapUv:et&&d(p.thicknessMap.channel),alphaMapUv:dt&&d(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Xt||O),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(xt||dt),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&Xt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:K,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter((Et)=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:t.shadowMap.enabled&&y.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:xt&&p.map.isVideoTexture===!0&&Ee.getTransfer(p.map.colorSpace)===Oe,decodeVideoTextureEmissive:de&&p.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(p.emissiveMap.colorSpace)===Oe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===rn,flipSided:p.side===Pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ot&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&p.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function x(p){let v=[];if(p.shaderID)v.push(p.shaderID);else v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let y in p.defines)v.push(y),v.push(p.defines[y]);if(p.isRawShaderMaterial===!1)g(v,p),m(v,p);return v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function m(p,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);p.push(a.mask)}function S(p){let v=u[p.type],y;if(v){let T=Di[v];y=fm.clone(T.uniforms)}else y=p.uniforms;return y}function b(p,v){let y=h.get(v);if(y!==void 0)++y.usedTimes;else y=new JM(t,v,p,s),c.push(y),h.set(v,y);return y}function M(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function tS(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function eS(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Um(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Fm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let d=0;if(u.isInstancedMesh)d+=2;if(u.isSkinnedMesh)d+=1;return d}function o(u,d,_,x,g,m){let S=t[e];if(S===void 0)S={id:u.id,object:u,geometry:d,material:_,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},t[e]=S;else S.id=u.id,S.object=u,S.geometry=d,S.material=_,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=g,S.group=m;return e++,S}function l(u,d,_,x,g,m,S){if(S.reversedDepth===!0)g=-g;let b=o(u,d,_,x,g,m);if(_.transmission>0)i.push(b);else if(_.transparent===!0)s.push(b);else n.push(b)}function c(u,d,_,x,g,m){let S=o(u,d,_,x,g,m);if(_.transmission>0)i.unshift(S);else if(_.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,d){if(n.length>1)n.sort(u||eS);if(i.length>1)i.sort(d||Um);if(s.length>1)s.sort(d||Um)}function f(){for(let u=e,d=t.length;u<d;u++){let _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function nS(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new Fm,t.set(i,[a]);else if(s>=r.length)a=new Fm,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function iS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new B,color:new Bt};break;case"SpotLight":n={position:new B,direction:new B,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":n={color:new Bt,position:new B,halfWidth:new B,halfHeight:new B};break}return t[e.id]=n,n}}}function sS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var rS=0;function aS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function oS(t){let e=new iS,n=sS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ie,a=new Ie;function o(c){let h=0,f=0,u=0,d=0,_=0,x=0,g=0,m=0,S=0,b=0,M=0,w=0,E=0,p=0,v=0,y=0;c.sort(aS);for(let A=0,P=c.length;A<P;A++){let L=c[A],{color:D,intensity:z,distance:H}=L,U=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===sr)U=L.shadow.map.texture;else U=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)h+=D.r*z,f+=D.g*z,u+=D.b*z;else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=Q,i.sunShadowMap[_]=U;let wt=W.getViewportCount();for(let K=0;K<wt;K++)i.sunShadowMatrix[x+K]=W.getMatrix(K),i.sunShadowCascade[x+K]=W._cascadeData[K];x+=wt,_++}i.sun[d]=Y,d++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=L.shadow.matrix,w++}i.directional[g]=Y,g++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(D).multiplyScalar(z),Y.distance=H,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[S]=Y;let W=L.shadow;if(L.map){if(i.spotLightMap[v]=L.map,v++,W.updateMatrices(L),L.castShadow)y++}if(i.spotLightMatrix[S]=W.matrix,L.castShadow){let Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[S]=Q,i.spotShadowMap[S]=U,p++}S++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(D).multiplyScalar(z),Y.halfWidth.set(L.width*0.5,0,0),Y.halfHeight.set(0,L.height*0.5,0),i.rectArea[b]=Y,b++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let W=L.shadow,Q=n.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=L.shadow.matrix,E++}i.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(z),Y.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[M]=Y,M++}}if(b>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2;else i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;if(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==S||T.rectAreaLength!==b||T.hemiLength!==M||T.numSunShadows!==_||T.numDirectionalShadows!==w||T.numPointShadows!==E||T.numSpotShadows!==p||T.numSpotMaps!==v)i.sun.length=d,i.directional.length=g,i.spot.length=S,i.rectArea.length=b,i.point.length=m,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=S,T.rectAreaLength=b,T.hemiLength=M,T.numSunShadows=_,T.numDirectionalShadows=w,T.numPointShadows=E,T.numSpotShadows=p,T.numSpotMaps=v,i.version=rS++}function l(c,h){let f=0,u=0,d=0,_=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let M=c[S];if(M.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*0.5,0,0),w.halfHeight.set(0,M.height*0.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Om(t){let e=new oS(t),n=[],i=[],s=[];function r(f){h.camera=f,n.length=0,i.length=0,s.length=0}function a(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function o(f){i.push(f)}function l(){e.setup(n),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lS(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new Om(t),e.set(s,[o]);else if(r>=a.length)o=new Om(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var cS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uS=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],fS=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Bm=new Ie,ao=new B,ff=new B;function dS(t,e,n){let i=new js,s=new ht,r=new ht,a=new Ue,o=new $u,l=new Yu,c={},h=n.maxTextureSize,f={[jr]:Pn,[Pn]:jr,[rn]:rn},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:cS,fragmentShader:hS}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new Be;_.setAttribute("position",new yn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new ae(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let m=this.type;this.render=function(E,p,v){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(E.length===0)return;if(this.type===hp)ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ba;let y=t.getRenderTarget(),T=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),P=t.state;if(P.setBlending(tr),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;if(L)p.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((z)=>z.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,z=E.length;D<z;D++){let H=E[D],U=H.shadow;if(U===void 0){ie("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Y=U.getFrameExtents();if(s.multiply(Y),r.copy(U.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y}let W=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||L===!0){if(U.map!==null){if(U.map.depthTexture!==null)U.map.depthTexture.dispose(),U.map.depthTexture=null;U.map.dispose()}if(this.type===Kr){if(H.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Sn(s.x,s.y,{format:sr,type:Ri,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new Es(s.x,s.y,Ei),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=ir,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$n,U.map.depthTexture.magFilter=$n}else{if(H.isPointLight)U.map=new rc(s.x),U.map.depthTexture=new Hl(s.x,bs);else U.map=new Sn(s.x,s.y),U.map.depthTexture=new Es(s.x,s.y,bs);if(U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=ir,this.type===Ba)U.map.depthTexture.compareFunction=W?Cu:Ru,U.map.depthTexture.minFilter=Mn,U.map.depthTexture.magFilter=Mn;else U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=$n,U.map.depthTexture.magFilter=$n}U.camera.updateProjectionMatrix()}if(U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y))U.map.setSize(s.x,s.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();if(H.isPointLight!==!0)U.updateMatrices(H,v);let wt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:v.layers;for(let K=0;K<Q;K++){let Z=U.getCamera(K);if(H.isPointLight){let{camera:lt,matrix:Dt}=U,qt=H.distance||lt.far;if(qt!==lt.far)lt.far=qt,lt.updateProjectionMatrix();ao.setFromMatrixPosition(H.matrixWorld),lt.position.copy(ao),ff.copy(lt.position),ff.add(uS[K]),lt.up.copy(fS[K]),lt.lookAt(ff),lt.updateMatrixWorld(),Dt.makeTranslation(-ao.x,-ao.y,-ao.z),Bm.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Bm,lt.coordinateSystem,lt.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,K),t.clear();else{if(K===0)t.setRenderTarget(U.map),t.clear();let lt=U.getViewport(K);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),P.viewport(a)}i=U.getFrustum(K),M(p,v,Z,H,wt,this.type)}if(U.isPointLightShadow!==!0&&this.type===Kr)S(U,v);U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(y,T,A)};function S(E,p){let v=e.update(x);if(u.defines.VSM_SAMPLES!==E.blurSamples)u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new Sn(s.x,s.y,{format:sr,type:Ri});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(p,null,v,u,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(p,null,v,d,x,null)}function b(E,p,v,y){let T=null,A=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)T=A;else if(T=v.isPointLight===!0?l:o,t.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=T.uuid,L=p.uuid,D=c[P];if(D===void 0)D={},c[P]=D;let z=D[L];if(z===void 0)z=T.clone(),D[L]=z,p.addEventListener("dispose",w);T=z}if(T.visible=p.visible,T.wireframe=p.wireframe,y===Kr)T.side=p.shadowSide!==null?p.shadowSide:p.side;else T.side=p.shadowSide!==null?p.shadowSide:f[p.side];if(T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?0.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=t.properties.get(T);P.light=v}return T}function M(E,p,v,y,T,A){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&A===Kr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let D=e.update(E),z=E.material;if(Array.isArray(z)){let H=D.groups;for(let U=0,Y=H.length;U<Y;U++){let W=H[U],Q=z[W.materialIndex];if(Q&&Q.visible){let wt=b(E,Q,y,A);E.onBeforeShadow(t,E,p,v,D,wt,W),t.renderBufferDirect(v,null,D,wt,E,W),E.onAfterShadow(t,E,p,v,D,wt,W)}}}else if(z.visible){let H=b(E,z,y,A);E.onBeforeShadow(t,E,p,v,D,H,null),t.renderBufferDirect(v,null,D,H,E,null),E.onAfterShadow(t,E,p,v,D,H,null)}}}let L=E.children;for(let D=0,z=L.length;D<z;D++)M(L[D],p,v,y,T,A)}function w(E){E.target.removeEventListener("dispose",w);for(let v in c){let y=c[v],T=E.target.uuid;if(T in y)y[T].dispose(),delete y[T]}}}function pS(t,e){function n(){let N=!1,et=new Ue,ot=null,dt=new Ue(0,0,0,0);return{setMask:function(At){if(ot!==At&&!N)t.colorMask(At,At,At,At),ot=At},setLocked:function(At){N=At},setClear:function(At,Ct,Ot,_t,pe){if(pe===!0)At*=_t,Ct*=_t,Ot*=_t;if(et.set(At,Ct,Ot,_t),dt.equals(et)===!1)t.clearColor(At,Ct,Ot,_t),dt.copy(et)},reset:function(){N=!1,ot=null,dt.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,ot=null,dt=null,At=null;return{setReversed:function(Ct){if(et!==Ct){let Ot=e.get("EXT_clip_control");if(Ct)Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT);else Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);et=Ct;let _t=At;At=null,this.setClear(_t)}},getReversed:function(){return et},setTest:function(Ct){if(Ct)Tt(t.DEPTH_TEST);else Te(t.DEPTH_TEST)},setMask:function(Ct){if(ot!==Ct&&!N)t.depthMask(Ct),ot=Ct},setFunc:function(Ct){if(et)Ct=im[Ct];if(dt!==Ct){switch(Ct){case Rp:t.depthFunc(t.NEVER);break;case Cp:t.depthFunc(t.ALWAYS);break;case Pp:t.depthFunc(t.LESS);break;case Uh:t.depthFunc(t.LEQUAL);break;case Ip:t.depthFunc(t.EQUAL);break;case Lp:t.depthFunc(t.GEQUAL);break;case Dp:t.depthFunc(t.GREATER);break;case Np:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}dt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){if(At!==Ct){if(At=Ct,et)Ct=1-Ct;t.clearDepth(Ct)}},reset:function(){N=!1,ot=null,dt=null,At=null,et=!1}}}function s(){let N=!1,et=null,ot=null,dt=null,At=null,Ct=null,Ot=null,_t=null,pe=null;return{setTest:function(Wt){if(!N)if(Wt)Tt(t.STENCIL_TEST);else Te(t.STENCIL_TEST)},setMask:function(Wt){if(et!==Wt&&!N)t.stencilMask(Wt),et=Wt},setFunc:function(Wt,Et,ve){if(ot!==Wt||dt!==Et||At!==ve)t.stencilFunc(Wt,Et,ve),ot=Wt,dt=Et,At=ve},setOp:function(Wt,Et,ve){if(Ct!==Wt||Ot!==Et||_t!==ve)t.stencilOp(Wt,Et,ve),Ct=Wt,Ot=Et,_t=ve},setLocked:function(Wt){N=Wt},setClear:function(Wt){if(pe!==Wt)t.clearStencil(Wt),pe=Wt},reset:function(){N=!1,et=null,ot=null,dt=null,At=null,Ct=null,Ot=null,_t=null,pe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,_=[],x=null,g=!1,m=null,S=null,b=null,M=null,w=null,E=null,p=null,v=new Bt(0,0,0),y=0,T=!1,A=null,P=null,L=null,D=null,z=null,H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,W=t.getParameter(t.VERSION);if(W.indexOf("WebGL")!==-1)Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=Y>=1;else if(W.indexOf("OpenGL ES")!==-1)Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=Y>=2;let Q=null,wt={},K=t.getParameter(t.SCISSOR_BOX),Z=t.getParameter(t.VIEWPORT),lt=new Ue().fromArray(K),Dt=new Ue().fromArray(Z);function qt(N,et,ot,dt){let At=new Uint8Array(4),Ct=t.createTexture();t.bindTexture(N,Ct),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ot=0;Ot<ot;Ot++)if(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texImage3D(et,0,t.RGBA,1,1,dt,0,t.RGBA,t.UNSIGNED_BYTE,At);else t.texImage2D(et+Ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,At);return Ct}let kt={};kt[t.TEXTURE_2D]=qt(t.TEXTURE_2D,t.TEXTURE_2D,1),kt[t.TEXTURE_CUBE_MAP]=qt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[t.TEXTURE_2D_ARRAY]=qt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),kt[t.TEXTURE_3D]=qt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(t.DEPTH_TEST),a.setFunc(Uh),Xt(!1),Ht(Lh),Tt(t.CULL_FACE),Pt(tr);function Tt(N){if(h[N]!==!0)t.enable(N),h[N]=!0}function Te(N){if(h[N]!==!1)t.disable(N),h[N]=!1}function fe(N,et){if(N===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===et&&u[t.READ_FRAMEBUFFER]===et)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,et),u[t.DRAW_FRAMEBUFFER]=et,u[t.READ_FRAMEBUFFER]=et,!0}if(u[N]===et)return!1;return t.bindFramebuffer(N,et),u[N]=et,!0}function xt(N){if(N===t.FRAMEBUFFER)N=t.DRAW_FRAMEBUFFER;return u[N]||null}function le(N,et){let ot=_,dt=!1;if(N){if(ot=d.get(et),ot===void 0)ot=[],d.set(et,ot);let At=N.textures;if(ot.length!==At.length||ot[0]!==t.COLOR_ATTACHMENT0){for(let Ct=0,Ot=At.length;Ct<Ot;Ct++)ot[Ct]=t.COLOR_ATTACHMENT0+Ct;ot.length=At.length,dt=!0}}else if(ot[0]!==t.BACK)ot[0]=t.BACK,dt=!0;if(dt)t.drawBuffers(ot)}function rt(N){if(x!==N)return t.useProgram(N),x=N,!0;return!1}let ft={[ys]:t.FUNC_ADD,[up]:t.FUNC_SUBTRACT,[fp]:t.FUNC_REVERSE_SUBTRACT};ft[dp]=t.MIN,ft[pp]=t.MAX;let pt={[mp]:t.ZERO,[Tl]:t.ONE,[gp]:t.SRC_COLOR,[vp]:t.SRC_ALPHA,[bp]:t.SRC_ALPHA_SATURATE,[Mp]:t.DST_COLOR,[xp]:t.DST_ALPHA,[_p]:t.ONE_MINUS_SRC_COLOR,[Al]:t.ONE_MINUS_SRC_ALPHA,[Sp]:t.ONE_MINUS_DST_COLOR,[yp]:t.ONE_MINUS_DST_ALPHA,[wp]:t.CONSTANT_COLOR,[Tp]:t.ONE_MINUS_CONSTANT_COLOR,[Ap]:t.CONSTANT_ALPHA,[Ep]:t.ONE_MINUS_CONSTANT_ALPHA};function Pt(N,et,ot,dt,At,Ct,Ot,_t,pe,Wt){if(N===tr){if(g===!0)Te(t.BLEND),g=!1;return}if(g===!1)Tt(t.BLEND),g=!0;if(N!==wl){if(N!==m||Wt!==T){if(S!==ys||w!==ys)t.blendEquation(t.FUNC_ADD),S=ys,w=ys;if(Wt)switch(N){case ka:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case za:t.blendFunc(t.ONE,t.ONE);break;case Dh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Nh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case ka:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case za:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Dh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}b=null,M=null,E=null,p=null,v.set(0,0,0),y=0,m=N,T=Wt}return}if(At=At||et,Ct=Ct||ot,Ot=Ot||dt,et!==S||At!==w)t.blendEquationSeparate(ft[et],ft[At]),S=et,w=At;if(ot!==b||dt!==M||Ct!==E||Ot!==p)t.blendFuncSeparate(pt[ot],pt[dt],pt[Ct],pt[Ot]),b=ot,M=dt,E=Ct,p=Ot;if(_t.equals(v)===!1||pe!==y)t.blendColor(_t.r,_t.g,_t.b,pe),v.copy(_t),y=pe;m=N,T=!1}function Nt(N,et){N.side===rn?Te(t.CULL_FACE):Tt(t.CULL_FACE);let ot=N.side===Pn;if(et)ot=!ot;Xt(ot),N.blending===ka&&N.transparent===!1?Pt(tr):Pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let dt=N.stencilWrite;if(o.setTest(dt),dt)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Tt(t.SAMPLE_ALPHA_TO_COVERAGE):Te(t.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){if(A!==N){if(N)t.frontFace(t.CW);else t.frontFace(t.CCW);A=N}}function Ht(N){if(N!==lp){if(Tt(t.CULL_FACE),N!==P)if(N===Lh)t.cullFace(t.BACK);else if(N===cp)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Te(t.CULL_FACE);P=N}function de(N){if(N!==L){if(U)t.lineWidth(N);L=N}}function ue(N,et,ot){if(N){if(Tt(t.POLYGON_OFFSET_FILL),D!==et||z!==ot){if(D=et,z=ot,a.getReversed())et=-et,ot=-ot;t.polygonOffset(et,ot)}}else Te(t.POLYGON_OFFSET_FILL)}function Re(N){if(N)Tt(t.SCISSOR_TEST);else Te(t.SCISSOR_TEST)}function O(N){if(N===void 0)N=t.TEXTURE0+H-1;if(Q!==N)t.activeTexture(N),Q=N}function Je(N,et,ot){if(ot===void 0)if(Q===null)ot=t.TEXTURE0+H-1;else ot=Q;let dt=wt[ot];if(dt===void 0)dt={type:void 0,texture:void 0},wt[ot]=dt;if(dt.type!==N||dt.texture!==et){if(Q!==ot)t.activeTexture(ot),Q=ot;t.bindTexture(N,et||kt[N]),dt.type=N,dt.texture=et}}function ee(){let N=wt[Q];if(N!==void 0&&N.type!==void 0)t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function en(){try{t.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function yt(){try{t.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function De(){try{t.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ne(){try{t.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function oe(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function on(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function I(){try{t.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function R(){try{t.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function V(){try{t.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ct(){try{t.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function at(N){if(f[N]!==void 0)return f[N];else return t.getParameter(N)}function mt(N,et){if(f[N]!==et)t.pixelStorei(N,et),f[N]=et}function Mt(N){if(lt.equals(N)===!1)t.scissor(N.x,N.y,N.z,N.w),lt.copy(N)}function j(N){if(Dt.equals(N)===!1)t.viewport(N.x,N.y,N.z,N.w),Dt.copy(N)}function nt(N,et){let ot=c.get(et);if(ot===void 0)ot=new WeakMap,c.set(et,ot);let dt=ot.get(N);if(dt===void 0)dt=t.getUniformBlockIndex(et,N.name),t.uniformBlockBinding(et,dt,dt),ot.set(N,dt)}function vt(N,et,ot){let At=c.get(et).get(N);if(l[At]!==ot)t.bindBufferBase(t.UNIFORM_BUFFER,At,ot),l[At]=ot}function Zt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,wt={},u={},l={},d=new WeakMap,_=[],x=null,g=!1,m=null,S=null,b=null,M=null,w=null,E=null,p=null,v=new Bt(0,0,0),y=0,T=!1,A=null,P=null,L=null,D=null,z=null,lt.set(0,0,t.canvas.width,t.canvas.height),Dt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Te,bindFramebuffer:fe,getBoundFramebuffer:xt,drawBuffers:le,useProgram:rt,setBlending:Pt,setMaterial:Nt,setFlipSided:Xt,setCullFace:Ht,setLineWidth:de,setPolygonOffset:ue,setScissorTest:Re,activeTexture:O,bindTexture:Je,unbindTexture:ee,compressedTexImage2D:en,compressedTexImage3D:yt,texImage2D:V,texImage3D:ct,pixelStorei:mt,getParameter:at,updateUBOMapping:nt,uniformBlockBinding:vt,texStorage2D:I,texStorage3D:R,texSubImage2D:De,texSubImage3D:ne,compressedTexSubImage2D:oe,compressedTexSubImage3D:on,scissor:Mt,viewport:j,reset:Zt}}function mS(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,f=new Set,u,d=new WeakMap,_=new Set,x=new FinalizationRegistry((I)=>_.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function m(I,R){return g?new OffscreenCanvas(I,R):$r("canvas")}function S(I,R,V){let ct=1,at=on(I);if(at.width>V||at.height>V)ct=V/Math.max(at.width,at.height);if(ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(ct*at.width),Mt=Math.floor(ct*at.height);if(u===void 0)u=m(mt,Mt);let j=R?m(mt,Mt):u;return j.width=mt,j.height=Mt,j.getContext("2d").drawImage(I,0,0,mt,Mt),ie("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+mt+"x"+Mt+")."),j}else{if("data"in I)ie("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+").");return I}return I}function b(I){if(I.type===Ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return I.generateMipmaps}function M(I){t.generateMipmap(I)}function w(I){if(I.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(I,R,V,ct,at,mt=!1){if(I!==null){if(t[I]!==void 0)return t[I];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Mt;if(ct){if(Mt=e.get("EXT_texture_norm16"),!Mt)ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=R;if(R===t.RED){if(V===t.FLOAT)j=t.R32F;if(V===t.HALF_FLOAT)j=t.R16F;if(V===t.UNSIGNED_BYTE)j=t.R8;if(V===t.UNSIGNED_SHORT&&Mt)j=Mt.R16_EXT;if(V===t.SHORT&&Mt)j=Mt.R16_SNORM_EXT}if(R===t.RED_INTEGER){if(V===t.UNSIGNED_BYTE)j=t.R8UI;if(V===t.UNSIGNED_SHORT)j=t.R16UI;if(V===t.UNSIGNED_INT)j=t.R32UI;if(V===t.BYTE)j=t.R8I;if(V===t.SHORT)j=t.R16I;if(V===t.INT)j=t.R32I}if(R===t.RG){if(V===t.FLOAT)j=t.RG32F;if(V===t.HALF_FLOAT)j=t.RG16F;if(V===t.UNSIGNED_BYTE)j=t.RG8;if(V===t.UNSIGNED_SHORT&&Mt)j=Mt.RG16_EXT;if(V===t.SHORT&&Mt)j=Mt.RG16_SNORM_EXT}if(R===t.RG_INTEGER){if(V===t.UNSIGNED_BYTE)j=t.RG8UI;if(V===t.UNSIGNED_SHORT)j=t.RG16UI;if(V===t.UNSIGNED_INT)j=t.RG32UI;if(V===t.BYTE)j=t.RG8I;if(V===t.SHORT)j=t.RG16I;if(V===t.INT)j=t.RG32I}if(R===t.RGB_INTEGER){if(V===t.UNSIGNED_BYTE)j=t.RGB8UI;if(V===t.UNSIGNED_SHORT)j=t.RGB16UI;if(V===t.UNSIGNED_INT)j=t.RGB32UI;if(V===t.BYTE)j=t.RGB8I;if(V===t.SHORT)j=t.RGB16I;if(V===t.INT)j=t.RGB32I}if(R===t.RGBA_INTEGER){if(V===t.UNSIGNED_BYTE)j=t.RGBA8UI;if(V===t.UNSIGNED_SHORT)j=t.RGBA16UI;if(V===t.UNSIGNED_INT)j=t.RGBA32UI;if(V===t.BYTE)j=t.RGBA8I;if(V===t.SHORT)j=t.RGBA16I;if(V===t.INT)j=t.RGBA32I}if(R===t.RGB){if(V===t.UNSIGNED_SHORT&&Mt)j=Mt.RGB16_EXT;if(V===t.SHORT&&Mt)j=Mt.RGB16_SNORM_EXT;if(V===t.UNSIGNED_INT_5_9_9_9_REV)j=t.RGB9_E5;if(V===t.UNSIGNED_INT_10F_11F_11F_REV)j=t.R11F_G11F_B10F}if(R===t.RGBA){let nt=mt?Eu:Ee.getTransfer(at);if(V===t.FLOAT)j=t.RGBA32F;if(V===t.HALF_FLOAT)j=t.RGBA16F;if(V===t.UNSIGNED_BYTE)j=nt===Oe?t.SRGB8_ALPHA8:t.RGBA8;if(V===t.UNSIGNED_SHORT&&Mt)j=Mt.RGBA16_EXT;if(V===t.SHORT&&Mt)j=Mt.RGBA16_SNORM_EXT;if(V===t.UNSIGNED_SHORT_4_4_4_4)j=t.RGBA4;if(V===t.UNSIGNED_SHORT_5_5_5_1)j=t.RGB5_A1}if(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)e.get("EXT_color_buffer_float");return j}function p(I,R){let V;if(I){if(R===null||R===bs||R===nr)V=t.DEPTH24_STENCIL8;else if(R===Ei)V=t.DEPTH32F_STENCIL8;else if(R===Wa)V=t.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===bs||R===nr)V=t.DEPTH_COMPONENT24;else if(R===Ei)V=t.DEPTH_COMPONENT32F;else if(R===Wa)V=t.DEPTH_COMPONENT16;return V}function v(I,R){if(b(I)===!0||I.isFramebufferTexture&&I.minFilter!==$n&&I.minFilter!==Mn)return Math.log2(Math.max(R.width,R.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return R.mipmaps.length;else return 1}function y(I){let R=new WeakRef(I);i.get(I).__ref=R,_.add(R),x.register(I,R,R)}function T(I){let R=i.get(I).__ref;if(R===void 0)return;_.delete(R),x.unregister(R)}function A(I){L(I.target)}function P(I){D(I.target)}function L(I){if(I.removeEventListener("dispose",A),T(I),H(I),I.isVideoTexture)h.delete(I);if(I.isHTMLTexture)f.delete(I)}function D(I){I.removeEventListener("dispose",P),T(I),Y(I)}function z(){for(let I of _){let R=I.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)D(R);else L(R)}_.clear(),f.clear()}function H(I){let R=i.get(I);if(R.__webglInit===void 0)return;let V=I.source,ct=d.get(V);if(ct){let at=ct[R.__cacheKey];if(at.usedTimes--,at.usedTimes===0)U(I);if(Object.keys(ct).length===0)d.delete(V)}i.remove(I)}function U(I){let R=i.get(I);t.deleteTexture(R.__webglTexture);let V=I.source,ct=d.get(V);delete ct[R.__cacheKey],a.memory.textures--}function Y(I){let R=i.get(I);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I)L(V);if(I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(R.__webglFramebuffer[at]))for(let mt=0;mt<R.__webglFramebuffer[at].length;mt++)t.deleteFramebuffer(R.__webglFramebuffer[at][mt]);else t.deleteFramebuffer(R.__webglFramebuffer[at]);if(R.__webglDepthbuffer)t.deleteRenderbuffer(R.__webglDepthbuffer[at])}else{if(Array.isArray(R.__webglFramebuffer))for(let at=0;at<R.__webglFramebuffer.length;at++)t.deleteFramebuffer(R.__webglFramebuffer[at]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)t.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)t.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let at=0;at<R.__webglColorRenderbuffer.length;at++)if(R.__webglColorRenderbuffer[at])t.deleteRenderbuffer(R.__webglColorRenderbuffer[at])}if(R.__webglDepthRenderbuffer)t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ct=I.textures;for(let at=0,mt=ct.length;at<mt;at++){let Mt=i.get(ct[at]);if(Mt.__webglTexture)t.deleteTexture(Mt.__webglTexture),a.memory.textures--;i.remove(ct[at])}i.remove(I)}let W=0;function Q(){W=0}function wt(){return W}function K(I){W=I}function Z(){let I=W;if(I>=s.maxTextures)ie("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures);return W+=1,I}function lt(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function Dt(I,R){let V=i.get(I);if(I.isVideoTexture)ne(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let ct=I.image;if(ct===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(V,I,R);return}}else if(I.isExternalTexture)V.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+R)}function qt(I,R){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Pt(V,I,R);return}else if(I.isExternalTexture)V.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+R)}function kt(I,R){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Pt(V,I,R);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+R)}function Tt(I,R){let V=i.get(I);if(I.version>0&&V.__version!==I.version){Nt(V,I,R);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+R)}let Te={[Bp]:t.REPEAT,[El]:t.CLAMP_TO_EDGE,[kp]:t.MIRRORED_REPEAT},fe={[$n]:t.NEAREST,[Rl]:t.NEAREST_MIPMAP_NEAREST,[Hh]:t.NEAREST_MIPMAP_LINEAR,[Mn]:t.LINEAR,[zp]:t.LINEAR_MIPMAP_NEAREST,[Ss]:t.LINEAR_MIPMAP_LINEAR},xt={[Zp]:t.NEVER,[Pu]:t.ALWAYS,[Jp]:t.LESS,[Ru]:t.LEQUAL,[Kp]:t.EQUAL,[Cu]:t.GEQUAL,[jp]:t.GREATER,[Qp]:t.NOTEQUAL};function le(I,R){let{magFilter:V,minFilter:ct}=R;if(R.type===Ei&&R.format!==ir&&R.format!==Zi&&e.has("OES_texture_float_linear")===!1){if(V!==$n||ct!==$n&&ct!==Rl)ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=$n,ct=ct!==$n&&ct!==Mn&&R.mipmaps.length>0?Rl:$n}if(t.texParameteri(I,t.TEXTURE_WRAP_S,Te[R.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,Te[R.wrapT]),I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)t.texParameteri(I,t.TEXTURE_WRAP_R,Te[R.wrapR]);if(t.texParameteri(I,t.TEXTURE_MAG_FILTER,fe[V]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,fe[ct]),R.compareFunction)t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,xt[R.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===$n)return;if(R.minFilter!==Hh&&R.minFilter!==Ss)return;if(R.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let at=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function rt(I,R){let V=!1;if(I.__webglInit===void 0)I.__webglInit=!0,R.addEventListener("dispose",A),y(R);let ct=R.source,at=d.get(ct);if(at===void 0)at={},d.set(ct,at);let mt=lt(R);if(mt!==I.__cacheKey){if(at[mt]===void 0)at[mt]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,V=!0;at[mt].usedTimes++;let Mt=at[I.__cacheKey];if(Mt!==void 0){if(at[I.__cacheKey].usedTimes--,Mt.usedTimes===0)U(R)}I.__cacheKey=mt,I.__webglTexture=at[mt].texture}return V}function ft(I,R,V){return Math.floor(Math.floor(I/V)/R)}function pt(I,R,V,ct){let mt=I.updateRanges;if(mt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,R.width,R.height,V,ct,R.data);else{mt.sort((Zt,N)=>Zt.start-N.start);let Mt=0;for(let Zt=1;Zt<mt.length;Zt++){let N=mt[Mt],et=mt[Zt],ot=N.start+N.count,dt=ft(et.start,R.width,4),At=ft(N.start,R.width,4);if(et.start<=ot+1&&dt===At&&ft(et.start+et.count-1,R.width,4)===dt)N.count=Math.max(N.count,et.start+et.count-N.start);else++Mt,mt[Mt]=et}mt.length=Mt+1;let j=n.getParameter(t.UNPACK_ROW_LENGTH),nt=n.getParameter(t.UNPACK_SKIP_PIXELS),vt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,R.width);for(let Zt=0,N=mt.length;Zt<N;Zt++){let et=mt[Zt],ot=Math.floor(et.start/4),dt=Math.ceil(et.count/4),At=ot%R.width,Ct=Math.floor(ot/R.width),Ot=dt,_t=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,At),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ct),n.texSubImage2D(t.TEXTURE_2D,0,At,Ct,Ot,1,V,ct,R.data)}I.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,j),n.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(t.UNPACK_SKIP_ROWS,vt)}}function Pt(I,R,V){let ct=t.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)ct=t.TEXTURE_2D_ARRAY;if(R.isData3DTexture)ct=t.TEXTURE_3D;let at=rt(I,R),mt=R.source;n.bindTexture(ct,I.__webglTexture,t.TEXTURE0+V);let Mt=i.get(mt);if(mt.version!==Mt.__version||at===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let _t=Ee.getPrimaries(Ee.workingColorSpace),pe=R.colorSpace===rr?null:Ee.getPrimaries(R.colorSpace),Wt=R.colorSpace===rr||_t===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}n.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment);let nt=S(R.image,!1,s.maxTextureSize);nt=oe(R,nt);let vt=r.convert(R.format,R.colorSpace),Zt=r.convert(R.type),N=E(R.internalFormat,vt,Zt,R.normalized,R.colorSpace,R.isVideoTexture);le(ct,R);let et,ot=R.mipmaps,dt=R.isVideoTexture!==!0,At=Mt.__version===void 0||at===!0,Ct=mt.dataReady,Ot=v(R,nt);if(R.isDepthTexture){if(N=p(R.format===Zi,R.type),At)if(dt)n.texStorage2D(t.TEXTURE_2D,1,N,nt.width,nt.height);else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,vt,Zt,null)}else if(R.isDataTexture)if(ot.length>0){if(dt&&At)n.texStorage2D(t.TEXTURE_2D,Ot,N,ot[0].width,ot[0].height);for(let _t=0,pe=ot.length;_t<pe;_t++)if(et=ot[_t],dt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,et.width,et.height,vt,Zt,et.data)}else n.texImage2D(t.TEXTURE_2D,_t,N,et.width,et.height,0,vt,Zt,et.data);R.generateMipmaps=!1}else if(dt){if(At)n.texStorage2D(t.TEXTURE_2D,Ot,N,nt.width,nt.height);if(Ct)pt(R,nt,vt,Zt)}else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,vt,Zt,nt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(dt&&At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,N,ot[0].width,ot[0].height,nt.depth);for(let _t=0,pe=ot.length;_t<pe;_t++)if(et=ot[_t],R.format!==Yi)if(vt!==null)if(dt){if(Ct)if(R.layerUpdates.size>0){let Wt=hf(et.width,et.height,R.format,R.type);for(let Et of R.layerUpdates){let ve=et.data.subarray(Et*Wt/et.data.BYTES_PER_ELEMENT,(Et+1)*Wt/et.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,Et,et.width,et.height,1,vt,ve)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,et.width,et.height,nt.depth,vt,et.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_t,N,et.width,et.height,nt.depth,0,et.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(Ct)n.texSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,et.width,et.height,nt.depth,vt,Zt,et.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,_t,N,et.width,et.height,nt.depth,0,vt,Zt,et.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(dt&&At)n.texStorage2D(t.TEXTURE_2D,Ot,N,ot[0].width,ot[0].height);for(let _t=0,pe=ot.length;_t<pe;_t++)if(et=ot[_t],R.format!==Yi)if(vt!==null)if(dt){if(Ct)n.compressedTexSubImage2D(t.TEXTURE_2D,_t,0,0,et.width,et.height,vt,et.data)}else n.compressedTexImage2D(t.TEXTURE_2D,_t,N,et.width,et.height,0,et.data);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(dt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,et.width,et.height,vt,Zt,et.data)}else n.texImage2D(t.TEXTURE_2D,_t,N,et.width,et.height,0,vt,Zt,et.data)}else if(R.isDataArrayTexture)if(dt){if(At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ot,N,nt.width,nt.height,nt.depth);if(Ct)if(R.layerUpdates.size>0){let _t=hf(nt.width,nt.height,R.format,R.type);for(let pe of R.layerUpdates){let Wt=nt.data.subarray(pe*_t/nt.data.BYTES_PER_ELEMENT,(pe+1)*_t/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,pe,nt.width,nt.height,1,vt,Zt,Wt)}R.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Zt,nt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,vt,Zt,nt.data);else if(R.isData3DTexture)if(dt){if(At)n.texStorage3D(t.TEXTURE_3D,Ot,N,nt.width,nt.height,nt.depth);if(Ct)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Zt,nt.data)}else n.texImage3D(t.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,vt,Zt,nt.data);else if(R.isFramebufferTexture){if(At)if(dt)n.texStorage2D(t.TEXTURE_2D,Ot,N,nt.width,nt.height);else{let _t=nt.width,pe=nt.height;for(let Wt=0;Wt<Ot;Wt++)n.texImage2D(t.TEXTURE_2D,Wt,N,_t,pe,0,vt,Zt,null),_t>>=1,pe>>=1}}else if(R.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let _t=t.canvas;if(_t.getAttribute("content")!=="drawable")_t.setAttribute("content","drawable");if(!nt.hasAttribute("drawable"))nt.setAttribute("drawable","");if(nt.parentNode!==_t){_t.appendChild(nt),f.add(R),_t.onpaint=(ve)=>{let nn=ve.changedElements;for(let ti of f)if(nn.includes(ti.image))ti.needsUpdate=!0},_t.requestPaint();return}let pe;try{pe=_t.getElementImageDefaultSize(nt)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;_t.requestPaint();return}let Wt=Math.ceil(pe.width),Et=Math.ceil(pe.height);if(Wt===0||Et===0)return;if(At||I.__width!==Wt||I.__height!==Et)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Wt,Et,0,t.RGBA,t.UNSIGNED_BYTE,null),I.__width=Wt,I.__height=Et;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,nt,{width:Wt,height:Et}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ot.length>0){if(dt&&At){let _t=on(ot[0]);n.texStorage2D(t.TEXTURE_2D,Ot,N,_t.width,_t.height)}for(let _t=0,pe=ot.length;_t<pe;_t++)if(et=ot[_t],dt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,vt,Zt,et)}else n.texImage2D(t.TEXTURE_2D,_t,N,vt,Zt,et);R.generateMipmaps=!1}else if(dt){if(At){let _t=on(nt);n.texStorage2D(t.TEXTURE_2D,Ot,N,_t.width,_t.height)}if(Ct)n.texSubImage2D(t.TEXTURE_2D,0,0,0,vt,Zt,nt)}else n.texImage2D(t.TEXTURE_2D,0,N,vt,Zt,nt);if(b(R)&&R.mipmapsAutoUpdate===!0)M(ct);if(Mt.__version=mt.version,R.onUpdate)R.onUpdate(R)}I.__version=R.version}function Nt(I,R,V){if(R.image.length!==6)return;let ct=rt(I,R),at=R.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+V);let mt=i.get(at);if(at.version!==mt.__version||ct===!0){n.activeTexture(t.TEXTURE0+V);let Mt=Ee.getPrimaries(Ee.workingColorSpace),j=R.colorSpace===rr?null:Ee.getPrimaries(R.colorSpace),nt=R.colorSpace===rr||Mt===j?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let vt=R.isCompressedTexture||R.image[0].isCompressedTexture,Zt=R.image[0]&&R.image[0].isDataTexture,N=[];for(let Et=0;Et<6;Et++){if(!vt&&!Zt)N[Et]=S(R.image[Et],!0,s.maxCubemapSize);else N[Et]=Zt?R.image[Et].image:R.image[Et];N[Et]=oe(R,N[Et])}let et=N[0],ot=r.convert(R.format,R.colorSpace),dt=r.convert(R.type),At=E(R.internalFormat,ot,dt,R.normalized,R.colorSpace),Ct=R.isVideoTexture!==!0,Ot=mt.__version===void 0||ct===!0,_t=at.dataReady,pe=v(R,et);le(t.TEXTURE_CUBE_MAP,R);let Wt;if(R.isDepthTexture){if(At=p(R.format===Zi,R.type),Ot)if(Ct)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,At,et.width,et.height);else for(let Et=0;Et<6;Et++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,et.width,et.height,0,ot,dt,null)}else if(vt){if(Ct&&Ot)n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,At,et.width,et.height);for(let Et=0;Et<6;Et++){Wt=N[Et].mipmaps;for(let ve=0;ve<Wt.length;ve++){let nn=Wt[ve];if(R.format!==Yi)if(ot!==null)if(Ct){if(_t)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve,0,0,nn.width,nn.height,ot,nn.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve,At,nn.width,nn.height,0,nn.data);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve,0,0,nn.width,nn.height,ot,dt,nn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve,At,nn.width,nn.height,0,ot,dt,nn.data)}}}else{if(Wt=R.mipmaps,Ct&&Ot){if(Wt.length>0)pe++;let Et=on(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,At,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Zt){if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,N[Et].width,N[Et].height,ot,dt,N[Et].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,N[Et].width,N[Et].height,0,ot,dt,N[Et].data);for(let ve=0;ve<Wt.length;ve++){let ti=Wt[ve].image[Et].image;if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve+1,0,0,ti.width,ti.height,ot,dt,ti.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve+1,At,ti.width,ti.height,0,ot,dt,ti.data)}}else{if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ot,dt,N[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,ot,dt,N[Et]);for(let ve=0;ve<Wt.length;ve++){let nn=Wt[ve];if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve+1,0,0,ot,dt,nn.image[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ve+1,At,ot,dt,nn.image[Et])}}}if(b(R)&&R.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(mt.__version=at.version,R.onUpdate)R.onUpdate(R)}I.__version=R.version}function Xt(I,R,V,ct,at,mt){let Mt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),nt=E(V.internalFormat,Mt,j,V.normalized,V.colorSpace),vt=i.get(R),Zt=i.get(V);if(Zt.__renderTarget=R,!vt.__hasExternalTextures){let N=Math.max(1,R.width>>mt),et=Math.max(1,R.height>>mt);if(at===t.TEXTURE_3D||at===t.TEXTURE_2D_ARRAY)n.texImage3D(at,mt,nt,N,et,R.depth,0,Mt,j,null);else n.texImage2D(at,mt,nt,N,et,0,Mt,j,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,I),De(R))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ct,at,Zt.__webglTexture,0,yt(R));else if(at===t.TEXTURE_2D||at>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ct,at,Zt.__webglTexture,mt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ht(I,R,V){if(t.bindRenderbuffer(t.RENDERBUFFER,I),R.depthBuffer){let ct=R.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,mt=p(R.stencilBuffer,at),Mt=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(De(R))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(R),mt,R.width,R.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(R),mt,R.width,R.height);else t.renderbufferStorage(t.RENDERBUFFER,mt,R.width,R.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Mt,t.RENDERBUFFER,I)}else{let ct=R.textures;for(let at=0;at<ct.length;at++){let mt=ct[at],Mt=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),nt=E(mt.internalFormat,Mt,j,mt.normalized,mt.colorSpace);if(De(R))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(R),nt,R.width,R.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(R),nt,R.width,R.height);else t.renderbufferStorage(t.RENDERBUFFER,nt,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function de(I,R,V){let ct=R.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(R.depthTexture);at.__renderTarget=R;let mt=ct?R.depthTexture.image[0]:R.depthTexture.image;if(!at.__webglTexture||mt.width!==R.width||mt.height!==R.height)mt.width=R.width,mt.height=R.height,R.depthTexture.needsUpdate=!0;if(ct)Tt(R.depthTexture,0);else Dt(R.depthTexture,0);let Mt=at.__webglTexture,j=yt(R),nt=ct?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,vt=R.depthTexture.format===Zi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(R.depthTexture.format===ir)if(De(R))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,vt,nt,Mt,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,vt,nt,Mt,0);else if(R.depthTexture.format===Zi)if(De(R))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,vt,nt,Mt,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,vt,nt,Mt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(I){let R=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(ct){let at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=ct}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(V)for(let ct=0;ct<6;ct++)de(R.__webglFramebuffer[ct],I,ct);else if(I.texture.mipmaps.length>0)de(R.__webglFramebuffer[0],I,0);else de(R.__webglFramebuffer,I,0);else if(V){R.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[ct]),R.__webglDepthbuffer[ct]===void 0)R.__webglDepthbuffer[ct]=t.createRenderbuffer(),Ht(R.__webglDepthbuffer[ct],I,!1);else{let at=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer[ct];t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,at,t.RENDERBUFFER,mt)}}else{if(I.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),Ht(R.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,at,t.RENDERBUFFER,mt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Re(I,R,V){let ct=i.get(I);if(R!==void 0)Xt(ct.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(V!==void 0)ue(I)}function O(I){let R=I.texture,V=i.get(I),ct=i.get(R);I.addEventListener("dispose",P),y(I);let at=I.textures,mt=I.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(!Mt){if(ct.__webglTexture===void 0)ct.__webglTexture=t.createTexture();ct.__version=R.version,a.memory.textures++}if(mt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(R.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let nt=0;nt<R.mipmaps.length;nt++)V.__webglFramebuffer[j][nt]=t.createFramebuffer()}else V.__webglFramebuffer[j]=t.createFramebuffer()}else{if(R.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<R.mipmaps.length;j++)V.__webglFramebuffer[j]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(Mt)for(let j=0,nt=at.length;j<nt;j++){let vt=i.get(at[j]);if(vt.__webglTexture===void 0)vt.__webglTexture=t.createTexture(),a.memory.textures++}if(I.samples>0&&De(I)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<at.length;j++){let nt=at[j];V.__webglColorRenderbuffer[j]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let vt=r.convert(nt.format,nt.colorSpace),Zt=r.convert(nt.type),N=E(nt.internalFormat,vt,Zt,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),et=yt(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,et,N,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,V.__webglColorRenderbuffer[j])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer)V.__webglDepthRenderbuffer=t.createRenderbuffer(),Ht(V.__webglDepthRenderbuffer,I,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(mt){n.bindTexture(t.TEXTURE_CUBE_MAP,ct.__webglTexture),le(t.TEXTURE_CUBE_MAP,R);for(let j=0;j<6;j++)if(R.mipmaps.length>0)for(let nt=0;nt<R.mipmaps.length;nt++)Xt(V.__webglFramebuffer[j][nt],I,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt);else Xt(V.__webglFramebuffer[j],I,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(b(R))M(t.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);n.unbindTexture()}else if(Mt){for(let j=0,nt=at.length;j<nt;j++){let vt=at[j],Zt=i.get(vt),N=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)N=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(N,Zt.__webglTexture),le(N,vt),Xt(V.__webglFramebuffer,I,vt,t.COLOR_ATTACHMENT0+j,N,0),b(vt))M(N)}n.unbindTexture()}else{let j=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)j=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(j,ct.__webglTexture),le(j,R),R.mipmaps.length>0)for(let nt=0;nt<R.mipmaps.length;nt++)Xt(V.__webglFramebuffer[nt],I,R,t.COLOR_ATTACHMENT0,j,nt);else Xt(V.__webglFramebuffer,I,R,t.COLOR_ATTACHMENT0,j,0);if(b(R))M(j);else if(R.mipmaps.length>0)t.texParameteri(j,t.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);n.unbindTexture()}if(I.depthBuffer)ue(I)}function Je(I){let R=I.textures;for(let V=0,ct=R.length;V<ct;V++){let at=R[V];if(b(at)&&at.mipmapsAutoUpdate===!0){let mt=w(I),Mt=i.get(at).__webglTexture;n.bindTexture(mt,Mt),M(mt),n.unbindTexture()}}}let ee=[];function en(I){if(I.samples>0){if(De(I)===!1){let{textures:R,width:V,height:ct}=I,at=t.COLOR_BUFFER_BIT,mt=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Mt=i.get(I),j=R.length>1;if(j)for(let vt=0;vt<R.length;vt++)n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<R.length;vt++){if(I.resolveDepthBuffer){if(I.depthBuffer)at|=t.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)at|=t.STENCIL_BUFFER_BIT}if(j){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let Zt=i.get(R[vt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt,0)}if(t.blitFramebuffer(0,0,V,ct,0,0,V,ct,at,t.NEAREST),l===!0){if(ee.length=0,ee.push(t.COLOR_ATTACHMENT0+vt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)ee.push(mt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ee)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),j)for(let vt=0;vt<R.length;vt++){n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let Zt=i.get(R[vt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,Zt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let R=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function yt(I){return Math.min(s.maxSamples,I.samples)}function De(I){let R=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ne(I){let R=a.render.frame;if(h.get(I)!==R)h.set(I,R),I.update()}function oe(I,R){let{colorSpace:V,format:ct,type:at}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return R;if(V!==Au&&V!==rr)if(Ee.getTransfer(V)===Oe){if(ct!==Yi||at!==gi)ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Kt("WebGLTextures: Unsupported texture color space:",V);return R}function on(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)c.width=I.displayWidth,c.height=I.displayHeight;else c.width=I.width,c.height=I.height;return c}this.allocateTextureUnit=Z,this.resetTextureUnits=Q,this.getTextureUnits=wt,this.setTextureUnits=K,this.setTexture2D=Dt,this.setTexture2DArray=qt,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=Re,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=De,this.dispose=z}function gS(t,e){function n(i,s=rr){let r,a=Ee.getTransfer(s);if(i===gi)return t.UNSIGNED_BYTE;if(i===Wh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===qh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Vp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Wp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gp)return t.BYTE;if(i===Hp)return t.SHORT;if(i===Wa)return t.UNSIGNED_SHORT;if(i===Vh)return t.INT;if(i===bs)return t.UNSIGNED_INT;if(i===Ei)return t.FLOAT;if(i===Ri)return t.HALF_FLOAT;if(i===qp)return t.ALPHA;if(i===Xp)return t.RGB;if(i===Yi)return t.RGBA;if(i===ir)return t.DEPTH_COMPONENT;if(i===Zi)return t.DEPTH_STENCIL;if(i===$p)return t.RED;if(i===Xh)return t.RED_INTEGER;if(i===sr)return t.RG;if(i===$h)return t.RG_INTEGER;if(i===Yh)return t.RGBA_INTEGER;if(i===Cl||i===Pl||i===Il||i===Ll)if(a===Oe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zh||i===Jh||i===Kh||i===jh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qh||i===tu||i===eu||i===nu||i===iu||i===Dl||i===su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qh||i===tu)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nu)return r.COMPRESSED_R11_EAC;if(i===iu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dl)return r.COMPRESSED_RG11_EAC;if(i===su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ru||i===au||i===ou||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===_u||i===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ru)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===au)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ou)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===du)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_u)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xu||i===yu||i===Mu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xu)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Su||i===bu||i===Nl||i===wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===nr)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var _S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vS=`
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

}`;class e0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vl(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:_S,fragmentShader:vS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new si(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n0 extends Ki{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,f=null,u=null,d=null,_=typeof XRWebGLBinding<"u",x=new e0,g={},m=e.getContextAttributes(),S=null,b=null,M=[],w=[],E=new ht,p=null,v=null,y=new zn;y.viewport=new Ue;let T=new zn;T.viewport=new Ue;let A=[y,T],P=new of,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=M[Z];if(lt===void 0)lt=new Za,M[Z]=lt;return lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=M[Z];if(lt===void 0)lt=new Za,M[Z]=lt;return lt.getGripSpace()},this.getHand=function(Z){let lt=M[Z];if(lt===void 0)lt=new Za,M[Z]=lt;return lt.getHandSpace()};function z(Z){let lt=w.indexOf(Z.inputSource);if(lt===-1)return;let Dt=M[lt];if(Dt!==void 0)Dt.update(Z.inputSource,Z.frame,l||r),Dt.dispatchEvent({type:Z.type,data:Z.inputSource})}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",U);for(let Z=0;Z<M.length;Z++){let lt=w[Z];if(lt===null)continue;w[Z]=null,M[Z].disconnect(lt)}L=null,D=null,x.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(S),u=null,f=null,h=null,i=null,b=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(E.width,E.height,!1),v!==null){let Z=v.camera;Z.fov=v.fov,Z.zoom=v.zoom,Z.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){if(s=Z,n.isPresenting===!0)ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){if(a=Z,n.isPresenting===!0)ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0)await e.makeXRCompatible();if(p=t.getPixelRatio(),t.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Dt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Sn(u.framebufferWidth,u.framebufferHeight,{format:Yi,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt=null,qt=null,kt=null;if(m.depth)kt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=m.stencil?Zi:ir,qt=m.stencil?nr:bs;let Tt={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Tt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Sn(f.textureWidth,f.textureHeight,{format:Yi,type:gi,depthTexture:new Es(f.textureWidth,f.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(Z){for(let lt=0;lt<Z.removed.length;lt++){let Dt=Z.removed[lt],qt=w.indexOf(Dt);if(qt>=0)w[qt]=null,M[qt].disconnect(Dt)}for(let lt=0;lt<Z.added.length;lt++){let Dt=Z.added[lt],qt=w.indexOf(Dt);if(qt===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=w.length){w.push(Dt),qt=Tt;break}else if(w[Tt]===null){w[Tt]=Dt,qt=Tt;break}if(qt===-1)break}let kt=M[qt];if(kt)kt.connect(Dt)}}function Y(Z,lt){if(lt===null)Z.matrixWorld.copy(Z.matrix);else Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix);Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let{near:lt,far:Dt}=Z;if(x.texture!==null){if(x.depthNear>0)lt=x.depthNear;if(x.depthFar>0)Dt=x.depthFar}if(P.near=T.near=y.near=lt,P.far=T.far=y.far=Dt,L!==P.near||D!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,D=P.far;P.layers.mask=Z.layers.mask|6,y.layers.mask=P.layers.mask&-5,T.layers.mask=P.layers.mask&-3;let qt=Z.parent,kt=P.cameras;Y(P,qt);for(let Tt=0;Tt<kt.length;Tt++)Y(kt[Tt],qt);if(P.projectionMatrix.copy(y.projectionMatrix),P.projectionMatrixInverse.copy(y.projectionMatrixInverse),v===null&&Z.isPerspectiveCamera)v={camera:Z,fov:Z.fov,zoom:Z.zoom};W(Z,P,qt)};function W(Z,lt,Dt){if(Dt===null)Z.matrix.copy(lt.matrixWorld);else Z.matrix.copy(Dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld);if(Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera)Z.fov=Zr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(f===null&&u===null)return;return o},this.setFoveation=function(Z){if(o=Z,f!==null)f.fixedFoveation=Z;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Z},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let Q=null;function wt(Z,lt){if(c=lt.getViewerPose(l||r),d=lt,c!==null){let Dt=c.views;if(u!==null)t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b);let qt=!1;if(Dt.length!==P.cameras.length)P.cameras.length=0,qt=!0;for(let fe=0;fe<Dt.length;fe++){let xt=Dt[fe],le=null;if(u!==null)le=u.getViewport(xt);else{let ft=h.getViewSubImage(f,xt);if(le=ft.viewport,fe===0)t.setRenderTargetTextures(b,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(b)}let rt=A[fe];if(rt===void 0)rt=new zn,rt.layers.enable(fe),rt.viewport=new Ue,A[fe]=rt;if(rt.matrix.fromArray(xt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(xt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(le.x,le.y,le.width,le.height),fe===0)P.matrix.copy(rt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(qt===!0)P.cameras.push(rt)}let kt=i.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let fe=h.getDepthInformation(Dt[0]);if(fe&&fe.isValid&&fe.texture)x.init(fe,i.renderState)}if(kt&&kt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let fe=0;fe<Dt.length;fe++){let xt=Dt[fe].camera;if(xt){let le=g[xt];if(!le)le=new Vl,g[xt]=le;let rt=h.getCameraImage(xt);le.sourceTexture=rt}}}}for(let Dt=0;Dt<M.length;Dt++){let qt=w[Dt],kt=M[Dt];if(qt!==null&&kt!==void 0)kt.update(qt,lt,l||r)}if(Q)Q(Z,lt);if(lt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:lt});d=null}let K=new km;K.setAnimationLoop(wt),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}}var xS=new Ie,i0=new ce;i0.set(-1,0,0,0,1,0,0,0,1);function yS(t,e){function n(g,m){if(g.matrixAutoUpdate===!0)g.updateMatrix();m.value.copy(g.matrix)}function i(g,m){if(m.color.getRGB(g.fogColor.value,qu(t)),m.isFog)g.fogNear.value=m.near,g.fogFar.value=m.far;else if(m.isFogExp2)g.fogDensity.value=m.density}function s(g,m,S,b,M){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(g,m);else if(m.isMeshLambertMaterial){if(r(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(g,m),f(g,m);else if(m.isMeshPhongMaterial){if(r(g,m),h(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(g,m),u(g,m),m.isMeshPhysicalMaterial)d(g,m,M)}else if(m.isMeshMatcapMaterial)r(g,m),_(g,m);else if(m.isMeshDepthMaterial)r(g,m);else if(m.isMeshDistanceMaterial)r(g,m),x(g,m);else if(m.isMeshNormalMaterial)r(g,m);else if(m.isLineBasicMaterial){if(a(g,m),m.isLineDashedMaterial)o(g,m)}else if(m.isPointsMaterial)l(g,m,S,b);else if(m.isSpriteMaterial)c(g,m);else if(m.isShadowMaterial)g.color.value.copy(m.color),g.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(g,m){if(g.opacity.value=m.opacity,m.color)g.diffuse.value.copy(m.color);if(m.emissive)g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.bumpMap){if(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn)g.bumpScale.value*=-1}if(m.normalMap){if(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn)g.normalScale.value.negate()}if(m.displacementMap)g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias;if(m.emissiveMap)g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform);if(m.specularMap)g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest;let S=e.get(m),{envMap:b,envMapRotation:M}=S;if(b){if(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(xS.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(i0);g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio}if(m.lightMap)g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform);if(m.aoMap)g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform)}function a(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map)g.map.value=m.map,n(m.map,g.mapTransform)}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,b){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=b*0.5,m.map)g.map.value=m.map,n(m.map,g.uvTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function c(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,0.0001)}function f(g,m){if(m.gradientMap)g.gradientMap.value=m.gradientMap}function u(g,m){if(g.metalness.value=m.metalness,m.metalnessMap)g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=m.roughness,m.roughnessMap)g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform);if(m.envMap)g.envMapIntensity.value=m.envMapIntensity}function d(g,m,S){if(g.ior.value=m.ior,m.diffuseRoughness>0){if(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(m.sheen>0){if(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform);if(m.sheenRoughnessMap)g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform);if(m.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn)g.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)g.dispersion.value=m.dispersion;if(m.retroreflectivity>0)g.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform);if(m.iridescenceThicknessMap)g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(m.transmission>0){if(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap)g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=m.thickness,m.thicknessMap)g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap)g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform);if(m.specularIntensityMap)g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform)}function _(g,m){if(m.matcap)g.matcap.value=m.matcap}function x(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function MS(t,e,n,i){let s={},r={};function a(S,b){let M=b.program;i.uniformBlockBinding(S,M,s[S.id])}function o(S,b){let M=s[S.id];if(M===void 0)_(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",g);let w=b.program;i.updateUBOMapping(S,w);let E=e.render.frame;if(r[S.id]!==E)c(S),r[S.id]=E}function l(S){let b=t.createBuffer(),{__size:M,usage:w}=S;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,M,w),t.bindBuffer(t.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],{uniforms:M,__cache:w}=S;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let E=0,p=M.length;E<p;E++){let v=M[E];if(Array.isArray(v))for(let y=0,T=v.length;y<T;y++)h(v[y],E,y,w);else h(v,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(S,b,M,w){if(u(S,b,M,w)===!0){let{__offset:E,value:p}=S;if(Array.isArray(p)){let v=0;for(let y=0;y<p.length;y++){let T=p[y],A=x(T,!0);f(T,S.__data,v),v+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,S.__data)}}function f(S,b,M){if(typeof S==="number"||typeof S==="boolean")b[M]=S;else if(S.isMatrix3)b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0;else if(ArrayBuffer.isView(S))b.set(S.subarray(0,b.length-M),M);else S.toArray(b,M)}function u(S,b,M,w){let E=S.value,p=b+"_"+M;if(Array.isArray(E)){if(w[p]===void 0)w[p]=[];let v=w[p],y=!1;for(let T=0;T<E.length;T++)if(d(E[T],v,T)===!0)y=!0;return y}return d(E,w,p)}function d(S,b,M){if(b[M]===void 0){if(typeof S==="number"||typeof S==="boolean")b[M]=S;else if(ArrayBuffer.isView(S))b[M]=S.slice();else b[M]=S.clone();return!0}else{let w=b[M];if(typeof S==="number"||typeof S==="boolean"){if(w!==S)return b[M]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(w.equals(S)===!1)return w.copy(S),!0}return!1}function _(S){let b=S.uniforms,M=0,w=16;for(let p=0,v=b.length;p<v;p++){let y=Array.isArray(b[p])?b[p]:[b[p]];for(let T=0,A=y.length;T<A;T++){let P=y[T],L=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(b[p])||Array.isArray(P.value),z=M;for(let U=0,Y=L.length;U<Y;U++){let W=L[U],Q=x(W,D),wt=M%w,K=wt%Q.boundary,Z=wt+K;if(M+=K,Z!==0&&w-Z<Q.storage)M+=w-Z;if(U===0)z=M;M+=Q.storage}let H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((M-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let E=M%w;if(E>0)M+=w-E;return S.__size=M,S.__cache={},this}function x(S,b){let M={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")M.boundary=4,M.storage=4;else if(S.isVector2)M.boundary=8,M.storage=8;else if(S.isVector3||S.isColor)M.boundary=16,M.storage=12;else if(S.isVector4)M.boundary=16,M.storage=16;else if(S.isMatrix3)M.boundary=16,M.storage=48;else if(S.isMatrix4)M.boundary=16,M.storage=64;else if(S.isTexture)ie("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))M.boundary=16,M.storage=S.byteLength;else ie("WebGLRenderer: Unsupported uniform value type.",S);if(b===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function g(S){let b=S.target;b.removeEventListener("dispose",g),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let S in s)t.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var SS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function bS(){if(Li===null)Li=new Bl(SS,16,16,sr,Ri),Li.name="DFG_LUT",Li.minFilter=Mn,Li.magFilter=Mn,Li.wrapS=El,Li.wrapT=El,Li.generateMipmaps=!1,Li.needsUpdate=!0;return Li}class mf{constructor(t={}){let{canvas:e=tm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=gi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let _=u,x=new Set([Yh,$h,Xh]),g=new Set([gi,bs,Wa,nr,Wh,qh]),m=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,E=[],p=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1,A=null,P=null,L=null,D=null;this._outputColorSpace=Ji;let z=0,H=0,U=null,Y=-1,W=null,Q=new Ue,wt=new Ue,K=null,Z=new Bt(0),lt=0,{width:Dt,height:qt}=e,kt=1,Tt=null,Te=null,fe=new Ue(0,0,Dt,qt),xt=new Ue(0,0,Dt,qt),le=!1,rt=new js,ft=new kl,pt=!1,Pt=!1,Nt=new Ie,Xt=new B,Ht=new Ue,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function Re(){return U===null?kt:1}let O=n;function Je(C,k){return e.getContext(C,k)}let ee,en,yt,De,ne,oe,on,I,R,V,ct,at,mt,Mt,j,nt,vt,Zt,N,et,ot,dt,At;try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${op}`);if(e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),O===null){if(O=Je("webgl2",C),O===null)if(Je("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(C){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Kt("WebGLRenderer: "+C.message),C}function Ct(){if(ee=new Ny(O),ee.init(),ot=new gS(O,ee),en=new by(O,ee,t,ot),yt=new pS(O,ee),en.reversedDepthBuffer&&f)yt.buffers.depth.setReversed(!0);P=O.createFramebuffer(),L=O.createFramebuffer(),D=O.createFramebuffer(),De=new Oy(O),ne=new tS,oe=new mS(O,ee,yt,ne,en,ot,De),on=new Dy(y),I=new Fv(O),dt=new My(O,I),R=new Uy(O,I,De,dt),V=new ky(O,R,I,dt,De),Zt=new By(O,en,oe),j=new wy(ne),ct=new QM(y,on,ee,en,dt,j),at=new yS(y,ne),mt=new nS,Mt=new lS(ee),vt=new yy(y,on,yt,V,d,o),nt=new dS(y,V,en),At=new MS(O,De,en,yt),N=new Sy(O,ee,De),et=new Fy(O,ee,De),De.programs=ct.programs,y.capabilities=en,y.extensions=ee,y.properties=ne,y.renderLists=mt,y.shadowMap=nt,y.state=yt,y.info=De}if(_!==gi)v=new Gy(_,e.width,e.height,a,i,s);let Ot=new n0(y,O);this.xr=Ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=ee.get("WEBGL_lose_context");if(C)C.loseContext()},this.forceContextRestore=function(){let C=ee.get("WEBGL_lose_context");if(C)C.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(C){if(C===void 0||C===kt)return;kt=C,this.setSize(Dt,qt,!1)},this.getSize=function(C){return C.set(Dt,qt)},this.setSize=function(C,k,J=!0){if(Ot.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Dt=C,qt=k,e.width=Math.floor(C*kt),e.height=Math.floor(k*kt),J===!0)e.style.width=C+"px",e.style.height=k+"px";if(v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(Dt*kt,qt*kt).floor()},this.setDrawingBufferSize=function(C,k,J){if(Dt=C,qt=k,kt=J,e.width=Math.floor(C*J),e.height=Math.floor(k*J),v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,C,k)},this.setEffects=function(C){if(_===gi){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,k,J,q){if(C.isVector4)fe.set(C.x,C.y,C.z,C.w);else fe.set(C,k,J,q);yt.viewport(Q.copy(fe).multiplyScalar(Re()).round())},this.getScissor=function(C){return C.copy(xt)},this.setScissor=function(C,k,J,q){if(C.isVector4)xt.set(C.x,C.y,C.z,C.w);else xt.set(C,k,J,q);yt.scissor(wt.copy(xt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(C){yt.setScissorTest(le=C)},this.setOpaqueSort=function(C){Tt=C},this.setTransparentSort=function(C){Te=C},this.getClearColor=function(C){return C.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,J=!0){let q=0;if(C){let X=!1;if(U!==null){let St=U.texture.format;X=x.has(St)}if(X){let St=U.texture.type,zt=g.has(St),bt=vt.getClearColor(),It=vt.getClearAlpha(),{r:Jt,g:se,b:Ae}=bt;if(zt)m[0]=Jt,m[1]=se,m[2]=Ae,m[3]=It,O.clearBufferuiv(O.COLOR,0,m);else S[0]=Jt,S[1]=se,S[2]=Ae,S[3]=It,O.clearBufferiv(O.COLOR,0,S)}else q|=O.COLOR_BUFFER_BIT}if(k)q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(q!==0)O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),A=C},this.dispose=function(){if(e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),v!==null)v.dispose();vt.dispose(),mt.dispose(),Mt.dispose(),oe.dispose(),ne.dispose(),on.dispose(),V.dispose(),R.dispose(),dt.dispose(),At.dispose(),ct.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ud),Ot.removeEventListener("sessionend",fd),Vs.stop()};function _t(C){C.preventDefault(),Du("WebGLRenderer: Context Lost."),T=!0}function pe(){Du("WebGLRenderer: Context Restored."),T=!1;let C=De.autoReset,k=nt.enabled,J=nt.autoUpdate,q=nt.needsUpdate,X=nt.type;Ct(),De.autoReset=C,nt.enabled=k,nt.autoUpdate=J,nt.needsUpdate=q,nt.type=X}function Wt(C){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Et(C){let k=C.target;k.removeEventListener("dispose",Et),ve(k)}function ve(C){nn(C),ne.remove(C)}function nn(C){let k=ne.get(C).programs;if(k!==void 0){if(k.forEach(function(J){ct.releaseProgram(J)}),C.isShaderMaterial||C.isNodeMaterial)ct.releaseShaderCache(C)}}this.renderBufferDirect=function(C,k,J,q,X,St){if(k===null)k=de;let zt=X.isMesh&&X.matrixWorld.determinantAffine()<0,bt=c_(C,k,J,q,X);yt.setMaterial(q,zt);let It=J.index,Jt=1;if(q.wireframe===!0){if(It=R.getWireframeAttribute(J),It===void 0)return;Jt=2}let se=J.drawRange,Ae=J.attributes.position,Vt=se.start*Jt,ye=(se.start+se.count)*Jt;if(St!==null)Vt=Math.max(Vt,St.start*Jt),ye=Math.min(ye,(St.start+St.count)*Jt);if(It!==null)Vt=Math.max(Vt,0),ye=Math.min(ye,It.count);else if(Ae!==void 0&&Ae!==null)Vt=Math.max(Vt,0),ye=Math.min(ye,Ae.count);let Ke=ye-Vt;if(Ke<0||Ke===1/0)return;dt.setup(X,q,bt,J,It);let ke,Fe=N;if(It!==null)ke=I.get(It),Fe=et,Fe.setIndex(ke);if(X.isMesh)if(q.wireframe===!0)yt.setLineWidth(q.wireframeLinewidth*Re()),Fe.setMode(O.LINES);else Fe.setMode(O.TRIANGLES);else if(X.isLine){let An=q.linewidth;if(An===void 0)An=1;if(yt.setLineWidth(An*Re()),X.isLineSegments)Fe.setMode(O.LINES);else if(X.isLineLoop)Fe.setMode(O.LINE_LOOP);else Fe.setMode(O.LINE_STRIP)}else if(X.isPoints)Fe.setMode(O.POINTS);else if(X.isSprite)Fe.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(!ee.get("WEBGL_multi_draw")){let{_multiDrawStarts:An,_multiDrawCounts:Gt,_multiDrawCount:Un}=X,Le=It?I.get(It).bytesPerElement:1,Ws=ne.get(q).currentProgram.getUniforms();for(let En=0;En<Un;En++)Ws.setValue(O,"_gl_DrawID",En),Fe.render(An[En]/Le,Gt[En])}else Fe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)Fe.renderInstances(Vt,Ke,X.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Gt=Math.min(J.instanceCount,An);Fe.renderInstances(Vt,Ke,Gt)}else Fe.render(Vt,Ke)};function ti(C,k,J,q){if(A!==null&&C.isNodeMaterial)A.setObject(q,C);if(pt===!0)j.setState(C,J,!1);if(C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1)C.side=Pn,C.needsUpdate=!0,ba(C,k,q),C.side=jr,C.needsUpdate=!0,ba(C,k,q),C.side=rn;else ba(C,k,q)}this.compile=function(C,k,J=null){if(J===null)J=C;if(A!==null)A.renderStart(C,k,J);if(w=Mt.get(J),w.init(k),p.push(w),J.traverseVisible(function(X){if(X.isLight&&X.layers.test(k.layers)){if(w.pushLight(X),X.castShadow)w.pushShadow(X)}}),C!==J)C.traverseVisible(function(X){if(X.isLight&&X.layers.test(k.layers)){if(w.pushLight(X),X.castShadow)w.pushShadow(X)}});if(w.setupLights(),A!==null)A.updateLights(w.state.lightsArray);if(Pt=this.localClippingEnabled,pt=j.init(this.clippingPlanes,Pt),pt===!0)j.setGlobalState(this.clippingPlanes,k);if(A!==null)nt.render(w.state.shadowsArray,J,k);let q=new Set;if(C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let St=X.material;if(St)if(Array.isArray(St))for(let zt=0;zt<St.length;zt++){let bt=St[zt];ti(bt,J,k,X),q.add(bt)}else ti(St,J,k,X),q.add(St)}),w=p.pop(),A!==null)A.renderEnd();return q},this.compileAsync=function(C,k,J=null){let q=this.compile(C,k,J);return new Promise((X)=>{function St(){if(q.forEach(function(zt){let It=ne.get(zt).currentProgram;if(It===void 0||It.isReady())q.delete(zt)}),q.size===0){X(C);return}setTimeout(St,10)}if(ee.get("KHR_parallel_shader_compile")!==null)St();else setTimeout(St,10)})};let eh=null;function o_(C){if(eh)eh(C)}function ud(){Vs.stop()}function fd(){Vs.start()}let Vs=new km;if(Vs.setAnimationLoop(o_),typeof self<"u")Vs.setContext(self);this.setAnimationLoop=function(C){eh=C,Ot.setAnimationLoop(C),C===null?Vs.stop():Vs.start()},Ot.addEventListener("sessionstart",ud),Ot.addEventListener("sessionend",fd),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A!==null)A.renderStart(C,k);let J=Ot.enabled===!0&&Ot.isPresenting===!0,q=v!==null&&(U===null||J)&&v.begin(y,U);if(C.matrixWorldAutoUpdate===!0)C.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(Ot.enabled===!0&&Ot.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ot.cameraAutoUpdate===!0)Ot.updateCamera(k);k=Ot.getCamera()}if(C.isScene===!0)C.onBeforeRender(y,C,k,U);if(w=Mt.get(C,p.length),w.init(k),w.state.textureUnits=oe.getTextureUnits(),p.push(w),Nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera)ft.setFromArrayCamera(k);else rt.setFromProjectionMatrix(Nt,Lu,k.reversedDepth);if(Pt=this.localClippingEnabled,pt=j.init(this.clippingPlanes,Pt),M=mt.get(C,E.length),M.init(),E.push(M),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let zt=y.xr.getDepthSensingMesh();if(zt!==null)nh(zt,k,-1/0,y.sortObjects)}if(nh(C,k,0,y.sortObjects),M.finish(),A!==null)A.updateLights(w.state.lightsArray);if(y.sortObjects===!0)M.sort(Tt,Te);if(ue=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,ue)vt.addToRenderList(M,C);if(this.info.autoReset===!0)this.info.reset();if(pt===!0)j.beginShadows();let X=w.state.shadowsArray;if(nt.render(X,C,k),pt===!0)j.endShadows();if((q&&v.hasRenderPass())===!1){let zt=M.opaque,bt=M.transmissive;if(w.setupLights(),k.isArrayCamera){let It=k.cameras;if(bt.length>0)for(let Jt=0,se=It.length;Jt<se;Jt++){let Ae=It[Jt];pd(zt,bt,C,Ae)}if(ue)vt.render(C);for(let Jt=0,se=It.length;Jt<se;Jt++){let Ae=It[Jt];dd(M,C,Ae,Ae.viewport)}}else{if(bt.length>0)pd(zt,bt,C,k);if(ue)vt.render(C);dd(M,C,k)}}if(U!==null&&H===0)oe.updateMultisampleRenderTarget(U),oe.updateRenderTargetMipmap(U);if(q)v.end(y);if(C.isScene===!0)C.onAfterRender(y,C,k);if(dt.resetDefaultState(),Y=-1,W=null,p.pop(),p.length>0){if(w=p[p.length-1],oe.setTextureUnits(w.state.textureUnits),pt===!0)j.setGlobalState(y.clippingPlanes,w.state.camera)}else w=null;if(E.pop(),E.length>0)M=E[E.length-1];else M=null;if(A!==null)A.renderEnd()};function nh(C,k,J,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD){if(C.autoUpdate===!0)C.update(k)}else if(C.isLight){if(w.pushLight(C),C.castShadow)w.pushShadow(C)}else if(C.isSprite){let zt=k.isArrayCamera?ft:rt;if(!C.frustumCulled||C.intersectsFrustum(zt)){if(q)Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Nt);let bt=V.update(C),It=C.material;if(It.visible)M.push(C,bt,It,J,Ht.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let zt=k.isArrayCamera?ft:rt;if(!C.frustumCulled||C.intersectsFrustum(zt)){let bt=V.update(C),It=C.material;if(q){if(C.boundingSphere!==void 0){if(C.boundingSphere===null)C.computeBoundingSphere();Ht.copy(C.boundingSphere.center)}else{if(bt.boundingSphere===null)bt.computeBoundingSphere();Ht.copy(bt.boundingSphere.center)}Ht.applyMatrix4(C.matrixWorld).applyMatrix4(Nt)}if(Array.isArray(It)){let Jt=bt.groups;for(let se=0,Ae=Jt.length;se<Ae;se++){let Vt=Jt[se],ye=It[Vt.materialIndex];if(ye&&ye.visible)M.push(C,bt,ye,J,Ht.z,Vt,k)}}else if(It.visible)M.push(C,bt,It,J,Ht.z,null,k)}}}let St=C.children;for(let zt=0,bt=St.length;zt<bt;zt++)nh(St[zt],k,J,q)}function dd(C,k,J,q){let{opaque:X,transmissive:St,transparent:zt}=C;if(w.setupLightsView(J),pt===!0)j.setGlobalState(y.clippingPlanes,J);if(q)yt.viewport(Q.copy(q));if(X.length>0)Vo(X,k,J);if(St.length>0)Vo(St,k,J);if(zt.length>0)Vo(zt,k,J);yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function pd(C,k,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Vt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:Vt?Ri:gi,minFilter:Ss,samples:Math.max(4,en.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let St=w.state.transmissionRenderTarget[q.id],zt=q.viewport||Q;St.setSize(zt.z*y.transmissionResolutionScale,zt.w*y.transmissionResolutionScale);let bt=y.getRenderTarget(),It=y.getActiveCubeFace(),Jt=y.getActiveMipmapLevel();if(y.setRenderTarget(St),y.getClearColor(Z),lt=y.getClearAlpha(),lt<1)y.setClearColor(16777215,0.5);if(y.clear(),ue)vt.render(J);let se=y.toneMapping;y.toneMapping=Ai;let Ae=q.viewport;if(q.viewport!==void 0)q.viewport=void 0;if(w.setupLightsView(q),pt===!0)j.setGlobalState(y.clippingPlanes,q);if(Vo(C,J,q),oe.updateMultisampleRenderTarget(St),oe.updateRenderTargetMipmap(St),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ye=0,Ke=k.length;ye<Ke;ye++){let ke=k[ye],{object:Fe,geometry:An,material:Gt,group:Un}=ke;if(Gt.side===rn&&Fe.layers.test(q.layers)){let Le=Gt.side;Gt.side=Pn,Gt.needsUpdate=!0,md(Fe,J,q,An,Gt,Un),Gt.side=Le,Gt.needsUpdate=!0,Vt=!0}}if(Vt===!0)oe.updateMultisampleRenderTarget(St),oe.updateRenderTargetMipmap(St)}if(y.setRenderTarget(bt,It,Jt),y.setClearColor(Z,lt),Ae!==void 0)q.viewport=Ae;y.toneMapping=se}function Vo(C,k,J){let q=k.isScene===!0?k.overrideMaterial:null;for(let X=0,St=C.length;X<St;X++){let zt=C[X],{object:bt,geometry:It,group:Jt}=zt,se=zt.material;if(se.allowOverride===!0&&q!==null)se=q;if(bt.layers.test(J.layers))md(bt,k,J,It,se,Jt)}}function md(C,k,J,q,X,St){if(A!==null&&X.isNodeMaterial)A.setObject(C,X);if(C.onBeforeRender(y,k,J,q,X,St),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(y,k,J,q,C,St),X.transparent===!0&&X.side===rn&&X.forceSinglePass===!1)X.side=Pn,X.needsUpdate=!0,y.renderBufferDirect(J,k,q,X,C,St),X.side=jr,X.needsUpdate=!0,y.renderBufferDirect(J,k,q,X,C,St),X.side=rn;else y.renderBufferDirect(J,k,q,X,C,St);C.onAfterRender(y,k,J,q,X,St)}function gd(C){let k=0;for(let J of C)if(J.texture!==null)k++;return k}function ba(C,k,J){if(k.isScene!==!0)k=de;let q=ne.get(C),X=w.state.lights,St=w.state.shadowsArray,zt=X.state.version,bt=ct.getParameters(C,X.state,St,k,J,w.state.lightProbeGridArray),It=ct.getProgramCacheKey(bt),Jt=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let se=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;if(q.envMap=on.get(C.envMap||q.environment,se),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Jt===void 0)C.addEventListener("dispose",Et),Jt=new Map,q.programs=Jt,q.programVariants=new Map;let Ae=Jt.get(It);if(Ae!==void 0){if(q.currentProgram===Ae&&q.lightsStateVersion===zt)return vd(C,bt),Ae}else{if(bt.uniforms=ct.getUniforms(C),A!==null&&C.isNodeMaterial)A.build(C,J,bt);C.onBeforeCompile(bt,y),Ae=ct.acquireProgram(bt,It),Jt.set(It,Ae),q.uniforms=bt.uniforms}let Vt=q.uniforms;if(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)Vt.clippingPlanes=j.uniform;if(vd(C,bt),q.needsLights=u_(C),q.lightsStateVersion=zt,q.needsLights)Vt.ambientLightColor.value=X.state.ambient,Vt.sunLights.value=X.state.sun,Vt.sunLightShadows.value=X.state.sunShadow,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.sunShadowMatrix.value=X.state.sunShadowMatrix,Vt.sunShadowCascade.value=X.state.sunShadowCascade,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix;return q.numLightProbeGrids=gd(w.state.lightProbeGridArray),q.currentProgram=Ae,q.uniformsList=null,Ae}function l_(C,k,J,q,X){let St=ne.get(C),zt=St.currentProgram.id+","+q+","+X,bt=St.programVariants.get(zt);if(bt===void 0)bt=ba(C,k,J),St.programVariants.set(zt,bt);else St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=q,St.toneMapping=X;return bt}function _d(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=lo.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function vd(C,k){let J=ne.get(C);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function c_(C,k,J,q,X){if(k.isScene!==!0)k=de;oe.resetTextureUnits();let St=k.fog,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,bt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ee.workingColorSpace,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Jt=on.get(q.envMap||zt,It),se=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ae=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!J.morphAttributes.position,ye=!!J.morphAttributes.normal,Ke=!!J.morphAttributes.color,ke=Ai;if(q.toneMapped){if(U===null||U.isXRRenderTarget===!0)ke=y.toneMapping}let Fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=Fe!==void 0?Fe.length:0,Gt=ne.get(q),Un=w.state.lights;if(pt===!0){if(Pt===!0||C!==W){let Ve=C===W&&q.id===Y;j.setState(q,C,Ve)}}let Le=!1,Ws=!1;if(q.version===Gt.__version){if(Gt.needsLights&&Gt.lightsStateVersion!==Un.state.version)Le=!0;else if(X.isBatchedMesh&&Gt.batching===!1)Le=!0;else if(!X.isBatchedMesh&&Gt.batching===!0)Le=!0;else if(X.isBatchedMesh&&Gt.batchingColor===!0&&X._colorsTexture===null)Le=!0;else if(X.isBatchedMesh&&Gt.batchingColor===!1&&X._colorsTexture!==null)Le=!0;else if(X.isInstancedMesh&&Gt.instancing===!1)Le=!0;else if(!X.isInstancedMesh&&Gt.instancing===!0)Le=!0;else if(X.isSkinnedMesh&&Gt.skinning===!1)Le=!0;else if(!X.isSkinnedMesh&&Gt.skinning===!0)Le=!0;else if(X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null)Le=!0;else if(X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null)Le=!0;else if(X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null)Le=!0;else if(X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null)Le=!0;else if(Gt.envMap!==Jt)Le=!0;else if(q.fog===!0&&Gt.fog!==St)Le=!0;else if(Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==j.numPlanes||Gt.numIntersection!==j.numIntersection))Le=!0;else if(Gt.vertexAlphas!==se)Le=!0;else if(Gt.vertexTangents!==Ae)Le=!0;else if(Gt.morphTargets!==Vt)Le=!0;else if(Gt.morphNormals!==ye)Le=!0;else if(Gt.morphColors!==Ke)Le=!0;else if(Gt.morphTargetsCount!==An)Le=!0;else if(Gt.numLightProbeGrids!==gd(w.state.lightProbeGridArray))Le=!0;else if(Gt.outputColorSpace!==bt||Gt.toneMapping!==ke)Ws=!0}else Le=!0,Gt.__version=q.version;let En=Gt.currentProgram;if(Le===!0||Ws===!0){if(En=Ws===!0?l_(q,k,X,bt,ke):ba(q,k,X),A&&q.isNodeMaterial)A.onUpdateProgram(q,En,Gt)}let Wo=!1,ps=!1,qs=!1,Pe=En.getUniforms(),dn=Gt.uniforms;if(yt.useProgram(En.program))Wo=!0,ps=!0,qs=!0;if(q.id!==Y)Y=q.id,ps=!0;if(Wo||W!==C){if(yt.buffers.depth.getReversed()&&C.reversedDepth!==!0)C._reversedDepth=!0,C.updateProjectionMatrix();Pe.setValue(O,"projectionMatrix",C.projectionMatrix),Pe.setValue(O,"viewMatrix",C.matrixWorldInverse);let ln=Pe.map.cameraPosition;if(ln!==void 0)ln.setValue(O,Xt.setFromMatrixPosition(C.matrixWorld));if(en.logarithmicDepthBuffer)Pe.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2));if(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)Pe.setValue(O,"isOrthographic",C.isOrthographicCamera===!0);if(W!==C)W=C,ps=!0,qs=!0}if(Gt.needsLights){if(Un.state.sunShadowMap.length>0)Pe.setValue(O,"sunShadowMap",Un.state.sunShadowMap,oe);if(Un.state.directionalShadowMap.length>0)Pe.setValue(O,"directionalShadowMap",Un.state.directionalShadowMap,oe);if(Un.state.spotShadowMap.length>0)Pe.setValue(O,"spotShadowMap",Un.state.spotShadowMap,oe);if(Un.state.pointShadowMap.length>0)Pe.setValue(O,"pointShadowMap",Un.state.pointShadowMap,oe)}if(X.isSkinnedMesh){Pe.setOptional(O,X,"bindMatrix"),Pe.setOptional(O,X,"bindMatrixInverse");let Ve=X.skeleton;if(Ve){if(Ve.boneTexture===null)Ve.computeBoneTexture();Pe.setValue(O,"boneTexture",Ve.boneTexture,oe)}}if(X.isBatchedMesh){if(Pe.setOptional(O,X,"batchingTexture"),Pe.setValue(O,"batchingTexture",X._matricesTexture,oe),Pe.setOptional(O,X,"batchingIdTexture"),Pe.setValue(O,"batchingIdTexture",X._indirectTexture,oe),Pe.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null)Pe.setValue(O,"batchingColorTexture",X._colorsTexture,oe)}let ui=J.morphAttributes;if(ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)Zt.update(X,J,En);if(ps||Gt.receiveShadow!==X.receiveShadow)Gt.receiveShadow=X.receiveShadow,Pe.setValue(O,"receiveShadow",X.receiveShadow);if((q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null)dn.envMapIntensity.value=k.environmentIntensity;if(dn.dfgLUT!==void 0)dn.dfgLUT.value=bS();if(ps){if(Pe.setValue(O,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights)h_(dn,qs);if(St&&q.fog===!0)at.refreshFogUniforms(dn,St);if(at.refreshMaterialUniforms(dn,q,kt,qt,w.state.transmissionRenderTarget[C.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ve=b,ln=0;for(let Si of w.state.lightProbeGridArray){if(Si.texture===null)continue;Ve.textures[ln]=Si.texture,Ve.min[ln]=Si.boundingBox.min,Ve.max[ln]=Si.boundingBox.max,Ve.resolution[ln]=Si.resolution,Ve.intensity[ln]=Si.intensity,ln++}for(let Si in Ve)Ve[Si].length=ln;dn.probesSH.value=Ve.textures,dn.probesMin.value=Ve.min,dn.probesMax.value=Ve.max,dn.probesResolution.value=Ve.resolution,dn.probesIntensity.value=Ve.intensity}lo.upload(O,_d(Gt),dn,oe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0)lo.upload(O,_d(Gt),dn,oe),q.uniformsNeedUpdate=!1;if(q.isSpriteMaterial)Pe.setValue(O,"center",X.center);if(Pe.setValue(O,"modelViewMatrix",X.modelViewMatrix),Pe.setValue(O,"normalMatrix",X.normalMatrix),Pe.setValue(O,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Ve=q.uniformsGroups;for(let ln=0,Si=Ve.length;ln<Si;ln++){let yd=Ve[ln];At.update(yd,En),At.bind(yd,En)}}return En}function h_(C,k){C.ambientLightColor.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function u_(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,k,J){let q=ne.get(C);if(q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1)q.__useRenderToTexture=!1;ne.get(C.texture).__webglTexture=k,ne.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let J=ne.get(C);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,J=0){U=C,z=k,H=J;let q=null,X=!1,St=!1;if(C){let bt=ne.get(C);if(bt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(O.FRAMEBUFFER,bt.__webglFramebuffer),Q.copy(C.viewport),wt.copy(C.scissor),K=C.scissorTest,yt.viewport(Q),yt.scissor(wt),yt.setScissorTest(K),Y=-1;return}else if(bt.__webglFramebuffer===void 0)oe.setupRenderTarget(C);else if(bt.__hasExternalTextures)oe.rebindTextures(C,ne.get(C.texture).__webglTexture,ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let se=C.depthTexture;if(bt.__boundDepthTexture!==se){if(se!==null&&ne.has(se)&&(C.width!==se.image.width||C.height!==se.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(C)}}let It=C.texture;if(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)St=!0;let Jt=ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget){if(Array.isArray(Jt[k]))q=Jt[k][J];else q=Jt[k];X=!0}else if(C.samples>0&&oe.useMultisampledRTT(C)===!1)q=ne.get(C).__webglMultisampledFramebuffer;else if(Array.isArray(Jt))q=Jt[J];else q=Jt;Q.copy(C.viewport),wt.copy(C.scissor),K=C.scissorTest}else Q.copy(fe).multiplyScalar(kt).round(),wt.copy(xt).multiplyScalar(kt).round(),K=le;if(J!==0)q=P;if(yt.bindFramebuffer(O.FRAMEBUFFER,q))yt.drawBuffers(C,q);if(yt.viewport(Q),yt.scissor(wt),yt.setScissorTest(K),X){let bt=ne.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,J)}else if(St){let bt=k;for(let It=0;It<C.textures.length;It++){let Jt=ne.get(C.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,Jt.__webglTexture,J,bt)}}else if(C!==null&&J!==0){let bt=ne.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bt.__webglTexture,J)}Y=-1};function xd(C){let k=ne.get(C);if(k.__readFormat!==C.format||k.__readType!==C.type)k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=en.textureFormatReadable(C.format),k.__typeReadable=en.textureTypeReadable(C.type);return k}if(this.readRenderTargetPixels=function(C,k,J,q,X,St,zt,bt=0){if(!(C&&C.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0)It=It[zt];if(Array.isArray(It))It=It[0];if(It){let Jt=yt.getBoundFramebuffer(O.READ_FRAMEBUFFER);yt.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let se=C.textures[bt],{format:Ae,type:Vt}=se;if(C.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+bt);let ye=xd(se);if(ye.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=C.width-q&&(J>=0&&J<=C.height-X))O.readPixels(k,J,q,X,ot.convert(Ae),ot.convert(Vt),St)}finally{yt.bindFramebuffer(O.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(C,k,J,q,X,St,zt,bt=0){if(!(C&&C.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0)It=It[zt];if(Array.isArray(It))It=It[0];if(It)if(k>=0&&k<=C.width-q&&(J>=0&&J<=C.height-X)){let Jt=yt.getBoundFramebuffer(O.READ_FRAMEBUFFER);yt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let se=C.textures[bt],{format:Ae,type:Vt}=se;if(C.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+bt);let ye=xd(se);if(ye.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.bufferData(O.PIXEL_PACK_BUFFER,St.byteLength,O.STREAM_READ),O.readPixels(k,J,q,X,ot.convert(Ae),ot.convert(Vt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(O.READ_FRAMEBUFFER,Jt);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await nm(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,St),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ke),O.deleteSync(ke),St}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,J=0){let q=Math.pow(2,-J),X=Math.floor(C.image.width*q),St=Math.floor(C.image.height*q),zt=k!==null?k.x:0,bt=k!==null?k.y:0;oe.setTexture2D(C,0),yt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,zt,bt,X,St),yt.unbindTexture()},this.copyTextureToTexture=function(C,k,J=null,q=null,X=0,St=0){let zt,bt,It,Jt,se,Ae,Vt,ye,Ke,ke=C.isCompressedTexture?C.mipmaps[St]:C.image;if(J!==null)zt=J.max.x-J.min.x,bt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Jt=J.min.x,se=J.min.y,Ae=J.isBox3?J.min.z:0;else{let Pe=Math.pow(2,-X);if(zt=Math.floor(C.width*Pe),bt=Math.floor(C.height*Pe),C.isDataArrayTexture)It=ke.depth;else if(C.isData3DTexture)It=Math.floor(ke.depth*Pe);else It=1;Jt=0,se=0,Ae=0}if(q!==null)Vt=q.x,ye=q.y,Ke=q.z;else Vt=0,ye=0,Ke=0;let Fe=ot.convert(k.format),An=ot.convert(k.type),Gt;if(k.isData3DTexture)oe.setTexture3D(k,0),Gt=O.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)oe.setTexture2DArray(k,0),Gt=O.TEXTURE_2D_ARRAY;else oe.setTexture2D(k,0),Gt=O.TEXTURE_2D;yt.activeTexture(O.TEXTURE0),yt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),yt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),yt.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let Un=yt.getParameter(O.UNPACK_ROW_LENGTH),Le=yt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ws=yt.getParameter(O.UNPACK_SKIP_PIXELS),En=yt.getParameter(O.UNPACK_SKIP_ROWS),Wo=yt.getParameter(O.UNPACK_SKIP_IMAGES);yt.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,Jt),yt.pixelStorei(O.UNPACK_SKIP_ROWS,se),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ae);let ps=C.isDataArrayTexture||C.isData3DTexture,qs=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Pe=ne.get(C),dn=ne.get(k),ui=ne.get(Pe.__renderTarget),Ve=ne.get(dn.__renderTarget);yt.bindFramebuffer(O.READ_FRAMEBUFFER,ui.__webglFramebuffer),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ln=0;ln<It;ln++){if(ps)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(C).__webglTexture,X,Ae+ln),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.get(k).__webglTexture,St,Ke+ln);O.blitFramebuffer(Jt,se,Jt+zt,se+bt,Vt,ye,Vt+zt,ye+bt,O.DEPTH_BUFFER_BIT,O.NEAREST)}yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||ne.has(C)){let Pe=ne.get(C),dn=ne.get(k);yt.bindFramebuffer(O.READ_FRAMEBUFFER,L),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,D);for(let ui=0;ui<It;ui++){if(ps)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.__webglTexture,X,Ae+ui);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pe.__webglTexture,X);if(qs)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,St,Ke+ui);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,St);if(X!==0)O.blitFramebuffer(Jt,se,Jt+zt,se+bt,Vt,ye,Vt+zt,ye+bt,O.COLOR_BUFFER_BIT,O.NEAREST);else if(qs)O.copyTexSubImage3D(Gt,St,Vt,ye,Ke+ui,Jt,se,zt,bt);else O.copyTexSubImage2D(Gt,St,Vt,ye,Jt,se,zt,bt)}yt.bindFramebuffer(O.READ_FRAMEBUFFER,null),yt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(qs)if(C.isDataTexture||C.isData3DTexture)O.texSubImage3D(Gt,St,Vt,ye,Ke,zt,bt,It,Fe,An,ke.data);else if(k.isCompressedArrayTexture)O.compressedTexSubImage3D(Gt,St,Vt,ye,Ke,ke.width,ke.height,It,Fe,ke.data);else O.texSubImage3D(Gt,St,Vt,ye,Ke,zt,bt,It,Fe,An,ke);else if(C.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,St,Vt,ye,zt,bt,Fe,An,ke.data);else if(C.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,St,Vt,ye,ke.width,ke.height,Fe,ke.data);else O.texSubImage2D(O.TEXTURE_2D,St,Vt,ye,zt,bt,Fe,An,ke);if(yt.pixelStorei(O.UNPACK_ROW_LENGTH,Un),yt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Le),yt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ws),yt.pixelStorei(O.UNPACK_SKIP_ROWS,En),yt.pixelStorei(O.UNPACK_SKIP_IMAGES,Wo),St===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0)O.generateMipmap(Gt);yt.unbindTexture()},this.initRenderTarget=function(C){if(ne.get(C).__webglFramebuffer===void 0)oe.setupRenderTarget(C)},this.initTexture=function(C){if(C.isCubeTexture)oe.setTextureCube(C,0);else if(C.isData3DTexture)oe.setTexture3D(C,0);else if(C.isDataArrayTexture||C.isCompressedArrayTexture)oe.setTexture2DArray(C,0);else oe.setTexture2D(C,0);yt.unbindTexture()},this.resetState=function(){z=0,H=0,U=null,yt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Lu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}var wS=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),gf=2.7,co=Math.PI/2,aa=(t,e,n)=>Math.exp(-(((t-e)/n)**2));function r0(t){let e=t.P,n=t.cap??0.74,i=t.capE??2.5,s=e.at(-1)[0],r=t.mouth,a=(b,M)=>{for(let w=0;w<e.length-1;w++)if(b<=e[w+1][0]){let E=(b-e[w][0])/(e[w+1][0]-e[w][0]),p=e[Math.max(0,w-1)][M],v=e[w][M],y=e[w+1][M],T=e[Math.min(e.length-1,w+2)][M];return 0.5*(2*v+(y-p)*E+(2*p-5*v+4*y-T)*E*E+(3*v-p-3*y+T)*E*E*E)}return e.at(-1)[M]},o=(b)=>b<n?Math.pow(Math.max(0,1-Math.pow(1-b/n,i)),1/i):1,l=(b,M)=>{let w=o(b),E=a(b,2)*w,p=a(b,3)*w,v=a(b,4),y=Math.cos(M),T=Math.sin(M),A=p*Math.sign(y)*Math.pow(Math.abs(y),2/v),P=E*Math.sign(T)*Math.pow(Math.abs(T),2/v);if(T<0&&t.flat)P*=t.flat;if(T>0.5&&t.hump)P+=t.hump(b)*(T-0.5)*2;if(T<0&&b<2.7&&t.tuck){let L=-T*Math.max(0,1-(b/2.7)**3);A*=1-t.tuck*L,P*=1-t.tuck*0.37*L}return[2.7-b,a(b,1)+P,A]},{x:c,y:h,dip:f,rise:u}=r,d=(b)=>{let M=wS((b-c)/1.85);return h-f*Math.sin(Math.min(1,M*1.25)*co)+u*M*M},_=(b,M,w=-co,E=0.8)=>{for(let p=0;p<40;p++){let v=(w+E)/2;l(b,v)[1]<M?w=v:E=v}return(w+E)/2},x=(b)=>{let M=d(2.7-b);return l(b,-co)[1]>=M?-co:_(b,M)},g=0.001,m=1.2;for(let b=0;b<40;b++){let M=(g+m)/2;l(M,-co)[1]>=d(2.7-M)?g=M:m=M}return{surf:l,prof:a,nrm:(b,M)=>{if(b<0.0001)return[1,0,0];let w=0.001,E=l(b+w,M),p=l(Math.max(0,b-w),M),v=l(b,M+w),y=l(b,M-w),T=[0,1,2].map((H)=>p[H]-E[H]),A=[0,1,2].map((H)=>v[H]-y[H]),P=[T[1]*A[2]-T[2]*A[1],T[2]*A[0]-T[0]*A[2],T[0]*A[1]-T[1]*A[0]],L=Math.hypot(...P)||1,D=l(b,M),z=P[1]*(D[1]-a(b,1))+P[2]*D[2]<0?-1:1;return P.map((H)=>H/L*z)},lipA:x,angleAt:_,XC:c,YC:h,S0:m,SC:2.7-c,LEN:s,CAP:n}}var TS=[[0,0.1,1.1,0.92,2.9],[0.6,0.1,1.18,1,2.9],[1.3,0.08,1.26,1.1,2.7],[2.1,0.02,1.3,1.18,2.45],[2.9,-0.02,1.27,1.18,2.2],[3.6,0,1.12,1.05,2.1],[4.2,0.06,0.9,0.82,2],[4.8,0.13,0.64,0.55,2],[5.4,0.19,0.42,0.34,2],[6,0.23,0.27,0.21,2],[6.6,0.25,0.19,0.13,2]],AS=(t)=>0.15*aa(t,4.35,0.24)+0.07*aa(t,4.85,0.15)+0.045*aa(t,5.2,0.12),es={pattern:"sperm",shape:{P:TS,hump:AS,tuck:0.16,mouth:{x:0.74,y:-0.55,dip:0.27,rise:0.07}},eye:[0.62,-0.06,1],line:[-0.1,-0.36],blush:[0.18,-0.46],fin:[-0.3,-0.66,0.92,1,1],top:"#2a7cc4",deep:"#123f7c",belly:"#e8f4f6",lid:"#2f80c2",brow:"#0d2c52",iris:["#0d6b9e","#1accdb"],rim:"#7af6ff",scale:1},ES=[[0,-0.34,2.02,2.06,2],[0.5,-0.34,2.02,2.06,2],[1.1,-0.34,2.02,2.06,2],[1.7,-0.34,2.02,2.06,2],[2.15,-0.34,2.02,2.06,2],[2.7,-0.34,1.961,2,2],[3.2,-0.34,1.797,1.833,2],[3.6,-0.34,1.568,1.599,2],[3.95,-0.34,1.257,1.282,2],[4.2,-0.34,0.916,0.934,2],[4.38,-0.4,0.495,0.504,2],[4.6,-0.4,0.18,0.22,2],[4.95,-0.4,0.1,0.12,2]],s0={...es,pattern:"knit",shape:{P:ES,cap:2.15,capE:2,flat:0.62,mouth:{x:0.55,y:-0.66,dip:0.05,rise:0.03}},eye:[1.98,-0.02,0.82],eyeYaw:0.8,line:[0,-0.64],blush:[1.6,-0.38],fin:[0.72,-0.62,1.88,0.42,1.6],tail:[-1.86,-0.34,0.62],vent:2,bead:!0,ring:!0,dx:-0.55,mag:1,belly:"#f0dcc0",arc:"#101820",rim:"#dff4ff"},a0={knitA:{...s0,top:"#a9c9ee",deep:"#7fa6d8",lid:"#a5c5ea",brow:"#5f82ad",lip:"#e9d6ba"},knitB:{...s0,top:"#4a86d6",deep:"#2456a4",lid:"#376fbe",brow:"#16386e",lip:"#ead7bb"},sperm:es,calf:{...es,top:"#5aa9dc",deep:"#3578b8",lid:"#57a3d8",brow:"#1f4f80"},orca:{...es,pattern:"orca",shape:{P:[[0,0.02,0.66,0.62,2.2],[0.5,0.04,0.82,0.78,2.2],[1.2,0.07,1,0.97,2.1],[2,0.08,1.15,1.11,2.05],[2.9,0.06,1.2,1.13,2],[3.7,0.06,1.08,0.98,2],[4.4,0.1,0.82,0.72,2],[5.1,0.15,0.54,0.44,2],[5.8,0.2,0.33,0.25,2],[6.6,0.23,0.19,0.13,2]],cap:1,capE:2.15,mouth:{x:0.98,y:-0.3,dip:0.22,rise:0.1}},eye:[0.86,0.1,0.82],line:[-0.05,-0.5],blush:[0.45,-0.3],fin:[-0.25,-0.62,0.9,1.05,1.5],dorsal:[-0.7,1.02,1.12,0.7],top:"#2b3a4c",deep:"#0a1019",belly:"#f4fafb",lid:"#1c2836",brow:"#6d8294",lip:"#05080d",arc:"#d8ecf6",rim:"#86d8ff"},narwhal:{...es,pattern:"narwhal",shape:{P:[[0,0.08,0.74,0.72,2.1],[0.5,0.1,0.88,0.85,2.1],[1.2,0.09,1,0.98,2.1],[2.1,0.05,1.08,1.07,2],[3,0.03,1.03,1,2],[3.9,0.06,0.84,0.78,2],[4.7,0.11,0.59,0.51,2],[5.6,0.17,0.35,0.27,2],[6.6,0.22,0.19,0.13,2]],cap:0.92,capE:2.2,mouth:{x:1.22,y:-0.32,dip:0.17,rise:0.12}},eye:[0.98,0.08,0.8],line:[-0.08,-0.4],blush:[0.62,-0.26],fin:[-0.15,-0.6,0.86,0.72,1.1],tusk:!0,top:"#9db4c4",deep:"#5d7a90",belly:"#f3f8f8",lid:"#8aa4b6",brow:"#2c3d4c",rim:"#b8f4ff"},humpback:{...es,pattern:"humpback",shape:{P:[[0,-0.1,0.6,0.78,2.4],[0.6,-0.08,0.8,0.92,2.4],[1.4,-0.02,1.02,1.05,2.3],[2.2,0.02,1.2,1.17,2.1],[3,0.02,1.23,1.18,2],[3.8,0.05,1.06,0.98,2],[4.5,0.1,0.78,0.68,2],[5.2,0.16,0.5,0.41,2],[5.9,0.21,0.31,0.24,2],[6.6,0.24,0.19,0.13,2]],cap:0.98,capE:2.3,hump:(t)=>0.16*aa(t,4.15,0.3)+0.05*aa(t,4.8,0.16),mouth:{x:0.66,y:-0.42,dip:0.1,rise:0.34}},eye:[0.5,0,0.86],line:[-0.02,-0.3],blush:[0.1,-0.36],fin:[-0.1,-0.6,0.95,2.05,1],knobs:!0,top:"#4b6078",deep:"#1b2738",belly:"#eef3f2",lid:"#40546b",brow:"#8b9db0",lip:"#0c121b",arc:"#e2f0f7",rim:"#8fe4ff"},blue:{...es,pattern:"blue",shape:{P:[[0,-0.08,0.5,0.82,2.4],[0.8,-0.05,0.72,1.02,2.4],[1.8,0,0.95,1.12,2.2],[2.8,0.02,1.04,1.1,2.1],[3.7,0.04,0.92,0.92,2],[4.5,0.09,0.68,0.64,2],[5.3,0.15,0.44,0.38,2],[6,0.2,0.28,0.22,2],[6.6,0.23,0.18,0.13,2]],cap:1.1,capE:2.3,hump:(t)=>0.13*aa(t,4.9,0.16),mouth:{x:0.6,y:-0.32,dip:0.05,rise:0.27}},eye:[0.46,0.03,0.74],line:[-0.02,-0.24],blush:[0.08,-0.26],fin:[-0.2,-0.52,0.92,1.15,0.9],top:"#7fb2d2",deep:"#3f769d",belly:"#dfeadf",lid:"#6ba0c2",brow:"#183a52",rim:"#a6f0ff",scale:1.08},white:{...es,pattern:"white",shape:{...es.shape},top:"#eef2f4",deep:"#a9bccb",belly:"#fbfaf5",lid:"#d3dde4",brow:"#4b5b68",iris:["#0d6b9e","#1accdb"],rim:"#d8fbff",scale:1.06}};var o0="float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",_f=new WeakMap,RS=new B(0,0,1),fr=Xa.smoothstep,xf=[{n:"Мель",a:"#35c4d8",b:"#1180b4",c:"#0a4a80"},{n:"Голубая глубина",a:"#25a9d4",b:"#0c5f9f",c:"#083262"},{n:"Сумерки",a:"#1f6fb8",b:"#123f86",c:"#0a1f4d"},{n:"Полночь",a:"#28408f",b:"#17235c",c:"#080f30"},{n:"Бездна",a:"#23246a",b:"#101440",c:"#04061a"},{n:"Дно",a:"#1c1a52",b:"#0c0d30",c:"#030412"}],l0=(t)=>122*Math.exp(-1.36*t),vf=(t)=>t<=0.04045?t/12.92:((t+0.055)/1.055)**2.4,CS=(t)=>t>=1?1:t<=0.0031308?t*12.92:1.055*t**0.4166666666666667-0.055,u0=(t,e,n)=>0.2126*t+0.7152*e+0.0722*n,c0=(t,e)=>{let n=-4,i=2.5;for(let s=0;s<16;s++){let r=(n+i)/2,a=Math.exp(r),o=0;for(let l of t)o+=CS(l*a);o*255/t.length<e?n=r:i=r}return Math.exp((n+i)/2)},f0=(t,e)=>1-0.38*Math.hypot((t-0.5)*0.95,(e-0.5)*1.05)**2.2;function PS(t,e){let n=document.createElement("canvas"),s=t.width/t.height,r=s/e,[a,o,l,c]=r<1?[0,1,0.225*(1-r),0.225*(1-r)+r]:[0.5-0.5/r,0.5+0.5/r,0,1],{width:h,height:f}=t;n.width=n.height=16;let u=n.getContext("2d",{willReadFrequently:!0});u.imageSmoothingQuality="high",u.drawImage(t,a*h,(1-c)*f,(o-a)*h,(c-l)*f,0,0,16,16);let d=u.getImageData(0,0,16,16).data,_=[];for(let x=0;x<d.length;x+=4){let g=x/4;_.push(u0(vf(d[x]/255),vf(d[x+1]/255),vf(d[x+2]/255))*f0((g%16+0.5)/16,1-((g/16|0)+0.5)/16))}return _}var h0=xf.map((t)=>({a:new Bt(t.a),b:new Bt(t.b),c:new Bt(t.c)}));class lc{constructor(t,e,n,i,s){let r=this.mesh=new Qr(e,n,i);r.instanceMatrix.setUsage(ws),r.frustumCulled=r.visible=!1,r.count=0,this.tint=new xs(new Float32Array(4*i),4).setUsage(ws),e.setAttribute("tint",this.tint),t.add(r),this.items=Array.from({length:i},()=>({p:new B,v:new B,c:new Bt,life:0,t:null,k:0,delay:0,source:null})),this.next=0,this.obj=new cn,this.animate=s}add(t,e,n,i,s=null){let r=this.items[this.next];return this.next=(this.next+1)%this.items.length,r.p.copy(t),r.c.set(e),r.k=n,r.life=i,r.t=s,this.mesh.visible=!0,r}update(t){let e=this.mesh,n=this.obj;if(!e.visible)return;e.count=0;for(let i of this.items){if(!i.life)continue;let s=(t-(i.t??=t))/i.life;if(s>=1){i.life=0,i.source=null;continue}let r=this.animate(n,i,s);n.updateMatrix(),e.setMatrixAt(e.count,n.matrix),this.tint.setXYZW(e.count++,i.c.r,i.c.g,i.c.b,r)}if(e.visible=e.count>0,e.visible)e.instanceMatrix.needsUpdate=this.tint.needsUpdate=!0}}function IS(t,e,n){let i=Math.max(0,(n-e.delay)/(1-e.delay)),s=1-fr(i,0.67,1),r=e.k*(0.45+0.55*s);return t.position.copy(e.p).addScaledVector(e.v,i*(2-i)),t.position.y=e.p.y+e.v.y*4*i*(1-i),t.scale.set(r,r*(1+0.85*(1-i)**4),r),s*fr(i,0,0.05)}function LS(t,e,n){if(e.source?.g.parent)e.source.blowhole(e.p);let i=1-fr(n,0.42,1),s=(0.06+0.94*fr(n,0,0.38))*(0.04+0.96*i);return t.position.copy(e.p),t.scale.set(e.k,e.k*s,e.k),i}function DS(t,e,n){let i=n*(2-n),s=e.k*(0.09+0.56*i);return t.position.copy(e.p).addScaledVector(e.v,e.k*1.3*i),t.position.y+=e.k*n*(0.3+1.15*n),t.quaternion.setFromUnitVectors(RS,e.v),t.scale.set(s,s*(0.93+0.07*Math.sin(n*10)),s),1-fr(n,0.38,1)}class ho{rays(t){let e=new Sn(1024,1,{depthBuffer:!1,generateMipmaps:!1,minFilter:Mn}),n={uT:this.u.uT,uFan:this.u.uFan},i=new Ci,s=new Ii,r=this.u.uFan.value;this.u.uRay.value=e.texture;let a=new ae(new si(2,2),new We({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:n,vertexShader:"varying float x;void main(){x=uv.x;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying float x;uniform float uT;uniform vec2 uFan;${o0}
void main(){float an=atan(x/uFan.y+uFan.x);float s=n(vec2(an*9.+uT*.05,uT*.10))*.6+n(vec2(an*21.-uT*.07,uT*.16+3.))*.4;gl_FragColor=vec4(smoothstep(.42,.95,s),0.,0.,1.);}`}));a.frustumCulled=!1,i.add(a),t.onBeforeRender=(o)=>{if(this.u.uD.value>=0.75)return;let l=this.u.uAsp.value/0.35;r.set(-0.62*l,1/l);let c=o.getRenderTarget();o.setRenderTarget(e),o.render(i,s),o.setRenderTarget(c)}}spare(){let t=new ze,e=new ae(this.bg,this.bm);return e.visible=!1,this.scene.add(e),{traverse:(n)=>[e,this.jets.mesh,this.drops.mesh,this.rings.mesh].forEach(n)}}static forObject(t){while(t&&!_f.has(t))t=t.parent;return _f.get(t)}constructor(t){this.u={uT:{value:0},uA:{value:new Bt},uB:{value:new Bt},uC:{value:new Bt},uD:{value:0},uAsp:{value:0.5},uRush:{value:0},uPic:{value:null},uK:{value:0},uPA:{value:1.78},uExp:{value:1},uShift:{value:0},uSee:{value:1},uFall:{value:0},uRay:{value:null},uFan:{value:new ht(0,1)}},this.rush=0;let e=new ae(new si(2,2),new We({depthWrite:!1,toneMapped:!1,uniforms:this.u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D uRay;uniform vec2 uFan;uniform float uT,uD,uAsp,uRush,uK,uPA,uExp,uShift,uSee,uFall;uniform vec3 uA,uB,uC;uniform sampler2D uPic;
${o0}
void main(){float y=v.y;vec3 c=mix(uC,uB,smoothstep(0.,.62,y));c=mix(c,uA,smoothstep(.45,1.05,y));
if(uK>0.){vec2 q=v;if(uAsp>uPA)q.y=mix(v.y*uPA/uAsp,(v.y-.5)*uPA/uAsp+.5,.45);else q.x=(v.x-.5)*uAsp/uPA+.5;q.y-=uShift;float ew=clamp(abs(uShift)*3.,1e-4,.22),ed=smoothstep(0.,ew,q.y)*(1.-smoothstep(1.-ew,1.,q.y));q+=vec2(sin(q.y*18.+uT*.7),cos(q.x*15.+uT*.6))*.0022;vec3 g=texture2D(uPic,q).rgb;g=mix(g*uExp,mix(uC,uB,y),.34*uD);c=mix(c,g,uK*uSee*ed);}
if(uRush>.01){float k=v.x*uAsp;c*=1.-.10*uRush;c+=vec3(.55,.92,1.)*uRush*mix(.36,.02,min(1.,uD*1.3))*(smoothstep(.66,1.,n(vec2(k*30.,(y-uFall)*1.7)))*.22+smoothstep(.70,1.,n(vec2(k*64.+9.,(y-uFall*1.7)*2.6)))*.16);}
if(uD<.75){vec2 p=vec2((v.x-.62)*uAsp,1.35-y);float s=texture2D(uRay,vec2((p.x/p.y-uFan.x)*uFan.y,.5)).r*smoothstep(1.5,.15,length(p));c+=mix(vec3(.55,.95,.95),vec3(.35,.5,.9),uD)*s*mix(.32,.0,smoothstep(0.,.75,uD))*(1.-.6*uK);}
if(uD<.45){vec2 q=(v-vec2(.62,1.04))*vec2(uAsp,1.);c+=vec3(.75,1.,.95)*exp(-dot(q,q)*7.)*mix(.34,0.,smoothstep(0.,.45,uD))*(1.-.75*uK);}
if(uK<1.&&uD<.18&&y>.93){float w=n(vec2(v.x*uAsp*14.+uT*.6,y*40.-uT*.4))*n(vec2(v.x*uAsp*9.-uT*.5,y*26.+uT*.3));c+=vec3(.8,1.,1.)*smoothstep(.35,.6,w)*smoothstep(.93,1.03,y)*(1.-smoothstep(0.,.18,uD))*.35*(1.-uK);}
c*=1.-.38*pow(length((v-.5)*vec2(.95,1.05)),2.2);c+=(h(v*917.+uT)-.5)*.012;gl_FragColor=vec4(pow(c,vec3(1.)),1.);
#include <colorspace_fragment>
}`}));e.frustumCulled=!1,e.name="sea",e.renderOrder=10,t.add(e),this.rays(t);let n=240,i=new Float32Array(n*3),s=new Float32Array(n);for(let c=0;c<n;c++)i[c*3]=Math.random(),i[c*3+1]=Math.random(),i[c*3+2]=Math.random(),s[c]=Math.random();let r=new Be;r.setAttribute("position",new yn(i,3)),r.setAttribute("s",new yn(s,1)),this.pu={uT:this.u.uT,uD:this.u.uD,uOff:{value:0},uPx:{value:2}};let a=new zl(r,new We({transparent:!0,depthWrite:!1,blending:za,uniforms:this.pu,vertexShader:"attribute float s;uniform float uT,uOff,uPx;varying float a,k;void main(){vec3 p=position;p.y=fract(p.y+uT*(.006+.012*s)+uOff*(.5+p.z));p.x=fract(p.x+.01*sin(uT*.4+s*30.));a=(.25+.75*s)*(.6+.4*sin(uT*(1.+2.*s)+s*40.));k=s;gl_Position=vec4(p.xy*2.2-1.1,.5,1.);gl_PointSize=uPx*(1.2+4.6*s*s);}",fragmentShader:"varying float a,k;uniform float uD;void main(){float d=length(gl_PointCoord-.5);vec3 c=mix(vec3(.8,1.,1.),mix(vec3(.3,1.,.85),vec3(.6,.6,1.),k),smoothstep(.3,.8,uD));gl_FragColor=vec4(c,a*smoothstep(.5,.05,d)*mix(.32,.75,uD));}"}));a.frustumCulled=!1,a.renderOrder=-9,t.add(a),this.bub=[],this.bg=new Ge(1,20,14),this.bm=new We({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n,e;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,e;void main(){float f=pow(1.-max(0.,dot(n,e)),2.2);float h=smoothstep(.90,.97,dot(n,normalize(vec3(-.4,.6,.7))));gl_FragColor=vec4(vec3(.75,1.,1.),f*.75+h*.9);}"}),this.scene=t,this.d=0,this.to=0,this.set(0),_f.set(t,this);let o=new We({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
attribute vec4 tint;varying vec4 col;varying vec3 n,e;
void main(){
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <project_vertex>
  col=tint;n=normalize(transformedNormal);e=-mvPosition.xyz;
}`,fragmentShader:`
varying vec4 col;varying vec3 n,e;
void main(){
  vec3 N=normalize(n);float rim=1.-clamp(dot(N,normalize(e)),0.,1.);
  float shine=smoothstep(.83,.97,dot(N,normalize(vec3(-.4,.62,.7))));
  gl_FragColor=vec4(mix(col.rgb,vec3(1.),.18+.36*rim+.46*shine),col.a*min(1.,.36+.65*rim+.8*shine));
  #include <colorspace_fragment>
}`}),l=[[0.08,-0.06],[0.052,0.18],[0.07,0.63],[0.14,0.92],[0.1,1],[0,1.04]].map(([c,h])=>new ht(c,h));this.jets=new lc(t,new no(l,12),o,4,LS),this.drops=new lc(t,new Ge(1,10,7),o,80,IS),this.rings=new lc(t,new ri(1,0.09,8,48),o,8,DS)}load(t,e){let n=t.id+(e?"_p":"_l"),i=this.pics||={};return i[n]||=new Promise((s,r)=>new ea().load(`assets/places/${n}.webp`,(a)=>{a.colorSpace=Ji,a.generateMipmaps=!1,a.minFilter=Mn,i[n]=a,s(a)},null,()=>{delete i[n],r(n)}))}place(t,e){let n=t.id+(e?"_p":"_l");if(this.key===n)return;this.key=n,this.want=t,this.next=null;let i=this.load(t,e);if(i.isTexture)this.next=i;else i.then((s)=>{if(this.key===n)this.next=s},()=>{})}swap(){let t=this.u,e=this.next;if(t.uPic.value===e)return;if(t.uPic.value=e,t.uK.value=e?1:0,e)t.uPA.value=e.image.width/e.image.height;this.set(this.d)}tint(t){return(this.tints||={})[t.id]||={a:new Bt(t.a[0]),b:new Bt(t.a[1]),c:new Bt(t.a[2])}}set(t){this.d=t;let e=Math.min(xf.length-1.001,t*(xf.length-1)),n=Math.floor(e),i=e-n,s=h0[n],r=h0[n+1];if(this.u.uA.value.lerpColors(s.a,r.a,i),this.u.uB.value.lerpColors(s.b,r.b,i),this.u.uC.value.lerpColors(s.c,r.c,i),this.u.uD.value=t,this.want){let d=this.tint(this.want);this.u.uA.value.lerp(d.a,0.72),this.u.uB.value.lerp(d.b,0.72),this.u.uC.value.lerp(d.c,0.72)}let a=this.u.uA.value,o=this.u.uB.value,l=this.u.uC.value,c=l0(t)*(1-0.14*t),h=[];for(let d=0;d<8;d++){let _=(d+0.5)/8,x=fr(_,0,0.62),g=fr(_,0.45,1.05),m=(S)=>(l[S]+(o[S]-l[S])*x)*(1-g)+a[S]*g;for(let S of[0.1,0.3,0.5])h.push(u0(m("r"),m("g"),m("b"))*f0(S,_))}let f=c0(h,c);a.multiplyScalar(f),o.multiplyScalar(f),l.multiplyScalar(f);let u=this.u.uPic.value;if(u){let d=Math.round(t*100),_=this.u.uAsp.value;if(u.asp!==_)u.asp=_,u.px=PS(u.image,_),u.exp=[];this.u.uExp.value=u.exp[d]||=c0(u.px,l0(d/100))}}fountain(t,e=1,n=7991295,i=null){if(e<=0)return;let s=Math.min(1.35,e),r=18+Math.round(12*Math.min(1,s)),a=this.jets.add(t,n,s,0.31,i?.t);a.source=i;for(let o=0;o<r;o++){let l=2*(o+Math.random())/r-1,c=this.drops.add(t,a.c,s*(0.034+0.055*Math.random()),0.94+0.16*Math.random(),a.t);c.delay=0.12*Math.random(),c.v.set(1.12*l,(1.08+0.65*Math.random())*(1-0.34*l*l),0.85*(Math.random()-0.5)).multiplyScalar(s)}}ringBubble(t,e,n=1,i=null){if(n<=0)return;this.rings.add(t,7534591,Math.min(1.35,n),1.2,i?.t).v.copy(e).normalize()}bubbles(t,e=8,n=0.5){for(let i=0;i<e;i++){let s=new ae(this.bg,this.bm);s.position.copy(t).add(new B((Math.random()-0.5)*n,(Math.random()-0.5)*n,(Math.random()-0.5)*n)),s.userData={r:0.03+Math.random()*0.1,v:0.8+Math.random()*1.3,s:Math.random()*9,t:0},s.scale.setScalar(0.001),this.scene.add(s),this.bub.push(s)}}update(t,e){if(this.u.uT.value=t,this.u.uRush.value=this.rush,this.rush)this.u.uFall.value+=this.rush*e*2.6,this.pu.uOff.value+=this.rush*e*1.5;{let i=this.u,s=i.uPic.value;if(this.next&&s!==this.next){if(i.uK.value=Math.max(0,i.uK.value-e*1.8),i.uK.value<=0)i.uPic.value=this.next,i.uPA.value=this.next.image.width/this.next.image.height,this.set(this.d)}else if(s&&this.next)i.uK.value=Math.min(1,i.uK.value+e*1.3)}if(Math.abs(this.to-this.d)>0.0005){let i=(this.to-this.d)*Math.min(1,e*0.9);this.pu.uOff.value+=Math.abs(i)*7+e*0.12,this.set(this.d+i)}this.jets.update(t),this.drops.update(t),this.rings.update(t);let n=0;for(let i of this.bub){let s=i.userData;if(s.t+=e,i.position.y+=(s.v+7*this.rush)*e,i.position.x+=Math.sin(t*3+s.s)*0.3*e,i.scale.setScalar(s.r*Math.min(1,s.t*7)*(s.t>2.4?Math.max(0.001,1-(s.t-2.4)*2.5):1)),s.t>2.8)this.scene.remove(i);else this.bub[n++]=i}this.bub.length=n}}var oi=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),cc=(t,e,n)=>t+(e-t)*n,Rs=(t,e,n)=>{let i=oi((n-t)/(e-t));return i*i*(3-2*i)},yf=(t)=>Rs(0,0.3,t)-1.65*Rs(0.3,0.72,t)+0.65*Rs(0.72,1,t),NS=`
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float caus(vec2 p,float t){float c=0.;vec2 i=p;for(int n=0;n<3;n++){float k=t*(1.-.35*float(n));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.09),p.y/(cos(i.y+k)/.09)));}c/=3.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.);}`,US=(t)=>`
uniform float XC,YC;
float jawW(vec3 p){${t===1||t===3?"return 0.;":`float b=smoothstep(0.,.42,YC-p.y);${t===0?"return uJaw*b*smoothstep(XC-1.25,XC,p.x);":"return uJaw*mix(b,1.,smoothstep(XC,XC+.35,p.x));"}`}}
vec3 turn(vec3 p,vec3 c,float a){float s=sin(-a),k=cos(a);vec2 q=p.xy-c.xy;return vec3(c.x+q.x*k-q.y*s,c.y+q.x*s+q.y*k,p.z);}
vec3 slim(vec3 p){${t===2||t===4?"float f=smoothstep(XC,XC+1.3,p.x);p.x-=.10*f*(p.x-XC)/1.8;p.z*=1.-.05*f;":""}return p;}`,d0=[new Bt("#c23b12"),new Bt("#ffb01f")],FS=`
float q_=max(0.,(1.3-position.x)/5.2), a_=uPh-1.15*q_;
float dy_=(uAmp*sin(a_)+.36+uKick*q_)*q_*q_;
float sl=(uAmp*(2.*q_*sin(a_)-1.15*q_*q_*cos(a_))+.72*q_+3.*uKick*q_*q_)*(-1./5.2);
if(uSing>0.){
  float phase_=uT*4.8+1.3*position.x,s_=uSing*sin(phase_);
  dy_+=.11*q_*s_;sl+=.11*(1.3*q_*uSing*cos(phase_)-s_/5.2);
  vSong=.5*(uSing+s_);
}
objectNormal.x-=sl*objectNormal.y;`,OS=(t,e)=>`
const vec3 KC=vec3(.52,-.34,0.);
vec3 knitQ(vec3 o){${e==="fin"?"float ri=floor(o.z/.165);return vec3(ri,fract(o.z/.165)-.5,o.x/.19+mod(ri,2.)*.5);":"vec3 v=(o-KC)/vec3(2.22,o.y>KC.y?2.02:1.25,2.06);float th=acos(clamp(v.y/max(.001,length(v)),-1.,1.));float row=th*2.1/.196,ri=floor(row);float n=max(5.,floor(6.2832*sin(min(3.,(ri+.5)*.196/2.1))*2.1/.196));return vec3(ri,row-ri-.5,(atan(v.z,v.x)/6.2832+.5)*n+mod(ri,2.)*.5);"}}
float knitH(vec3 o){vec3 q=knitQ(o);float cx=fract(q.z+q.y*.26)-.5,ry=q.y+.10*cos(cx*6.2832);float ridge=1.-smoothstep(.18,.50,abs(ry));float bead=sqrt(max(0.,1.-min(1.,cx*cx*4.6)));float fz=n3(o*30.)*.55+n3(o*66.)*.45;float fib=.93+.07*sin((q.y*1.5-cx*.8)*30.);return clamp(ridge*(.16+.84*bead)*fib*(.80+.34*fz),0.,1.);}
float seam(vec3 o){float a=atan(o.z,o.x-KC.x)*13.;return abs(fract(a)-.5)*2.;}`;class li{form(t){let e=this.kind+this.made++,n=li.forms.get(e);if(!n)li.forms.set(e,n=t());return n}static forms=new Map;constructor({species:t="sperm",calf:e=!1,lite:n=e}={}){this.q=n?0.5:1,this.kind=(e?"calf":t)+this.q+"|",this.made=0;let i=this.sp=a0[e?"calf":t];this.h=r0(i.shape),this.g=new ze,this.root=new ze,this.g.add(this.root),this.u={uT:{value:0},uPh:{value:0},uAmp:{value:0.26},uPoke:{value:new Ue(0,0,0,0)},uWave:{value:9},uGlow:{value:0},uCaus:{value:1},uRim:{value:new Bt(i.rim)},uBlush:{value:0.75},uTop:{value:new Bt(i.top)},uDeep:{value:new Bt(i.deep)},uBelly:{value:new Bt(i.belly)},uAng:{value:0},uSil:{value:0},uPuff:{value:0},uJaw:{value:0},XC:{value:this.h.XC},YC:{value:this.h.YC}},this.calf=e,this.look=new ht,this.lookTo=new ht,this.lid=0,this.happy=0,this.sad=0,this.ang=0,this.mood="calm",this.jaw=0,this.jawT=0,this.poke={a:0,v:0},this.nextBlink=2,this.blinkT=-9,this.spinT=-9,this.wob=0,this.u.uSing={value:0},this.u.uKick={value:0},this.song=0,this.beats=Array.from({length:12},()=>({kind:"",t:0,k:0,note:0})),this.beatIndex=0;let s=i.pattern==="sperm"||i.pattern==="white",r=i.vent?i.vent:s?this.h.CAP*0.92:i.ring?1.38:1.65,a=Math.PI/2+(s?0.16:0),o=this.h.S0+0.27;this.vent=new B().fromArray(this.h.surf(r,a)),this.ventN=new B().fromArray(this.h.nrm(r,a)),this.lip=new B().fromArray(this.h.surf(o,this.h.lipA(o))),this.point=new B,this.dir=new B,this.iris=i.iris.map((l)=>new Bt(l)),this.body(),this.eyes(),this.fins()}skin(t,e={},n=0){let i=this.sp,s=i.pattern,r=new Yn({color:"#ffffff",roughness:0.46,clearcoat:0.45,clearcoatRoughness:0.3,envMapIntensity:0.55,...e,...s==="knit"&&t!=="in"?{roughness:0.95,clearcoat:0,envMapIntensity:0.25,sheen:0.45,sheenRoughness:0.6,sheenColor:new Bt(i.top).lerp(new Bt("#ffffff"),0.5)}:{}});r.onBeforeCompile=(o)=>{Object.assign(o.uniforms,this.u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uPh,uAmp,uT,uPuff,uJaw,uSing,uKick;uniform vec4 uPoke;varying float vSong;${US(n)}varying vec3 vO;varying vec3 vWN;varying vec3 vWP;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vSong=0.;${t==="body"||t==="in"?`float jw=jawW(position);objectNormal=turn(objectNormal,vec3(0.),jw);${FS}`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vWN=normalize(mat3(modelMatrix)*objectNormal);${t==="body"||t==="in"?"transformed=turn(slim(transformed),vec3(XC,YC,0.),jw);transformed.y+=dy_;transformed.yz*=1.+uPuff*.05*smoothstep(-.5,1.6,position.x);float pd=distance(position,uPoke.xyz);transformed-=objectNormal*uPoke.w*exp(-pd*pd*2.4);":""}vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uWave,uGlow,uCaus,uBlush,uAng,uSil;uniform vec3 uRim,uTop,uDeep,uBelly;varying float vSong;uniform float XC,YC;varying vec3 vO;varying vec3 vWN;varying vec3 vWP;${NS}${s==="knit"&&t!=="in"?OS(this.h,t):""}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 o=vO;float nz=n3(o*vec3(1.5,2.2,2.2))*.6+n3(o*5.)*.4;
        ${t==="body"?`
        float up=smoothstep(-.55,1.15,o.y+nz*.25);vec3 c=mix(uDeep,uTop,up);
        ${n===1&&s==="knit"?"float b=1.-smoothstep(0.,.05,o.y-(YC-.05+.17*seam(o)));":n===1?"float b=0.;":n===2?"float b=1.;":`float line=mix(YC+(${i.line[0].toFixed(3)}),${i.line[1].toFixed(3)},1.-smoothstep(-1.6,XC,o.x))${s==="orca"?"+.62*exp(-pow((o.x+2.05)/.52,2.))":""}${s==="knit"?"+.12*seam(o)":"+.06*(nz-.5)"};float b=(1.-smoothstep(line-.10,line+.10,o.y))*smoothstep(-3.5,-2.2,o.x);`}
        c=mix(c,uBelly,b);
        float gr=${s==="knit"?"0.*":""}smoothstep(.35,.9,sin(o.z*22.))*b*smoothstep(-1.6,-.4,o.x)*(1.-smoothstep(.7,1.7,o.x));c*=1.-.13*gr;
        vec2 fp=vec2(o.x*4.2,atan(o.z,o.y)*5.);vec2 fi=floor(fp),ff=fract(fp)-.5;float f1=h31(vec3(fi,2.)),f2=h31(vec3(fi,6.));float fd=length(ff-(vec2(f1,f2)-.5)*.5);c=mix(c,uTop*1.55+.06,(1.-smoothstep(.05,.05+.13*f2,fd))*step(.45,f1)*smoothstep(.25,.95,o.y)*smoothstep(-2.4,-1.2,o.x)*${s==="knit"?"0.":".55"});
        ${s==="knit"?"":"if(o.x<-.6){float wr=smoothstep(.45,.62,n3(vec3(o.x*7.,o.y*1.6,o.z*1.6)))*(1.-smoothstep(-2.2,-.6,o.x));c*=1.-.11*wr*(1.-b);}"}
        ${s==="orca"?"vec2 ep=vec2(o.x-.02,o.y-.50);ep=vec2(ep.x*.94-ep.y*.34,ep.x*.34+ep.y*.94);c=mix(c,vec3(.95,.98,1.),1.-smoothstep(.85,1.05,length(ep/vec2(.50,.20))));c=mix(c,vec3(.42,.50,.58),(1.-smoothstep(.6,1.1,length(vec2((o.x+1.75)/.62,(o.y-1.0)/.42))))*.8*(1.-b));":""}
        ${s==="narwhal"?"float sp1=smoothstep(.52,.60,n3(o*vec3(6.,7.,7.)))*smoothstep(-.35,.75,o.y);c=mix(c,vec3(.17,.23,.30),sp1*.75);":""}
        ${s==="blue"?"float mt=smoothstep(.44,.66,n3(o*vec3(2.6,4.2,4.2)));c=mix(c,uTop*1.28,mt*.45*(1.-b));float g2=smoothstep(.2,.9,sin(o.z*26.))*b*smoothstep(-2.2,-.8,o.x);c*=1.-.16*g2;":""}
        ${s==="humpback"?"float g2=smoothstep(.1,.8,sin(o.z*18.))*b*smoothstep(-2.0,-.8,o.x);c*=1.-.26*g2;c=mix(c,vec3(.86,.90,.92),smoothstep(.66,.74,n3(o*vec3(4.,5.,5.)+3.))*.55*(1.-b));":""}
        ${s==="white"?"float s1=abs(n3(o*vec3(1.1,2.6,2.6)+11.)-.5);c=mix(c,vec3(.55,.60,.68),(1.-smoothstep(.004,.018,s1))*.55*smoothstep(-.3,.4,o.y));float s2=abs(n3(o*vec3(3.4,1.2,1.2)+31.)-.5);c=mix(c,vec3(.60,.62,.70),(1.-smoothstep(.003,.012,s2))*.45*smoothstep(-.2,.5,o.y));":""}
        ${s==="knit"?"float kh=knitH(o);vec3 kq=knitQ(o);c*=mix(.34,1.16,kh)*(.93+.14*h31(vec3(kq.x,floor(kq.z),3.)));":""}
        c=mix(c,c*vec3(1.05,.62,.62),uAng*.40);
        vec3 ck=vec3(${i.blush.map((l)=>l.toFixed(3)).join()},1.);float bl=exp(-(pow((o.x-ck.x)/.26,2.)+pow((o.y-ck.y)/.17,2.)))*step(.3,abs(o.z));c=mix(c,vec3(1.,.42,.47),bl*uBlush);`:t==="in"?n===3?"vec3 c=vec3(.16,.02,.06);":"vec3 c=mix(vec3(.30,.04,.10),vec3(.86,.24,.32),exp(-o.z*o.z*5.));":s==="knit"?"float kh=knitH(o);vec3 c=mix(uDeep,uTop,.6)*mix(.40,1.14,kh);":"vec3 c=mix(uDeep,uTop,.45+.4*nz);"}
        diffuseColor.rgb=c*(1.-.96*uSil);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>${s==="knit"&&t!=="in"?`
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float kb=knitH(vO)*.075;vec2 dH=vec2(dFdx(kb),dFdy(kb));vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dH.x*r1+dH.y*r2));}`:""}`).replace("#include <emissivemap_fragment>",t==="in"?"#include <emissivemap_fragment>":`#include <emissivemap_fragment>
        vec3 N=normalize(vWN);float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);
        totalEmissiveRadiance+=mix(uRim,vec3(1.,.25,.18),uAng*.85)*fr*(.10+.30*smoothstep(-.2,.9,N.y));
        if(uCaus>0.&&N.y>.05){float cs=caus(vWP.xz*1.7+vWP.y*.5,uT*.9);totalEmissiveRadiance+=vec3(.55,.95,1.)*cs*smoothstep(.05,.95,N.y)*uCaus*.30;}
        float wv=exp(-pow((o.x-uWave)*1.25,2.));
        if(uGlow>0.){float an=atan(o.y,abs(o.z));vec2 gp=vec2(o.x*3.4,an*3.6);vec2 ci=floor(gp),cf=fract(gp)-.5;float r1=h31(vec3(ci,1.)),r2=h31(vec3(ci,5.)),r3=h31(vec3(ci,9.));
        float dt=(1.-smoothstep(.02,.13*(.5+r3),length(cf-(vec2(r1,r2)-.5)*.6)))*step(.42,r3);
        dt*=1.-uSil;totalEmissiveRadiance+=vec3(.25,1.,.92)*dt*uGlow*(.35+.25*sin(uT*1.4+r1*6.28)+2.6*wv);}
        totalEmissiveRadiance+=uRim*.10*vSong*vSong+mix(vec3(.2,.85,1.),vec3(1.,.28,.15),uAng)*wv*(.05+.16*uGlow+.22*uAng);totalEmissiveRadiance*=1.-.75*uSil;`)};let a=t==="body"?s:s==="knit"&&t==="fin"?s:"";return r.customProgramCacheKey=()=>"skin-"+t+n+a,r}shell(t,e,n,i){let s=this.form(()=>{let a=[],o=[],l=[];for(let[h,f,u]of t)for(let d=0;d<=e;d++){let _=cc(f,u,d/e);a.push(...this.h.surf(h,_)),o.push(...this.h.nrm(h,_))}for(let h=0;h<t.length-1;h++)for(let f=0;f<e;f++){let u=h*(e+1)+f,d=u+e+1;l.push(u,u+1,d,d,u+1,d+1)}let c=new Be;return c.setAttribute("position",new Se(a,3)),c.setAttribute("normal",new Se(o,3)),c.setIndex(l),c}),r=new ae(s,this.skin("body",{},n));return r.name=i,this.root.add(r),r}body(){let{S0:t,SC:e,CAP:n,LEN:i,lipA:s}=this.h,r=Math.PI/2,a=[],o=[],l=[],c=this.q,h=56*c,f=22*c,u=26*c,d=14*c,_=44*c;for(let g=0;g<=h;g++)a.push([e+(i-e)*g/h,-r,3*r]);let x=[];for(let g=0;g<=f;g++)x.push(n*(1-Math.cos(r*g/f)));for(let g=1;g<=u;g++)x.push(n+(e-n)*g/u);for(let g=0;g<d;g++)x.push(t+0.16*(g/d)**2);x.sort((g,m)=>g-m);for(let g of x){let m=s(g);o.push([g,m,Math.PI-m])}for(let g=0;g<=_;g++){let m=t+(e-t)*(g/_)**1.8,S=s(m);l.push([m,-Math.PI-S,S])}this.bodyM=this.shell(a,72*c,0,"body"),this.headM=this.shell(o,64*c,1,"body"),this.jawM=this.shell(l,40*c,2,"jaw"),this.mouth(l)}mouth(t){let{surf:e,nrm:n,lipA:i,angleAt:s,S0:r,SC:a,YC:o}=this.h,l=22*this.q,c=(m,S)=>{let b=this.form(()=>{let w=[],E=[];for(let[v,,y]of t){let T=e(v,y),A=Math.abs(T[2]),P=Math.max(0,T[1]-e(v,-Math.PI/2)[1]),L=Math.min(0.2,P*0.5);for(let D=0;D<=l;D++){let z=D/l*2-1,H=Math.sqrt(Math.max(0,1-z*z)),U=oi((v-r)/0.5)*oi((a-v)/0.5+0.15);w.push(T[0],T[1]+(m?0.3*H*U:(-L*H+L*0.85*Math.exp(-z*z*5))*U),z*A*0.985)}}for(let v=0;v<t.length-1;v++)for(let y=0;y<l;y++){let T=v*(l+1)+y,A=T+l+1;E.push(T,A,T+1,A,A+1,T+1)}let p=new Be;return p.setAttribute("position",new Se(w,3)),p.setIndex(E),p.computeVertexNormals(),p}),M=new ae(b,S);return M.name="jaw",this.root.add(M),M};c(!0,this.skin("in",{side:rn,clearcoat:0.2},3)),c(!1,this.skin("in",{side:rn,clearcoat:0.7,roughness:0.3},4));let h=(m,S,b=0.004)=>{let M=e(m,S),w=n(m,S);return new B(M[0]+w[0]*b,M[1]+w[1]*b,M[2]+w[2]*b)},f=[],u=40;for(let m=0;m<=u;m++){let S=r+(a-r)*(m/u)**1.6;f.push([S,i(S)])}let d=(this.sp.ring?[[0.1,0.004],[0.2,0.008]]:[[0.09,0.035],[0.17,0.1],[0.22,0.18]]).map(([m,S])=>{let b=a+m;return[b,s(b,o+S,-1.4)]}),_=[...f,...d].map(([m,S])=>h(m,S)),x=[..._.map((m)=>new B(m.x,m.y,-m.z)).reverse(),..._.slice(1)],g=new ae(this.form(()=>new io(new Qa(x,!1,"centripetal"),220*this.q,0.021,this.q<1?5:8)),new ts({color:this.sp.lip||this.sp.brow,roughness:0.7}));g.name="jaw",this.root.add(g);for(let m of[x[0],x.at(-1)]){let S=new ae(new Ge(0.021,10,8),g.material);S.position.copy(m),S.name="jaw",this.root.add(S)}}eyes(){this.eye=[1,-1].map((t)=>{let e=new ze,[n,i,s]=this.sp.eye,r=this.h.angleAt(gf-n,i,-1.2,1.2),a=this.h.surf(gf-n,r);e.position.set(n,i,(Math.abs(a[2])-0.1*s)*t);let o=this.sp.eyeYaw??0.16;e.rotation.set(0,t>0?o:Math.PI-o,0),e.scale.set(0.335*s,0.365*s,0.235*s);let l={uLook:{value:new ht},uFl:{value:t},uBead:{value:this.sp.bead?1:0},uIa:{value:this.iris[0].clone()},uIb:{value:this.iris[1].clone()}},c=new Yn({color:"#fff",roughness:0.12,clearcoat:1,clearcoatRoughness:0.05,envMapIntensity:0.8});c.onBeforeCompile=(S)=>{Object.assign(S.uniforms,l),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=normalize(position);`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE;uniform vec2 uLook;uniform float uFl,uBead;uniform vec3 uIa,uIb;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 e=vE.xy-uLook*.24;float d=length(e*vec2(1.,.94));vec3 w=mix(vec3(.80,.90,.96),vec3(1.),smoothstep(-.9,.3,vE.y));vec3 ir=mix(uIa,uIb,1.-smoothstep(-.55,.25,e.y));ir=mix(ir,vec3(.02,.10,.20),smoothstep(.56,.68,d));vec3 ec=mix(ir,w,smoothstep(.68,.72,d));ec=mix(vec3(.008,.02,.045),ec,smoothstep(.40,.46,d));ec=mix(ec,vec3(.008,.010,.016),uBead);diffuseColor.rgb=ec;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec2 hq=vE.xy-uLook*.16;hq.x*=uFl;float hl=smoothstep(.20,.16,length(hq-vec2(.20,.30)))+.8*smoothstep(.10,.07,length(hq-vec2(-.20,-.24)))+.6*smoothstep(.06,.04,length(hq-vec2(-.30,.10)));totalEmissiveRadiance+=vec3(hl)*1.2;`)};let h=new ae(this.form(()=>new Ge(1,48*this.q,32*this.q)),c);h.name="eye",e.add(h);let f=new Yn({color:this.sp.lid,roughness:0.5,clearcoat:0.3,emissive:new Bt(this.sp.lid).multiplyScalar(0.12),side:rn,envMapIntensity:0.6}),u=this.form(()=>new Ge(1.075,40*this.q,20*this.q,0,Math.PI*2,0,Math.PI/2)),d=new ae(u,f),_=new ae(u,f);d.name=_.name="eye",e.add(d,_);let x=new ae(new ri(1.15,0.085,10,24,0.86),new ts({color:this.sp.brow,roughness:0.6}));x.rotation.z=Math.PI/2-0.43,x.position.y=-1.12;let g=new ze;g.add(x),e.add(g);let m=new ae(new ri(0.62,0.115,12,36,Math.PI*0.92),new ts({color:this.sp.arc||"#0b2444",roughness:0.5}));return m.rotation.z=Math.PI*0.04,m.position.set(0,-0.22,0.92),m.scale.z=0.7,m.visible=!1,e.add(m),this.root.add(e),{g:e,u:l,up:d,lo:_,bg:g,s:t,ball:h,arc:m}})}wing(t,e,n){let i=this.form(()=>{let r=22*this.q,a=26*this.q,o=[],l=[];for(let f of[1,-1])for(let u=0;u<=a;u++){let d=Math.sin(u/a*Math.PI/2),[_,x,g,m]=t(d);for(let S=0;S<=r;S++){let b=S/r,M=0.5-0.5*Math.cos(Math.PI*b),w=Math.sqrt(Math.max(0,1-Math.pow(d,4))),E=_*0.42+x*0.58;o.push(cc(E+(_-E)*w,E+(x-E)*w,M),m+f*e*Math.pow(Math.max(0,4*M*(1-M)),0.55)*Math.pow(Math.max(0,1-d**3),0.6)*(1-0.45*d),g)}}let c=(r+1)*(a+1);for(let f=0;f<2;f++)for(let u=0;u<a;u++)for(let d=0;d<r;d++){let _=f*c+u*(r+1)+d,x=_+r+1;f?l.push(_,_+1,x,x,_+1,x+1):l.push(_,x,_+1,x,x+1,_+1)}let h=new Be;return h.setAttribute("position",new Se(o,3)),h.setIndex(l),h.computeVertexNormals(),h}),s=new ae(i,this.skin("fin",{side:rn}));return s.name=n,s}fins(){let[t,e,n,i,s]=this.sp.fin;if(this.fin=[1,-1].map((r)=>{let a=new ze;a.position.set(t,e,n*r);let o=this.wing((l)=>[0.34-(0.55*l*l+0.1*l)*Math.sqrt(i),-0.36*(s>1.3?1.25:1)-0.62*l*Math.sqrt(i)+0.18*s*Math.sin(l*Math.PI),1.18*l*i,0],0.1,"fin");return o.scale.z=r,a.add(o),this.root.add(a),a}),this.tail=new ze,this.root.add(this.tail),this.fluke=[1,-1].map((r)=>{let a=new ze,o=this.wing((l)=>[0.42-1.02*Math.pow(l,1.5),-0.34-0.92*Math.pow(l,1.25)+0.42*Math.sin(l*Math.PI)*(1-l*0.5)-(l<0.12?-0.16*(1-l/0.12):0),1.62*l,0],0.11,"tail");return o.scale.z=r,a.add(o),this.tail.add(a),a}),this.sp.dorsal){let[r,a,o,l]=this.sp.dorsal,c=this.wing((h)=>[l*(0.55-0.95*Math.pow(h,1.15)),l*(-0.55-0.62*h+0.3*Math.sin(h*Math.PI)),o*h,0],0.1,"fin");c.rotation.x=-Math.PI/2,c.position.set(r,a,0),this.root.add(c),this.dorsal=c}if(this.sp.ring){let r=this.h.surf(2.75,Math.PI/2),a=new Yn({color:"#d8dde2",metalness:1,roughness:0.22,envMapIntensity:1.6}),o=new ae(new ri(0.3,0.035,12,40),a),l=new ae(new ri(0.085,0.028,10,24),a);o.position.set(r[0],r[1]+0.36,0),l.position.set(r[0],r[1]+0.04,0),l.rotation.y=Math.PI/2,o.name=l.name="body",this.root.add(o,l),this.keyring=o}if(this.sp.tusk){let o=[],l=[];for(let u=0;u<=90;u++){let d=u/90,_=0.088*(1-d)**0.8+0.006;for(let x=0;x<=14;x++){let g=x/14*Math.PI*2,m=_*(1+0.2*Math.sin(g*2+d*58));o.push(2.42+d*2.5,-0.02+0.1*d+Math.sin(g)*m,0.2+Math.cos(g)*m)}}for(let u=0;u<90;u++)for(let d=0;d<14;d++){let _=u*15+d,x=_+14+1;l.push(_,_+1,x,x,_+1,x+1)}let h=new Be;h.setAttribute("position",new Se(o,3)),h.setIndex(l),h.computeVertexNormals();let f=new ae(h,new Yn({color:"#fbf1d8",roughness:0.4,clearcoat:0.6,side:rn}));f.name="tusk",this.root.add(f)}if(this.sp.knobs){let r=this.skin("fin"),a=new Ge(1,14,10);for(let[o,l,c]of[[0.45,1.15,0.07],[0.45,2,0.07],[0.85,0.85,0.075],[0.85,1.57,0.06],[0.85,2.29,0.075],[1.3,0.65,0.07],[1.3,1.25,0.06],[1.3,1.9,0.06],[1.3,2.5,0.07],[0.35,0.45,0.06],[0.35,2.7,0.06],[0.8,0.32,0.06],[0.8,2.82,0.06],[1.75,1,0.055],[1.75,2.14,0.055]]){let h=this.h.surf(o,l),f=new ae(a,r);f.position.set(...h),f.scale.setScalar(c),f.name="body",this.root.add(f)}}this.g.scale.setScalar(1)}bend(t){let e=this.u,n=Math.max(0,(1.3-t)/5.2),i=e.uPh.value-1.15*n;return(e.uAmp.value*Math.sin(i)+0.36+e.uKick.value*n)*n*n+(e.uSing.value?0.11*n*e.uSing.value*Math.sin(e.uT.value*4.8+1.3*t):0)}blowhole(t){let e=this.vent,n=this.u.uPoke.value,i=1+0.05*this.u.uPuff.value*Rs(-0.5,1.6,e.x);if(t.set(e.x,(e.y+this.bend(e.x))*i,e.z*i),n.w)t.addScaledVector(this.ventN,-n.w*Math.exp(-2.4*e.distanceToSquared(n)));return this.root.localToWorld(t)}click(t,e=1){this.jawT=t,this.jawK=e,this.waveT=t,this.u.uPuff.value=1}accent(t,e=1,n=0,i=null){if(e<=0)return;let s=this.beats[this.beatIndex];this.beatIndex=(this.beatIndex+1)%this.beats.length,s.kind=t,s.k=oi(e,0,1.35),s.note=oi(n),s.t=null,s.at=i}sing(t){this.song=oi(t)}setMood(t){this.mood=t,this.moodT=this.t||0}pokeAt(t,e=0.32){let n=this.bodyM.worldToLocal(t.clone());this.u.uPoke.value.set(n.x,n.y,n.z,0),this.poke.v=e*14,this.wob=1}spin(){this.spinReq=1}blink(){this.blinkReq=1}update(t,e){if(this.t=t,e=Math.min(e,0.05),this.spinReq)this.spinT=t,this.spinReq=0;if(this.blinkReq)this.blinkT=t,this.blinkReq=0;let n=this.u;n.uT.value=t;let i=this.mood==="joy"?1:0,s=this.mood==="sleep"?1:0,r=this.mood==="sad"?1:0,a=this.mood==="curious"?1:0,o=this.mood==="angry"?1:0;this.ang+=(o-this.ang)*Math.min(1,e*4),this.u.uAng.value=this.ang,this.happy+=((i||this.pet?1:0)-this.happy)*Math.min(1,e*9),this.sad+=(r-this.sad)*Math.min(1,e*7);let l=t,c=0,h=0,f=0,u=0,d=0,_=0,x=0,g=0;for(let K of this.beats){if(!K.kind)continue;if(K.t===null){if(K.t=K.at!==null&&t>K.at&&t-K.at<0.12?K.at:t,l=K.t,K.kind==="mouth")c=K.k*(0.56+0.54*K.note);if(K.kind==="spout")x=K.k;if(K.kind==="ring"){g=K.k,K.kind="";continue}}let Z=(t-K.t)/(K.kind==="fins"?0.35:K.kind==="tail"?0.4:K.kind==="spout"?0.46:0.26);if(Z>=1){K.kind="";continue}if(K.kind==="mouth")h+=K.k*Rs(0,0.24,Z)*(1-Rs(0.24,1,Z));if(K.kind==="spout")_+=K.k*yf(Z);if(K.kind==="fins")f+=K.k*yf(Z);if(K.kind==="tail")u+=K.k*yf(Z),d+=K.k*Math.sin(Z*Math.PI)**2}if(c||g)this.click(l,c||0.58*g);if(n.uKick.value=-0.52*oi(u,-1.1,1.35),n.uSing.value+=(this.song-n.uSing.value)*Math.min(1,e*14),n.uSing.value<0.0001)n.uSing.value=0;let m=this.rush||0;n.uPh.value+=e*(1.7+3.4*this.happy+7*m),n.uAmp.value+=(0.24+0.16*this.happy+0.16*m-n.uAmp.value)*Math.min(1,e*3);let S=this.poke;S.v+=(-190*S.a-11*S.v)*e,S.a+=S.v*e,n.uPoke.value.w=S.a,n.uPuff.value*=Math.exp(-e*9);let b=t-(this.waveT??-9);n.uWave.value=b<1.1?2.9-b*7.2:9,n.uBlush.value+=(0.72+0.28*this.happy-n.uBlush.value)*Math.min(1,e*5);let M=t-this.jawT,w=M<0.05?M/0.05:M<0.24?1-Rs(0.05,0.24,M):0,E=n.uSing.value*(0.21+0.045*Math.sin(t*4.8));if(this.jaw+=(w*(this.jawK||1)+E+0.42*this.happy+0.1*this.ang-this.jaw)*Math.min(1,e*34),n.uJaw.value=this.jaw*0.52,t>this.nextBlink)this.blinkT=t,this.nextBlink=t+2.2+Math.random()*3.6;let p=t-this.blinkT,v=p<0.22?Math.sin(p/0.22*Math.PI):0;this.look.lerp(this.lookTo,Math.min(1,e*7));let y=oi(this.happy*1.15),T=oi(Math.max(v,s*0.93,y<0.75?y*0.95:0,this.sad*0.26,this.ang*0.3)),A=oi(v*0.25+y*0.5+this.ang*0.16),P=n.uSil.value>0.5;for(let K of this.eye){K.g.visible=!P;let Z=y>0.72;if(K.arc.visible=Z,K.ball.visible=!Z,K.up.visible=K.lo.visible=!Z&&!this.sp.bead,this.sp.bead)K.ball.scale.set(1,1-0.9*v,1),K.bg.visible=this.ang>0.1||this.sad>0.3;K.u.uLook.value.set(this.look.x*K.s,this.look.y);let lt=cc(2.62,1.02,T),Dt=cc(2.66,1.72,A);K.up.rotation.x=Math.PI/2-lt,K.lo.rotation.x=Math.PI/2+Dt,K.up.rotation.z=K.s*(-0.16*this.sad+0.3*this.ang),K.u.uIa.value.copy(this.iris[0]).lerp(d0[0],this.ang),K.u.uIb.value.copy(this.iris[1]).lerp(d0[1],this.ang),K.bg.position.set(0,1.42+0.16*a+0.1*this.happy-0.1*this.sad-0.3*this.ang,0.55+0.12*this.ang),K.bg.scale.setScalar(1+0.22*this.ang),K.bg.rotation.z=K.s*(-0.1+0.38*this.sad-0.14*this.happy-0.42*this.ang)}let L=0.62+0.22*Math.sin(n.uPh.value*0.8)+0.55*this.happy*Math.sin(t*9)*0.5+0.68*oi(f,-1,1.25),[D,z,H]=this.sp.tail||[-3.72,0.25,1],U=this.bend(D)+z,Y=(this.bend(D+0.2)-this.bend(D-0.2))/0.4;this.tail.position.set(D,U,0),this.tail.scale.set(H,H*(this.sp.tail?2.4:1),H),this.tail.rotation.z=Math.atan(Y)*1.5-(this.sp.tail?0.95+0.22*Math.sin(n.uPh.value*1.6):0.42);let W=0.1+0.26*Math.sin(n.uPh.value-2.1);for(let K=0;K<2;K++){let Z=K?-1:1;this.fin[K].rotation.set(Z*L,Z*(-0.18-0.55*m),0),this.fluke[K].rotation.x=-Z*W}let Q=t-this.spinT,wt=Q<1.25?Rs(0,1.25,Q):0;if(this.wob*=Math.exp(-e*4),this.root.rotation.set(wt*Math.PI*2+0.05*Math.sin(t*9)*this.wob,0,0.035*Math.sin(t*0.9)-0.07*this.sad+0.05*a+0.16*Math.sin(Math.min(1,Q/1.25)*Math.PI)*(Q<1.25)),this.root.position.x=(this.sp.dx||0)+0.05*this.ang*Math.sin(t*13),this.sp.mag)this.root.scale.setScalar(this.sp.mag);if(this.keyring)this.keyring.rotation.set(0.25*Math.sin(t*2.1),0.3,0.12*Math.sin(t*1.7));if(this.dorsal)this.dorsal.rotation.y=0.06*Math.sin(t*1.1);if(this.root.position.y=0.07*Math.sin(t*1.25)+(Q<1.25?0.5*Math.sin(Q/1.25*Math.PI):0)+0.1*this.happy*Math.abs(Math.sin(t*5)),this.root.position.x+=0.17*Math.min(1.35,h),this.root.position.y+=0.18*Math.min(1.35,d)-0.15*oi(_,-1,1.35),x||g){let K=ho.forObject(this.g);if(!K)return;if(x)K.fountain(this.blowhole(this.point),x*1.45*this.g.scale.x,n.uRim.value,this);if(g){this.root.updateWorldMatrix(!0,!1);let Z=this.root.matrixWorld,lt=Z.elements[10]<0?-1:1,Dt=1+0.05*n.uPuff.value;this.point.set(this.lip.x,this.lip.y*Dt-0.09,lt*this.lip.z*Dt).applyMatrix4(Z),this.dir.set(1,0.24,lt*0.78).transformDirection(Z),K.ringBubble(this.point,this.dir,g*this.g.scale.x,this)}}}}function p0(t,e,n,i){let s=new mf({canvas:t,antialias:!1,powerPreference:"high-performance"});s.setPixelRatio(i),s.toneMapping=Ga,s.toneMappingExposure=1.12,s.autoClear=!0;let r=new Ci,a=new zn(26,e/n,0.1,80),o=new Ci,l=new ae(new Ge(10,32,16),new We({side:Pn,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(vec3(.02,.08,.16),vec3(.12,.50,.62),smoothstep(-.6,.7,d.y));c+=vec3(1.,1.,.95)*3.2*smoothstep(.93,.985,dot(d,normalize(vec3(.35,.85,.45))));c+=vec3(.5,.9,1.)*1.2*smoothstep(.86,.96,dot(d,normalize(vec3(-.7,.35,.6))));gl_FragColor=vec4(c,1.);}"}));o.add(l);let c=()=>{r.environment=new ia(s).fromScene(o,0.03).texture};c(),t.addEventListener("webglcontextrestored",c);let h=new jl("#bff4ff","#0c4a80",1.05),f=new na("#fff3dc",2.5),u=new na("#5fe6ff",2),d=new na("#9fd4ff",0.55);f.position.set(3,6,5),u.position.set(-4,3,-5),d.position.set(2,-2,6),r.add(h,f,u,d);let _=new ht,x=new Ii,g={t:{value:null},one:{value:!0}},m=new Ci,S=new Be().setAttribute("position",new yn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),b=new ae(S,new We({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:g,vertexShader:"varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D t;uniform bool one;void main(){gl_FragColor=vec4(one?texelFetch(t,ivec2(gl_FragCoord.xy),0).rgb:textureLod(t,v,0.).rgb,1.);}"}));b.frustumCulled=!1,m.add(b);let M=()=>{s.getDrawingBufferSize(_);let E=Math.max(1,Math.round(_.x*w.fine)),p=Math.max(1,Math.round(_.y*w.fine));if(!w.rt)w.rt=new Sn(E,p,{samples:4,resolveDepthBuffer:!1,colorSpace:Ji,minFilter:Ss,magFilter:Mn,generateMipmaps:!0,internalFormat:"RGBA8"}),w.rt.isXRRenderTarget=!0;else if(w.rt.width!==E||w.rt.height!==p)w.rt.setSize(E,p),w.ready=!1;return g.t.value=w.rt.texture,g.one.value=w.fine===1,w.rt},w={r:s,scene:r,cam:a,hemi:h,key:f,rim:u,W:e,H:n,fine:1,mips:!1,size(E,p,v){if(w.W=E,w.H=p,v)s.setPixelRatio(v);s.setSize(E,p,!1),t.style.width=E+"px",t.style.height=p+"px",a.aspect=E/p,a.updateProjectionMatrix()},light(E){f.intensity=2.5*(1-0.72*E),h.intensity=1.05*(1-0.52*E),d.intensity=0.55*(1-0.4*E),u.intensity=2-0.3*E,r.environmentIntensity=1-0.55*E},place(E,{yaw:p=-0.86,cy:v=0.5,fit:y=0.99,maxH:T=0.9}={}){E.rotation.order="XYZ",E.rotation.set(0.13,p,0),E.scale.setScalar(1),E.position.set(0,0,0),E.updateMatrixWorld(!0);let A=new B,P=9,L=-9;for(let[H,U]of[[2.75,0],[2.4,0.9],[2.4,-0.9],[0,1.2],[-3.2,0.3],[-4.2,0.9],[-4.2,-0.9]]){A.set(H,0,U).applyMatrix4(E.matrixWorld);let Y=15/(15-A.z);P=Math.min(P,A.x*Y),L=Math.max(L,A.x*Y)}let D=Math.tan(a.fov*Math.PI/360),z=Math.max((L-P)/y/2/D/a.aspect,3.4/T/2/D);a.position.set(0,0.5,z),a.lookAt(0,0.5,0),a.position.y+=(0.5-v)*2*D*z,a.position.y-=0.5,a.lookAt(0,a.position.y,0),E.position.x=-(P+L)/2,w.D=z},draw(){let E=M();E.texture.generateMipmaps=w.mips||!w.ready,w.ready=!0,s.setRenderTarget(E),s.render(r,a),w.calls=s.info.render.calls,s.setRenderTarget(null),s.render(m,x)},async warm(E=r){s.setRenderTarget(M());let p=s.compileAsync(E,a,r);return s.setRenderTarget(null),await p,w.touch(E)},touch(E){let p=new Set,v=[];if(E.traverse((y)=>{if(y.material&&!p.has(y.material))p.add(y.material),v.push(y)}),!w.dot)w.dot=new Sn(4,4,{samples:4,resolveDepthBuffer:!1,colorSpace:Ji,internalFormat:"RGBA8"}),w.dot.isXRRenderTarget=!0,r.traverse((y)=>y.isLight&&y.layers.enable(9));return v.map((y)=>()=>{let T=[],A=a.clone(),P=y.frustumCulled;for(let D=y;D;D=D.parent)T.push([D,D.visible]),D.visible=!0;let L=y.count;if(L===0)y.count=1;if(y.frustumCulled=!1,y.layers.enable(9),A.layers.set(9),s.setRenderTarget(w.dot),s.render(r,A),s.setRenderTarget(null),y.layers.disable(9),y.frustumCulled=P,L===0)y.count=0;for(let[D,z]of T)D.visible=z})}};return w.size(e,n),w}var ns=24,hc=34,uo={light:[-0.5,-0.866],n:1.5,depth:1.3,bevel:[0.36,11,28],spread:0.035,blur:[4,11],melt:40,rim:1,dark:1,shadow:1,glow:0.2,swell:2.5,kinds:{regular:{top:0.112,knee:0.15,sat:1.38,frost:1,blur:1,milk:0.05},clear:{top:0.25,knee:0.27,sat:1.18,frost:0.35,blur:0.5,milk:0.02},tint:{top:0.55,knee:9,sat:1.25,frost:0.9,blur:1,milk:0},dark:{top:0.045,knee:0.09,sat:1.25,frost:1,blur:1.1,milk:0}}},BS=`
uniform vec2 uView;uniform float uPt;uniform sampler2D uS;
attribute vec4 aBox;attribute vec4 aIn;attribute vec4 aClip;attribute vec3 aRange;
varying vec2 vP;varying float vS;flat varying vec3 vG;flat varying vec4 vC;flat varying vec4 vL;
void main(){
  vec2 p=mix(aBox.xy,aBox.zw,position.xy);vP=p;vG=aRange;vC=aClip;
  // the average light behind the whole element: five wide looks at a small mip
  vec2 c=(aIn.xy+aIn.zw)*.5,h=(aIn.zw-aIn.xy)*.5;vS=dot((p-c)/h,vec2(-.35,-.65));float l=log2(max(2.,min(h.x,h.y)*uPt));vec3 s=vec3(0.);
  for(int i=0;i<5;i++){vec2 o=i==0?vec2(0.):vec2(i<3?-.6:.6,(i&1)==0?-.5:.5);vec2 q=clamp(c+o*h,vec2(0.),uView);s+=textureLod(uS,vec2(q.x,uView.y-q.y)/uView,l).rgb;}
  s*=.2;vL=vec4(s,dot(pow(s,vec3(2.2)),vec3(.2126,.7152,.0722)));
  gl_Position=vec4(p.x/uView.x*2.-1.,1.-p.y/uView.y*2.,0.,1.);
}`,kS=`
#define N ${ns}
uniform sampler2D uS;uniform vec2 uB,uView,uLight;uniform float uP,uIor,uSpread,uRim,uDark,uShade,uSwell,uCheap,uT;
uniform vec4 uTouch;                    // x, y, strength, radius
uniform vec4 uR[N];                     // centre, half size
uniform vec4 uC[N];                     // corner radii: tl, tr, br, bl
uniform vec4 uQ[N];                     // tint, its strength
uniform vec4 uM[N];                     // bevel, depth, mip of the soft middle, opacity
uniform vec4 uK[N];                     // top, knee, saturation, frost
uniform vec4 uO[N];                     // milk, distance offset of an element that is still appearing
varying vec2 vP;varying float vS;flat varying vec3 vG;flat varying vec4 vC;flat varying vec4 vL; // vS: from the lit corner (1) to the far one (-1)
const vec3 LUM=vec3(.2126,.7152,.0722);

// rounded rectangle: distance and its gradient
vec3 box(int i,vec2 p){
  vec4 R=uR[i],c=uC[i];vec2 q=p-R.xy,s=vec2(q.x<0.?-1.:1.,q.y<0.?-1.:1.);
  float r=q.x<0.?(q.y<0.?c.x:c.w):(q.y<0.?c.y:c.z);
  vec2 a=abs(q)-R.zw+r,m=max(a,0.);float l=length(m);
  return vec3(l+min(max(a.x,a.y),0.)-r+uO[i].y,(l>1e-4?m/l:a.x>a.y?vec2(1.,0.):vec2(0.,1.))*s);
}
float smin2(float a,float b){float h=clamp(.5+.5*(a-b)/vG.z,0.,1.);return mix(a,b,h)-vG.z*h*(1.-h);}
float field(vec2 p){int a=int(vG.x),b=int(vG.y);float d=box(a,p).x;for(int i=a+1;i<b;i++)d=smin2(d,box(i,p).x);return d;}

vec2 uv(vec2 p){return vec2(p.x,uView.y-p.y)/uView;}
vec3 look(vec2 p,float l){return textureLod(uS,uv(p),l).rgb;}
// cubic B-spline in four taps: no squares from the small mips
vec3 cubic(vec2 p,float l){
  vec2 z=max(floor(uB*exp2(-l)),1.),x=uv(p)*z-.5,f=fract(x);x-=f;
  vec2 f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,s0=w0+w1,s1=w2+w3;
  vec2 a=(x-.5+w1/s0)/z,b=(x+1.5+w3/s1)/z;
  return (textureLod(uS,a,l).rgb*s0.x+textureLod(uS,vec2(b.x,a.y),l).rgb*s1.x)*s0.y+(textureLod(uS,vec2(a.x,b.y),l).rgb*s0.x+textureLod(uS,b,l).rgb*s1.x)*s1.y;
}
vec3 soft(vec2 p,float l){float a=floor(l),f=l-a;if(uCheap>.5||f<.02)return cubic(p,floor(l+.5));return mix(cubic(p,a),cubic(p,a+1.),f);}
float bright(vec3 c){return dot(pow(max(c,0.),vec3(2.2)),LUM);}

void main(){
  vec2 p=vP;vec2 cl=clamp((p-vC.xy)*uP+.5,0.,1.)*clamp((vC.zw-p)*uP+.5,0.,1.);float clip=cl.x*cl.y;if(clip<=0.)discard;
  int a=int(vG.x),b=int(vG.y);vec3 f=box(a,p);vec4 q=uQ[a],m=uM[a],k=uK[a];float milk=uO[a].x;q.rgb*=q.a;
  for(int i=a+1;i<b;i++){ // melted neighbours: the normal comes from the joined field, all properties flow through the seam
    vec3 e=box(i,p);float h=clamp(.5+.5*(f.x-e.x)/vG.z,0.,1.);vec4 z=uQ[i];z.rgb*=z.a;
    f=vec3(mix(f.x,e.x,h)-vG.z*h*(1.-h),mix(f.yz,e.yz,h));q=mix(q,z,h);m=mix(m,uM[i],h);k=mix(k,uK[i],h);milk=mix(milk,uO[i].x,h);}
  q.rgb/=max(q.a,1e-3);
  float near=0.;if(uTouch.z>0.){vec2 w=p-uTouch.xy;near=uTouch.z*exp(-dot(w,w)/(uTouch.w*uTouch.w));f.x-=uSwell*near;}
  float g=length(f.yz),d=f.x/max(g,.4),cov=clamp(.5-d*uP,0.,1.),in_=max(-f.x,0.);
  vec3 c=vec3(0.);
  if(cov>0.){
    // the bent edge: a quarter-round bevel, one refraction from air to glass, then a fall of depth px to the water
    float t=clamp(in_/m.x,0.,1.),u=1.-t,y=sqrt(max(1.-u*u,0.)),sl=.62*u/max(y,.03),si=sl/sqrt(1.+sl*sl),st=si/uIor,tt=st/sqrt(1.-st*st);
    vec2 v=-f.yz*(sl-tt)/(1.+sl*tt)*(m.y+.62*y*m.x)*(1.+.35*near);
    float ls=.35+2.2*exp(-in_*.9),fr=smoothstep(.20,.95,t)*k.w;vec3 s=vec3(0.);
    if(fr>.995);else if(uCheap>.5)s=look(p+v,ls);else s=vec3(look(p+v*(1.+uSpread*2.),ls).r,look(p+v,ls).g,look(p+v*(1.-uSpread*2.),ls).b);
    c=fr>.01?mix(s,soft(p+v,m.z),fr):s;
    float mid=smoothstep(.0,.40,t),text=smoothstep(1.,8.,in_);
    // the middle gets as dark as white text needs, the edge stays brighter: that is what makes it look thick
    float kd=pow(min(1.,k.x/max(vL.w,1e-3)),.4545);c=mix(vec3(dot(c,LUM)),c,mix(1.,k.z,kd));c*=mix(mix(1.,kd,.30),kd,mid);vec3 hue=mix(vL.rgb/pow(max(vL.w,1e-3),.4545),vec3(.05,1.,1.72),.55);c=mix(c,hue*pow(k.x*.8,.4545),min(1.,(1.-kd)*1.25)*mid*.85);
    c+=milk*mix(vec3(.55,.85,1.),vec3(1.),.3)*(1.-smoothstep(.02,.16,vL.w));
    // coloured glass keeps the light and shade of the water but not its hue, or yellow over blue turns to mud; the thick edge is deeper in colour
    if(q.a>.003){float lb=dot(c,LUM);vec3 z=q.rgb*mix(q.rgb,vec3(1.),mix(.45,1.,mid))*(.86+.44*lb)+.12*smoothstep(.45,1.,lb);c=mix(mix(vec3(lb),c,.35+.65*(1.-q.a)),z,pow(q.a,.28)*mix(.84,1.,mid));}
    vec3 lc=mix(vec3(1.),clamp(vL.rgb*1.6+.15,0.,1.),.30);c*=1.+uRim*.10*vS;c+=(1.-c)*lc*uRim*.055*smoothstep(.15,1.,vS);
    // a hard promise for the text: no pixel of the middle is brighter than the knee
    float L=bright(c),lo=k.y*.55;if(L>lo){float M=lo+(k.y-lo)*(1.-exp(-(L-lo)/(k.y-lo)));float w=pow(M/L,.4545);c=mix(c,w*mix(hue*pow(L,.4545),c,w*w),text);}
    // light: a thin line where the edge faces the lamp, its echo on the far side, a soft glow inside the bevel
    float nl=dot(f.yz,uLight),up=max(nl,0.),dn=max(-nl,0.);
    float band=exp(-pow((in_-3.4)/2.4,2.));c*=1.-uDark*.24*band*(1.-.8*up)*(1.-q.rgb*q.a);
    float line=exp(-pow((in_-.95)/.72,2.)),hi=.14+1.15*pow(up,2.6)+.62*pow(dn,3.);
    float wide=exp(-in_/(m.x*.30))*(.20*up*up+.26*dn*dn);
    c+=(1.-c)*lc*min(1.,uRim*(line*hi+wide));
    c+=(1.-c)*vec3(.9,1.,1.)*near;
    c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;
  }
  float sh=0.;
  if(cov<1.){float o=max(d,0.),ds=field(p-vec2(0.,7.));vec2 e=min(p-vC.xy,vC.zw-p);sh=(uDark*.30*exp(-o*o/2.6)+uShade*.30*pow(1.-smoothstep(-12.,24.,ds),2.))*smoothstep(0.,16.,min(e.x,e.y));}
  float al=cov+sh*(1.-cov);gl_FragColor=vec4(c*cov+vec3(0.,.035,.08)*sh*(1.-cov),al)*m.w*clip;
}`,zS=(t,e,n)=>Math.max(e,Math.min(n,t)),GS=(t,e)=>{let n=parseFloat(t)||0;return t.endsWith("%")?n/100*e:n};class Mf{constructor(t){this.S=t,this.on=!1,this.look=uo,this.items=[],this.nodes=new Map,this.dirty=!0,this.hot=0,this.f=0,this.count=0,this.finger={x:0,y:0,down:!1,k:0,r:60},this.last=0,this.slow=0,this.cheap=0,this.trial=0,this.costs=[],this.rest=0,this.pause=4000,this.even=performance.now(),this.was=0,this.held=1e9;let e=this.gl=t.r.getContext(),n=(f)=>new Float32Array(4*f);this.works=!!e.texStorage2D,this.lost=!1,this.tired=!1;let i=(f)=>window.matchMedia?matchMedia(f):{matches:!1},s=i("(prefers-reduced-transparency: reduce)");this.still=i("(prefers-reduced-motion: reduce)");let r=i("(prefers-contrast: more)");this.more=r.matches,r.addEventListener?.("change",()=>{this.more=r.matches,this.hot=0.8}),this.plain=s.matches,s.addEventListener?.("change",()=>{this.plain=s.matches,this.set()});let a=t.r.domElement;a.addEventListener("webglcontextlost",()=>{this.lost=!0,this.set()}),a.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.checked=!1,this.set()});let o=this.geo=new tc,l=(f,u)=>{let d=new xs(new Float32Array(ns*u),u).setUsage(ws);return o.setAttribute(f,d),d};o.setAttribute("position",new yn(new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),3)),o.setIndex([0,2,1,1,2,3]),this.a={box:l("aBox",4),in:l("aIn",4),clip:l("aClip",4),range:l("aRange",3)};let c=(f)=>({value:f});this.u={uS:c(null),uB:c(new ht(1,1)),uView:c(new ht(1,1)),uP:c(1),uPt:c(1),uLight:c(new ht),uIor:c(1.5),uSpread:c(0),uRim:c(1),uDark:c(1),uShade:c(1),uSwell:c(0),uCheap:c(0),uTouch:c(new Ue),uR:c(n(ns)),uC:c(n(ns)),uQ:c(n(ns)),uM:c(n(ns)),uK:c(n(ns)),uO:c(n(ns))},this.mat=new We({uniforms:this.u,vertexShader:BS,fragmentShader:kS,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:wl,blendSrc:Tl,blendDst:Al,blendEquation:ys,side:rn});let h=new ae(o,this.mat);h.frustumCulled=!1,this.scene=new Ci,this.scene.add(h),this.cam=new Ii,new MutationObserver(()=>{this.dirty=!0,this.hot=0.8}).observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-glass","data-melt","data-glass-clip","class","hidden","data-v"]}),this.set()}set(){this.on=this.works&&!this.lost&&!this.plain&&!this.tired,document.documentElement.classList.toggle("gl-glass",this.on&&!!this.live)}fail(t){console.warn("glass off:",t),this.works=!1,this.set()}size(){}fit(){let t=this.S.r.getDrawingBufferSize(this.buf||=new ht),e=this.S.rt;this.u.uS.value=e.texture,this.u.uB.value.set(e.width,e.height),this.u.uP.value=t.x/this.S.W,this.u.uPt.value=e.width/this.S.W}touch(t,e,n){let i=this.finger;if(n===!1){i.down=!1;return}if(n&&!i.down)i.down=this.items.some((r)=>r.b&&t>r.b.left-10&&t<r.b.right+10&&e>r.b.top-10&&e<r.b.bottom+10),i.r=55;if(i.down)i.x=t,i.y=e}scan(){this.dirty=!1;let t=new Map(this.items.map((i)=>[i.el,i])),e=new Map,n=(i)=>{if(!i||i===document.documentElement)return null;let s=e.get(i);if(!s)e.set(i,s=this.nodes.get(i)||{el:i,cs:getComputedStyle(i),f:-1,o:1,bf:-1,b:null});return s.up=n(i.parentElement),s};this.items=[...document.querySelectorAll("[data-glass]")].map((i)=>{let s=t.get(i)||{el:i,r:null};s.kind=uo.kinds[i.dataset.glass]?i.dataset.glass:"regular",s.melt=i.dataset.melt||"",s.node=n(i),s.clips=[];for(let r=i.parentElement;r;r=r.parentElement)if(r.hasAttribute("data-glass-clip"))s.clips.push(n(r));return s}),this.nodes=e}opacity(t){if(!t)return 1;if(t.f!==this.f)t.f=this.f,t.o=+t.cs.opacity*this.opacity(t.up);return t.o}frame4(t){if(t.bf!==this.f)t.bf=this.f,t.b=t.el.getBoundingClientRect();return t.b}style(t,e){let n=t.node.cs,i=t.el.offsetWidth||e.width,s=t.el.offsetHeight||e.height,r=Math.min(e.width/i,e.height/s),a=[n.borderTopLeftRadius,n.borderTopRightRadius,n.borderBottomRightRadius,n.borderBottomLeftRadius].map((o)=>GS(o.split(" ")[0],Math.min(i,s))*r);if(t.r=a,t.rw=e.width,t.rh=e.height,t.tint=null,t.k=parseFloat(n.getPropertyValue("--melt"))||uo.melt,t.kind==="tint"){let o=n.getPropertyValue("--tint").trim().split(/[\s,]+/).map(Number),l=parseFloat(n.getPropertyValue("--tint-a"));t.tint=[...o.length>2&&o.every(isFinite)?o.slice(0,3):[255,210,63],isFinite(l)?l:0.75]}}read(t){if(this.dirty)this.scan();this.hot=Math.max(0,this.hot-t),this.f++;let{W:e,H:n}=this.S,i=[];for(let s=0;s<this.items.length&&i.length<ns;s++){let r=this.items[s],a=r.el.getBoundingClientRect();if(r.b=null,a.width<2||a.height<2)continue;let o=0,l=0,c=e,h=n;for(let u of r.clips){let d=this.frame4(u);o=Math.max(o,d.left),l=Math.max(l,d.top),c=Math.min(c,d.right),h=Math.min(h,d.bottom)}if(a.left-hc>c||a.right+hc<o||a.top-hc>h||a.bottom+hc<l||c<=o||h<=l||r.node.cs.visibility==="hidden")continue;let f=this.opacity(r.node);if(f<0.01)continue;if(!r.r||this.hot||(this.f+s)%6===0)this.style(r,a);r.b=a,r.o=f,r.clip=r.clips.length?[o,l,c,h]:[-99,-99,e+99,n+99],i.push(r)}return i}groups(t){let e=[],n={};for(let i of t){if(!i.melt){e.push([i]);continue}let s=n[i.melt]||=[],r=s.filter((o)=>o.some((l)=>Math.hypot(Math.max(0,i.b.left-l.b.right,l.b.left-i.b.right),Math.max(0,i.b.top-l.b.bottom,l.b.top-i.b.bottom))<i.k));if(!r.length){let o=[i];s.push(o),e.push(o);continue}let a=r[0];a.push(i);for(let o of r.slice(1))a.push(...o),s.splice(s.indexOf(o),1),e.splice(e.indexOf(o),1)}return e}fill(t){let e=this.u,n=this.u.uPt.value,i=e.uR.value,s=e.uC.value,r=e.uQ.value,a=e.uM.value,o=e.uK.value,l=e.uO.value,c=this.a,h=uo,f=0,u=0;for(let d of this.groups(t)){let _=1e5,x=1e5,g=-1e5,m=-1e5,S=f,b=d[0].clip;for(let M of d){let w=M.b,{width:E,height:p}=w,v=Math.min(E,p),y=f*4,T=h.kinds[this.more&&M.kind!=="tint"?"dark":M.kind],A=M.rw?Math.min(E/M.rw,p/M.rh):1;_=Math.min(_,w.left),x=Math.min(x,w.top),g=Math.max(g,w.right),m=Math.max(m,w.bottom),i[y]=w.left+E/2,i[y+1]=w.top+p/2,i[y+2]=E/2,i[y+3]=p/2;let P=M.r.map((W)=>W*A),L=Math.min(1,E/Math.max(P[0]+P[1],P[2]+P[3],0.01),p/Math.max(P[0]+P[3],P[1]+P[2],0.01)),D=0;for(let W=0;W<4;W++)D=Math.max(D,s[y+W]=P[W]*L);let z=Math.min(zS(v*h.bevel[0],h.bevel[1],h.bevel[2]),Math.max(D,9),v/2),H=Xa.smoothstep(v,64,260),U=(h.blur[0]+(h.blur[1]-h.blur[0])*H)*T.blur;a[y]=z,a[y+1]=z*h.depth*(0.35+0.65*M.o),a[y+2]=Math.max(0,Math.log2(U*n/0.65)),a[y+3]=M.o;let Y=M.tint;r[y]=Y?Y[0]/255:0,r[y+1]=Y?Y[1]/255:0,r[y+2]=Y?Y[2]/255:0,r[y+3]=Y?Y[3]:0,o[y]=T.top,o[y+1]=T.knee,o[y+2]=T.sat,o[y+3]=T.frost,l[y]=T.milk,l[y+1]=d.length>1?(1-M.o)*M.k:0,f++}c.in.setXYZW(u,_,x,g,m),c.clip.setXYZW(u,...b),c.range.setXYZ(u,S,f,d[0].k),c.box.setXYZW(u++,Math.max(_-25,b[0]),Math.max(x-18,b[1]),Math.min(g+25,b[2]),Math.min(m+32,b[3]))}for(let d in c)c[d].needsUpdate=!0;this.geo.instanceCount=u,this.count=f}frame(t,e){if(this.trial)return this.probe(t,e);if(this.look_(e),this.S.draw(),this.on)this.paint(t,e);this.watch()}look_(t){if(this.seen=[],this.on)try{this.seen=this.read(t)}catch(e){this.fail(e)}this.S.mips=this.seen.length>0,this.count=this.seen.length}paint(t,e){try{let n=this.finger,i=uo,s=this.u,r=this.S.r;n.k+=((n.down?1:0)-n.k)*(1-Math.exp(-e*(n.down?16:6))),n.r+=(165-n.r)*(1-Math.exp(-e*7));let a=this.seen;if(!a.length)return;this.fit(),s.uView.value.set(this.S.W,this.S.H),this.fill(a),s.uLight.value.set(...i.light),s.uIor.value=i.n,s.uSpread.value=i.spread,s.uRim.value=i.rim,s.uDark.value=i.dark,s.uShade.value=i.shadow,s.uSwell.value=this.still.matches?0:i.swell,s.uCheap.value=this.cheap,s.uTouch.value.set(n.x,n.y,n.k>0.01?n.k*i.glow:0,n.r),s.uSwell.value/=Math.max(i.glow,0.01);let o=r.autoClear;if(r.autoClear=!1,r.render(this.scene,this.cam),r.autoClear=o,!this.checked)this.check();if(this.on&&!this.live)this.live=!0,this.set()}catch(n){this.fail(n)}}check(){this.checked=!0;let t=this.gl,e=this.S.r,n=e.properties.get(this.mat).currentProgram;if(n?.diagnostics&&!n.diagnostics.runnable)return this.fail("shader");let i=t.createFramebuffer(),s=new Uint8Array(4),r=(o)=>{if(t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.properties.get(this.S.rt.texture).__webglTexture,o),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)return 1;let l=2**o;return t.readPixels(this.S.rt.width/2/l|0,this.S.rt.height*0.7/l|0,1,1,t.RGBA,t.UNSIGNED_BYTE,s),s[0]+s[1]+s[2]};e.state.bindFramebuffer(t.FRAMEBUFFER,i);let a=r(0)>0&&r(4)>0;if(e.state.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(i),!a)this.fail("empty texture")}watch(){let t=performance.now(),e=t-this.last,n=this.S;if(this.last=t,e>250)return;if(this.avg=(this.avg||e)+(e-(this.avg||e))*0.05,this.slow=e>20.5?this.slow+1:Math.max(0,this.slow-0.5),this.slow>40&&(t>this.rest||this.avg>this.held*1.25)){this.slow=0,this.trial=5,this.costs.length=0;return}if(this.slow)this.even=t;if(n.fine<(this.top||=1)&&t-this.even>20000)this.even=t,this.was=n.fine,n.fine=Math.min(this.top,n.fine/0.87)}wait(){this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,this.one||=new Uint8Array(4))}probe(t,e){this.wait();let n=performance.now();if(this.look_(e),this.S.draw(),this.on)this.paint(t,e);if(this.wait(),this.costs.push(performance.now()-n),this.last=performance.now(),--this.trial)return;let i=this.S,s=this.cost=this.costs.sort((r,a)=>r-a)[2];if(s<=14){this.held=this.avg,this.rest=performance.now()+(this.pause=Math.min(60000,this.pause*4));return}if(this.held=1e9,this.rest=performance.now()+500,this.pause=4000,i.fine>0.6){if(this.was)this.top=this.was,this.was=0;i.fine=Math.max(0.6,Math.round(i.fine*Math.min(0.93,Math.max(0.86,Math.sqrt(13/s)))*100)/100);return}if(s<=22||!this.on)return;if(!this.cheap)this.cheap=1;else this.tired=!0,console.warn("glass off: a frame takes",Math.round(s),"ms"),this.set()}}var HS=["mute","snail","music","vib"];function m0(t){let e=document.querySelector("#tools"),n=e.querySelector("#drop"),i=[...e.querySelectorAll(".tool")],s=!1,r=0,a=()=>i.filter((c)=>!c.hidden).forEach((c,h,f)=>{let u=c.firstElementChild.offsetWidth;c.style.setProperty("--n",h+1),c.style.setProperty("--last",f.length),c.style.setProperty("--w",(u?u+60:44)+"px")}),o=()=>{if(clearTimeout(r),s&&t())r=setTimeout(()=>l(!1),5000)},l=(c)=>{if(c)a();s=c,e.classList.toggle("open",c),e.classList.toggle("shut",!c),n.setAttribute("aria-expanded",c),o()};return n.onclick=()=>l(!s),e.addEventListener("click",(c)=>{let h=c.target.closest(".tool");if(h)HS.includes(h.id)?(a(),o()):l(!1)}),addEventListener("pointerdown",(c)=>{if(s&&!e.contains(c.target))l(!1)},{capture:!0,passive:!0}),addEventListener("keydown",(c)=>{if(s&&c.key==="Escape")l(!1),n.focus()}),{close:()=>s&&l(!1),fit:a,get on(){return s}}}var Sf=(t,e={})=>new Yn({color:t,roughness:0.4,clearcoat:0.5,clearcoatRoughness:0.25,envMapIntensity:0.6,...e}),an=new cn,fo=new Ie;function po(t,e){let n=[],i=[],s=[];for(let[a,o,l=[1,1,1],c=0]of t){an.position.set(...o),an.scale.set(...l),an.rotation.set(0,0,c),an.updateMatrix();let h=a.clone().applyMatrix4(an.matrix),f=n.length/3;n.push(...h.attributes.position.array),i.push(...h.attributes.normal.array);for(let u of h.index.array)s.push(u+f)}let r=new Be;return r.setAttribute("position",new Se(n,3)),r.setAttribute("normal",new Se(i,3)),r.setIndex(s),new ae(r,e)}function oa(t,e,n,i){let s=new Qr(t,e,n);return s.instanceMatrix.setUsage(ws),s.boundingSphere=new Pi(new B,i),s}function bf(t,e,n,i,s=1){let r=new Yn({color:"#06121f",roughness:0.1,clearcoat:1}),a=new As({color:"#fff"}),o=new ts({color:"#ff8fa0",roughness:0.7}),l=new Ge(0.11*s,20,14),c=new Ge(0.036*s,10,8),h=new Ge(0.07*s,12,8),f=(u)=>[1,-1].map(u);t.add(po([...f((u)=>[l,[u*e,n,i],[1,1.15,0.6]]),[new ri(0.055*s,0.016*s,8,16,Math.PI),[0,n-0.07*s,i+0.03*s],[1,1,1],Math.PI]],r),po(f((u)=>[c,[u*e+0.035*s,n+0.05*s,i+0.062*s]]),a),po(f((u)=>[h,[u*(e+0.13*s),n-0.13*s,i-0.035*s],[1,0.6,0.4]]),o))}function VS(){let t=new ze,e=["#ffb037","#ff7d5c","#ffd84d","#ff9ac0","#ffb037"].map((l)=>new Bt(l)),n=e.map((l,c)=>[Math.cos(c*2.4)*0.55,Math.sin(c*2.4)*0.42,(c-2)*0.2]),i=(l,c,h)=>po([1,-1].map((f)=>[l,c(f)]),h),s=oa(new Ge(0.2,20,14).scale(1.35,0.92,0.55),Sf("#fff"),5,1.6),r=oa(new Ka(0.15,0.24,14),s.material,5,1.6),a=oa(i(new Ge(0.05,12,10),(l)=>[0.15,0.04,0.085*l]).geometry,new Yn({color:"#06121f",roughness:0.1,clearcoat:1}),5,1.6),o=oa(i(new Ge(0.017,8,6),(l)=>[0.17,0.06,0.125*l]).geometry,new As({color:"#fff"}),5,1.6);return e.forEach((l,c)=>{s.setColorAt(c,l),r.setColorAt(c,l)}),t.add(s,r,a,o),t.userData.up=(l,c)=>{n.forEach((h,f)=>{an.position.set(h[0]+0.08*Math.sin(l*1.7+f),h[1]+0.07*Math.sin(l*2.1+f*2)+c*0.3*Math.abs(Math.sin(l*9+f)),h[2]),an.scale.set(1,1,1),an.rotation.set(0,0.25*Math.sin(l*6+f*1.3)*0.5,0),an.updateMatrix(),fo.copy(an.matrix);for(let u of[s,a,o])u.setMatrixAt(f,fo);an.position.set(-0.33,0,0),an.scale.set(1,1,0.3),an.rotation.set(0,0.6*Math.sin(l*11+f),-Math.PI/2),an.updateMatrix(),r.setMatrixAt(f,fo.multiply(an.matrix))});for(let h of t.children)h.instanceMatrix.needsUpdate=!0},t.userData.up(0,0),t}function WS(){let t=new ze,e=new ze;t.add(e);let n=new ae(new Ge(0.42,36,20,0,6.284,0,1.75),new Yn({color:"#ff9fe0",emissive:"#c03cff",emissiveIntensity:0.35,transparent:!0,opacity:0.78,roughness:0.15,clearcoat:1,side:rn}));e.add(n);let i=new ae(new Ge(0.22,20,14),new As({color:"#ffd9f6",transparent:!0,opacity:0.55}));i.position.y=0.08,e.add(i),bf(e,0.15,0.05,0.39,0.8);let s=49,r=oa(new Ge(1,10,8),new As({color:"#ffb4ec",transparent:!0,opacity:0.6}),s,1.6),a=Array.from({length:s},()=>({x:0,y:0,z:0,r:0}));e.add(r);let o=0;return t.userData.up=(l,c,h,f=0)=>{o+=h*(2.4+c*5+f*8);let u=Math.sin(o);n.scale.set(1+0.08*u,1-0.1*u,1+0.08*u),e.position.y=0.1*Math.sin(l*1.2-1);let d=0;for(let _=0;_<7;_++){let x=_/7*6.283;for(let g=0;g<7;g++){let m=a[d++];m.x=Math.cos(x)*(0.28-0.012*g+0.03*Math.sin(l*2.6-g*0.7+x))*(1-0.1*f*g),m.y=-0.08-g*0.105*(1+0.7*f),m.z=Math.sin(x)*0.28*(1-0.1*f*g)+0.04*Math.sin(l*2.2-g*0.6+x*2),m.r=0.052-g*0.005}}a.sort((_,x)=>_.z-x.z);for(let _=0;_<s;_++){let x=a[_];fo.makeScale(x.r,x.r,x.r).setPosition(x.x,x.y,x.z),r.setMatrixAt(_,fo)}r.instanceMatrix.needsUpdate=!0},t.userData.up(0,0,0),t}function qS(){let t=new li({calf:!0}),e=new ze;return t.g.scale.setScalar(0.3),t.g.rotation.y=-0.7,e.add(t.g),e.userData={up:(n,i,s,r=0)=>{if(t.rush=r,i>0.5&&t.mood!=="joy")t.setMood("joy");if(i<0.2&&t.mood==="joy")t.setMood("calm");t.update(n,s)},whale:t},e}function XS(){let t=new ze,e=new ze;t.add(e);let n=Sf("#ff8a5c",{emissive:"#7a1f3a",emissiveIntensity:0.25}),i=new ae(new Ge(0.38,32,24),n);i.scale.set(1,1.05,0.95),e.add(i);let s=[1,-1].map((l)=>{let c=new ze,h=new ae(new Ge(0.2,20,14),n);return h.scale.set(1.25,0.55,0.22),h.position.x=l*0.2,c.position.set(l*0.28,0.22,0),c.add(h),e.add(c),[c,l]});bf(e,0.15,0.02,0.36,0.95);let r=po([0,1,2,3].map((l)=>[new Ge(0.12-l*0.02,14,10),[0.1+l*0.075,-l*0.055,0]]),n).geometry,a=oa(r,n,8,1.4);e.add(a);let o=0;return t.userData.up=(l,c,h,f=0)=>{o+=h*(3+c*8);for(let[u,d]of s)u.rotation.z=d*(0.25+0.5*Math.sin(o)*(1-f)+1*f);e.position.y=0.08*Math.sin(l*1.5),an.scale.set(1,1,1),an.position.set(0,-0.24,0);for(let u=0;u<8;u++)an.rotation.set(0,u/8*6.283+0.2,(-0.25+0.18*Math.sin(l*2.2+u))*(1-f)+(0.95+0.1*Math.sin(l*13+u))*f),an.updateMatrix(),a.setMatrixAt(u,an.matrix);a.instanceMatrix.needsUpdate=!0},t.userData.up(0,0,0),t}function $S(){let t=new ze,e=new ze;t.add(e);let n=new to;for(let s=0;s<=10;s++){let r=s/10*6.283+Math.PI/2,a=s%2?0.24:0.5;s?n.lineTo(Math.cos(r)*a,Math.sin(r)*a):n.moveTo(Math.cos(r)*a,Math.sin(r)*a)}let i=new ae(new eo(n,{depth:0.06,bevelEnabled:!0,bevelSize:0.09,bevelThickness:0.09,bevelSegments:8,curveSegments:4}),Sf("#ffd23f",{emissive:"#ffb300",emissiveIntensity:0.55}));return i.position.z=-0.03,e.add(i),bf(e,0.12,0.02,0.15,0.8),t.userData.up=(s,r)=>{e.rotation.z=0.18*Math.sin(s*1.3)+r*Math.sin(s*10)*0.4,e.scale.setScalar(1+0.04*Math.sin(s*3))},t}var uc=[{n:"Рыбки",mk:VS,at:[-0.6,0.62,-1],s:1},{n:"Медуза",mk:WS,at:[0.62,0.66,-0.6],s:1.05},{n:"Китёнок",mk:qS,at:[-0.56,-0.64,1.2],s:1},{n:"Осьминожек",mk:XS,at:[0.66,-0.6,0.6],s:1.05},{n:"Звезда",mk:$S,at:[-0.02,0.5,1.4],s:0.72}];var mo=[["3R","4R2","5R3","3D","1+31"],["1+1+3","4D","6R","2+3","1+32"],["4R1","5R2","7R","7D1","5R1"],["8R","7D2","9R","8D","10R"],["6i","7i","8i","9i","10i"]],He=mo.flat(),la={"1+1+3":"Раз, два, тра-та-та","5R1":"Горошек","5R3":"Метроном","4R2":"Четыре шага","5R2":"Пять ступенек","4D":"Разбег","6i":"Шестерёнка","8i":"Молния","7D1":"Мячик","7i":"Трещотка","9i":"Мотор","4R1":"Дробь","2+3":"Та-та, раз-два-три","1+32":"Пауза и трель","6R":"Часы","3D":"Спотык","8R":"Поезд","10i":"Швейная машинка","1+31":"Шаг и бегом","9R":"Длинный поезд","7D2":"Два прыжка","10R":"Товарняк","7R":"Дождик","3R":"Три капли","8D":"Тяжёлый мячик"},_i=(t)=>t.reduce((e,n)=>e+n,0),Cs=(t)=>t.reduce((e,n)=>(e.push(e.at(-1)+n),e),[0]),dc=(t)=>mo.findIndex((e)=>e.includes(t)),YS=[0.46,0.36,0.28,0.25,0.2];function Zn(t,e,n=1){let i=YS[dc(e)]??0.28;return t.map((s)=>s*Math.max(1,Math.min(i/Math.min(...t),1.15/Math.max(...t)))*n)}var ZS=(t,e)=>{let n=_i(t),i=_i(e);return 0.5*t.reduce((s,r,a)=>s+Math.abs(r/n-e[a]/i),0)},fc=0.215,JS=0.125,KS=(t)=>{let e=[...t].sort((i,s)=>i-s),n=e.length>>1;return e.length%2?e[n]:(e[n-1]+e[n])/2};function Ps(t,e,n=0){let i=t.length-e.length;if(i===1&&n>1){let u=Cs(t),d=null;for(let _=1;_<u.length;_++){let x=u.filter((m,S)=>S!==_),g=Ps(x.slice(1).map((m,S)=>m-x[S]),e,n);if(!d||g.e<d.e)d=g}if(d.ok)return{...d,great:!1}}if(i)return{ok:!1,diff:i,pct:0,e:9,why:"count"};let s=t.map((u,d)=>Math.log(Math.max(0.03,u)/e[d])),r=s.length>2?KS(s):_i(s)/s.length,a=s.map((u)=>u-r),o=Math.sqrt(_i(a.map((u)=>u*u))/a.length),l=a.reduce((u,d,_)=>Math.abs(d)>Math.abs(a[u])?_:u,0),c=Math.exp(r),h=Math.round(100*Math.max(0,Math.min(1,1.06-1.9*o-0.45*Math.max(0,Math.abs(r)-0.3)))),f=Math.abs(r)>0.52+0.1*n;return{ok:(o<=fc||o<=fc+0.05*n&&QS(t,e))&&!f,great:o<=JS&&Math.abs(r)<0.34,diff:0,pct:h,e:o,tempo:c,bad:l,long:a[l]>0,...jS(t,e,c,l),why:f?r>0?"slow":"fast":"shape"}}function jS(t,e,n,i){let s=t.map((l,c)=>l/n-e[c]),r=(l)=>s[l]!==void 0&&s[l]*s[i]<0&&Math.abs(s[l])>0.5*Math.abs(s[i])?Math.abs(s[l]):0,a=i>0?r(i-1):0,o=r(i+1);return a&&a>=o?{tap:i,early:s[i-1]<0}:{tap:i+1,early:s[i]<0}}function QS(t,e){let n=Math.min(...e),i=Math.max(...e);if(i/n<1.35)return!0;let s=Math.sqrt(n*i),r=(l,c)=>{let h=l.filter((f,u)=>c(e[u])).map((f)=>Math.log(Math.max(0.03,f)));return _i(h)/h.length},a=(l)=>l>s,o=(l)=>l<=s;return r(t,a)-r(t,o)>=0.5*(r(e,a)-r(e,o))}function g0(t,e){let n=null;for(let[i,s]of Object.entries(e)){if(s.i.length!==t.length)continue;let r=ZS(t,s.i),a=r+0.03*Math.abs(Math.log(_i(t)/_i(s.i)));if(!n||a<n.c)n={k:i,c:a,s:Ps(t,s.i).pct}}return n}var _0=(t)=>{let e=Math.random()*_i(Object.values(t));for(let[n,i]of Object.entries(t))if((e-=i)<=0)return n;return Object.keys(t)[0]};var tb=[[0,2,4,7,9,12],[0,2,4,7,10,12],[0,2,3,7,9,12],[0,3,5,7,10,12],[0,2,3,7,8,12]],eb={"3R":[0,3,0],"4R2":[0,2,4,3],"5R3":[2,3,2,5,3],"3D":[4,2,0],"1+31":[3,5,1,0],"1+1+3":[0,2,4,3,0],"4D":[1,2,5,3],"6R":[3,1,3,1,4,0],"2+3":[3,5,4,1,0],"1+32":[0,4,2,3],"4R1":[2,2,3,0],"5R2":[5,4,3,2,0],"7R":[4,2,3,1,2,1,0],"7D1":[0,5,1,4,1,3,0],"5R1":[1,3,2,4,0],"8R":[0,0,2,3,3,4,5,3],"7D2":[1,4,1,2,5,4,3],"9R":[0,1,3,0,1,4,5,4,3],"8D":[5,0,4,0,3,1,2,0],"10R":[0,3,3,1,4,4,2,5,3,0],"6i":[0,2,1,3,4,3],"7i":[3,2,3,2,4,1,0],"8i":[0,3,2,5,4,3,2,0],"9i":[0,2,0,2,3,1,4,1,0],"10i":[3,1,4,2,5,3,4,2,1,0]};function nb(t,e){let n=2166136261,i=(r)=>(n=Math.imul(n^n>>>15,2246822519)>>>0,n=n+1831565813>>>0,n%r);for(let r of t)n=Math.imul(n^r.charCodeAt(0),16777619)>>>0;let s=[i(4)];while(s.length<e){let r=[-2,-1,1,1,2,3][i(6)],a=s.at(-1)+r;s.push(a<0||a>5?s.at(-1)-r<0?1:Math.min(5,Math.max(0,s.at(-1)-r)):a)}return s}function y0(t,e,n=0){let i=Math.max(0,dc(t)),s=tb[i],r=eb[t]||nb(t,e),a=r.slice(0,e);if(e!==r.length&&e){while(a.length<e)a.push(a.at(-1)===3?1:3);if(e>1&&!a[e-2])a[e-2]=3;a[e-1]=0}let o=a.indexOf(Math.max(...a)),l=0;for(let u of t+"/"+n)l=Math.imul(l^u.charCodeAt(0),16777619)>>>0;if(n){let u=[];for(let d=0;d<e-1;d++)for(let _ of[a[d]-1,a[d]+1]){if(s[_]==null||d!==o&&_>=a[o])continue;if(d===o&&a.some((g,m)=>m!==d&&g>=_))continue;let x=(g)=>(a[d]-a[g])*(_-a[g])>0;if((!d||x(d-1))&&x(d+1))u.push([d,_])}if(u.length){let[d,_]=u[l%u.length];a[d]=_}}let c=a.map((u)=>s[u]),h=c.map((u,d)=>d===o?"spout":d===e-1?u?"ring":"tail":!d||u===c[d-1]?"mouth":u>c[d-1]?"fins":"ring"),f={formant:740-i*60+l%283,vibrato:3.6+l%13*0.12,depth:6+l%7,breath:0.07+l%9*0.008,glide:0.12+l%11*0.007};return{notes:c,top:o,fx:h,timbre:f}}var v0=(t)=>Math.max(0,Math.min(1,t));function x0(t,e){let n=t.value;t.cancelScheduledValues(e),t.setValueAtTime(n,e)}function M0(t,e){let n=new Set,i=t.sampleRate,s=t.createBuffer(1,i,i),r=t.createBuffer(2,Math.ceil(i*0.6),i),a,o=193,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/2147483648-1,c=s.getChannelData(0);for(let m=0;m<c.length;m++)c[m]=l();for(let m=0;m<2;m++){let S=r.getChannelData(m),b=Math.round(i*(0.021+m*0.006)),M=0;for(let w=b;w<S.length;w++)M=M*0.72+l()*0.28,S[w]=M*Math.sqrt(0.18/i)*Math.exp(-10*(w-b)/i)}let h=t.createConvolver();h.normalize=!1,h.buffer=r,h.connect(e);let f=t.createPeriodicWave(new Float32Array(8),Float32Array.of(0,1,0.34,0.18,0.09,0.065,0.035,0.02));function u(m,{formant:S=760,vibrato:b=4.2,depth:M=9,breath:w=0.1,glide:E=0.16}={},p=1){let v=t.createOscillator(),y=t.createOscillator(),T=t.createGain(),A=t.createBufferSource(),P=t.createGain(),L=t.createBiquadFilter(),D=t.createBiquadFilter(),z=t.createGain(),H=t.createGain(),U=[v,y,A],Y=v.frequency,W=T.gain,Q=D.frequency,wt=z.gain,K=540+0.2*S,Z=M*(0.45+0.55*p);if(p)v.setPeriodicWave(f);y.frequency.value=b,W.value=0,y.connect(T).connect(v.detune),A.buffer=s,A.loop=!0,P.gain.value=w*p,A.connect(P).connect(L),L.type="peaking",L.frequency.value=S,L.Q.value=1.7,L.gain.value=4*p,D.type="lowpass",D.Q.value=-3,Q.value=K,wt.value=0,v.connect(L).connect(D).connect(z).connect(H),H.connect(e),H.connect(h);let lt,Dt,qt=!1,kt={beat:fe,stop:Te,end:1/0};n.add(kt),v.onended=()=>{if(n.delete(kt),a===kt)a=null;for(let xt of[...U,T,P,L,D,z,H])xt.disconnect()};for(let xt of U)xt.start(m);function Tt(xt){kt.end=xt;for(let le of U)le.stop(xt)}function Te(xt=0.06){let le=t.currentTime,rt=Math.min(kt.end,le+Math.max(0.008,xt));if(le>=kt.end||qt&&rt>=kt.end)return;if(qt)x0(H.gain,le);else H.gain.setValueAtTime(le<=m?0:1,le);H.gain.linearRampToValueAtTime(0,rt),qt=!0,Tt(rt)}function fe(xt,le,rt,ft,pt,Pt,Nt=!1){let Xt=le%rt.length,Ht=130.81*pt*2**((rt[Xt]??0)/12),de=Xt===rt.indexOf(Math.max(...rt)),ue=0.18*v0(Pt)*(0.25+0.75*p),Re=ue*0.37;if(Nt&&lt){for(let ee of[Y,W,wt,Q])x0(ee,xt);Y.linearRampToValueAtTime(Ht,xt+0.038)}else{if(lt){let ee=xt-Math.min(E,(xt-Dt)*0.48);Y.setValueAtTime(lt,ee),Y.exponentialRampToValueAtTime(Ht,xt),W.setValueAtTime(Z,ee),W.linearRampToValueAtTime(0,xt)}else Y.setValueAtTime(Ht,xt),W.setValueAtTime(0,xt);wt.setValueAtTime(lt?Re:0,xt),Q.setValueAtTime(K,xt)}lt=Ht,Dt=xt;let O=Math.min(0.13,(ft||0.4)*0.48),Je=Math.min(0.007,O*0.24);if(wt.linearRampToValueAtTime(ue*(de?1.08:1),xt+Je),wt.linearRampToValueAtTime(ue*0.91,xt+O*0.29),wt.linearRampToValueAtTime(ue*0.52,xt+O*0.62),wt.linearRampToValueAtTime(Re,xt+O),Q.linearRampToValueAtTime(K+S*(0.25+1.3*p)*(de?1.24:1),xt+Je),Q.linearRampToValueAtTime(K,xt+O),W.linearRampToValueAtTime(Z,xt+O),!ft){let ee=xt+(Nt?0.9:0.38);if(Nt)wt.setValueAtTime(Re,xt+0.48);wt.linearRampToValueAtTime(0,ee),Tt(ee+0.005)}}return kt}function d({times:m,notes:S,timbre:b,at:M=0,rate:w=1,vol:E=1,body:p=1}){if(!m.length)return{stop(){}};let v=t.currentTime+M,y=u(v+m[0],b,v0(p));return m.forEach((T,A)=>y.beat(v+T,A,S,A+1<m.length?m[A+1]-T:0,w,E)),{stop:y.stop}}function _(m,S,b,{rate:M=1,vol:w=1}={}){let E=t.currentTime;if(!a||E>=a.end)a=u(E,b);a.beat(E,m,S,0,M,w,!0)}function x(){a?.stop(),a=null}function g(m=0.06){for(let S of n)S.stop(m);a=null}return{sing:d,tapOn:_,tapOff:x,stopAll:g}}var ca,vc=(()=>{try{return localStorage.whalemute==="1"}catch(t){return!1}})(),yo=()=>vc;function w0(t){vc=t;try{localStorage.whalemute=t?"1":"0"}catch(e){}T0()}var Tf=!1,T0=()=>{if(ca)ca.gain.cancelScheduledValues(ut.currentTime),ca.gain.setValueAtTime(vc||Tf?0:1,ut.currentTime)};function A0(t){if(Tf=t,T0(),!t&&ut&&ut.state!=="running")ut.resume?.()?.catch?.(()=>{})}var ut,Fn,mc,gc=[],Is,ib={},sb={},pc=[0,4,7,9,12,16,19,21,24,28],is=(t)=>261.63*2**(t/12),wf=(t)=>ib[t]||=fetch("assets/"+t).then((e)=>e.arrayBuffer()).catch(()=>null),rb=["hello","listen","together","you","memory","good1","good2","good3","almost","repeat","guess","deeper","friend","final","talk","bossin","waves","deal","ouch"];setTimeout(()=>{wf("click.wav"),rb.forEach((t)=>wf(`voice/${t}.mp3`))});var Af=async(t)=>sb[t]||=await(async()=>{let e=await wf(t);return e&&new Promise((n)=>ut.decodeAudioData(e.slice(0),n,()=>n(null))?.catch?.(()=>n(null)))})();async function pn(){if(!ut){try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(t){}ut=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Fn=ut.createDynamicsCompressor(),Fn.threshold.value=-14,Fn.ratio.value=4,ca=ut.createGain(),ca.gain.value=vc||Tf?0:1,Fn.connect(ca).connect(ut.destination),ut.resume?.(),ab();{let t=ut.createGain();t.gain.value=1.9,t.connect(Fn),vo=M0(ut,t)}mc=await Af("click.wav")}if(ut.state!=="running")ut.resume?.()}var E0=()=>!!mc,R0=()=>ut?.outputLatency||ut?.baseLatency||0.02;function je(t,e,{g:n=0.2,d:i=0.35,type:s="sine",slide:r=0,keep:a=!1}={}){let o=ut.createOscillator(),l=ut.createGain(),c=ut.currentTime+e;if(o.type=s,o.frequency.setValueAtTime(t,c),r)o.frequency.exponentialRampToValueAtTime(Math.max(30,t*r),c+i);if(l.gain.setValueAtTime(0.0001,c),l.gain.exponentialRampToValueAtTime(n,c+0.006),l.gain.exponentialRampToValueAtTime(0.0001,c+i),o.connect(l).connect(Fn),o.start(c),o.stop(c+i+0.02),a)gc.push(o)}var vo=null,_c=new Set;function Ef(t,e,{at:n=0,rate:i=1,vol:s=1,body:r=1}={}){if(!vo)return;let a={times:e,timbre:t.timbre,at:Math.max(n,0.002-ut.currentTime),rate:i,body:r};if(_c.add(vo.sing({...a,notes:t.notes,vol:s})),Cf)_c.add(vo.sing({...a,notes:t.notes.map((o)=>o+7),vol:s*0.38}))}var Rf=(t,e,n=1)=>vo?.tapOn(Math.min(e,t.notes.length-1),t.notes,t.timbre,{rate:n,vol:0.9}),Cf=!1,xc=(t)=>{Cf=t};function Mo(t=0,e=0,{who:n="me",vol:i=0.8,rate:s=1,dry:r=!0}={}){if(!mc)return;let a=ut.createBufferSource(),o=ut.createGain();if(a.buffer=mc,a.playbackRate.value=n==="whale"?0.82*s:1.15,o.gain.value=i*(n==="whale"?0.95:0.65),a.connect(o).connect(Fn),a.start(Math.max(0,ut.currentTime+e)),n==="whale")gc.push(a);if(r)return;let l=is(pc[t%10]-(n==="whale"?12:0))*(n==="whale"?s:1);if(Cf)for(let c of[1,1.004,1.5])je(l*c,e,{g:0.075*i,d:0.75,type:"triangle",keep:n==="whale"});else je(l,e,{g:0.16*i,d:0.5,keep:n==="whale"});je(l*4,e,{g:0.035*i,d:0.12,keep:n==="whale"})}function ha(){for(let t of _c)t?.stop?.(0.06);_c.clear();for(let t of gc)try{t.stop()}catch(e){}gc=[]}var go=null,re={boop(){if(!ut)return;je(420,0,{g:0.22,d:0.2,slide:0.45}),je(640,0.09,{g:0.1,d:0.14,slide:1.5})},ready(){if(ut)je(523,0,{g:0.1,d:0.16}),je(784,0.09,{g:0.11,d:0.26})},empty(){if(ut)je(210,0,{g:0.13,d:0.1,slide:0.6})},pop(t=700){if(ut)je(t,0,{g:0.12,d:0.09,slide:1.8})},pearl(t){if(ut)je(is(pc[t%10]+12),0,{g:0.09,d:0.45})},star(t){if(!ut)return;[0,4,7].forEach((e,n)=>je(is(12+e+t*3),n*0.05,{g:0.12,d:0.55}))},win(){if(!ut)return;[0,4,7,12,16,19,24].forEach((t,e)=>{je(is(t),e*0.075,{g:0.13,d:0.6}),je(is(t+12),e*0.075+0.02,{g:0.05,d:0.5})})},purr(){if(!ut)return;let t=ut.createOscillator(),e=ut.createOscillator(),n=ut.createGain(),i=ut.createGain(),s=ut.currentTime;t.type="triangle",t.frequency.setValueAtTime(92,s),t.frequency.linearRampToValueAtTime(118,s+0.5),t.frequency.linearRampToValueAtTime(84,s+1.1),e.frequency.value=17,n.gain.value=0.1,i.gain.setValueAtTime(0.0001,s),i.gain.linearRampToValueAtTime(0.17,s+0.15),i.gain.linearRampToValueAtTime(0.0001,s+1.15),e.connect(n).connect(i.gain),t.connect(i).connect(Fn),t.start(s),e.start(s),t.stop(s+1.2),e.stop(s+1.2)},growl(t=1){if(!ut)return;let e=ut.currentTime,n=ut.createOscillator(),i=ut.createOscillator(),s=ut.createGain(),r=ut.createBiquadFilter(),a=ut.createOscillator(),o=ut.createGain();n.type="sawtooth",i.type="sawtooth";for(let[l,c]of[[n,1],[i,1.013]])l.frequency.setValueAtTime(62*t*c,e),l.frequency.linearRampToValueAtTime(98*t*c,e+0.35),l.frequency.linearRampToValueAtTime(46*t*c,e+1.2);r.type="lowpass",r.Q.value=5,r.frequency.setValueAtTime(240,e),r.frequency.linearRampToValueAtTime(980,e+0.35),r.frequency.linearRampToValueAtTime(180,e+1.2),a.frequency.value=23,o.gain.value=0.08,s.gain.setValueAtTime(0.0001,e),s.gain.linearRampToValueAtTime(0.2,e+0.12),s.gain.linearRampToValueAtTime(0.0001,e+1.25),a.connect(o).connect(s.gain),n.connect(r),i.connect(r),r.connect(s).connect(Fn);for(let l of[n,i,a])l.start(e),l.stop(e+1.3)},splash(){if(!ut)return;let t=ut.sampleRate*0.6,e=ut.createBuffer(1,t,ut.sampleRate),n=e.getChannelData(0);for(let a=0;a<t;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/t*5);let i=ut.createBufferSource(),s=ut.createBiquadFilter(),r=ut.createGain();i.buffer=e,s.type="lowpass",s.frequency.setValueAtTime(2600,ut.currentTime),s.frequency.exponentialRampToValueAtTime(260,ut.currentTime+0.5),r.gain.value=0.4,i.connect(s).connect(r).connect(Fn),i.start(),je(90,0,{g:0.3,d:0.3,slide:0.5})},parry(t){if(ut)je(is(pc[t%10]+24),0,{g:0.1,d:0.3}),je(is(pc[t%10]+12),0.03,{g:0.08,d:0.4})},rush(t=2){if(!ut)return;let e=ut.currentTime,n=Math.ceil(ut.sampleRate*t),i=ut.createBuffer(1,n,ut.sampleRate),s=i.getChannelData(0),r=0;for(let c=0;c<n;c++)r=r*0.96+(Math.random()*2-1)*0.2,s[c]=r;let a=ut.createBufferSource(),o=ut.createBiquadFilter(),l=ut.createGain();a.buffer=i,o.type="lowpass",o.frequency.setValueAtTime(300,e),o.frequency.exponentialRampToValueAtTime(1900,e+t*0.22),o.frequency.exponentialRampToValueAtTime(160,e+t),l.gain.setValueAtTime(0.0001,e),l.gain.linearRampToValueAtTime(0.3,e+t*0.22),l.gain.exponentialRampToValueAtTime(0.001,e+t),a.connect(o).connect(l).connect(Fn),a.start(e),a.stop(e+t),go=l},calmRush(){if(ut&&go)go.gain.cancelScheduledValues(ut.currentTime),go.gain.setTargetAtTime(0,ut.currentTime,0.06),go=null},tick(t=0){if(ut)je(880-260*t,0,{g:0.035,d:0.05})},land(){if(ut)je(118,0,{g:0.22,d:0.55,slide:0.6}),je(is(12),0.03,{g:0.07,d:0.5}),je(is(19),0.1,{g:0.06,d:0.6})},dive(){if(!ut)return;je(520,0,{g:0.12,d:1.5,slide:0.22});for(let t=0;t<12;t++)je(500+Math.random()*700,0.1+t*0.1,{g:0.05,d:0.09,slide:1.7})}};function ab(){let t=ut.sampleRate*4,e=ut.createBuffer(1,t,ut.sampleRate),n=e.getChannelData(0),i=0;for(let o=0;o<t;o++)i=i*0.998+(Math.random()*2-1)*0.02,n[o]=i;for(let o=0;o<9000;o++){let l=o/9000;n[o]=n[o]*l+n[t-9000+o]*(1-l)}let s=ut.createBufferSource(),r=ut.createGain(),a=ut.createBiquadFilter();s.buffer=e,s.loop=!0,s.loopEnd=(t-9000)/ut.sampleRate,a.type="lowpass",a.frequency.value=300,r.gain.value=0.35,s.connect(a).connect(r).connect(Fn),s.start(),Is=ut.createGain(),Is.gain.value=0.0001,Is.gain.linearRampToValueAtTime(0.006,ut.currentTime+4),Is.connect(Fn),Is.o=[130.8,196,261.6,329.6].map((o,l)=>{let c=ut.createOscillator(),h=ut.createGain(),f=ut.createOscillator(),u=ut.createGain();return c.type="triangle",c.frequency.value=o,c.detune.value=l*4-6,h.gain.value=0.5,f.frequency.value=0.05+l*0.023,u.gain.value=0.4,f.connect(u).connect(h.gain),c.connect(h).connect(Is),c.start(),f.start(),[c,o]})}var ob={calm:80,deep:80,boss:60.95238095238095},_o=null,ss,xo,dr=null,S0=null,pr=(()=>{try{return localStorage.whalemusic!=="0"}catch(t){return!0}})(),Pf=()=>pr;function C0(){pr=!pr;try{localStorage.whalemusic=pr?"1":"0"}catch(e){}let t=dr;return dr=null,mr(pr?t||"calm":null,t),pr}async function mr(t,e){if(!pr)dr=t||e||dr,t=null;else if(dr===t&&_o?.n===t)return;else dr=t;if(!ut)return;if(!ss)ss=ut.createBiquadFilter(),ss.type="lowpass",ss.frequency.value=16000,xo=ut.createGain(),xo.gain.value=1,ss.connect(xo).connect(Fn);let n=t&&await Af(`music/${t}.mp3`);if(t&&dr!==t)return;let i=ut.currentTime,s=_o;if(s)s.g.gain.cancelScheduledValues(i),s.g.gain.setValueAtTime(s.g.gain.value,i),s.g.gain.linearRampToValueAtTime(0,i+(t==="boss"?0.8:2.5)),s.s.stop(i+2.8);if(_o=null,!n)return;let r=ut.createBufferSource(),a=ut.createGain();r.buffer=n,r.loop=!0,r.loopStart=0.1,r.loopEnd=0.1+ob[t],a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(t==="boss"?0.62:0.8,i+(t==="boss"?0.5:3.5)),r.connect(a).connect(ss),r.start(i,0.1),_o={n:t,s:r,g:a}}function P0(t){if(!ss||S0===t)return;S0=t;let e=ut.currentTime;ss.frequency.cancelScheduledValues(e),xo.gain.cancelScheduledValues(e),ss.frequency.setTargetAtTime(t?620:16000,e,t?0.12:0.5),xo.gain.setTargetAtTime(t?0.42:1,e,t?0.1:0.5)}var I0=()=>_o?.n||null;function L0(t){if(Is)for(let[e,n]of Is.o)e.frequency.linearRampToValueAtTime(n*2**(-Math.round(t*7)/12),ut.currentTime+2)}var b0;async function bn(t){if(!ut)return;let e=await Promise.race([Af(`voice/${t}.mp3`),new Promise((s)=>setTimeout(s,1500))]);if(!e)return;try{b0?.stop()}catch(s){}let n=ut.createBufferSource(),i=ut.createGain();i.gain.value=1,n.buffer=e,n.connect(i).connect(Fn),n.start(),b0=n,await new Promise((s)=>{n.onended=s,setTimeout(s,e.duration*1000+120)})}var D0="0123456789ABCDEFGHJKMNPQRSTVWXYZ",cb=He.length,hb={О:"0",O:"0",I:"1",L:"1",А:"A",В:"B",С:"C",Е:"E",Н:"H",К:"K",М:"M",Р:"P",Т:"T",Х:"X",У:"Y"},N0=(t)=>(t%127n*31n+77n)%128n;function gr(t){let e=0n;for(let i of He)e=e*4n+BigInt(Math.min(3,t.st[i]||0));e=e*8n+BigInt(Math.min(5,t.zone||0)),e=e*32n+BigInt(Math.min(25,t.pos||0)),e=e*128n+N0(e);let n="";for(let i=0;i<13;i++)n=D0[Number(e%32n)]+n,e/=32n;return`${n.slice(0,4)}-${n.slice(4,8)}-${n.slice(8)}`}var U0=(t,e)=>{let n=He.findIndex((s)=>(t[s]||0)<2),i={};for(let s of He)if(t[s]>=2)i[s]=1;return{st:i,zone:e,pos:n<0?He.length:n}};function Mc(t){let e=[...String(t||"").toUpperCase()].map((l)=>hb[l]||l).filter((l)=>/[0-9A-Z]/.test(l)).join("");if(e.length!==12&&e.length!==13)return null;let n=e.length===12,i=0n;for(let l of e){let c=D0.indexOf(l);if(c<0)return null;i=i*32n+BigInt(c)}let s=i%128n;if(i/=128n,N0(i)!==s)return null;let r=0;if(!n)r=Number(i%32n),i/=32n;let a=Number(i%8n);i/=8n;let o={};for(let l=cb;l--;){let c=Number(i%4n);if(i/=4n,c)o[He[l]]=c}return a>5||r>25||i?null:n?U0(o,a):{st:o,zone:a,pos:r}}var yc=/[?&]test\b/.test(location.search)?"whaletest":/[?&]final\b/.test(location.search)?"whalefinal":"whaletalk";function F0(t){let e=yc==="whaletalk"&&t?.isVersionAtLeast?.("6.9")&&t.initData?t.CloudStorage:null,n,i={v:{st:{},zone:0,pos:0,hint:0,ver:2},cloud:!!e,load(){try{let s=JSON.parse(localStorage[yc]||"{}");if(Object.assign(i.v,s),localStorage[yc]&&s.ver!==2)Object.assign(i.v,U0(s.st||{},s.zone||0),{ver:2}),i.old=!0,i.put()}catch(s){}},put(){try{localStorage[yc]=JSON.stringify(i.v)}catch(s){}if(e)clearTimeout(n),n=setTimeout(()=>e.setItem("whaletalk",gr(i.v)),400)},merge(s){if(!s)return!1;let r=!1;for(let a of He)if((s.st[a]||0)>(i.v.st[a]||0))i.v.st[a]=s.st[a],r=!0;if((s.zone||0)>i.v.zone)i.v.zone=s.zone,r=!0;if((s.pos||0)>i.v.pos)i.v.pos=s.pos,r=!0;return r},pull:()=>new Promise((s)=>{if(!e)return s(!1);let r=setTimeout(()=>s(!1),4000);e.getItem("whaletalk",(a,o)=>{clearTimeout(r);let l=!a&&Mc(o),c=i.merge(l);if(!a&&gr(i.v)!==o)i.put();else if(c)i.put();s(c)})}),link:()=>location.origin+location.pathname.replace(/index\.html$/,"")+"#k="+gr(i.v).replace(/-/g,"")};return i}var Ze=[{id:"koda",s:"sperm",n:"Кода",who:"кашалотиха",need:0,rate:1,bio:"Выросла у острова Доминика, в семье, где щёлкают с утра до ночи. Первым её словом было «Раз, два, тра-та-та».",why:"Хочет, чтобы её наконец понял кто-нибудь с руками."},{id:"petlya",s:"knitA",n:"Петля",who:"вязаная китиха",need:10,rate:1.22,bio:"Связана крючком, куплена на ярмарке в Берлине. До моря доехала в кармане.",why:"Внутри у неё вата, щёлкает тихо. Учит язык, чтобы её расслышали.",up:"Улитка",upd:"кнопка, с которой кит говорит медленнее",prize:1},{id:"uzel",s:"knitB",n:"Узел",who:"вязаный кит",need:20,rate:1.12,bio:"Брат Петли. Думал, что он брелок, пока не увидел море.",why:"Хочет спросить у настоящих китов, как они держатся без ниток.",up:"Вязаный щит",upd:"в схватке прощает три пропущенные волны",prize:1},{id:"groza",s:"orca",n:"Гроза",who:"косатка",need:28,zone:2,rate:1.05,bio:"Сторожила каньон и гоняла всех, кто шумит. Оказалось, ей просто не с кем было поговорить.",why:"Учит чужой язык, чтобы ругаться вежливо.",up:"Грозный вид",upd:"первый ход в схватке уже твой"},{id:"zanoza",s:"narwhal",n:"Заноза",who:"нарвал",need:36,zone:3,rate:1.3,bio:"Спорит со всеми, даже с эхом. Говорят, бивень вырос от упрямства.",why:"Поспорил, что выучит все двадцать пять фраз первым.",up:"Ещё попытка",upd:"без подсказки можно ошибиться на раз больше"},{id:"basok",s:"humpback",n:"Басок",who:"горбач",need:44,zone:1,rate:0.78,bio:"Поёт одну и ту же песню третью зиму подряд. Уверен, что она каждый раз новая.",why:"Собирает чужие ритмы для припева.",up:"Хор",upd:"щелчки звучат как песня"},{id:"gul",s:"blue",n:"Гул",who:"синий кит",need:54,zone:4,rate:0.56,bio:"Самый большой на свете и самый сонный. Его слышно за сотни километров, а он думает, что шепчет.",why:"Хочет научиться говорить потише.",up:"Радуга",upd:"круги от щелчков переливаются"},{id:"sivyi",s:"white",n:"Сивый",who:"белый кашалот",need:64,zone:5,rate:0.66,bio:"Помнит деревянные корабли. На каждый шрам у него своя история, и все разные.",why:"Знает язык лучше всех, но сто лет ждал собеседника.",up:"Сияние",upd:"киты светятся на любой глубине"}],Sc=[["Пятеро","рыбки","Говорят только хором и только «да»"],["Люмик","медуза","Светится, когда угадывает ритм"],["Щёлк","китёнок","Знает одно слово, зато громко"],["Думка","осьминожек","Считает щелчки на восьми ногах"],["Искра","звезда","Упала с неба, ищет, кому рассказать"]],rs=(t)=>Object.values(t).reduce((e,n)=>e+n,0),Ln=(t,e)=>{let n=Ze.find((i)=>i.id===e);return rs(t.st)>=n.need&&(t.zone||0)>=(n.zone||0)};var fn=/[?&]test\b/.test(location.search);var So=[{p:"3R"},{p:"4R2"},{p:"1+31"},{b:0,own:["4R2","1+31","3R"]},{p:"1+1+3"},{p:"4D"},{p:"2+3"},{b:1,own:["1+1+3","4D","2+3"]},{p:"5R2"},{p:"7D1"},{b:2,own:["5R2","7D1","1+1+3"]},{p:"6i"}];var be={i:0,sec:0,log:[],last:0,load(){try{Object.assign(be,JSON.parse(localStorage["whaletest.log"]||"{}"))}catch(t){}be.last=0},put(){try{localStorage["whaletest.log"]=JSON.stringify({i:be.i,sec:Math.round(be.sec),log:be.log})}catch(t){}},tick(t,e){let n=performance.now()/1000,i=be.at?Math.min(2,n-be.at):0;if(be.at=n,e)be.sec+=i},note(t){be.log.push(t),be.put()},over:()=>be.i>=So.length||be.sec>=600,reset(){be.i=0,be.sec=0,be.log=[],be.put()}},O0=[["like","Как тебе игра?",["1","2","3","4","5"]],["when","Было понятно, когда стучать?",["Да","Не сразу","Нет"]],["hard","По сложности",["Легко","В самый раз","Сложно"]],["age","Кто играл?",["до 6","7–10","11–17","18+"]]];function ub(t,e){let n=(s)=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,"0")}`,i=be.log.map((s)=>s.boss?`${s.boss}: ${n(s.sec)}, промахов ${s.fails}`:`${s.k}: ${n(s.sec)}, ошибок ${s.fails}${s.why?" ("+s.why+")":""}, звёзд ${s.stars}, точность ${s.pct}%${s.ease?", помощь "+s.ease:""}`);return["Плейтест «Поговори с кашалотом»",`Играл ${n(be.sec)}, шагов ${be.i} из ${So.length}, звёзд ${e}`,...O0.map(([s,r])=>`${r} ${t[s]||"без ответа"}`),t.text?`Своими словами: ${t.text}`:"","",...i,"",`${innerWidth}×${innerHeight}, ${/iPad|Macintosh.*Mobile/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)?"iPad":/iPhone/.test(navigator.userAgent)?"iPhone":/Android/.test(navigator.userAgent)?"Android":"компьютер"}`].filter((s,r,a)=>s||a[r-1]).join(`
`)}function B0(t,{stars:e,tg:n,onDone:i,toast:s}){let r={};t.innerHTML=`<h2>Спасибо!</h2><p>Пять быстрых вопросов, и отзыв готов.</p><div class="q">${O0.map(([c,h,f])=>`<fieldset data-k="${c}"><legend>${h}</legend>${f.map((u)=>`<button type="button">${u}</button>`).join("")}</fieldset>`).join("")}<label for="fbt">Что понравилось, а что бесило?</label><textarea id="fbt" rows="3" maxlength="800"></textarea></div>`,t.querySelectorAll("fieldset button").forEach((c)=>c.onclick=()=>{let h=c.parentElement;r[h.dataset.k]=c.textContent,h.querySelectorAll("button").forEach((f)=>f.classList.toggle("on",f===c))});let a=Object.assign(document.createElement("button"),{className:"go",textContent:"Отправить",onclick:async()=>{r.text=t.querySelector("#fbt").value.trim();let c=ub(r,e);if(n?.openTelegramLink)return n.openTelegramLink("https://t.me/share/url?url="+encodeURIComponent(location.origin+location.pathname+"?test")+"&text="+encodeURIComponent(`
`+c));if(navigator.share)try{return await navigator.share({text:c}),s("Спасибо!")}catch(h){if(h.name==="AbortError")return}try{await navigator.clipboard.writeText(c),s("Скопировано. Вставь в чат тому, кто дал ссылку")}catch(h){t.querySelector("#fbt").value=c,t.querySelector("#fbt").select()}}}),o=Object.assign(document.createElement("button"),{className:"go s",textContent:"Играть дальше",onclick:i}),l=document.createElement("div");l.className="acts",l.append(a,o),t.append(l)}var fb={soft:10,light:16,medium:24,rigid:20,heavy:42};function k0(t,e,n,i){let s=[],r=0,a=(h="light")=>{if(!i())return;try{if(t)t.HapticFeedback.impactOccurred(h);else if(navigator.vibrate)navigator.vibrate(fb[h]||16);else e?.()}catch(f){}},o=(h,f)=>n?.animate&&(n.style.setProperty("--c",h),n.animate([{opacity:f},{opacity:0}],{duration:300,easing:"cubic-bezier(.2,.6,.3,1)"})),l=(h,f)=>{let u=setTimeout(()=>{s=s.filter((d)=>d!==u),f()},h*1000);s.push(u)},c={accents(h){let f=Math.min(...h);return[2,...h.map((u,d)=>d===h.length-1?2:u>f*1.35?2:1)]},whale(h,f){a(h>1?"heavy":"light"),o(f?"255,96,70":"120,240,235",h>1?0.75:0.4)},guide(h){a(h>1?"medium":"soft"),o("120,240,235",h>1?0.4:0.22)},tap(h,f){if(a(f===!1?"soft":h>1||r?"heavy":"rigid"),f!==!1)o("255,214,80",r?1:h>1?0.8:0.5);if(r&&f!==!1)l(0.07,()=>a("rigid"))},go(){c.stop(),a("medium"),o("255,255,255",0.5)},win(){c.stop(),["light","light","medium","heavy"].forEach((h,f)=>l([0,0.09,0.18,0.33][f],()=>{a(h),o("255,214,80",0.3+f*0.22)}))},ouch(){c.stop(),a("heavy"),l(0.08,()=>a("heavy")),o("255,80,60",0.9)},touch:()=>a("light"),stop(){s.forEach(clearTimeout),s=[]},get flow(){return r},set flow(h){r=h,document.body.classList.toggle("flow",!!h)}};return c}var Jn=[{id:"dominica",n:"Доминика",sub:"Карибское море",geo:"15° с. ш., 61° з. д.",fact:"Здесь круглый год живут семьи кашалотов. Все фразы в игре записаны у них.",d:[0.02,0.18],a:["#35c4d8","#1180b4","#0a4a80"],fauna:[[1.5,0.34,1.6],[1.15,0.3,0.4],[1.3,0.42,2.3],[0.55,0.5,-0.2]]},{id:"bleik",n:"Каньон Блейк",sub:"Норвегия, за полярным кругом",geo:"69° с. ш., 15° в. д.",fact:"Сюда приплывают взрослые самцы. Зимой солнце здесь не встаёт, светит сияние.",tw:"echo",rule:["Эхо каньона","Бледная капля это эхо, пропускай её. Стучи, когда в кольце яркая."],d:[0.2,0.34],a:["#2c8f94","#12506a","#08203a"],fauna:[[2.3,0.26,1.9],[1.6,0.32,0.2],[0.62,0.55,2.8],[0.8,0.6,3.2]]},{id:"pond",n:"Понд-Инлет",sub:"Арктика, пролив среди льдов",geo:"72° с. ш., 78° з. д.",fact:"Первого кашалота охотники-инуиты увидели здесь в 2014 году: льда летом стало меньше.",tw:"ice",rule:["Под льдиной","Льдина прячет капли почти до кольца. Слушай ритм кита и стучи так же."],d:[0.36,0.5],a:["#9fdde6","#4aa3c4","#1c5b8c"],fauna:[[2.7,0.2,1.4],[0.95,0.4,2.7],[1.15,0.28,3],[0.6,0.55,0.3]]},{id:"pico",n:"Остров Пику",sub:"Азоры, склон вулкана",geo:"38° с. ш., 28° з. д.",fact:"Синие киты весной останавливаются здесь подкрепиться по дороге на север.",tw:"mirror",rule:["Встречное течение","Вода повернула: теперь капли плывут слева. Кольцо на месте."],d:[0.52,0.66],a:["#2f8fe0","#1450a8","#0a2560"],fauna:[[1.25,0.5,2.2],[1.45,0.34,0.3],[0.95,0.22,3],[1.2,0.55,1.2]]},{id:"sardinia",n:"Сардиния",sub:"Средиземное море",geo:"41° с. ш., 10° в. д.",fact:"В августе 2015 года здесь пятнадцать минут наблюдали настоящего белого кашалота.",tw:"dusk",rule:["Сумерки","Капля гаснет перед кольцом, но плывёт дальше. Стучи, когда она должна доплыть."],d:[0.7,0.84],a:["#8a6fc4","#3d3a86","#141640"],fauna:[[1.2,0.5,2.4],[3.1,0.24,1],[1.7,0.28,0.2],[0.95,0.22,3.1]]}],Ni=(t)=>Math.min(Jn.length-1,Math.max(0,Math.floor(t/5)));var db="uniform float uT,uAmp,uK;varying vec2 v;void main(){v=uv;vec3 p=position;float w=pow(1.-uv.x,1.6);p.y+=uAmp*w*sin(uT-uv.x*uK);p.x+=uAmp*.12*sin(uT*2.)*w;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",pb=`uniform sampler2D uMap;uniform vec3 uHaze;uniform float uFog,uA,uLit;varying vec2 v;void main(){vec4 c=texture2D(uMap,v);if(c.a<.02)discard;vec3 q=mix(c.rgb,uHaze,uFog)*uLit;gl_FragColor=vec4(q,c.a*uA);
#include <colorspace_fragment>
}`;class If{constructor(t,e){this.scene=t,this.cam=e,this.load=new ea,this.sets={},this.id=null,this.k=0,this.dy=0,this.see=1,this.lit=1}set(t){if(this.id===t.id)return;this.id=t.id;for(let e of Object.values(this.sets))for(let n of e)n.m.visible=!1;this.fetch(t)}fetch(t,e){return this.sets[t.id]||=t.fauna.map(([n,i,s],r)=>{let a=new ae(new si(1,1,24,1),new We({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:db,fragmentShader:pb,uniforms:{uT:{value:0},uAmp:{value:0.07},uK:{value:3.2},uMap:{value:null},uHaze:{value:new Bt(t.a[1])},uFog:{value:0.42+0.08*(r%2)},uA:{value:0},uLit:{value:1}}}));a.frustumCulled=!1,a.renderOrder=-5,a.visible=!1,this.scene.add(a);let o={m:a,size:n,speed:i,y:s,i:r,dir:r%2?-1:1,x:null,wait:1.5+r*3.2,asp:1.8};return this.load.load(`assets/places/${t.id}_${r}.webp`,(l)=>{l.colorSpace=Ji,a.material.uniforms.uMap.value=l,o.asp=l.image.width/l.image.height,o.ready=1,e?.(l)}),o})}update(t,e,n,i){let r=Math.tan(this.cam.fov*Math.PI/360)*(this.cam.position.z- -9),a=r*this.cam.aspect;this.k+=((n?1:0)-this.k)*Math.min(1,e*3);for(let o of this.sets[this.id]||[]){if(!o.ready||i&&o.i>1){o.m.visible=!1;continue}let l=o.size*o.asp*1.25,c=a+l*0.6;if(o.x===null){if(o.wait-=e*this.k,o.wait>0){o.m.visible=!1;continue}o.x=-o.dir*c}if(o.x+=o.dir*o.speed*e*1.5,Math.abs(o.x)>c+0.5&&Math.sign(o.x)===o.dir){o.x=null,o.wait=2+Math.random()*6,o.dir*=Math.random()<0.5?-1:1,o.m.visible=!1;continue}let h=o.m.material.uniforms;o.m.visible=this.k>0.02,h.uA.value=this.k*0.92*this.see,h.uLit.value=this.lit,h.uT.value=t*(3.4/Math.sqrt(o.size))+o.i*2,h.uK.value=2.6,o.m.scale.set(l*o.dir,o.size*1.25,1),o.m.position.set(o.x,this.cam.position.y+this.dy*2*r+o.y*(i?1.25:1)+0.18*Math.sin(t*0.5+o.i*2),-9-o.i*0.2),o.m.rotation.z=0.05*Math.sin(t*0.6+o.i)*o.dir}}}var gn=(t,e,n)=>(n=Math.max(0,Math.min(1,(n-t)/(e-t))),n*n*(3-2*n)),Lf=(t,e,n,i,s)=>gn(t,e,s)*(1-gn(n,i,s)),mn=(t,e,n)=>n<=t||n>=e?0:Math.sin((n-t)/(e-t)*Math.PI)**2,bo=Math.PI*2,Df=(t)=>gn(0.05,0.22,t)*(1-gn(0.22,1,t))**1.3;var ua=[0];for(let t=1;t<=400;t++)ua.push(ua[t-1]+Df((t-0.5)/400));var mb=ua[400],G0=(t)=>{let e=Math.max(0,Math.min(1,t))*400,n=Math.min(399,Math.floor(e));return(ua[n]+(ua[n+1]-ua[n])*(e-n))/mb},H0=0.38,bc=0.55,z0={sperm:{p:1.22,blow:1},white:{p:1.18,blow:1,bank:0.35},humpback:{p:0.98,blow:1,bank:-0.85},blue:{p:0.8,blow:1,slow:1.18},orca:{p:1.05,roll:1},narwhal:{p:1.28,roll:2},knitA:{flip:1},knitB:{flip:1}},wc=(t)=>z0[t]||z0.sperm;function V0(t,e,n=e){let i=wc(t),s=Lf(0.08,0.28,0.5,0.9,e);return{pitch:i.flip?bo*gn(0.1,0.7,e)-0.2*mn(0,0.14,e):i.p*s-0.24*mn(0,0.16,e)-0.12*mn(0.82,1,e),roll:bo*(i.roll||0)*gn(0.2,0.72,e)+(i.bank||0)*mn(0.16,0.84,e),y:0.07*mn(0,0.18,e)-0.46*gn(0.1,0.36,e)*(1-gn(0.62,1,n)),k:gn(0.06,0.3,e)*(1-gn(0.58,1,n))}}var W0=[(t)=>({y:0.16*mn(0,0.22,t)-0.4*mn(0.12,0.8,t),x:0.1*mn(0.2,0.8,t),z:-1.2*Lf(0.06,0.2,0.46,0.74,t)}),(t)=>({y:0.34*mn(0.02,0.5,t)-0.26*mn(0.46,1,t),x:0,z:Math.PI*(gn(0.16,0.38,t)+gn(0.66,0.96,t))}),(t)=>({y:0.14*mn(0.04,0.36,t)-0.2*mn(0.26,0.98,t),x:0,z:-1.05*Lf(0.16,0.36,0.58,0.96,t)+0.25*mn(0.9,1,t)}),(t,e)=>({y:0.26*mn(0.02,0.44,t)-0.36*gn(0.36,0.6,t)*(1-gn(0.62,1,e)),x:0,z:0.22*Math.sin(t*14)*mn(0.1,0.9,t),spin:bo*2*gn(0.1,0.92,t)}),(t)=>({y:0.2*mn(0,0.4,t)-0.3*mn(0.3,1,t),x:0.2*Math.sin(t*bo*1.5)*mn(0.08,0.96,t),z:-bo*2*gn(0.08,0.94,t)})],q0=(t)=>({shift:(t<0.5?t:t-1)*1.15,see:gn(0.05,0.36,Math.abs(t-0.5))});function X0(t,e){let n=Math.min(1,t/H0),i=Math.max(0,Math.min(1,(t-e+bc)/bc)),s=1+2.2*(n-1)**3+1.2*(n-1)**2;return i>0?1-gn(0,1,i):s}function $0(t,e,n,i,s,r){if(r<=0.01)return;let a=s>500?100:s>220?50:s>90?20:5,o=n/s;t.save(),t.globalAlpha=r*0.8,t.strokeStyle=t.fillStyle="#f2fdff",t.lineCap="round",t.font="700 13px Rubik",t.textBaseline="middle";for(let l=Math.ceil((i-s/2)/a);l*a<i+s/2;l++){if(l<0)continue;let c=n/2+(l*a-i)*o,h=l%(a===20?5:2)===0,f=1-Math.abs(c/n*2-1)**3;if(t.globalAlpha=r*f*(h?0.85:0.5),t.lineWidth=h?3.5:2.5,t.beginPath(),t.moveTo(e-8,c),t.lineTo(e-(h?30:18),c),t.stroke(),h)t.textAlign="right",t.fillText(l*a,e-36,c+1)}t.restore()}var Tc=new Map;function fa(t,e,n,i,s,r,a,o){e+="|"+a;let l=Tc.get(e);if(!l){if(Tc.size>120)Tc.clear();l=document.createElement("canvas"),l.width=Math.ceil(s*a*4),l.height=Math.ceil(r*a*4);let f=l.getContext("2d");f.scale(a*2,a*2),f.translate(l.width/a/4,l.height/a/4),o(f,2),Tc.set(e,l)}let c=l.width/a/2,h=l.height/a/2;t.drawImage(l,n-c/2,i-h/2,c,h)}var Y0=(t)=>{let e=1/(1+0.3275911*Math.abs(t)),n=1-((((1.061405429*e-1.453152027)*e+1.421413741)*e-0.284496736)*e+0.254829592)*e*Math.exp(-t*t);return t<0?-n:n};function wo(t,e,n,i,s,r,a,o){let l=r/2/a,c=3*l+s/2,h=Math.max(0,i-c),f=i+c,u=t.createRadialGradient(e,n,h,e,n,f),_=l*Math.SQRT2;for(let x=0;x<=14;x++){let g=h+(f-h)*x/14,m=g-i;u.addColorStop(x/14,`rgba(${o},${Math.min(1,(Y0((m+s/2)/_)-Y0((m-s/2)/_))/2*Math.sqrt(i/Math.max(g,i*0.3))).toFixed(4)})`)}if(t.fillStyle=u,t.beginPath(),t.arc(e,n,f,0,7),h>0)t.arc(e,n,h,7,0,!0);t.fill()}var eE=Math.PI*2,as=(t,e=0,n=1)=>Math.max(e,Math.min(n,t));function Nf(t,e,n,i,s,r,a=2){let o=Math.hypot(i,s),l=Math.atan2(s,i),c=r*(1+Math.min(1.7,o/260)),h=c+26/a;r=Math.round(r*10)/10,fa(t,`drop${r},${c.toFixed(1)},${l.toFixed(2)}`,e,n,h,h,a,(f,u)=>{f.rotate(l-Math.PI/2);let d=f.createRadialGradient(-r*0.3,r*0.05,r*0.1,0,0,r*1.25);d.addColorStop(0,"#ffffff"),d.addColorStop(0.5,"#bdf4ff"),d.addColorStop(1,"#49cdf2"),f.fillStyle=d,f.shadowColor="#bff6ff",f.shadowBlur=16*u,f.beginPath(),f.moveTo(0,-c),f.bezierCurveTo(r*0.32,-r*0.95,r,-r*0.55,r,0),f.arc(0,0,r,0,Math.PI),f.bezierCurveTo(-r,-r*0.55,-r*0.32,-r*0.95,0,-c),f.fill(),f.shadowBlur=0,f.fillStyle="rgba(255,255,255,.9)",f.beginPath(),f.ellipse(-r*0.34,-r*0.06,r*0.18,r*0.3,0.3,0,7),f.fill()})}var Ui=320,K0=168,Gn=160,Z0=84,gb=4.6,_r=[0,0.95,1.9,2.4,2.9],To=(t,e,n,i,s="#f2fdff",r=1,a=15)=>{if(r<=0.02)return;t.save(),t.globalAlpha=r,t.font=`700 ${a}px Rubik,system-ui`,t.textAlign="center",t.textBaseline="middle",t.lineWidth=4,t.lineJoin="round",t.strokeStyle="rgba(4,30,62,.75)",t.strokeText(e,n,i),t.fillStyle=s,t.fillText(e,n,i),t.restore()};function Uf(t,e,n,i){if(t.save(),t.translate(e,n+13*(1-i)),t.rotate(-0.22),i>0.2)t.strokeStyle=`rgba(255,255,255,${0.8*i})`,t.lineWidth=2.5,t.beginPath(),t.arc(0,2,9+8*i,Math.PI*1.08,Math.PI*1.92),t.stroke();t.fillStyle="#fff",t.strokeStyle="#0a2540",t.lineWidth=2.6,t.lineJoin="round",t.beginPath(),t.moveTo(-6,6),t.arc(0,6,6,Math.PI,0),t.lineTo(6,26),t.lineTo(19,29),t.quadraticCurveTo(25,31,24,38),t.lineTo(21,56),t.lineTo(-6,56),t.lineTo(-18,38),t.quadraticCurveTo(-20,31,-13,32),t.lineTo(-6,38),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.moveTo(12.5,29),t.lineTo(12.5,37),t.stroke(),t.restore()}function J0(t,e,n,i,s,r,a){if(t.save(),t.translate(e,n),t.scale(i,Math.abs(i)),t.fillStyle=s,t.beginPath(),t.moveTo(-26,2),t.quadraticCurveTo(-34,-12,-42,-12),t.quadraticCurveTo(-37,-3,-43,7),t.quadraticCurveTo(-34,8,-26,6),t.closePath(),t.fill(),t.beginPath(),t.moveTo(-30,3),t.bezierCurveTo(-18,-18,26,-22,30,-4),t.bezierCurveTo(33,13,10,16,-6,14),t.bezierCurveTo(-18,13,-26,8,-30,3),t.fill(),t.fillStyle=r,t.beginPath(),t.moveTo(29,4),t.bezierCurveTo(26,15,4,16,-6,13),t.bezierCurveTo(6,11,20,9,29,4),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(13,-3,4.6,0,7),t.fill(),t.fillStyle="#06121f",t.beginPath(),t.arc(14.4,-2.6,2.6,0,7),t.fill(),a)t.strokeStyle="#06121f",t.lineWidth=2.8,t.lineCap="round",t.beginPath(),t.moveTo(7,-11),t.lineTo(18,-6.5),t.stroke();t.restore()}var Ac=(t,e,n)=>n+3*Math.sin(t*0.035+e*1.3)*(1-Math.exp(-(((t-Gn)/60)**2)));function _b(t,e,n){t.clearRect(0,0,Ui,K0);let i=e==="boss",s=i?92:74,r=i?18:22,a=n%gb-1,o=e==="mirror"?-1:1,l=(m)=>as(Math.min(m,Ui-m)/34),c=i?9:10.5;t.beginPath();for(let m=0;m<=Ui;m+=8)t.lineTo(m,Ac(m,n,s));let h=t.createLinearGradient(0,0,Ui,0);h.addColorStop(0,"rgba(210,250,255,0)"),h.addColorStop(0.2,"rgba(210,250,255,.75)"),h.addColorStop(0.8,"rgba(210,250,255,.75)"),h.addColorStop(1,"rgba(210,250,255,0)"),t.strokeStyle=h,t.lineWidth=2.5,t.stroke();let f=(m)=>Gn+o*(m-a)*Z0,u=_r.reduce((m,S)=>Math.min(m,Math.abs(S-a)),9),d=_r.filter((m)=>m<=a).at(-1),_=d===void 0?9:a-d,x=a<-0.1||u>0.5?0:as(1-Math.abs(u)/0.13);if(_<0.5){let m=_/0.5;t.strokeStyle=`rgba(210,250,255,${0.9*(1-m)})`,t.lineWidth=3*(1-m)+0.5,t.beginPath(),t.ellipse(Gn,s,r+26*m,(r+26*m)*0.34,0,0,7),t.stroke(),t.fillStyle="#c9f7ff";for(let S=-2;S<=2;S++)t.globalAlpha=1-m,t.beginPath(),t.arc(Gn+S*(6+18*m),s-8-(44-9*Math.abs(S))*Math.sin(m*2.6)*0.8,2.6*(1-m*0.5),0,7),t.fill();t.globalAlpha=1}for(let m of _r){let S=f(m),b=m-a,M=Math.abs(S-Gn);if(b<0||S<-12||S>Ui+12)continue;let w=l(S);if(e==="dusk"){let E=as((M-34)/34);if(E<0.9)t.save(),t.globalAlpha=0.75*(1-E)*l(S),t.setLineDash([3.5,3.5]),t.strokeStyle="#e6fbff",t.lineWidth=1.8,t.beginPath(),t.arc(S,Ac(S,n,s),c,0,7),t.stroke(),t.restore();w*=E}if(e==="ice"&&M>r+20)w*=0.34;if(t.globalAlpha=w,w>0.02)Nf(t,S,Ac(S,n,s),-o*260,0,c,t.px);t.globalAlpha=1}if(e==="echo")for(let m=0;m<2;m++){let S=(_r[m]+_r[m+1])/2,b=f(S);if(b<-12||b>Ui+12)continue;t.globalAlpha=0.55*l(b),t.fillStyle="#cbb8ff",t.strokeStyle="#efe8ff",t.lineWidth=1.8,t.beginPath(),t.arc(b,Ac(b,n,s),c*0.86,0,7),t.fill(),t.stroke(),t.globalAlpha=1;let M=Math.abs(S-a);To(t,"эхо, пропусти",Gn,30,"#dccfff",as(1.6-M/0.16))}if(e==="ice"){let m=Gn+r+14,b=t.createLinearGradient(0,s-21,0,s+21);b.addColorStop(0,"rgba(255,255,255,.96)"),b.addColorStop(0.5,"rgba(206,240,250,.74)"),b.addColorStop(1,"rgba(120,196,226,.5)"),t.fillStyle=b,t.beginPath(),t.moveTo(m,s-6.3),t.quadraticCurveTo(m+4,s-21,m+16,s-21);for(let M=m+34;M<Ui+20;M+=26)t.lineTo(M,s-21-3*Math.sin(M*0.13));t.lineTo(Ui+20,s+16.8);for(let M=Ui;M>m+14;M-=24)t.lineTo(M,s+21*(0.62+0.24*Math.sin(M*0.2)));t.closePath(),t.fill(),To(t,"капли подо льдом",248,118,"#e9fbff",1,14)}if(e==="mirror"){for(let m=0;m<3;m++){let S=0.35+0.65*as(Math.sin(n*4-m*0.9));t.globalAlpha=S,t.strokeStyle="#ffd23f",t.lineWidth=4.5,t.lineCap=t.lineJoin="round";let b=38+m*17;t.beginPath(),t.moveTo(b,40),t.lineTo(b+8,48),t.lineTo(b,56),t.stroke()}t.globalAlpha=1,To(t,"теперь слева",62,22)}t.fillStyle=`rgba(4,40,80,${0.22+0.1*x})`,t.beginPath(),t.arc(Gn,s,r,0,7),t.fill(),wo(t,Gn,s,r*(1-0.08*x),4.5+2*x,8+18*x,t.px,"255,210,63"),t.strokeStyle=x>0.3?"#fff3bd":"#ffd23f",t.lineWidth=4.5+2*x,t.beginPath(),t.arc(Gn,s,r*(1-0.08*x),0,7),t.stroke();{let m=i?0:Math.exp(-((u/0.09)**2));if(m>0.05)t.fillStyle=`rgba(141,255,176,${0.5*m})`,t.beginPath(),t.arc(Gn,s,c*1.22+2,0,7),t.fill();t.setLineDash([3.5,4]),t.strokeStyle=m>0.5?"#b9ffd0":"rgba(255,255,255,.8)",t.lineWidth=1.8,t.beginPath(),t.arc(Gn,s,c*1.22+2,0,7),t.stroke(),t.setLineDash([])}if(i){J0(t,52,34,1,"#3f9be8","#dff3ff"),J0(t,266,34,-1.12,"#33415c","#e8eef5",1);let m=92,S=224,b=(M,w,E,p)=>{t.save(),t.globalAlpha=p,t.strokeStyle=w,t.lineCap="round";for(let v=0;v<3;v++)t.lineWidth=4.5-v,t.beginPath(),t.arc(M+E*v*6-E*12,34,14-2*v,E>0?Math.PI-0.9:-0.9,E>0?Math.PI+0.9:0.9),t.stroke();t.restore()};for(let M of _r){let w=M-a;if(w>=0&&w<0.9)b(m+(S-m)*(w/0.9),"#ff6a3d",1,as((0.9-w)*8));else if(w<0&&w>-0.42)b(m+(S-m)*(-w/0.42),"#5ff2c8",-1,as((w+0.42)*5))}}let g=as(1-(_-0.1)/0.34);if(To(t,"Стучи!",i?232:Gn,i?118:30,"#8dffb0",_<0.5?g:0,19),e==="dusk"){let m=_r.find((b)=>b>a),S=m===void 0?9:(m-a)*Z0;To(t,"погасла",236,40,"#e6fbff",as(1.4-Math.abs(S-40)/22),14)}Uf(t,Gn+3,s+r+6,x)}function j0(t,e){let n=Math.min(3,devicePixelRatio||1)*1.2,i=t.getContext("2d");i.px=n,t.width=Ui*n,t.height=K0*n;let s=matchMedia("(prefers-reduced-motion:reduce)").matches,r=performance.now(),a=()=>{if(!t.isConnected)return;i.setTransform(n,0,0,n,0,0),_b(i,e,window.DEMO_T??(performance.now()-r)/1000*(s?0.6:1)),requestAnimationFrame(a)};a()}var Ff=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Ec=95,Q0=(t)=>Math.round(82+13*Ff(t.sk??0.4));function tg(t,{pct:e,fails:n=0,goal:i}){let s=e-i;t.sk=Ff((t.sk??0.4)+(s>=4?0.12:s>=0?0.06:s<-14?-0.12:s<-6?-0.06:0)-(n>1?0.05:0))}var eg=(t)=>{t.sk=Ff((t.sk??0.4)+0.1)},da=[["Планктон",0],["Рачок",120],["Рыбка",330],["Медуза",600],["Скат",920],["Дельфин",1300],["Косатка",1750],["Кашалот",2300],["Легенда океана",3100]],Rc=(t)=>He.reduce((e,n)=>e+(t.pc?.[n]||0)+((t.pc?.[n]||0)>=Ec?40:0),0);function Of(t){let e=0;while(e<da.length-1&&t>=da[e+1][1])e++;let n=da[e][1],i=da[e+1]?.[1]??n;return{i:e,name:da[e][0],next:da[e+1]?.[0],part:i>n?(t-n)/(i-n):1,left:i-t}}var pa=function(t,e){let s=t,r=Ao[e],a=null,o=0,l=null,c=[],h={},f=function(p,v){if(o=s*4+17,a=function(y){let T=Array(y);for(let A=0;A<y;A+=1){T[A]=Array(y);for(let P=0;P<y;P+=1)T[A][P]=null}return T}(o),u(0,0),u(o-7,0),u(0,o-7),x(),_(),m(p,v),s>=7)g(p);if(l==null)l=M(s,r,c);S(l,v)},u=function(p,v){for(let y=-1;y<=7;y+=1){if(p+y<=-1||o<=p+y)continue;for(let T=-1;T<=7;T+=1){if(v+T<=-1||o<=v+T)continue;if(0<=y&&y<=6&&(T==0||T==6)||0<=T&&T<=6&&(y==0||y==6)||2<=y&&y<=4&&2<=T&&T<=4)a[p+y][v+T]=!0;else a[p+y][v+T]=!1}}},d=function(){let p=0,v=0;for(let y=0;y<8;y+=1){f(!0,y);let T=Ds.getLostPoint(h);if(y==0||p>T)p=T,v=y}return v},_=function(){for(let p=8;p<o-8;p+=1){if(a[p][6]!=null)continue;a[p][6]=p%2==0}for(let p=8;p<o-8;p+=1){if(a[6][p]!=null)continue;a[6][p]=p%2==0}},x=function(){let p=Ds.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let y=0;y<p.length;y+=1){let T=p[v],A=p[y];if(a[T][A]!=null)continue;for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)if(P==-2||P==2||L==-2||L==2||P==0&&L==0)a[T+P][A+L]=!0;else a[T+P][A+L]=!1}},g=function(p){let v=Ds.getBCHTypeNumber(s);for(let y=0;y<18;y+=1){let T=!p&&(v>>y&1)==1;a[Math.floor(y/3)][y%3+o-8-3]=T}for(let y=0;y<18;y+=1){let T=!p&&(v>>y&1)==1;a[y%3+o-8-3][Math.floor(y/3)]=T}},m=function(p,v){let y=r<<3|v,T=Ds.getBCHTypeInfo(y);for(let A=0;A<15;A+=1){let P=!p&&(T>>A&1)==1;if(A<6)a[A][8]=P;else if(A<8)a[A+1][8]=P;else a[o-15+A][8]=P}for(let A=0;A<15;A+=1){let P=!p&&(T>>A&1)==1;if(A<8)a[8][o-A-1]=P;else if(A<9)a[8][15-A-1+1]=P;else a[8][15-A-1]=P}a[o-8][8]=!p},S=function(p,v){let y=-1,T=o-1,A=7,P=0,L=Ds.getMaskFunction(v);for(let D=o-1;D>0;D-=2){if(D==6)D-=1;while(!0){for(let z=0;z<2;z+=1)if(a[T][D-z]==null){let H=!1;if(P<p.length)H=(p[P]>>>A&1)==1;if(L(T,D-z))H=!H;if(a[T][D-z]=H,A-=1,A==-1)P+=1,A=7}if(T+=y,T<0||o<=T){T-=y,y=-y;break}}}},b=function(p,v){let y=0,T=0,A=0,P=Array(v.length),L=Array(v.length);for(let U=0;U<v.length;U+=1){let Y=v[U].dataCount,W=v[U].totalCount-Y;T=Math.max(T,Y),A=Math.max(A,W),P[U]=Array(Y);for(let Z=0;Z<P[U].length;Z+=1)P[U][Z]=255&p.getBuffer()[Z+y];y+=Y;let Q=Ds.getErrorCorrectPolynomial(W),K=Eo(P[U],Q.getLength()-1).mod(Q);L[U]=Array(Q.getLength()-1);for(let Z=0;Z<L[U].length;Z+=1){let lt=Z+K.getLength()-L[U].length;L[U][Z]=lt>=0?K.getAt(lt):0}}let D=0;for(let U=0;U<v.length;U+=1)D+=v[U].totalCount;let z=Array(D),H=0;for(let U=0;U<T;U+=1)for(let Y=0;Y<v.length;Y+=1)if(U<P[Y].length)z[H]=P[Y][U],H+=1;for(let U=0;U<A;U+=1)for(let Y=0;Y<v.length;Y+=1)if(U<L[Y].length)z[H]=L[Y][U],H+=1;return z},M=function(p,v,y){let T=ng.getRSBlocks(p,v),A=ig();for(let L=0;L<y.length;L+=1){let D=y[L];A.put(D.getMode(),4),A.put(D.getLength(),Ds.getLengthInBits(D.getMode(),p)),D.write(A)}let P=0;for(let L=0;L<T.length;L+=1)P+=T[L].dataCount;if(A.getLengthInBits()>P*8)throw"code length overflow. ("+A.getLengthInBits()+">"+P*8+")";if(A.getLengthInBits()+4<=P*8)A.put(0,4);while(A.getLengthInBits()%8!=0)A.putBit(!1);while(!0){if(A.getLengthInBits()>=P*8)break;if(A.put(236,8),A.getLengthInBits()>=P*8)break;A.put(17,8)}return b(A,T)};h.addData=function(p,v){v=v||"Byte";let y=null;switch(v){case"Numeric":y=vb(p);break;case"Alphanumeric":y=xb(p);break;case"Byte":y=yb(p);break;case"Kanji":y=Mb(p);break;default:throw"mode:"+v}c.push(y),l=null},h.isDark=function(p,v){if(p<0||o<=p||v<0||o<=v)throw p+","+v;return a[p][v]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=ng.getRSBlocks(p,r),y=ig();for(let A=0;A<c.length;A++){let P=c[A];y.put(P.getMode(),4),y.put(P.getLength(),Ds.getLengthInBits(P.getMode(),p)),P.write(y)}let T=0;for(let A=0;A<v.length;A++)T+=v[A].dataCount;if(y.getLengthInBits()<=T*8)break}s=p}f(!1,d())},h.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let y="";y+='<table style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: "+v+"px;",y+='">',y+="<tbody>";for(let T=0;T<h.getModuleCount();T+=1){y+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)y+='<td style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: 0px;",y+=" width: "+p+"px;",y+=" height: "+p+"px;",y+=" background-color: ",y+=h.isDark(T,A)?"#000000":"#ffffff",y+=";",y+='"/>';y+="</tr>"}return y+="</tbody>",y+="</table>",y},h.createSvgTag=function(p,v,y,T){let A={};if(typeof arguments[0]=="object")A=arguments[0],p=A.cellSize,v=A.margin,y=A.alt,T=A.title;p=p||2,v=typeof v>"u"?p*4:v,y=typeof y==="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-description":null,T=typeof T==="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-title":null;let P=h.getModuleCount()*p+v*2,L,D,z,H,U="",Y;Y="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=!A.scalable?' width="'+P+'px" height="'+P+'px"':"",U+=' viewBox="0 0 '+P+" "+P+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=T.text||y.text?' role="img" aria-labelledby="'+w([T.id,y.id].join(" ").trim())+'"':"",U+=">",U+=T.text?'<title id="'+w(T.id)+'">'+w(T.text)+"</title>":"",U+=y.text?'<description id="'+w(y.id)+'">'+w(y.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="';for(z=0;z<h.getModuleCount();z+=1){H=z*p+v;for(L=0;L<h.getModuleCount();L+=1)if(h.isDark(z,L))D=L*p+v,U+="M"+D+","+H+Y}return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let y=h.getModuleCount()*p+v*2,T=v,A=y-v;return Tb(y,y,function(P,L){if(T<=P&&P<A&&T<=L&&L<A){let D=Math.floor((P-T)/p),z=Math.floor((L-T)/p);return h.isDark(z,D)?0:1}else return 1})},h.createImgTag=function(p,v,y){p=p||2,v=typeof v>"u"?p*4:v;let T=h.getModuleCount()*p+v*2,A="";if(A+="<img",A+=' src="',A+=h.createDataURL(p,v),A+='"',A+=' width="',A+=T,A+='"',A+=' height="',A+=T,A+='"',y)A+=' alt="',A+=w(y),A+='"';return A+="/>",A};let w=function(p){let v="";for(let y=0;y<p.length;y+=1){let T=p.charAt(y);switch(T){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=T;break}}return v},E=function(p){p=typeof p>"u"?2:p;let y=h.getModuleCount()*1+p*2,T=p,A=y-p,P,L,D,z,H,U={"██":"█","█ ":"▀"," █":"▄","  ":" "},Y={"██":"▀","█ ":"▀"," █":" ","  ":" "},W="";for(P=0;P<y;P+=2){D=Math.floor((P-T)/1),z=Math.floor((P+1-T)/1);for(L=0;L<y;L+=1){if(H="█",T<=L&&L<A&&T<=P&&P<A&&h.isDark(D,Math.floor((L-T)/1)))H=" ";if(T<=L&&L<A&&T<=P+1&&P+1<A&&h.isDark(z,Math.floor((L-T)/1)))H+=" ";else H+="█";W+=p<1&&P+1>=A?Y[H]:U[H]}W+=`
`}if(y%2&&p>0)return W.substring(0,W.length-y-1)+Array(y+1).join("▀");return W.substring(0,W.length-1)};return h.createASCII=function(p,v){if(p=p||1,p<2)return E(v);p-=1,v=typeof v>"u"?p*2:v;let y=h.getModuleCount()*p+v*2,T=v,A=y-v,P,L,D,z,H=Array(p+1).join("██"),U=Array(p+1).join("  "),Y="",W="";for(P=0;P<y;P+=1){D=Math.floor((P-T)/p),W="";for(L=0;L<y;L+=1){if(z=1,T<=L&&L<A&&T<=P&&P<A&&h.isDark(D,Math.floor((L-T)/p)))z=0;W+=z?H:U}for(D=0;D<p;D+=1)Y+=W+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(p,v){v=v||2;let y=h.getModuleCount();for(let T=0;T<y;T++)for(let A=0;A<y;A++)p.fillStyle=h.isDark(T,A)?"black":"white",p.fillRect(A*v,T*v,v,v)},h};pa.stringToBytes=function(t){let e=[];for(let n=0;n<t.length;n+=1){let i=t.charCodeAt(n);e.push(i&255)}return e};pa.createStringToBytes=function(t,e){let n=function(){let s=bb(t),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};while(!0){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),d=h<<8|f;o[u]=d,a+=1}if(a!=e)throw a+" != "+e;return o}(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=n[s.charAt(a)];if(typeof l=="number")if((l&255)==l)r.push(l);else r.push(l>>>8),r.push(l&255);else r.push(63)}}return r}};var Dn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ao={L:1,M:0,Q:3,H:2},Ls={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ds=function(){let t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=21522,s={},r=function(a){let o=0;while(a!=0)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;while(r(o)-r(1335)>=0)o^=1335<<r(o)-r(1335);return(a<<10|o)^21522},s.getBCHTypeNumber=function(a){let o=a<<12;while(r(o)-r(7973)>=0)o^=7973<<r(o)-r(7973);return a<<12|o},s.getPatternPosition=function(a){return t[a-1]},s.getMaskFunction=function(a){switch(a){case Ls.PATTERN000:return function(o,l){return(o+l)%2==0};case Ls.PATTERN001:return function(o,l){return o%2==0};case Ls.PATTERN010:return function(o,l){return l%3==0};case Ls.PATTERN011:return function(o,l){return(o+l)%3==0};case Ls.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ls.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ls.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ls.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Eo([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Eo([1,Ns.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Dn.MODE_NUMBER:return 10;case Dn.MODE_ALPHA_NUM:return 9;case Dn.MODE_8BIT_BYTE:return 8;case Dn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Dn.MODE_NUMBER:return 12;case Dn.MODE_ALPHA_NUM:return 11;case Dn.MODE_8BIT_BYTE:return 16;case Dn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Dn.MODE_NUMBER:return 14;case Dn.MODE_ALPHA_NUM:return 13;case Dn.MODE_8BIT_BYTE:return 16;case Dn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let d=0,_=a.isDark(f,u);for(let x=-1;x<=1;x+=1){if(f+x<0||o<=f+x)continue;for(let g=-1;g<=1;g+=1){if(u+g<0||o<=u+g)continue;if(x==0&&g==0)continue;if(_==a.isDark(f+x,u+g))d+=1}}if(d>5)l+=3+d-5}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let d=0;if(a.isDark(f,u))d+=1;if(a.isDark(f+1,u))d+=1;if(a.isDark(f,u+1))d+=1;if(a.isDark(f+1,u+1))d+=1;if(d==0||d==4)l+=3}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)if(a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6))l+=40;for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)if(a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f))l+=40;let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)if(a.isDark(u,f))c+=1;let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s}(),Ns=function(){let t=Array(256),e=Array(256);for(let i=0;i<8;i+=1)t[i]=1<<i;for(let i=8;i<256;i+=1)t[i]=t[i-4]^t[i-5]^t[i-6]^t[i-8];for(let i=0;i<255;i+=1)e[t[i]]=i;let n={};return n.glog=function(i){if(i<1)throw"glog("+i+")";return e[i]},n.gexp=function(i){while(i<0)i+=255;while(i>=256)i-=255;return t[i]},n}(),Eo=function(t,e){if(typeof t.length>"u")throw t.length+"/"+e;let n=function(){let s=0;while(s<t.length&&t[s]==0)s+=1;let r=Array(t.length-s+e);for(let a=0;a<t.length-s;a+=1)r[a]=t[a+s];return r}(),i={};return i.getAt=function(s){return n[s]},i.getLength=function(){return n.length},i.multiply=function(s){let r=Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Ns.gexp(Ns.glog(i.getAt(a))+Ns.glog(s.getAt(o)));return Eo(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Ns.glog(i.getAt(0))-Ns.glog(s.getAt(0)),a=Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Ns.gexp(Ns.glog(s.getAt(o))+r);return Eo(a,0).mod(s)},i},ng=function(){let t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},n={},i=function(s,r){switch(r){case Ao.L:return t[(s-1)*4+0];case Ao.M:return t[(s-1)*4+1];case Ao.Q:return t[(s-1)*4+2];case Ao.H:return t[(s-1)*4+3];default:return}};return n.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let d=0;d<h;d+=1)l.push(e(f,u))}return l},n}(),ig=function(){let t=[],e=0,n={};return n.getBuffer=function(){return t},n.getAt=function(i){let s=Math.floor(i/8);return(t[s]>>>7-i%8&1)==1},n.put=function(i,s){for(let r=0;r<s;r+=1)n.putBit((i>>>s-r-1&1)==1)},n.getLengthInBits=function(){return e},n.putBit=function(i){let s=Math.floor(e/8);if(t.length<=s)t.push(0);if(i)t[s]|=128>>>e%8;e+=1},n},vb=function(t){let e=Dn.MODE_NUMBER,n=t,i={};i.getMode=function(){return e},i.getLength=function(a){return n.length},i.write=function(a){let o=n,l=0;while(l+2<o.length)a.put(s(o.substring(l,l+3)),10),l+=3;if(l<o.length){if(o.length-l==1)a.put(s(o.substring(l,l+1)),4);else if(o.length-l==2)a.put(s(o.substring(l,l+2)),7)}};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},xb=function(t){let e=Dn.MODE_ALPHA_NUM,n=t,i={};i.getMode=function(){return e},i.getLength=function(r){return n.length},i.write=function(r){let a=n,o=0;while(o+1<a.length)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;if(o<a.length)r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;else if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;else switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},yb=function(t){let e=Dn.MODE_8BIT_BYTE,n=t,i=pa.stringToBytes(t),s={};return s.getMode=function(){return e},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},Mb=function(t){let e=Dn.MODE_KANJI,n=t,i=pa.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("友",38726);let s=i(t),r={};return r.getMode=function(){return e},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;while(l+1<o.length){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},sg=function(){let t=[],e={};return e.writeByte=function(n){t.push(n&255)},e.writeShort=function(n){e.writeByte(n),e.writeByte(n>>>8)},e.writeBytes=function(n,i,s){i=i||0,s=s||n.length;for(let r=0;r<s;r+=1)e.writeByte(n[r+i])},e.writeString=function(n){for(let i=0;i<n.length;i+=1)e.writeByte(n.charCodeAt(i))},e.toByteArray=function(){return t},e.toString=function(){let n="";n+="[";for(let i=0;i<t.length;i+=1){if(i>0)n+=",";n+=t[i]}return n+="]",n},e},Sb=function(){let t=0,e=0,n=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;else if(o<26)return 65+o;else if(o<52)return 97+(o-26);else if(o<62)return 48+(o-52);else if(o==62)return 43;else if(o==63)return 47;else throw"n:"+o};return s.writeByte=function(o){t=t<<8|o&255,e+=8,n+=1;while(e>=6)r(t>>>e-6),e-=6},s.flush=function(){if(e>0)r(t<<6-e),t=0,e=0;if(n%3!=0){let o=3-n%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},bb=function(t){let e=t,n=0,i=0,s=0,r={};r.read=function(){while(s<8){if(n>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(n);if(n+=1,l=="=")return s=0,-1;else if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;else if(97<=o&&o<=122)return o-97+26;else if(48<=o&&o<=57)return o-48+52;else if(o==43)return 62;else if(o==47)return 63;else throw"c:"+o};return r},wb=function(t,e){let n=t,i=e,s=Array(t*e),r={};r.setPixel=function(c,h,f){s[h*n+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(n),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(n),c.writeShort(i),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;while(f.length-u>255)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,d={};return d.write=function(_,x){if(_>>>x!=0)throw"length over";while(f+x>=8)h.writeByte(255&(_<<f|u)),x-=8-f,_>>>=8-f,u=0,f=0;u=_<<f|u,f=f+x},d.flush=function(){if(f>0)h.writeByte(u)},d},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,d=l();for(let S=0;S<h;S+=1)d.add(String.fromCharCode(S));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(f));let _=sg(),x=a(_);x.write(h,u);let g=0,m=String.fromCharCode(s[g]);g+=1;while(g<s.length){let S=String.fromCharCode(s[g]);if(g+=1,d.contains(m+S))m=m+S;else{if(x.write(d.indexOf(m),u),d.size()<4095){if(d.size()==1<<u)u+=1;d.add(m+S)}m=S}}return x.write(d.indexOf(m),u),x.write(f,u),x.flush(),_.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},Tb=function(t,e,n){let i=wb(t,e);for(let o=0;o<e;o+=1)for(let l=0;l<t;l+=1)i.setPixel(l,o,n(l,o));let s=sg();i.write(s);let r=Sb(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},rg=pa,rE=pa.stringToBytes;var us=/[?&]final\b/.test(location.search),it=(t)=>document.querySelector(t),Lt=()=>performance.now()/1000,qe=(t)=>new Promise((e)=>setTimeout(e,t*1000)),Me=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Ab=(t)=>1+2.7*(t-1)**3+1.7*(t-1)**2,Eb=(t,e,n,i)=>t%10===1&&t%100!==11?e:t%10>1&&t%10<5&&(t%100<12||t%100>14)?n:i,wn=window.Telegram?.WebApp&&Telegram.WebApp.platform!=="unknown"?Telegram.WebApp:null;if(wn){wn.ready(),wn.expand();for(let t of[()=>wn.setHeaderColor("#1487b8"),()=>wn.setBackgroundColor("#0a4d82"),()=>wn.disableVerticalSwipes()])try{t()}catch(e){}}var ga=!wn&&/iPhone/.test(navigator.userAgent)?Object.assign(document.createElement("label"),{innerHTML:'<input type="checkbox" switch>',ariaHidden:"true"}):null;if(ga)ga.style.cssText="position:fixed;left:-99px;opacity:0;pointer-events:none",document.body.append(ga);var $e=k0(wn,ga&&(()=>ga.click()),it("#edge"),()=>st.v.vib!==0),ds=(t)=>t==="ok"?$e.win():t==="heavy"?$e.ouch():$e.touch(),Lc=0,On=()=>st.v.ease||0,ag=(t)=>{if(t=Math.max(0,Math.min(3,t)),t!==On())st.v.ease=t,st.put()},Dc=()=>1+0.14*On(),Bf=0,Po=(t,e)=>{if(t){if(e&&!Lc)ag(On()-1);Lc=0}else if(++Lc%2===0)ag(On()+1);if(Bf=t?Bf+1:0,t&&Bf===3)$e.flow=1,hi("Ты в потоке!");else if(!t&&$e.flow)$e.flow=0},st=F0(wn);st.load();if(fn)be.load();var vn,Ut=p0(it("#gl"),innerWidth,innerHeight,Math.min(2,devicePixelRatio||1)),he=new ho(Ut.scene),Fi=new If(Ut.scene,Ut.cam),hs=new Mf(Ut),Sr=new ae(new si(2,2),new We({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uA:{value:0}},vertexShader:"varying float y;void main(){y=uv.y;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float y;uniform float uA;void main(){gl_FragColor=vec4(vec3(3.,34.,72.)/255.,uA*mix(.38,.56,smoothstep(0.,1.,y)));}"})),ks=it("#hud"),gt=ks.getContext("2d"),Rr={},Qe=Ze.find((t)=>t.id===st.v.hero&&Ln(st.v,t.id))||Ze[0],tt;function Cr(t){if(Qe=t,tt)Ut.scene.remove(tt.g),tt.root.rotation.set(0,0,0);tt=Rr[t.s]||=new li({species:t.s}),tt.u.uSil.value=0,tt.gT=qc(),tt.setMood("calm"),Ut.scene.add(tt.g)}var qc=()=>Ln(st.v,"sivyi")?1:(st.v.zone||0)/5;Cr(Qe);Sr.frustumCulled=!1;Sr.renderOrder=999;Ut.scene.add(Sr);var jt=1,Yt=1,Xe=1,ci=[],Ft="home",G={};function Ma(){jt=innerWidth,Yt=wn?.viewportStableHeight?Math.min(innerHeight,wn.viewportStableHeight):innerHeight,Xe=Math.min(2,devicePixelRatio||1),Ut.size(jt,Yt,Xe),hs.size(jt,Yt,Xe),ks.width=jt*Xe,ks.height=Yt*Xe,ks.style.width=jt+"px",ks.style.height=Yt+"px",he.u.uAsp.value=jt/Yt,he.set(he.d),he.pu.uPx.value=Xe;let t=jt>Yt*1.1,e=t&&Yt<540,n=!t&&Yt<600,i=e||n,s=e?30:Me(Math.min(jt,Yt)*0.082,34,54);G={r:s,R:s,wide:t,low:e,short:n,cx:jt/2,dx:jt/2,lane:Yt*(e?0.635:t?0.6:0.61),lw:Math.min(e?jt*0.46:jt-76,560)},G.top=G.lane-(i?64:84),G.bot=G.lane+(i?46:70),G.dy=G.ry=Ft==="talk"?G.bot+s+(i?14:34):G.lane,G.cap=Ft==="talk"?G.top-34:G.lane+(i?68:94);let r=it("#glass").style;if(r.left=G.cx-G.lw/2-30+"px",r.width=G.lw+60+"px",r.top=G.top+"px",r.height=G.bot-G.top+"px",it("#cap").style.top=(Ft==="guess"?Yt*(t?0.6:n?0.43:te?0.515:0.4):G.cap-16)+"px",document.body.classList.toggle("wide",t),document.body.classList.toggle("low",e),document.body.classList.toggle("short",n),document.documentElement.style.setProperty("--cut",innerHeight-Yt+"px"),te&&(Ft==="boss"||Ft==="guess"))return Rb(t);if(tn&&Ft==="card")return tt.g.scale.setScalar(1),tn.g.scale.setScalar(1),sw(t);tt.g.scale.setScalar(1);let a=e&&(Ft==="crew"||Ft==="card"),o=e?Ft==="home"?40:46:t?58:n?58:Ft==="home"?92:66,l=a?Yt*0.97:Ft==="home"?Yt*(e?0.68:n?0.68:t?0.7:0.76):Ft==="guess"?Yt*(t?0.58:0.4):Ft==="card"?Yt*(n?0.42:0.55):Ft==="crew"?Yt*(Oc?0.46:n?0.5:0.62):Ft==="talk"?G.top+30:G.lane+(e?14:t?26:40),c=1-(o+(l-o)*(Ft==="home"?t?0.6:0.62:0.52))/Yt;if(Ut.place(tt.g,{cy:c,fit:(a?0.43:t?0.8:1)*(tt.sp.tusk?0.84:1),maxH:Math.max(0.16,(l-o)/Yt*(tt.sp.ring?0.8:0.92))}),tt.sp.ring)tt.g.scale.multiplyScalar(0.86),tt.g.position.y-=Math.tan(Ut.cam.fov*Math.PI/360)*Ut.D*2*(l-o)/Yt*(Ft==="home"?-0.07:0.055);G.sx=a?-Math.tan(Ut.cam.fov*Math.PI/360)*Ut.D*Ut.cam.aspect*0.5:0,tt.g.position.x+=G.sx,Xc()}function Rb(t){let e=Ft==="guess",n=G.low?40:78,i=e?Yt*(t?0.56:0.37):t?G.top+(G.low?40:14):G.top-Me(Yt*0.085,50,80),s=1-(n+(i-n)*0.5)/Yt;Ut.place(te.w.g,{yaw:Math.PI+0.86,cy:s,fit:(t?0.72:1)*(te.B.fit||1),maxH:Math.max(0.16,(i-n)/Yt*0.94)}),te.w.g.scale.setScalar(te.w.sp.scale),G.sx=0,te.x=te.w.g.position.x;let r=Math.tan(Ut.cam.fov*Math.PI/360)*(Ut.D-1.5),a=t?G.low?0.13:0.15:0.2,o=t?e?0.5:(G.top+(G.low?10:-6))/Yt:e?0.425:(G.top-Me(Yt*0.035,18,34))/Yt;tt.g.scale.setScalar(Me(r*Ut.cam.aspect/3.2*(t?0.22:0.4),0.2,t?0.5:0.6)),tt.g.rotation.set(0.1,-0.62,0),tt.g.position.set(r*Ut.cam.aspect*(2*a-1),Ut.cam.position.y+r*(1-2*o),1.5),Xc()}function Xc(){let t=Math.tan(Ut.cam.fov*Math.PI/360)*Ut.D,e=Math.min(Ut.cam.aspect,1.1),n=G.wide?Math.min(Ut.cam.aspect*0.8,1.55):e,i=tt.g.position.y,s=Ft==="crew"||Ft==="map"||G.low&&Ft==="card"||!!te&&(Ft==="boss"||Ft==="guess");ci.forEach((r)=>{r.g.visible=!s;let a=uc[r.i];r.home=new B(G.sx+a.at[0]*t*n*(G.wide?1.12:1),Math.min(i+a.at[1]*t*(G.wide?0.62:e*1.12),Ut.cam.position.y+t*(1-2*(G.low?70:128)/Yt)),a.at[2]-(G.wide?2.2:0)),r.sc=a.s*t*e/(G.wide?4:3.3),r.g.scale.setScalar(r.sc)})}function gg(t,e){if(ci.some((s)=>s.i===t))return;let n=uc[t].mk();Ut.scene.add(n);let i={i:t,g:n,j:0,t0:e?Lt():-9};return ci.push(i),Xc(),n.position.copy(i.home),i}var Cb=!!(wn||navigator.vibrate||ga),Fc=m0(()=>["play","guess","boss"].includes(Ft)),Oc=!1,_g=-9,Oi=null,_n=(t)=>{if(Ft=t,document.body.dataset.v=t,document.body.classList.toggle("duo",!!tn),it("#home").hidden=t!=="home",it("#bar").hidden=t==="home",it("#map").hidden=t!=="map",it("#crew").hidden=t!=="crew",t!=="crew"&&Oi)Oi=null,Cr(Qe);it("#move").hidden=t!=="move";let e=it("#card");t==="card"?e.dataset.glass="regular":delete e.dataset.glass;for(let i in Rr)Rr[i].g.visible=t!=="map";if(t!=="map")he.rush=0,it("#map").onscroll=null;let n=["play","guess","boss"].includes(t);if(it("#hint").hidden=t!=="play",it("#ear").hidden=!n,it("#music").hidden=n,it("#vib").hidden=t!=="home"||!Cb,it("#tomove").hidden=t!=="home"||fn,t!==_n.v)Fc.close();if(_n.v=t,Fc.fit(),!["play"].includes(t))it("#skip").hidden=it("#snail").hidden=!0;if(!["card","guess"].includes(t))it("#card").hidden=!0;if(nw(),t!=="card")it("#card").classList.remove("rule");Ma()},Bc=(t)=>`<svg class="i" viewBox="0 0 28 28" aria-hidden="true"><use href="#i-${t}"/></svg>`,va=(t,e)=>it(t+" b").innerHTML=e;addEventListener("click",(t)=>{let e=t.target.closest?.("button")?.getBoundingClientRect();if(e)document.body.style.setProperty("--ox",e.left+e.width/2+"px"),document.body.style.setProperty("--oy",e.bottom+"px")},!0);var vg=(t)=>t.replace(/-/g,"⁠-⁠"),ge=(t,e)=>{let n=it("#cap");if(n.textContent=t?vg(t):n.textContent,n.classList.toggle("on",!!t),clearTimeout(ge.t),t&&!e)ge.t=setTimeout(()=>n.classList.remove("on"),2600)},zf={},xg={talk:[5,3,15],yay:[4,3,12],shrug:[4,3,12],sad:[4,3,12]};for(let t in xg)zf[t]=new Image,zf[t].src=`assets/crab_${t}.webp`;var F={on:!1,soft:null,ez:0,ezT:0,m:null,t:[],fill:[],hid:!1,lit:-1,mine:null,run:null,marks:[],own:[],V:200},Kn=[],br=[],yr={m:"talk",t:0},$c=-9,Ce=!1,cs=0,yi=(t)=>{yr.m=t,yr.t=Lt()},yg=()=>Ft!=="talk"&&!F.mine,Mg=()=>F.soft?.stand>0||Qt.wait||xe&&!xe.free&&!xe.taps.length&&!Nn&&Ce,Sg=(t)=>F.soft?F.soft.u:F.run?t-F.run+(F.ez||0)*Math.exp(-(t-F.ezT)*14):Mg()?0:null,os=(t,e)=>{let n=t-G.cx,i=1-Math.exp(-((n/130)**2));return G.lane+i*((G.low?6:9)*Math.sin(n*0.0105+e*1.1)+4*Math.sin(n*0.023-e*1.7))},Yc=(t)=>{if(yg())return G.lane;if(!F.m||F.hid)return G.lane;let e=F.m.notes,n=Math.min(...e),i=Math.max(...e);return G.lane-(e[Math.min(t,e.length-1)]-(n+i)/2)/Math.max(4,i-n)*Me(Yt*0.045,18,38)},zs=[],Pb=["#ffffff","#c9f7ff","#7fe6ff","#58f0e0"];function kc(t,e,n=1,i=9,s=!1){zs.push({X:t,Y:e,t:Lt(),k:n});for(let r=0;r<i;r++){let a=i>1?r/(i-1)*2-1:0,o=(120+70*Math.random())*n;br.push({X:t+a*7*n,Y:e-2,vx:a*105*n+(Math.random()-0.5)*24,vy:-o*(1.15-0.55*a*a),t:Lt()-0.18,r:(2.2+Math.random()*3.4)*Math.sqrt(n),c:s&&r%3===0?"#ffe27a":Pb[r%4],g:640})}}function bg(t,e){for(let n=zs.length;n--;){let i=zs[n],s=(e-i.t)/0.75;if(s>=1){zs.splice(n,1);continue}for(let r=0;r<2;r++){let a=s-r*0.16;if(a<=0)continue;let o=(8+40*(1-(1-a)**2))*i.k;t.strokeStyle=`rgba(200,248,255,${0.85*(1-a)})`,t.lineWidth=3.4*(1-a)+0.6,t.beginPath(),t.ellipse(i.X,i.Y,o,o*0.3,0,0,7),t.stroke()}}}var Nc=-1,wr=[],Os=(t,e,n="")=>{window.SAID?.push([Lt(),t]),wr.length=0,wr.push({s:t,c:e,sub:n,t:Lt()})},Zc=0.1,Ib=(t,e)=>{let n=9,i=0;F.t.forEach((r,a)=>{if(Math.abs(t-r)<Math.abs(n))n=t-r,i=a});let s=t-F.t[e];return Math.abs(n)>Zc&&Math.abs(s)<0.45?[s,e]:[n,i]},Lb=(t)=>Cs(t).map((e,n)=>Me(0.24*Math.min(t[n-1]??9,t[n]??9),Zc,0.2)),Db=(t,e)=>Math.abs(t)<=(F.tol?.[e]??Zc),xi=null,zc=0,ma=0,wg=()=>Jn[xa].tw,Nb=()=>On()>1||Qt.train?1:0,Jf=()=>wg()==="mirror"?-1:1;function ls(t,e){let n=wg(),i=Jf(),s=Nb(),r=window.SEE&&{tw:n,u:null,talking:!!Nn,train:!!Qt.train,ease:On(),k:He[ya],drops:[],ghosts:0,cx:G.cx,R:G.R},a=Sg(e),o=Math.max(cs,F.on?0.55:0),l=F.t.length,c=(v)=>Me(Math.min(v,jt-v)/90);if(ls.key!==jt+","+G.lane){ls.key=jt+","+G.lane;let v=ls.g=t.createLinearGradient(0,0,jt,0);v.addColorStop(0,"rgba(210,250,255,0)"),v.addColorStop(0.16,"rgba(210,250,255,.75)"),v.addColorStop(0.84,"rgba(210,250,255,.75)"),v.addColorStop(1,"rgba(210,250,255,0)");let y=ls.f=t.createLinearGradient(0,G.lane-8,0,G.lane+64);y.addColorStop(0,"rgba(120,225,255,.26)"),y.addColorStop(1,"rgba(120,225,255,0)")}t.beginPath(),t.moveTo(-5,os(-5,e));for(let v=10;v<=jt+10;v+=15)t.lineTo(v,os(v,e));t.strokeStyle=ls.g,t.lineWidth=3,t.stroke(),t.lineTo(jt+10,G.lane+70),t.lineTo(-5,G.lane+70),t.closePath(),t.fillStyle=ls.f,t.fill(),bg(t,e);let h=l>1?$e.accents(F.t.slice(1).map((v,y)=>v-F.t[y])):[2],f=l>1?Math.min(...F.t.slice(1).map((v,y)=>v-F.t[y]))*F.V:80,u=Me(f*0.22,8,G.low?13:Math.max(17,G.R*0.38));for(let[v,y]of F.own.entries()){let T=G.cx-i*(e-y)*F.V;if(T<-20||T>jt+20)continue;t.globalAlpha=0.85*c(T);let A=1;if(F.run&&!F.hid){let P=v&&F.bads?.[v]||0;if(A=!P,P&&Math.abs(P)<0.5){let L=T-i*P*F.V;t.strokeStyle="#ffb45e",t.lineWidth=3,t.lineCap="round",t.beginPath(),t.moveTo(T,os(T,e)+G.R+(G.low?6:14)),t.lineTo(L,os(L,e)+u*0.8),t.stroke()}}t.fillStyle=A?"#ffd23f":"#ff9a4d",t.beginPath(),t.arc(T,os(T,e)+G.R+(G.low?6:14),4.5,0,7),t.fill()}if(t.globalAlpha=1,a!==null&&!F.hid)for(let v=l;v--;){let y=G.cx+i*(F.t[v]-a)*F.V,T=F.fill[v],A=a-F.t[v];if(y<-40||y>jt+40)continue;let P=os(y,e),L=u*(h[v]>1?1.22:0.92),D=c(y)*(A>0.12&&!T&&!Nn?Math.max(0,0.75-(A-0.12)*1.6):1)*(n==="dusk"&&A<0&&a>0?Me((-A*F.V-G.R*1.1)/90,s*0.38):n==="ice"&&A<0?Me(1-(-A*F.V-G.R*2.3)/26,0.1+s*0.28):1);if(r?.drops.push([y-G.cx,D/(c(y)||1),A,T?1:0]),D<=0)continue;if(t.globalAlpha=D,T||Nn&&A>0)Gc(y,P,L*0.9,!0,0,Nn?"#58f0e0":null);else if(a===0||F.soft?.stand)Gc(y,P+2.5*Math.sin(e*3+v),L,!0,v!==(F.soft?.i||0)?0:0.16*(1+Math.sin(e*6)),"#58f0e0");else Nf(t,y,P,-i*Math.min(420,F.V*1.4),0,L,Xe);t.globalAlpha=1}if(a!==null&&!F.hid&&n==="echo")for(let v=0;v<l-1;v++){let y=F.t[v+1]-F.t[v];if(y<0.34)continue;let T=F.t[v]+y*0.52,A=G.cx+(T-a)*F.V;if(A<-20||A>jt+20)continue;if(r)r.ghosts++;t.globalAlpha=0.3*c(A),t.fillStyle="#cbb8ff",t.strokeStyle="rgba(235,225,255,.9)",t.lineWidth=1.6,t.beginPath(),t.arc(A,os(A,e)-3,u*0.8,0,7),t.fill(),t.stroke(),t.globalAlpha=1}if(r)r.u=a,SEE(r);if(n==="ice"&&a!==null){let v=G.cx+G.R*2.1,y=G.low?26:38,T=(P)=>os(P,e)-y*0.62,A=t.createLinearGradient(0,G.lane-y,0,G.lane+y);A.addColorStop(0,"rgba(255,255,255,.95)"),A.addColorStop(0.45,"rgba(206,240,250,.90)"),A.addColorStop(1,"rgba(120,196,226,.55)"),t.globalAlpha=1-s*0.45,t.fillStyle=A,t.beginPath(),t.moveTo(v,T(v)+8),t.quadraticCurveTo(v+6,T(v),v+22,T(v));for(let P=v+40;P<jt+60;P+=46)t.lineTo(P,T(P)-5*Math.sin(P*0.07));t.lineTo(jt+60,G.lane+y);for(let P=jt+40;P>v+20;P-=38)t.lineTo(P,os(P,e)+y*(0.62+0.22*Math.sin(P*0.11)));t.quadraticCurveTo(v+2,G.lane+y*0.5,v,T(v)+8),t.fill(),t.strokeStyle="rgba(255,255,255,.95)",t.lineWidth=2.5,t.beginPath(),t.moveTo(v+10,T(v)+2);for(let P=v+40;P<jt+60;P+=46)t.lineTo(P,T(P)-5*Math.sin(P*0.07));t.stroke(),t.globalAlpha=1}if(a!==null&&F.run&&!F.hid){let v=-1;while(v<l-1&&F.t[v+1]<=a)v++;if(v>Nc&&a<(F.t.at(-1)||0)+0.4){if(Nn)kc(G.cx,G.lane,h[v]>1?1.35:1,10);else if(!F.fill[v])zs.push({X:G.cx,Y:G.lane,t:e,k:0.8})}Nc=v}else Nc=-1;let d=F.soft,_=Me(1-(e-$c)*6),x=Mg()&&!Nn,g=zc>0.5,m=Math.exp(-(e-Hf)*5)*Me((e-Hf)*14),S=a!==null&&(F.run||d)&&!F.hid?Math.min(...F.t.map((v,y)=>F.fill[y]?9:Math.abs(v-a))):9,b=g?0:Math.exp(-((S/0.09)**2)),M=G.R*(1-0.1*_+0.05*b+0.22*m+(x?0.06*Math.sin(e*6):0));if(t.globalAlpha=o*(1-0.5*zc),t.fillStyle=`rgba(4,40,80,${0.2+0.1*_})`,t.beginPath(),t.arc(G.cx,G.lane,M,0,7),t.fill(),!g)wo(t,G.cx,G.lane,M,5.5+2.5*_,x?30+14*Math.sin(e*6):10+26*Math.max(_,b),Xe,"255,210,63");if(t.strokeStyle=g?"#bfeeff":d&&e-d.miss<0.3?"#9fb6c4":_>0.05?"#fff3bd":"#ffd23f",t.lineWidth=g?2.5:5.5+2.5*_,t.beginPath(),t.arc(G.cx,G.lane,M,0,7),t.stroke(),!g)t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=2.6,t.beginPath(),t.arc(G.cx,G.lane,M-7,3.7,5.2),t.stroke(),t.beginPath(),t.arc(G.cx,G.lane,M-7,0.75,1.35),t.stroke();let w=u*1.22+3,E=n&&!s?0.07:Me(0.3*f/F.V,0.07,0.15),p=g?0:x?0.6+0.4*Math.sin(e*6):S>1?0:Math.max(...F.t.map((v,y)=>F.fill[y]?0:Math.exp(-(((v-a)/(v>a?E:0.07))**2))));if(p>0.05)t.fillStyle=`rgba(120,255,165,${0.55*p})`,t.beginPath(),t.arc(G.cx,G.lane,M-3,0,7),t.fill();if(!g)t.setLineDash([4,5]),t.strokeStyle=p>0.5?"#b9ffd0":"rgba(255,255,255,.8)",t.lineWidth=2.2,t.beginPath(),t.arc(G.cx,G.lane,w,0,7),t.stroke(),t.setLineDash([]);if(F.hid&&l>5&&!g){let v=F.fill.filter(Boolean).length;for(let y=0;y<l;y++){let T=-Math.PI/2+y/l*Math.PI*2;t.fillStyle=y<v?"#ffd23f":"rgba(255,255,255,.55)",t.beginPath(),t.arc(G.cx+Math.cos(T)*(G.R+13),G.lane+Math.sin(T)*(G.R+13),y<v?4.2:3,0,7),t.fill()}}if(xi&&e-xi.t<1.1){let v=(e-xi.t)/1.1,y=G.cx-i*Me(xi.d*F.V,-jt/2+24,jt/2-24),T=Math.sign(y-G.cx),A=Math.abs(y-G.cx);t.globalAlpha=1-v**3,t.fillStyle="rgba(255,150,60,.35)",t.strokeStyle="#ffb45e",t.lineWidth=3,t.beginPath(),t.arc(y,G.lane,u,0,7),t.fill(),t.stroke();let P=xi.d<0?y-T*(u+3):G.cx+T*(w+2),L=xi.d<0?G.cx+T*(w+2):y-T*(u+3),D=Math.sign(L-P);if(A>w+u+14)t.lineCap=t.lineJoin="round",t.lineWidth=3.5,t.beginPath(),t.moveTo(P,G.lane),t.lineTo(L,G.lane),t.moveTo(L-D*8,G.lane-7),t.lineTo(L,G.lane),t.lineTo(L-D*8,G.lane+7),t.stroke()}t.globalAlpha=1;{if(ma=x&&!d?ma+Math.min(0.1,e-(ls.at??e)):0,ls.at=e,ma>3&&ma<3.2&&st.v.zone<1)it("#cap").classList.remove("on");let v=d?d.hand:Me((ma-3)*3)*(st.v.zone<1),y=d?d.stand-0.15:ma-3.4;if(v>0.02){let T=y>0?y%Eg:9;t.save(),t.globalAlpha=v*(y>0?1:0.5),t.translate(G.cx+G.R*0.34,G.lane+G.R*0.62),t.scale(G.R/25,G.R/25),Uf(t,0,0,T<0.34?Math.sin(T/0.34*Math.PI):0),t.restore()}}for(let v of wr){let y=(e-v.t)/(v.sub?1.1:0.75);if(y>1)continue;t.globalAlpha=1-y**3,fa(t,`${v.s}${v.c}${G.low}${document.fonts?.status}`,G.cx,G.lane-G.R-20-(v.sub?20:0)-(v.sub?6:22)*y,100,40,Xe,(T,A)=>{if(T.fillStyle=v.c,T.font=`400 ${G.low?19:25}px "Dela Gothic One",Rubik`,T.textAlign="center",T.textBaseline="middle",T.shadowColor="rgba(0,24,50,.7)",T.shadowBlur=8*A,T.fillText(v.s,0,0),v.sub)T.fillStyle="#fff",T.font="700 15px Rubik,system-ui",T.fillText(v.sub,0,G.low?18:23)}),t.globalAlpha=1}}var Tg=(t,e)=>{if(F.own.push(t),F.hid||!F.run)return;let[n,i]=Ib(t-F.run,F.own.length-1),s=Math.abs(n),r=e||Db(n,i);return xi=!r&&s<0.5?{d:n,t:Lt()}:null,(F.bads||=[])[F.own.length-1]=r?0:n,s<0.055?Os("Точно!","#8dffb0"):s<=Zc?Os("Хорошо!","#c9ffe0"):r?Os("Есть!","#c9ffe0"):n<0?Os("Рано","#ffcf7a","подожди каплю"):Os("Поздно","#ffcf7a","капля уже уплыла"),r?n:0};function Vn(t,e=!1,n=null){F.m=n,F.on=!0,F.soft=null,F.t=Cs(t),F.tol=Lb(t),F.fill=F.t.map(()=>0),F.lit=-1,F.hid=e,F.mine=null,F.bad=-1,F.run=null,F.marks=[],F.own=[],xi=null,F.V=Me(Math.max(78/Math.min(...t),jt/3),150,460)}var Ag=(t)=>{let e=F.mine?40:0;return G.cx-G.lw/2+e+(G.lw-e)*t},Jc=(t)=>{if(yg())return G.cx+Jf()*((F.t[t]||0)-(Sg(Lt())??0))*F.V;let e=F.t.length,n=F.t.at(-1)||1;return Ag(F.hid?e>1?t/(e-1):0.5:F.t[t]/n)},Ub=(t,e,n,i)=>{t.shadowColor=n||"#ffd23f",t.shadowBlur=16*i;let s=t.createRadialGradient(-e*0.35,-e*0.4,e*0.1,0,0,e);s.addColorStop(0,"#fff"),s.addColorStop(0.45,n==="#58f0e0"?"#a8fff4":"#ffe58a"),s.addColorStop(1,n||"#ffb91f"),t.fillStyle=s,t.beginPath(),t.arc(0,0,e,0,7),t.fill()};function Gc(t,e,n,i,s=0,r){gt.save(),gt.translate(t,e);let a=1+0.5*s;if(gt.scale(a,a),i){n=Math.round(n*10)/10;let o=n+26/Xe;return fa(gt,`bead${n}${r}`,0,0,o,o,Xe,(l,c)=>Ub(l,n,r,c)),gt.restore()}else gt.fillStyle="rgba(4,24,44,.45)",gt.strokeStyle="rgba(242,253,255,.9)",gt.lineWidth=3;gt.beginPath(),gt.arc(0,0,n,0,7),gt.fill(),gt.stroke(),gt.restore()}function kn(t,e,n=14,i=["#ffd23f","#fff","#58f0e0","#ff8fb0"]){for(let s=0;s<n;s++){let r=Math.random()*6.28,a=80+Math.random()*260;br.push({X:t,Y:e,vx:Math.cos(r)*a,vy:Math.sin(r)*a-90,t:Lt(),r:3+Math.random()*5,c:i[s%i.length]})}}var Fb=["#crew","#card","#depth","#cap","#drop","#mute","#ear","#snail","#hint"].map((t)=>it(t)),Eg=1.25;function vr(t,e){if(zc+=((Nn||!Ce?1:0)-zc)*Math.min(1,e*12),F.soft)zb(t);let n=Ft==="play"||Ft==="boss",i=F.on&&(Ft==="talk"||n&&!!F.mine),s=!!(F.on||Ce||cs>0.001||zs.length||Kn.length||br.length||Qt.beats||$t);if(s!==vr.busy)vr.busy=s,ks.style.visibility=s?"":"hidden";if(!s){if(i!==vr.g)vr.g=i,it("#glass").classList.toggle("on",i);cs=0;return}if(gt.setTransform(Xe,0,0,Xe,0,0),gt.clearRect(0,0,jt,Yt),n&&!F.mine&&(F.on||cs>0.02))ls(gt,t);else bg(gt,t);if(i!==vr.g)vr.g=i,it("#glass").classList.toggle("on",i);if(cs+=((Ce?1:0)-cs)*Math.min(1,e*10),i){let a=F.t.length,o=G.lane,l=F.t.map((_,x)=>Jc(x)),c=a>1?$e.accents(F.t.slice(1).map((_,x)=>_-F.t[x])):[2],h=l.slice(1).reduce((_,x,g)=>Math.min(_,x-l[g]),60),f=Me(h*0.44,6,15),u=F.mine?G.low||G.short?15:16:0,d=F.t.map((_,x)=>Yc(x)-u);gt.strokeStyle="rgba(242,253,255,.38)",gt.lineWidth=6,gt.lineCap="round",gt.beginPath(),gt.moveTo(l[0],d[0]);for(let _=1;_<a;_++){let x=(l[_-1]+l[_])/2;gt.bezierCurveTo(x,d[_-1],x,d[_],l[_],d[_])}if(a<2)gt.lineTo(G.cx+G.lw/2,o);if(gt.stroke(),F.mine){let _=F.mine,x=F.t.at(-1)||1,g=o-u+Me(Yt*0.045,18,38)*0.5+(G.low||G.short?23:34),m=_.map((w)=>Me(Ag(w/x),G.cx-G.lw/2+30,G.cx+G.lw/2+20)),S=_.length===a,b=S?F.bad+1:0,M=G.cx-G.lw/2-16;if(gt.lineCap="round",gt.fillStyle="#e9fbff",gt.font="700 13px Rubik,system-ui",gt.textAlign="left",gt.textBaseline="middle",gt.fillText("кит",M,d[0]),gt.fillText("ты",M,g),S)m.forEach((w,E)=>{let p=b&&E===b;gt.strokeStyle=p?"#ff7a6b":"rgba(233,251,255,.45)",gt.lineWidth=p?4.5:2.5,gt.beginPath(),gt.moveTo(l[E],d[E]+f+2),gt.lineTo(w,g-f),gt.stroke()});if(m.forEach((w,E)=>Gc(w,g,f*0.8,!0,b&&E===b?0.25+0.25*Math.sin(t*7):0,b&&E===b?"#ff7a6b":null)),b){let w=m[b],E=l[b],p=Math.sign(E-w),v=w+p*Math.max(26,Math.abs(E-w)),y=g+f+8;gt.strokeStyle="#ff7a6b",gt.lineWidth=4,gt.lineJoin="round",gt.beginPath(),gt.moveTo(w,y),gt.lineTo(v,y),gt.moveTo(v-p*7,y-6),gt.lineTo(v,y),gt.lineTo(v-p*7,y+6),gt.stroke()}}if(!F.hid||F.fill.some(Boolean))l.forEach((_,x)=>{let g=F.fill[x];if(F.hid&&!g)return;let m=x<=F.lit;Gc(_,d[x],F.hid?f:Math.min(f*(c[x]>1?1.22:0.86),h*0.47),!!g||m,g?Math.max(0,1-(t-g)*5):x===F.lit?Math.max(0,1-(t-F.litT)*5):0,g?null:"#58f0e0")})}for(let a of Qt.beats||[])if(a.foe){let o=1-(Qt.wait?a.off:a.at-t)/a.ap;if(o<0)continue;let[l,c]=Kf(te?.w),[h,f]=Cg(),u=a.hit?(a.q0??=Me(1-(a.at-a.hitT)/a.ap))*Math.max(0,1-(t-a.hitT)*2.6):Math.min(1,o)-(Qt.wait?0.03+0.03*Math.sin(t*5+a.i):0),d=Math.atan2(f-c,h-l),_=Math.max(0,1-38/Math.hypot(h-l,f-c));if(!a.hit&&o>=1&&!Qt.wait){if(!a.gone&&t>a.at+a.tol+0.06)if(a.gone=1,te?.shield>0)te.shield--,a.hit=2,a.hitT=t,re.parry(3),Kn.push({t,X:h,Y:f,r:30,R:60,c:"255,230,200"}),ge(te.shield?`Щит! Осталось ${te.shield}`:"Щит распустился");else rd(),tt.setMood("sad"),kn(h,f,12,["#ff7a5c","#ffd0a8","#fff"]);if(a.gone)continue}if(a.hit&&u<=0)continue;let x=l+(h-l)*u*_,g=c+(f-c)*u*_,m=16+22*u;gt.save(),gt.translate(x,g),gt.rotate(a.hit?d+Math.PI:d),gt.globalAlpha=Math.min(1,o*5);let S=Math.round(m*2)/2,b=a.hit?"#5ff2c8":"#ff6a3d";fa(gt,`wave${S}${b}`,0,0,S+32/Xe+4,S+32/Xe+4,Xe,(M,w)=>{M.shadowBlur=18*w,M.shadowColor=M.strokeStyle=b,M.lineCap="round";for(let E=0;E<3;E++)M.lineWidth=7-2*E,M.beginPath(),M.arc(-10*E,0,S-5*E,-0.95,0.95),M.stroke()}),gt.restore()}if(cs>0.02){if(gt.globalAlpha=cs,Ft==="talk"){let o=Me(1-(t-$c)*6),l=G.R*(1-0.1*o);wo(gt,G.cx,G.ry,l,5.5,14+20*o,Xe,"255,210,63"),gt.fillStyle="rgba(4,40,80,.25)",gt.strokeStyle="#ffd23f",gt.lineWidth=5.5,gt.beginPath(),gt.arc(G.cx,G.ry,l,0,7),gt.fill(),gt.stroke()}let a=zf[yr.m];if(a.complete&&a.naturalWidth){let[o,l,c]=xg[yr.m],h=t-yr.t,f=yr.m==="shrug"?Math.min(6,Math.floor(h*9)):yr.m==="talk"&&h>1.6?0:Math.floor(t*12)%c,u=a.naturalWidth/o,d=a.naturalHeight/l,_=G.low?96:G.short?84:Me(Math.min(jt,Yt)*0.34,110,170);gt.drawImage(a,f%o*u,Math.floor(f/o)*d,u,d,G.low?it("#skip").hidden?18:it("#skip").offsetLeft+it("#skip").offsetWidth+8:Ft==="talk"||G.short?10:it("#skip").hidden?G.cx-_/2:Math.min(G.cx-_/2,it("#skip").offsetLeft-_*0.92),Yt-_*(G.low?0.92:1)-4+3*Math.sin(t*2),_,_)}gt.globalAlpha=1}let r=[];if(Kn.length)for(let a of Fb){if(a.hidden||a.id==="card"&&Ft!=="card"||!Fc.on&&a.className==="tool"||a.id==="cap"&&!a.classList.contains("on"))continue;let o=a.getBoundingClientRect();if(o.width&&o.bottom>0&&Kn.some((l)=>{let c=Me(t-l.t),h=l.r+l.R*(1-(1-c)**3)+6;return Math.hypot(l.X-Me(l.X,o.left,o.right),l.Y-Me(l.Y,o.top,o.bottom))<h}))r.push(o)}for(let a=Kn.length;a--;){let o=Kn[a],l=(t-o.t)/1;if(l>1){Kn.splice(a,1);continue}if(l<0)continue;for(let c=0;c<3;c++){let h=l-c*0.08;if(h<=0)continue;gt.strokeStyle=`rgba(${o.c},${(1-h)*0.65/(c+1)})`,gt.lineWidth=8*(1-h)+1.5,gt.beginPath(),gt.arc(o.X,o.Y,o.r+o.R*(1-(1-h)**3),0,7),gt.stroke()}}if(r.length&&gt.roundRect){gt.globalCompositeOperation="destination-out",gt.globalAlpha=1,gt.fillStyle="#000";for(let a of r)gt.beginPath(),gt.roundRect(a.left,a.top,a.width,a.height,Math.min(28,a.height/2)),gt.fill();gt.globalCompositeOperation="source-over"}for(let a=br.length;a--;){let o=br[a],l=t-o.t;if(l>1){br.splice(a,1);continue}o.vy+=(o.g||260)*e,o.X+=o.vx*e,o.Y+=o.vy*e,gt.globalAlpha=1-l,gt.fillStyle=o.c,gt.beginPath(),gt.arc(o.X,o.Y,o.r*(1-l*0.5),0,7),gt.fill()}gt.globalAlpha=1}var _a=new B,Rg=(t,e,n)=>(_a.set(e,n,0).applyMatrix4(t.root.matrixWorld).project(Ut.cam),[(_a.x*0.5+0.5)*jt,(-_a.y*0.5+0.5)*Yt]),Kf=(t=tt)=>Rg(t,2.3,-0.55),Cg=()=>Rg(tt,2,0.95),we=0,Nn=0,Gf=0,Hf=-9,Io=null,Tr=null,Kc=()=>{if(Gf++,Nn=0,!Qt.beats)F.run=null;ha(),tt.sing(0),te?.w.sing(0)},Mi=()=>{if(we++,Tr=null,F.soft){let t=F.soft;F.soft=null,t.res(null)}if($t)zg(!1);if(tn)Ut.scene.remove(tn.g),tn=null;Kc(),Qt.beats=null,Qt.wait=0,Qt.start=null,xe=null,Io=null,F.run=null},Qn=(t,e,n)=>y0(t,e,n),Ob={mouth:0.09,fins:0.11,tail:0.14,spout:0.14,ring:0.09},og=0.08,Bb=()=>Math.max(0,R0()-0.015);async function Pg(t,e,n,i,s,r=0){for(let a=r;a<n.length;a++){let o=e?.fx[Math.min(a,e.fx.length-1)],l=e?e.notes[Math.min(a,e.notes.length-1)]/14:0.5;for(let[c,h]of[[Ob[o]||og,(f)=>o&&t.accent(o,i,l,f)],[og,(f)=>t.click(f,i)]]){let f=n[a]-c,u=f-Lt();if(u>0)await qe(u);if(!s())return;h(f)}}}function jf(t,e,n,i=1){t.click(Lt(),i);let s=e?.fx[Math.min(n,e.fx.length-1)],r=e?e.notes[Math.min(n,e.notes.length-1)]/14:0.5;if(s)t.accent(s,i,r)}async function ki(t,{m:e=null,show:n=!0,vol:i=0.95,w:s=tt,rate:r=s===tt?(Oi||Qe).rate:1}={}){let a=we,o=++Gf,l=()=>a===we&&o===Gf,c=Cs(t),h=Lt()+0.18,f=Bb(),u=$e.accents(t);if(e||=F.m||Qn("x"+t.length,c.length),Nn=1,n){if(F.lit=-1,F.fill=F.t.map(()=>0),F.marks=[],F.t.length===c.length)F.run=h+f}let d=h-Lt();c.forEach((_,x)=>Mo(x,d+_,{who:"whale",vol:i*0.8,rate:r})),Ef(e,c,{at:d,rate:r,vol:i}),Pg(s,e,c.map((_)=>h+_+f),1,l);for(let _=0;_<c.length;_++){let x=h+c[_]+f-Lt();if(x>0)await qe(x);if(!l())return a===we;$e.whale(u[_],s!==tt),s.sing(_<c.length-1?1:0);let[g,m]=Kf(s);if(Kn.push({t:Lt(),X:g,Y:m,r:14,R:jt*0.7,c:s===tt?"160,255,245":"255,150,110"}),n)F.lit=_,F.litT=Lt()}if(await qe(0.42),l()){if(Nn=0,n)F.run=null}return a===we}var jc=(t="Твоя очередь!")=>{if(Hf=Lt(),re.ready(),$e.go(),yi("yay"),t)ge(t,1)},Bs=(t)=>new Promise((e)=>{let n=we,i=setTimeout(()=>{Io=null,e(0)},t*1000);Io=(s)=>{if(n!==we)return;clearTimeout(i),Io=null,e(s)}});async function Qt(t,{m:e=F.m,w:n=tt,rate:i=n===tt?Qe.rate:1,pre:s=0}={}){let r=we,a=Cs(t),o=n!==tt;F.fill=a.map(()=>0),F.lit=-1,F.run=null,F.marks=[],Qt.times=[],Qt.beats=a.map((x,g)=>({off:x,at:1/0,ap:Math.max(0.3,t[g-1]??0.5),tol:Me(0.42*Math.min(t[g-1]??9,t[g]??9),0.1,0.21+0.03*On()),i:g,hit:0,foe:o}));let l=s;if(!l){if(Qt.wait=1,l=await new Promise((x)=>{Qt.start=x;let g=async()=>{if(r!==we)return x(0);if(!Qt.wait)return;if(await ki(t,{m:e,w:n,rate:i}),r===we&&Qt.wait)F.lit=-1,jc("Капля в середине? Стучи!"),setTimeout(g,9000)};setTimeout(g,9000)}),Qt.wait=0,Qt.start=null,r!==we||!l)return-1}let c=Qt.beats,h=Qt.ac=$e.accents(t);$e.stop(),ge("");for(let x of c)x.at=l+x.off;F.run=l,c[0].hit=1,c[0].hitT=Lt(),Qt.times.push(l),F.own=[l],F.fill[0]=Lt(),kn(Jc(0),Yc(0),6);let f=()=>r===we&&Qt.beats===c,u=()=>{let[x,g]=Kf(n);Kn.push({t:Lt(),X:x,Y:g,r:10,R:54,c:"255,150,110"})};if(o)Ig(0),jf(n,e,0,0.8),u();Pg(n,e,c.map((x)=>x.at),0.8,f,1),Ef(e||Qn("x",a.length),a,{at:l-Lt(),rate:i,vol:0.7}),a.forEach((x,g)=>g&&Mo(g,l+x-Lt(),{who:"whale",vol:0.55,rate:i}));for(let x=1;x<a.length;x++){let g=c[x].at-Lt();if(g>0)await qe(g);if(r!==we)return-1;if(o&&x<a.length-1)u();if(!c[x].hit)o?$e.whale(h[x],1):$e.guide(h[x])}if(await qe(0.45),r!==we)return-1;let d=Qt.times.slice(1).map((x,g)=>x-Qt.times[g]),_=!o&&d.length===t.length&&Ps(d,t).ok?a.length:c.filter((x)=>x.hit===1).length+c.filter((x)=>x.hit===2).length;return Qt.beats=null,F.run=null,_}var Ig=(t)=>{re.parry(t);let[e,n]=Cg();Kn.push({t:Lt(),X:e,Y:n,r:14,R:80,c:"95,242,200"})};function kb(t){if(Qt.wait)return Qt.start?.(t),0;Qt.times.push(t);let e=null;for(let n of Qt.beats)if(!n.hit&&!n.gone&&Math.abs(t-n.at)<=n.tol&&(!e||Math.abs(t-n.at)<Math.abs(t-e.at)))e=n;if(Tg(t,!!e),!e)return-1;if(e.hit=1,e.hitT=Lt(),F.fill[e.i]=Lt(),e.foe)Ig(e.i);return kn(Jc(e.i),Yc(e.i),6),e.i}function Lg(t,{m:e=F.m,rate:n=1,first:i=0}={}){return Vn(t,!1,e),Ce=!0,Nc=-1,new Promise((s)=>{F.soft={res:s,first:i,rate:n,u:-Math.min(1.5,(jt/2+24)/F.V),i:0,stand:0,hand:0,knock:0,live:0,stood:0,ahead:0,early:0,miss:-9,end:0}})}function zb(t){let e=F.soft,n=Math.min(0.12,t-(e.t??t)),i=F.t[e.i];if(e.t=t,i===void 0){if(e.hand=Math.max(0,e.hand-n*5),e.u+=n*e.rate,(e.end+=n)>0.55)F.soft=null,e.res(e);return}let s=e.first?0.24:0.12,r=i-e.u;if(e.u=Math.min(i,e.u+n*e.rate*(r<s?0.4+0.6*r/s:1)),hd(G.cx+Jf()*r*F.V,G.lane),e.u>=i)e.stand+=n;let a=e.first&&!e.i||e.stand>1.2;if(e.hand=Me(e.hand+(a?2.5:-5)*n),e.stand>0.15&&Math.floor((e.stand-0.15)/Eg)>=e.knock){if(a){if(Os("Стучи!","#8dffb0"),tt.accent("fins",1,0.5),e.first&&e.knock%4===0&&e.knock<9)bn("you")}e.knock++}}function Gb(){let t=F.soft,e=t.i,n=F.t[e]-t.u,i=n*F.V;if(e>=F.t.length)return;if(i>G.R){if(t.early++,t.miss=Lt(),xi={d:-n,t:Lt()},re.empty(),$e.touch(),t.early>1)Os("Ждём каплю","#ffe08a");return}let s=e>0&&t.stand>0.3;if(t.stand>0.15?t.stood++:t.live++,!t.stand&&e)t.ahead++;t.i++,t.stand=t.knock=0,xi=null,F.fill[e]=Lt();let r=Math.max(0,e-t.first);if(Mo(r,0,{vol:0.85}),F.m)Rf(F.m,r,Qe.rate),jf(tt,F.m,r,0.9);if($e.tap(2,!0),Os(s?"Есть!":i<12?"Точно!":"Хорошо!",s?"#c9ffe0":"#8dffb0"),s?kc(G.cx,G.lane,1.6,14):(kc(G.cx,G.lane,2.5,26,!0),kn(G.cx,G.lane,10)),Kn.push({t:Lt(),X:G.cx,Y:G.lane,r:G.R,R:jt*0.45,c:"255,214,80"}),t.first&&!e){re.star(1),tt.setMood("joy");let a=we;setTimeout(()=>a===we&&tt.setMood("calm"),900)}}var xe=null,Dg=0,Ng=(t,e,n,i,s)=>new Promise((r)=>{let a=xe={want:t,gap:e,free:n,iv:s,taps:[],tm:0,end(o){if(xe!==a)return;clearTimeout(a.tm),clearTimeout(a.idle),xe=null,F.run=null,r(o)}};if(a.arm=()=>{clearTimeout(a.idle),a.idle=setTimeout(()=>xe===a&&!a.taps.length&&a.end({replay:1,idle:1}),9000)},i)Ug(i)});function Ug(t){let e=xe;if(Nn)Kc(),F.lit=-1;e.taps.push(t);let n=e.taps.length-1;if(e.free){let r=e.taps.slice(1).map((a,o)=>a-e.taps[o]);Vn(r.length?r:[0.001],!1,e.m),F.fill=F.t.map((a,o)=>o===n?Lt():1)}else if(n<F.fill.length)F.fill[n]=Lt(),kn(Jc(n),Yc(n),4);if(n===0){if(ge(""),!e.free){if(F.own=[t],!F.hid)F.run=t}}else if(!e.free){let r=Tg(t);if(r&&F.run)F.run+=r,F.ez=r,F.ezT=Lt()}clearTimeout(e.tm);let i=()=>e.end({iv:e.taps.slice(1).map((r,a)=>r-e.taps[a]),n:e.taps.length}),s=!e.free&&e.taps.length>=e.want;if(s&&!F.hid)return Dg=Lt()+0.32,i();e.tm=setTimeout(i,1000*Math.max(0,t-Lt()+0.06+(s?0.42:e.iv?Math.max(0.9,e.iv[n]*Math.exp(0.52+fc*Math.sqrt(e.iv.length))):e.gap)))}async function Vf(t,{pre:e=0,cue:n="Твоя очередь!",quiet:i=!1,...s}={}){let r=Ng(t.length+1,Zb(t),!1,e,t),a=xe;if(!e)(i?Promise.resolve(!0):ki(t,s)).then((o)=>{if(o&&xe===a&&a&&!a.taps.length)F.lit=-1,jc(n),a.arm()});return r}function Fg(t){let e=performance.now(),n=t.timeStamp,i=n>1000000000000?n-(performance.timeOrigin??Date.now()-e):n;return(Number.isFinite(i)&&i>0&&i<=e+8?Math.min(i,e):e)/1000}var Hb=0,Vb=(t)=>{let e=(n)=>{let i=(n+t/30)%12;return Math.round(255*(0.62-0.38*Math.max(-1,Math.min(i-3,9-i,1))))};return`${e(0)},${e(8)},${e(4)}`};function Qf(t){if(!Ce)return;if($c=Lt(),pn(),F.soft)return Gb();if(Lt()<Dg&&!xe&&!Qt.beats)return;let e=Qt.beats?kb(t):null,n=Qt.beats?Math.max(0,e):xe?xe.taps.length:0,i=xe?.free?xe.m||=Qn("f"+Math.random(),14):F.m,s=F.t.length>1?$e.accents(F.t.slice(1).map((a,o)=>a-F.t[o])):[2];if($e.stop(),$e.tap(xe?.free?1:s[n]??1,Qt.beats&&e===-1?!1:!0),Mo(n,0,{vol:0.85}),i&&!Qt.beats)Rf(i,n,Qe.rate);if(!Qt.beats||(Qt.beats[0].foe?e>=0:e===0))jf(tt,i,n,0.75);let r=wr[0]&&Lt()-wr[0].t<0.05&&wr[0].s==="Точно!";if(kc(G.cx,G.ry,r?2.5:1.8,r?26:16,r),xe?.free||!xe&&!Qt.beats)F.own.push(t);if(Kn.push({t:Lt(),X:G.cx,Y:G.ry,r:G.R,R:jt*0.45,c:Ln(st.v,"gul")?Vb(Hb++*41):"255,214,80"}),e!==null)return;if(xe)Ug(t);else Io?.(t)}var td=(t)=>st.v.st[t]||0,kf=(t,e)=>{if(td(t)<e)return st.v.st[t]=e,st.put(),!0},lg=(t)=>{if(st.v.pos<t+1)st.v.pos=t+1,st.put()},Bn=()=>Math.min(He.length,st.v.pos||0),Lo=()=>st.v.zone<Math.floor(Bn()/5),Bi=null,Og=()=>st.v.gift?Sa():Ho(4,["1+31","4R2"],["wave","echo"]),Wf=()=>Bi===null?null:Bi+1<Bn()?Bi+1:null,zo=()=>{let t=Wf();return Bi=t,t!==null?Gs(t):Wb()},Wb=()=>us?Og():fn?Fo():Lo()?Ho(st.v.zone):Bn()<He.length?Gs(Bn()):Hs(),xa=0,Go=(t,e=0)=>{xa=t;let n=Jn[t];he.place(n,jt<Yt),Fi.set(n),he.to=n.d[0]+(n.d[1]-n.d[0])*e,L0(Math.min(1,(t+e)/5))},Do=(t)=>(Me(t,0,24)+1)*40;function Pr(t,e=t){let n=Ni(Math.min(24,t)),i=t>=25?1:t%5/5,s=Jn[n];it("#depth").classList.remove("boss"),it("#depth").setAttribute("aria-label","Выбрать глубину"),it("#depth u").style.background="",it("#depth b").textContent=s.n,it("#depth span").textContent=`${Do(t)} м`,it("#depth u").style.width=e/He.length*100+"%",Go(n,i),mr(t>=10?"deep":"calm")}var $t=null,No=0,Uo=it("#meter"),Bg=matchMedia("(prefers-reduced-motion:reduce)"),kg=()=>{let t=document.createRange();t.selectNodeContents(it("#depth span"));let e=t.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2]};function ed(t){let e=Do(t),n=No,i=Ni(t),s=Jn[i];if(e===n||window.NODIVE)return No=e,Pr(t),Promise.resolve(!0);Ce=!1,F.on=!1,ge(""),Ar(null);let r=he.d,a=s.d[0]+(s.d[1]-s.d[0])*(t%5)/5,o=Bg.matches,l=Math.abs(e-n);he.load(s,jt<Yt).catch?.(()=>{}),it("#depth").classList.remove("boss"),it("#depth u").style.background="",it("#depth b").textContent=Jn[xa].n,it("#depth span").textContent=`${n} м`,_n("dive"),tt.setMood("calm");let c=kg();Uo.hidden=!1,it("#depth span").style.visibility="hidden";let h=o?1.3:((xa!==i?3.7:2.6)+Math.min(0.8,l/900))*(wc(Qe.s).slow||1);if($t={i:t,m0:n,m1:e,m:n,d0:r,d1:a,t:0,k:1,T:h,dir:e>n?1:-1,calm:o,x0:c[0],y0:c[1],fs:parseFloat(getComputedStyle(Uo).fontSize),step:Math.max(4,l/9),tick:0,tickT:-9,bub:0},Gg(0),re.dive(),re.rush(h-0.3),!o){if(he.bubbles(tt.g.position,20,3),wc(Qe.s).blow)tt.accent("spout",1)}return new Promise((f)=>$t.res=f)}function zg(t){let e=$t;$t=null,he.rush=0,he.u.uShift.value=0,he.u.uSee.value=1,Fi.dy=0,Fi.see=1,tt.rush=0,tt.root.rotation.order="XYZ";for(let n of ci)n.g.rotation.set(0,0,0);if(Uo.hidden=!0,it("#depth span").style.visibility="",!t)re.calmRush();No=t?e.m1:Math.round(e.m),e.res?.(t)}function Gg(t){let e=$t;if(e.t+=t*e.k,e.t>=e.T)return zg(!0);let n=e.T-bc-0.12,i=e.u=Me((e.t-0.12)/n),s=G0(i),r=e.v=Df(i);if(e.m=e.m0+(e.m1-e.m0)*s,s>=0.5&&!e.mid)e.mid=1,Pr(e.i),he.swap(),[e.x0,e.y0]=kg();let a=q0(s);if(he.to=e.d0+(e.d1-e.d0)*s,he.set(he.to),e.calm)he.u.uSee.value=Fi.see=a.see;else{he.u.uShift.value=Fi.dy=a.shift*e.dir,he.u.uSee.value=Fi.see=a.see,he.rush=r*e.dir,tt.rush=r,e.bub+=t*e.k*r*26;for(;e.bub>1;e.bub--)he.bubbles(tt.g.position,1,2.2)}let o=Math.floor(Math.abs(e.m-e.m0)/e.step);if(o>e.tick&&Lt()-e.tickT>0.075)e.tick=o,e.tickT=Lt(),re.tick(s),$e.touch();if(i>=1&&!e.land)e.land=Lt(),re.land(),$e.touch(),tt.setMood("joy");let l=X0(e.t,e.T),c=14/e.fs,h=e.land?Lt()-e.land:9,f=Yt*(G.low?0.3:0.235);Uo.firstChild.data=Math.round(e.m),Uo.style.transform=`translate(-50%,-50%) translate(${e.x0+(G.cx-e.x0)*l}px,${e.y0+(f-e.y0)*l}px) scale(${(c+(1-c)*l)*(1+0.16*Math.exp(-h*9)*Math.cos(h*16))})`}var Hn={};function qb(t){let e=tt.g,n=Ut.cam.position.y,i=Ut.D-e.position.z,s=[e.position.x/i,(e.position.y-n)/i,e.scale.x/i,e.position.z,e.rotation.x,e.rotation.y],r=tt.sp&&`${jt}x${Yt}`,a=Hn.w!==tt||Hn.key!==r||Ft==="crew"&&Lt()-_g>0.9||!!tn;Hn.w=tt,Hn.key=r,Hn.n=a?s:Hn.n.map((c,h)=>c+(s[h]-c)*(1-Math.exp(-t*8))),Hn.back=[e.position.clone(),e.scale.x,e.rotation.x,e.rotation.y];let o=Hn.n,l=Ut.D-o[3];if(e.position.set(o[0]*l,n+o[1]*l,o[3]),e.scale.setScalar(o[2]*l),e.rotation.x=o[4],e.rotation.y=o[5],$t&&!$t.calm){let c=Hn.pose=V0(Qe.s,$t.u,$t.t/$t.T),h=Math.tan(Ut.cam.fov*Math.PI/360)*l;e.position.y+=c.y*h*$t.dir;let f=6.4*e.scale.x*(tt.sp.mag||1),u=Me((G.low?1.1:0.98)*h/f,0.42,0.88);e.scale.multiplyScalar(1-(1-u)*c.k)}}var Xb=()=>{let[t,e,n,i]=Hn.back;tt.g.position.copy(t),tt.g.scale.setScalar(e),tt.g.rotation.x=n,tt.g.rotation.y=i},Fo=()=>{if(be.over())return id();let t=So[be.i];t.p?Gs(He.indexOf(t.p)):Ho(t.b,t.own)},nd=(t)=>{if(!fn||Bi!==null)return;be.i++,be.note(t)};function id(){Mi(),fs(),Ce=!1,F.on=!1,ge(""),_n("move"),tt.setMood("joy"),it("#depth b").textContent="Плейтест",it("#depth span").textContent=sd(),it("#move").innerHTML='<div class="in fb"></div>',B0(it("#move .fb"),{stars:rs(st.v.st),tg:wn,toast:hi,onDone:()=>{if(be.i>=So.length)be.reset();else be.sec=0;Fo()}})}var sd=()=>`★ ${rs(st.v.st)} из 75`,Hg=async(t,e,n="talk")=>{let i=we;return ge(e),yi(n),await Promise.race([bn(t),qe(2.6)]),i===we},qf=(t,e)=>{let n=e.length?Cs(e):[0],i=F.t,s=(i.at(-1)||1)/(n.at(-1)||1),r=t.why==="shape"?t.tap-1:-1;F.hid=!1,F.lit=99,F.fill=i.map(()=>0),F.marks=[],xi=null,F.bad=r,F.mine=r<0?n.map((a)=>a*s):n.map((a)=>i[r]+(a-n[r])/t.tempo)},Xf=(t,e)=>t.why==="count"?`Нужно ${e}, у тебя ${e+t.diff}`:t.why==="slow"?"Верно, но быстрее!":t.why==="fast"?"Верно, но медленнее!":t.early?`Удар ${t.tap+1} рано: подожди дольше`:`Удар ${t.tap+1} поздно: стукни раньше`,Us=!1,Qc=(t,e,n,{top:i="",kind:s=""}={})=>new Promise((r)=>{if(st.v["r"+t]||window.NORULES)return r(1);let a=we,o=it("#card");if(F.on=!1,Ce=!1,Ar(null),_n("card"),o.classList.add("rule"),o.hidden=!1,o.innerHTML=`${i?Bc("globe")+i:'<canvas class="demo" aria-hidden="true"></canvas>'}<h2>${e}</h2><p>${n}</p>`,!i)j0(o.querySelector(".demo"),s);o.append(Tn("Понятно",()=>{st.v["r"+t]=1,st.put(),o.classList.remove("rule"),r(a===we)},0,0.5))}),$b=()=>Qc("ball3","Смотри в кольцо","Капли плывут к нему справа. Когда капля встанет точно в середину, стучи по экрану, где удобно.",{kind:"ball"}),Yb=(t)=>{let e=Jn[t];return e.tw?Qc("u"+e.tw,...e.rule,{kind:e.tw}):Promise.resolve(1)},xr=()=>(Us&&Ln(st.v,"petlya")?1.4:1)*Dc(),Zb=(t)=>Math.max(1.5,1.9*Math.max(...t)),cg=()=>{F.marks=[],F.own=[],F.lit=-1,F.fill=F.t.map(()=>0),F.mine=null,F.bad=-1},ya=-1,Jb=0;async function $f(t,e,n){Qt.train=1;try{return await Kb(t,e,n)}finally{Qt.train=0}}async function Kb(t,e,n=1){let i=we,s=t.length+1,r=(f)=>{c=f,h=t.map((u)=>u*f),Vn(h,!1,e)},a=async(f,u)=>{if(!await Lg(t.map((d)=>d*f),{m:e}))return 0;return r(u),l="Теперь вместе с китом!",1},o=0,l="Капля в середине? Стучи!",c=1,h=t;if(Ce=!0,Math.min(...t)/xr()<0.3&&(On()||Lc||(st.v.sk??0.4)<0.3)){if(ge("Сначала медленно",1),!await a(1.25,1))return 0}else if(n>1)r(n);for(let f=0;;f++){if(!o)jc(l);let u=await Qt(h,{m:e,pre:o});if(u<0)return 0;let d=u>=Math.ceil(s*0.8);if(d&&c===1)return 1;if(f>2)return d?c:Math.max(c,1.2);if(l=d?"Получилось! Теперь быстрее":`Поймал ${u} из ${s}. Ещё раз!`,ge(l,1),o=await Bs(0.7),i!==we)return 0;if(d)r(1);else if(f===1){if(o=0,ge("Капли подождут тебя",1),!await a(1.25*c,1.25))return 0}}}var jb=()=>!window.NORULES&&!us&&!st.v.rone&&!st.v.rball3&&!st.v.pos&&!rs(st.v.st);async function Qb(t,e){ge(""),bn("together");let n=await Lg([1.35,...t],{m:e,rate:0.85,first:1});if(!n)return null;return st.v.rone=st.v.rball3=1,st.put(),tt.setMood("joy"),kn(G.cx,G.lane,20),bn("good3"),yi("yay"),n}async function Gs(t){if(Mi(),!await ed(t))return;let e=!t&&jb();if(!e&&(!fn||t>4)){let y=Jn[Ni(t)];if(!await Qc("p"+Ni(t),y.n,`${y.fact}`,{top:`<small>${y.sub}<br>${y.geo}</small>`}))return}if(!e&&!await $b())return;if(!await Yb(Ni(t)))return;let n=we,i=He[t],s=vn.types[i].i,r=()=>n===we,a=s.length+1,o=Qn(i,a),l=Q0(st.v),c=1,h=Zn(s,i,xr()),f=0,u=0,d=0,_=null,x=[0,0,0],g=0,m=0,S=Lt(),b={};ya=t,it("#snail").hidden=!Ln(st.v,"petlya"),_n("play"),Pr(t),tt.setMood("calm"),Vn(h,!1,o),Ce=!1,Ar(null);let M=(y)=>nd({k:la[i],sec:Lt()-S,fails:f,stars:y,pct:d,ease:On(),why:Object.entries(b).map(([T,A])=>`${{count:"число ударов",slow:"медленно",fast:"быстро",shape:"ритм"}[T]} ${A}`).join(", ")});if(await qe(e?0.15:0.5),!r())return;let w=0;if(e){let y=await Qb(h,o);if(!y)return;if(w=y.ahead>1&&!y.stood&&y.early<2,await qe(1),!r())return;tt.setMood("calm"),Vn(h,!1,o),Ce=!1}if(!td(i)){if(!w){let y=0;if(Tr=()=>{y=1,Tr=null,Kc()},await Hg("listen","Слушай!"),!r()||!y&&!await ki(h,{m:o}))return;if(Tr=null,!y)bn("together");let T=await $f(h,o,e?1.25:1);if(!T)return;c=T,h=Zn(s,i,c*xr()),Vn(h,!1,o)}if(tt.setMood("joy"),kn(G.cx,G.lane,14),ge("Теперь сам!",1),g=await Bs(0.9),!r())return;tt.setMood("calm")}Ce=!0;while(r()){if(cg(),!g)ge("Слушай!",1);let y=await Vf(h,{m:m++?Qn(i,a,m):o,pre:g});if(g=0,!r())return;if(y.replay){if(y.idle&&st.v.hint<3)st.v.hint++,st.put(),ge("Кит повторит. Это умеет и капля вверху",1),await qe(1.4);if(!r())return;h=Zn(s,i,c*xr()),Vn(h,!1,o);continue}let T=Ps(y.iv,h,On());if(T.pct>=d)d=T.pct,_=T;if(Po(T.ok,!f),T.ok){x[0]=1,u=1,lg(t),kf(i,u);break}if(f++,b[T.why]=(b[T.why]||0)+1,tt.setMood(f%2?"curious":"sad"),qf(T,y.iv),yi("sad"),ge(Xf(T,a),1),bn("almost"),f>=(fn?3:4))Ar(()=>{lg(t),M(0),zo()});if(g=await Bs(2.6),!r())return;if(tt.setMood("calm"),c=T.why==="slow"?c:Math.min(1.45,c*1.1),h=Zn(s,i,Math.min(1.75,c*xr())),Vn(h,!1,o),f%3===0&&!g){let A=await $f(h,o);if(!A)return;if(c=Math.min(1.45,c*A),h=Zn(s,i,Math.min(1.75,c*xr())),Vn(h,!1,o),ge("Теперь сам!",1),g=await Bs(0.7),!r())return}}if(!r())return;if(Ar(null),re.star(1),tt.setMood("joy"),kn(G.cx,G.lane,26),ds("ok"),bn(["good1","good2","good3"][Jb++%3]),ge(d>=l?"Точь-в-точь!":"Кит понял!",1),yi("yay"),await qe(1.2),!r())return;if(tt.setMood("calm"),h=Zn(s,i,xr()),Vn(h,!0,o),bn("memory"),ge("А теперь без подсказки!",1),g=await Bs(1.5),!r())return;let E=Ln(st.v,"zanoza")?3:2;for(let y=0;y<E&&r();){F.fill=F.t.map(()=>0);let T=await Vf(h,{m:o,show:!1,pre:g});if(g=0,!r())return;if(T.replay)continue;let A=Ps(T.iv,h,On());if(A.pct>=d)d=A.pct,_=A;if(Po(A.ok),A.ok){x[1]=1,u=2,kf(i,u),re.star(2),kn(G.cx,G.lane,30);break}if(y++,yi("sad"),qf(A,T.iv),ge(Xf(A,a),1),g=await Bs(2.4),!r())return;cg(),F.hid=!0}if(!r())return;if(Ce=!1,await qe(0.45),!r())return;if(d>=l)x[2]=1,u++,kf(i,u);M(u);let p=st.v.pc?.[i]||0,v=Rc(st.v);if(d>p)(st.v.pc||={})[i]=d;tg(st.v,{pct:d,fails:f,goal:l}),st.put(),$g(t,u,d,{got:x,G3:l,q:_,was:p,x0:v})}var Ar=(t)=>{let e=it("#skip");e.hidden=!t,e.onclick=t&&(()=>{re.pop(),Ar(null),t()})},tw='<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" stroke-linejoin="round"/>',Vg=(t,e,n)=>`<div class="more${n?" on":""}"><button class="mo" aria-expanded="${!!n}"><b>${t}</b>${Bc("next")}</button><div class="mb"><div>${e}</div></div></div>`,Wg=(t)=>{let e=t.querySelector(".more"),n=e?.firstElementChild;if(n)n.onclick=()=>{if(re.pop(e.classList.contains("on")?500:700),n.setAttribute("aria-expanded",e.classList.toggle("on")),Ft==="crew"){if(Oc=e.classList.contains("on"),_g=Lt(),Ma(),Oc)setTimeout(()=>e.scrollIntoView({block:"start",behavior:"smooth"}),360)}}},qg=(t,e="#0a2540",n=300,i=8,s=null)=>{let r=Cs(t),a=r.at(-1),o=Math.min(...t)/a*n,l=Math.min(i,o*0.44),c=s?Math.min(...s.notes):0,h=s?Math.max(...s.notes):0,f=r.map((_,x)=>s?12-(s.notes[x]-(c+h)/2)/Math.max(4,h-c)*26:12),u=r.map((_)=>_/a*n),d=u.slice(1).reduce((_,x,g)=>{let m=(u[g]+x)/2;return`${_}C${m} ${f[g]} ${m} ${f[g+1]} ${x} ${f[g+1]}`},`M0 ${f[0]}`);return`<svg class="p" viewBox="0 0 ${n} 24" preserveAspectRatio="xMidYMid meet"><path d="${d}" fill="none" stroke="${e}" stroke-opacity=".28" stroke-width="3"/>${u.map((_,x)=>`<circle cx="${_}" cy="${f[x]}" r="${l}" fill="${e}"/>`).join("")}</svg>`},Tn=(t,e,n,i=Ft==="crew"?0:0.35)=>{let s=document.createElement("button");s.className="go"+(n?" s":""),s.textContent=t;let r=Lt();return s.onclick=()=>{if(Lt()-r<i)return;pn(),re.pop(),e()},s},Yf=new Set(Ze.filter((t)=>Ln(st.v,t.id)).map((t)=>t.id)),Xg=()=>{let t=Ze.find((e)=>Ln(st.v,e.id)&&!Yf.has(e.id));if(t)Yf.add(t.id);return t},Oo=()=>rs(st.v.st)>=75&&st.v.zone>=5,hg=(t,e)=>!t||t.pct>=98||t.tap===void 0?"":`Удар ${t.tap+1} из ${e} чуть ${t.early?"рано":"поздно"}`;function $g(t,e,n,i={}){let s=He[t],r=it("#card"),{got:a=[1,1,1],G3:o=90,q:l,was:c=0,x0:h=0}=i,f=n>=Ec,u=Rc(st.v),d=Of(h),_=Of(u),x=vn.types[s].i.length+1;if(F.on=Ce=!1,ge(""),_n("card"),Pr(t,t+1),tt.setMood("joy"),e>1)tt.spin();re.win(),he.bubbles(tt.g.position,14,2.5),ci.forEach((M)=>M.j=1.6);let g=f?"Жемчужина! Точнее некуда":e===3?"Как настоящий кит!":a[2]?"Точно! Осталось запомнить наизусть":a[1]?`Третья звезда за точность от ${o}%`:"Кит понял, но с акцентом",m=["поймал","запомнил",`точно, ${o}%`];if(r.hidden=!1,r.innerHTML=`<div class="stars">${[0,1,2].map((M)=>`<div><svg viewBox="0 0 24 24" class="${a[M]?"on":""}" style="animation-delay:${(M+1)*0.18}s">${tw}</svg><small>${m[M]}</small></div>`).join("")}</div><h2>«${vg(la[s])}»</h2><div class="acc" role="img" aria-label="Точность ${n}%"><b class="t" style="left:${o}%"></b><b class="p" style="left:${Ec}%"></b><i style="--w:${n}%"></i><em>${n}%</em></div>${Vg(g,`${hg(l,x)&&!f?`<p>${hg(l,x)}</p>`:""}${c&&n>c?`<p>Лучше на ${n-c}%!</p>`:""}<div class="xp"><span>${_.i>d.i?`Новый слух: ${_.name}!`:`Слух: ${_.name}`}</span><i><u style="--a:${_.i>d.i?0:d.part*100}%;--b:${_.part*100}%"></u></i></div>`)}`,Wg(r),f)kn(G.cx,Yt*0.4,30,["#fff","#ffe9f4","#d8f4ff"]);if(_.i>d.i)setTimeout(()=>Ft==="card"&&re.star(2),900);let S=()=>{if(e>=3)eg(st.v);if(st.put(),fn&&Bi===null)be.i=Math.max(0,be.i-1),be.log.pop(),be.put();Gs(t)},b=Xg();if(b){let M=Tn("Познакомиться",()=>Er(Ze.indexOf(b),!0));M.insertAdjacentHTML("afterbegin",`<small>Новый кит: ${b.n}!</small>`),r.append(M)}if(n<100)r.append(Tn(e<3?"Ещё раз":f?"Ещё точнее":"За жемчужиной",S,1));r.append(Tn(Oo()&&!st.v.won?"Все 75 звёзд!":Wf()!==null?`На ${Do(Wf())} м`:"Дальше",Oo()&&!st.v.won?Sa:zo,!!b)),setTimeout(()=>Ft==="card"&&tt.setMood("calm"),2600)}var jn=null;function ew(t,e,n,i){let s=we,r=()=>s===we,a=it("#card"),o=(_)=>vn.types[_].i,l=[t];for(let _ of[...e].sort(()=>Math.random()-0.5)){if(l.length>2)break;if(l.every((x)=>o(x).length!==o(_).length||Math.abs(o(x)[0]/_i(o(x))-o(_)[0]/_i(o(_)))>0.1))l.push(_)}l.sort(()=>Math.random()-0.5),a.hidden=!1,a.innerHTML='<div class="opts"></div>';let c=Zn(o(t),t),h=!0,f,u=new Promise((_)=>f=_),d=Qn(t,c.length+1);return jn={iv:c,k:t,w:n,rate:i,m:d},l.forEach((_)=>{let x=document.createElement("button");x.className="opt",x.dataset.k=_,x.setAttribute("aria-label",`${o(_).length+1} щелчков`),x.innerHTML=qg(o(_),void 0,300,8,Qn(_,o(_).length+1)),x.onclick=()=>{if(x.classList.contains("no")||!jn)return;if(_===t)x.classList.add("yes"),jn=null,f(h);else h=!1,x.classList.add("no"),rd(),ha(),setTimeout(()=>r()&&jn&&ki(c,{m:d,show:!1,w:n,rate:i}),800)},a.firstChild.append(x)}),[c,u]}var Bo=[{s:"humpback",n:"Горбач",l:"Тише! Я вообще-то пою!",y:"А давайте петь вместе",rate:0.78,turns:["wave","echo","guess","echo"]},{s:"orca",n:"Косатка",l:"Кто стучит у меня над головой?",y:"Ладно, стучите. Красиво же",rate:1.05,turns:["wave","guess","wave","echo"]},{s:"narwhal",n:"Нарвал",l:"Спорим, собьёшься?",y:"Проспорил! Уважаю",rate:1.3,fit:0.8,turns:["echo","wave","guess","wave","echo"]},{s:"blue",n:"Синий кит",l:"Кто меня разбудил?",y:"Хорошо, что разбудили",rate:0.56,turns:["wave","echo","wave","guess","echo"]},{s:"white",n:"Белый кашалот",l:"Я тут самый старый. Удиви меня",y:"Удивил. Сто лет такого не слышал",rate:0.66,turns:["echo","wave","guess","wave","echo","wave","echo"]}],te=null,Mr=0,rd=()=>{if(Mr=1,re.splash(),ds("heavy"),te)te.w.click(Lt(),1)},fs=()=>{if(!te)return;Ut.scene.remove(te.w.g),te.w.g.traverse((t)=>t.geometry?.dispose()),te=null,tt.g.rotation.order="XYZ"},ug=(t,e)=>{let n=it("#depth"),i=t/e;n.classList.add("boss"),it("#depth u").style.width=6+94*i+"%",it("#depth u").style.background=i<0.34?"#ff5a4d":i<0.75?"#ffb02e":"#4be38a",it("#depth span").textContent=i>=1?"дружит":i>=0.5?"почти не сердится":"сердится",n.setAttribute("aria-label",`${it("#depth b").textContent}: ${it("#depth span").textContent}`)};async function Ho(t,e,n){if(Mi(),fs(),!await ed(t*5+4))return;if(!await Qc("boss2","Сердитый кит","Он шлёт волны. Стукни, когда капля в середине кольца, и волна улетит обратно. Проиграть нельзя.",{kind:"boss"}))return;let i=we,s=()=>i===we,r=n?{...Bo[t],turns:n}:Bo[t],a=He.slice(0,(t+1)*5),o=e||[...mo[t]].sort(()=>Math.random()-0.5),l=it("#card"),c=r.turns.length,h=Lt(),f=0,u=Ln(st.v,"groza")&&!n?1:0;te={w:new li({species:r.s}),t0:Lt()+0.5,B:r,off:1,shield:Ln(st.v,"uzel")?3:0},Ut.scene.add(te.w.g),te.w.setMood("angry"),te.w.ang=1,F.on=!1,Ce=!1,tt.setMood("sad"),Ar(null),l.innerHTML="",_n("boss"),Go(t,0.9),it("#depth b").textContent=r.n,ug(u,c),mr("boss");let d=()=>o[u%o.length],_={w:te.w,rate:r.rate};if(await qe(0.7),!s())return;if(re.growl(r.rate),Mr=0.8,ge(`«${r.l}»`,1),yi("sad"),await bn("bossin"),await qe(1.3),!s())return;while(u<c&&s()){let m=r.turns[u],S=d(),b=vn.types[S].i;if(m==="wave"){let M=1,w=0;for(let E=0;s();E++){let p=o[(u+1+E)%o.length],v=b.length+vn.types[p].i.length<12,y=Zn(b,S,M*Dc()),T=Zn(vn.types[p].i,p,M*Dc()),A=v?[...y,0.9,...T]:y,P=Qn(S,y.length+1),L=Qn(p,T.length+1),D=v?{...P,notes:[...P.notes,...L.notes],fx:[...P.fx,...L.fx]}:P;if(_n("boss"),Vn(A,!1,D),Ce=!0,tt.setMood("curious"),!E)bn("waves");if(!w)jc(E?"Отбивай! Начни первым ударом":"Стукни, и волны пойдут");let z=await Qt(A,{..._,m:D,pre:w});if(z<0)return;if(z>A.length)Po(!0);else if(z<Math.ceil((A.length+1)*(t>2?0.75:0.7)))Po(!1);if(z>=Math.ceil((A.length+1)*((t>2?0.75:0.7)-0.06*On()))||E>(On()>1?2:4))break;if(f++,tt.setMood("sad"),ge(`Отбил ${z} из ${A.length+1}`,1),bn("ouch"),w=await Bs(1.3),!s())return;M=Math.min(1.4,M*1.12)}}else if(m==="echo"){let M=1,w=0,E=Qn(S,b.length+1);for(let p=0;s();p++){let v=Zn(b,S,M*Dc());if(_n("boss"),Vn(v,p===0&&t>0&&On()<2,E),Ce=!0,!w)ge("Слушай и повтори!",1);let y=await Vf(v,{..._,m:E,show:!F.hid,pre:w});if(w=0,!s())return;if(y.replay){p--;continue}let T=Ps(y.iv,v,On());if(Po(T.ok),T.ok)break;if(f++,rd(),re.growl(r.rate),tt.setMood("sad"),qf(T,y.iv),ge(Xf(T,v.length+1),1),w=await Bs(2.5),!s())return;if(M=T.why==="slow"?M:Math.min(1.45,M*1.12),p>1&&!w){if(Vn(Zn(b,S,M),!1,E),!await $f(Zn(b,S,M),E))return}}}else{Ce=!1,F.on=!1,_n("guess"),tt.setMood("curious"),ge("Что он сказал?",1);let[M,w]=ew(S,a,te.w,r.rate);if(await bn("guess"),!s())return;if(jn)await ki(M,{..._,m:jn?.m,show:!1});if(await w,!s())return;await qe(0.5),l.hidden=!0,l.innerHTML=""}if(!s())return;if(u++,Ce=!1,ug(u,c),re.star(u%3),kn(jt/2,Yt*0.3,26),ds("ok"),tt.setMood("joy"),te.w.setMood(u<c?"curious":"joy"),te.w.pokeAt(te.w.g.position,0.2),ge(u<c?["Он слушает!","Работает!","Ещё немного!"][u%3]:`«${r.y}»`,1),await qe(1.3),!s())return;if(tt.setMood("calm"),u<c){if(F.on=!1,te.w.setMood("angry"),u/c>=0.5)te.w.angMax=0.55}}if(!s())return;if(F.on=!1,te.w.angMax=1,te.w.spin(),tt.setMood("joy"),re.win(),kn(jt/2,Yt*0.35,40),await bn("deal"),!s())return;if(mr(t>=1?"deep":"calm"),await qe(0.9),!s())return;if(us)return fs(),Sa();nd({boss:r.n,sec:Lt()-h,fails:f});let x=st.v.zone<=t;st.v.zone=Math.max(st.v.zone,t+1),st.put(),fs(),_n("card"),l.hidden=!0,Pr(t*5+4,Bn()),tt.gT=qc(),tt.setMood("joy");let g="";if(x){let m=gg(t,!0);if(ge(g=`Новый друг: ${uc[t].n.toLowerCase()}!`,1),m)m.j=3,he.bubbles(m.home,12,1.2);await bn("friend")}else ge(g=`${r.n} больше не сердится`,1),await qe(0.8);if(!s())return;if(await qe(0.4),!fn&&Bn()>=He.length&&st.v.zone>=5)g="Ты говоришь по-китовому!";if(ge(""),l.innerHTML=`<h2>${g}</h2>`,l.hidden=!1,!fn&&Bn()>=He.length&&st.v.zone>=5){bn("final"),ci.forEach((m)=>m.j=9);for(let m=0;m<5;m++)setTimeout(()=>s()&&kn(jt*(0.2+0.15*m),Yt*(0.2+0.1*(m%3)),26),m*350);l.append(Tn("Болтать",th),Tn("Карта",ko,1))}else if(!x&&!fn)l.append(Tn("Карта",ko));else{let m=Xg();if(m)l.append(Tn(`Новый кит: ${m.n}`,()=>Er(Ze.indexOf(m),!0),1))}if((x||fn)&&(fn||!(Bn()>=He.length&&st.v.zone>=5)))l.append(Tn("Глубже!",()=>{Mi(),it("#card").hidden=!0,bn("deeper"),zo()}))}var Cc=!1;function Er(t=Math.max(0,Ze.indexOf(Qe)),e){if(e!==void 0)Cc=e;else if(Ft!=="crew")Cc=!1;Mi(),fs(),Ce=!1,F.on=!1,ge(""),t=(t+Ze.length)%Ze.length;let n=Ze[t],i=Ln(st.v,n.id),s=rs(st.v.st);if(Ft!=="crew")Oi=Qe,_n("crew");Ut.scene.remove(tt.g),tt=Rr[n.s]||=new li({species:n.s}),Oi=n,Ut.scene.add(tt.g),tt.u.uSil.value=i?0:1,tt.gT=qc(),tt.setMood("calm"),Ma(),it("#depth").classList.remove("boss"),it("#depth u").style.background="",it("#depth b").textContent="Киты",it("#depth span").textContent=sd(),it("#depth u").style.width=s/75*100+"%",xc(Ln(st.v,"basok"));let r=it("#crew"),a=n.zone&&st.v.zone<n.zone,o=n.need-s,l=st.v.zone?"Друзья: "+Sc.slice(0,st.v.zone).map(([u,d])=>`${u} (${d})`).join(", ")+". Нажми на них в море.":"";r.innerHTML=`<div class="nav"><button aria-label="Предыдущий">${Bc("back")}</button><div><h2>${i?n.n:"???"}</h2><p class="who">${n.who}${i?"":`, ${o>0?`ещё ${o} ${Eb(o,"звезда","звезды","звёзд")}`:""}${a?`${o>0?" и ":""}договорись с н${n.id==="groza"?"ей":"им"} в глубине`:""}`}</p></div><button aria-label="Следующий">${Bc("next")}</button></div><div class="dots">${Ze.map((u,d)=>`<i class="${d===t?"on":Ln(st.v,u.id)?"ok":""}"></i>`).join("")}</div><div class="bio">${n.up?`<p class="up">${i?"":"Принесёт: "}<b>${n.up}</b>, ${n.upd}</p>`:""}${Vg(i?"История":"Друзья",`${i?`<p>${n.bio}</p><p><b>Зачем учит язык.</b> ${n.why}</p>`:""}${n.prize&&i?'<p class="real">Есть и настоящий, вязаный. Первый, кто соберёт все 75 звёзд, выбирает: светлый или синий.</p>':""}${l?`<p class="pals">${l}</p>`:""}`,Oc)}</div><div class="acts"></div>`;let c=r.querySelector(".acts"),[h,f]=r.querySelectorAll(".nav button");if(h.onclick=()=>{re.pop(500),Er(t-1)},f.onclick=()=>{re.pop(),Er(t+1)},i)c.append(Tn(Qe===n?"Плывёт с тобой":"Плыть вместе",()=>{Qe=n,st.v.hero=n.id,st.put(),tt.setMood("joy"),tt.spin(),re.win(),Er(t),tt.setMood("joy"),setTimeout(()=>Ft==="crew"&&tt.setMood("calm"),1800)},Qe===n));if(Cc){let u=Tn("Дальше",()=>{Cc=!1,zo()},Qe!==n);c.append(u)}if(Wg(r),!i&&!l)r.querySelector(".more").remove();if(i)setTimeout(()=>Ft==="crew"&&Oi===n&&E0()&&ki(vn.types["1+1+3"].i,{m:Qn("1+1+3",5),show:!1,rate:n.rate}),450)}var Fs=[];function nw(){if(!G.wide||Fs.busy||Fs.length>=1)return;let t=Ze.find((e)=>e!==Qe&&Ln(st.v,e.id)&&!Fs.some((n)=>n.c===e));if(!t)return;Fs.busy=1,setTimeout(()=>{let e=new li({species:t.s,lite:!0}),n=Fs.length;e.u.uSil.value=0.5,e.g.visible=!1,Ut.scene.add(e.g),Ut.warm(e.g).then(s_).then(()=>{Fs.push({w:e,c:t,i:n,x:n?3:-6,v:n?-0.1:0.13}),Fs.busy=0})},900)}function iw(t,e){for(let n of Fs){let i=G.wide&&n.c!==Qe&&["home","play","card","dive"].includes(Ft)&&!tn&&!te;if(n.w.g.visible=i,!i)continue;n.x+=n.v*e*4;let s=13;if(Math.abs(n.x)>s)n.x=-s*Math.sign(n.v);n.w.g.rotation.set(0.05,n.v>0?-0.15:Math.PI+0.15,0),n.w.g.scale.setScalar(0.42),n.w.g.position.set(n.x,Ut.cam.position.y+Fi.dy*13+(n.i?3.5:2.3)*(G.low?0.8:1)+0.15*Math.sin(t*0.4+n.i*2),-11-n.i*2),n.w.update(t+3*n.i,e)}}var tn=null,Yg=()=>{if(tn)Ut.scene.remove(tn.g),tn=null,Ma()},fg={petlya:"светлый кит, Петля",uzel:"синий кит, Узел"},Zf=(t)=>{if(st.v.gift)return;st.v.gift=t,st.v.won=new Date().toISOString(),st.put(),re.pop(),$e.win(),Yg(),Cr(Ze.find((e)=>e.id===t)),Sa()};function Sa(){if(Mi(),fs(),Yg(),Ce=!1,F.on=!1,ge(""),!st.v.won)st.v.won=new Date().toISOString(),st.put();let t=it("#card"),e=new Date(st.v.won),n=Ze.find((s)=>s.id==="petlya"),i=Ze.find((s)=>s.id==="uzel");if(st.v.gift){let s=Ze.find((r)=>r.id===st.v.gift);if(tt!==Rr[s.s])Cr(s)}else Cr(n),tn=Rr[i.s]||=new li({species:i.s}),tn.u.uSil.value=0,tn.setMood("joy"),Ut.scene.add(tn.g);if(_n("card"),it("#depth").classList.remove("boss"),Pr(25),tt.setMood("joy"),!tn)tt.spin();re.win();for(let s=0;s<6;s++)setTimeout(()=>Ft==="card"&&kn(jt*(0.15+0.14*s),Yt*(0.15+0.1*(s%3)),26),s*300);if(t.hidden=!1,t.innerHTML=st.v.gift?`<h2>Твой кит!</h2><p class="new">${fg[st.v.gift][0].toUpperCase()+fg[st.v.gift].slice(1)}</p><p>${us?"Короткий финал пройден.":"Все 75 звёзд! Ты говоришь по-китовому без акцента."} Покажи этот экран тому, кто дал тебе игру: настоящий вязаный кит у него.</p>${us?"":`<p class="code">${gr(st.v)}</p>`}<p>${e.toLocaleDateString("ru-RU")} ${e.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})}</p>`:`<h2>${us?"Финал пройден!":"Все 75 звёзд!"}</h2><p>Кого возьмёшь с собой? Нажми на кита.</p>`,st.v.gift)t.append(Tn("Готово",Hs));else{let s=document.createElement("div");s.className="pick";let r=Tn("Светлый",()=>Zf("petlya")),a=Tn("Синий",()=>Zf("uzel"));r.classList.add("light"),a.classList.add("blue"),s.append(r,a),t.append(s)}}function sw(t){for(let[e,n]of[[tt,-1],[tn,1]]){Ut.place(e.g,{cy:1-(G.low?0.42:t?0.36:0.385),fit:t?0.34:0.78,maxH:G.low?0.36:t?0.42:0.21});let i=Math.tan(Ut.cam.fov*Math.PI/360)*Ut.D;if(t)e.g.position.x+=i*Ut.cam.aspect*0.5*n;else e.g.position.y-=i*2*0.13*n}G.sx=0,Xc(),ci.forEach((e)=>e.g.visible=!1)}var dg=["Перевод: понятия не имею","Наука молчит, и я тоже","Звучит дружелюбно!","Он явно что-то имел в виду","Похоже на ответ. На какой вопрос?","Я бы на твоём месте кивнула"],rw=0;async function th(){Mi();let t=we,e=()=>t===we;_n("talk"),F.on=!1,tt.setMood("calm"),Ce=!0,it("#depth").classList.remove("boss"),mr("calm"),it("#depth b").textContent="Болтаем",it("#depth span").textContent="от трёх щелчков",Hg("talk","Стучи что хочешь!");while(e()){let n=Ng(0,1.15,!0);if(xe)xe.m=null;let i=await n;if(!e())return;if(i.replay){await pg(vn.all);continue}if(i.n<3||i.n>10){tt.setMood("curious"),ge(i.n<3?"Маловато. Кит ждёт ещё":"Ого, как длинно! Покороче"),yi("shrug"),setTimeout(()=>t===we&&tt.mood==="curious"&&tt.setMood("calm"),1200);continue}Ce=!1;let s=g0(i.iv,vn.types),r=s&&s.s>=58;if(r)yi("yay"),ge(`Похоже на «${la[s.k]}»`,1),tt.setMood("joy"),ds("ok");else yi("shrug"),ge("Такого слова кит не знает",1),tt.setMood("curious");if(await qe(1.5),!e())return;tt.setMood("calm"),await pg(r&&vn.replies[s.k]||vn.all)}}async function pg(t){let e=we,n=_0(t),i=Qn(n,vn.types[n].i.length+1,1+Math.floor(Math.random()*99));if(Ce=!1,Vn(vn.types[n].i,!1,i),!await ki(vn.types[n].i.map((s)=>s*1.15),{m:i}))return;if(ge(`Кит: «${la[n]}». ${dg[rw++%dg.length]}`,1),yi("shrug"),await qe(0.4),e===we)Ce=!0}function ko(){let t=Ft==="home"?null:ya;Mi(),fs(),Ce=!1,cs=0,F.on=!1,ge(""),Kn.length=zs.length=wr.length=br.length=0,_n("map"),it("#depth").classList.remove("boss"),it("#depth u").style.background="",it("#depth b").textContent="Глубина",it("#depth span").textContent=sd(),it("#depth u").style.width=Bn()/He.length*100+"%";let e=it("#map");e.innerHTML='<div class="in"><p class="tip">Выбери глубину, куда нырнуть. Пройденное можно повторять сколько хочешь.</p></div>';let n=it("#map .in"),i=Bn(),s=0;mo.forEach((l,c)=>{n.insertAdjacentHTML("beforeend",`<h3>${Jn[c].n}</h3><small>${Jn[c].sub}</small>`),l.forEach((d,_)=>{let x=s++,g=td(d),m=document.createElement("div"),S=document.createElement("button"),b=x<=i;m.className="lv"+(x===i?" at":b?"":" lk"),m.innerHTML=`<i>${Do(x)} м</i>`,S.className="node "+(x===i?"now":b?"ok":"lock"),S.style.translate=`${Math.sin((c*5+_)*0.9)*50+30}px 0`,S.innerHTML=qg(vn.types[d].i,x===i?"#0a2540":"#f2fdff",72,5)+`<em>${b&&x!==i?"★".repeat(g)+"<s>"+"★".repeat(3-g)+"</s>":""}</em>`,S.setAttribute("aria-label",`${Do(x)} метров, ${la[d]}`+(b?`, звёзд ${g}`:", закрыто")),S.disabled=!b,S.onclick=()=>{if(pn(),re.pop(),x<i)Bi=x,Gs(x);else Bi=null,fn?Fo():Gs(x)},m.append(S),n.append(m)});let h=st.v.zone>c,f=!h&&i>=(c+1)*5,u=document.createElement(h||f?"button":"div");if(u.className="fr"+(h?" on":f?" rage":""),u.textContent=h?`${Bo[c].n} больше не сердится`:f?`${Bo[c].n} сердится. Договориться`:"Тут кто-то сердится",h||f)u.onclick=()=>{pn(),re.pop(),Bi=h?c*5+4:null,fn&&!h?Fo():Ho(c)};n.append(u)}),n.insertAdjacentHTML("beforeend",`<p class="src">Ритмы настоящие: медианы по ${vn.total} фразам кашалотов у острова Доминика. В «Болтать» кит отвечает так, как киты отвечали друг другу в записях (1513 пар). В уроках фразы замедлены, чтобы успеть пальцем. Данные: Dominica Sperm Whale Project и Project CETI, Sharma и соавторы, Nature Communications, 2024. Названия придуманы, щелчки синтезированы. Места настоящие: кашалоты бывают во всех пяти, животные вокруг местные. Косатки, нарвалы и другие киты так на самом деле не щёлкают, и сердиться на нас им незачем: это игра. Музыка написана для неё. Голос краба: ElevenLabs. Что эти фразы значат, пока не знает никто.</p>`);let r=document.createElement("button"),a=()=>{st.v={st:{},zone:0,pos:0,hint:0,ver:2,...st.v.vib===0&&{vib:0}},st.put(),Yf=new Set(["koda"]),Cr(Ze[0]),xc(!1),ci.forEach((l)=>Ut.scene.remove(l.g)),ci=[],tt.gT=0,Hs()};r.className="rs",r.textContent="Начать сначала",r.onclick=()=>{let l=document.createElement("div"),c=Lt(),h=(f,u,d)=>{let _=document.createElement("button");_.className=u,_.textContent=f,_.onclick=()=>Lt()-c>0.7&&d(),l.append(_)};l.className="sure",l.innerHTML="<p>Стереть звёзды и друзей? Вернуть их будет нельзя.</p>",h("Оставить всё","rs",()=>{re.pop(),l.replaceWith(r)}),h("Стереть","rs wipe",()=>{re.pop(),a()}),r.replaceWith(l),l.scrollIntoView({block:"nearest"})},n.insertBefore(Object.assign(document.createElement("button"),{className:"rs",textContent:"Перенести прогресс",onclick:()=>{re.pop(),cd()}}),n.querySelector(".src")),n.append(r),(t!==null&&n.querySelectorAll(".node")[t]||n.querySelector(".now"))?.scrollIntoView({block:"center"});let o=[...n.querySelectorAll(".lv")];Wn.y=e.scrollTop,Wn.at=9,e.onscroll=()=>{let l=e.scrollTop+e.clientHeight/2-60,c=0;while(c<24&&o[c+1].offsetTop<=l)c++;let h=Me((l-o[c].offsetTop)/(c<24?o[c+1].offsetTop-o[c].offsetTop:200)),f=Math.min(24,c+h),u=Ni(Math.floor(f));if(Wn.u=(f-u*5)/5,u!==xa||Math.abs(Wn.u-Wn.at)>0.04)Go(u,Wn.at=Wn.u);it("#depth span").textContent=`${Math.round(40+40*(Math.abs(f-Math.round(f))<0.13?Math.round(f):f))} м, ★ ${rs(st.v.st)}`},e.onscroll()}var Wn={y:0,v:0,u:0,at:9};function aw(t){let e=it("#map").scrollTop,n=Bg.matches;Wn.v+=(Me((e-Wn.y)/Math.max(t,0.008)/Yt*0.22,-0.7,0.7)-Wn.v)*Math.min(1,t*9),Wn.y=e,he.rush=n||Math.abs(Wn.v)<0.012?0:Wn.v,he.u.uShift.value+=((n?0:0.07*(Wn.u-0.5))-he.u.uShift.value)*Math.min(1,t*4)}var hi=(t)=>{let e=it("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(hi.t),hi.t=setTimeout(()=>e.classList.remove("on"),3200)},ad=()=>{let t=Bn();return t?`${t*40} м`:"самое начало"},od=()=>{for(let t=0;t<st.v.zone;t++)gg(t);tt.gT=qc(),xc(Ln(st.v,"basok"))};function ld(t){let e=/[#&?]k=([^&#]+)/.exec(t),n=Mc(e?e[1]:t);if(!n)return!1;let i=st.merge(n);if(st.put(),od(),Hs(),i)re.win(),tt.setMood("joy"),tt.spin(),setTimeout(()=>Ft==="home"&&tt.setMood("calm"),1800);return hi(i?`Прогресс перенесён: ${ad()}`:"Здесь уже есть всё это"),!0}function cd(){Mi(),fs(),Ce=!1,F.on=!1,ge(""),_n("move"),it("#depth b").textContent="Прогресс",it("#depth span").textContent=ad();let t=it("#move"),e=st.link(),n=rg(0,"M");n.addData(e),n.make();let i=n.getModuleCount(),s="";for(let o=0;o<i;o++)for(let l=0;l<i;l++)if(n.isDark(o,l))s+=`M${l} ${o}h1v1h-1z`;t.innerHTML=`<div class="in"><p>${st.cloud?"В Telegram прогресс сохраняется сам: на телефоне и на компьютере он один. ":""}Чтобы продолжить на другом устройстве, наведи его камеру на квадрат или открой ссылку.</p><svg class="qr" viewBox="-3 -3 ${i+6} ${i+6}" role="img" aria-label="QR-код со ссылкой"><rect x="-3" y="-3" width="${i+6}" height="${i+6}" rx="3" fill="#fff"/><path d="${s}" fill="#0a2540"/></svg><b class="code">${gr(st.v)}</b><div class="row"></div><label for="kin">Есть код с другого устройства?</label><form><input id="kin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXXX" maxlength="200"><button class="go s">Перенести</button></form><small>Звёзды складываются: на каждой фразе остаётся лучший результат. В коде только звёзды и друзья, без имени и почты.</small></div>`;let r=t.querySelector(".row"),a=async()=>{try{await navigator.clipboard.writeText(e)}catch(o){let l=document.createElement("textarea");l.value=e,document.body.append(l),l.select(),document.execCommand("copy"),l.remove()}hi("Ссылка скопирована")};if(wn?.openLink)r.append(Tn("В браузере",()=>wn.openLink(e),1));if(r.append(Tn("Копировать",a,1)),!wn&&navigator.share)r.append(Tn("Поделиться",()=>navigator.share({url:e}).catch(()=>{}),1));t.querySelector("form").onsubmit=(o)=>{o.preventDefault();let l=t.querySelector("input");if(!ld(l.value))hi("Код не подошёл, проверь буквы"),l.focus();else l.blur()}}var Zg=()=>{va("#music",Pf()?"Музыка: вкл":"Музыка: выкл"),it("#music").classList.toggle("off",!Pf())};function Hs(){if(Mi(),fs(),No=0,Bi=null,us)document.body.classList.add("test"),it("#tl").textContent="Короткий финал и выбор кита",setTimeout(()=>{it("#dive").textContent=st.v.gift?"Мой кит":"Финал"});if(st.v.gift&&Oi===null&&tt!==Rr[Qe.s])Cr(Qe);mr(Bn()>=10?"deep":"calm"),Ce=!1,F.on=!1,ge(""),_n("home"),tt.setMood("calm");let t=Bn(),e=t>=He.length&&!Lo();if(Go(Ni(Math.min(24,t-(Lo()?1:0))),t%5/6),it("#dive").textContent=e?"Болтать":Lo()?"К боссу":t?"Дальше":"Нырять",it("#totalk").hidden=e&&!Oo(),va("#tocrew",`Киты <s>★ ${rs(st.v.st)}</s>`),Oo())it("#dive").textContent="Приз";if(fn)document.body.classList.add("test"),it("#dive").textContent=be.over()?"Отзыв":be.i?"Дальше":"Начать",it("#totalk").hidden=!1,va("#totalk","Оставить отзыв");Zg()}it("#dive").onclick=()=>{if(pn(),re.pop(),us)return Og();if(fn)return Fo();Oo()?Sa():Bn()>=He.length&&!Lo()?th():zo()};it("#tocrew").onclick=()=>{pn(),re.pop(),Er()};it("#snail").onclick=()=>{if(Us=!Us,it("#snail").classList.toggle("on",Us),it("#drop").classList.toggle("slow",Us),va("#snail",Us?"Медленнее: вкл":"Медленнее"),re.pop(Us?400:800),ge(Us?"Кит говорит медленнее":"Обычная скорость"),Ft==="play"&&xe&&!xe.taps.length)xe.end({replay:1})};it("#music").onclick=()=>{pn(),C0(),Zg()};var Jg=()=>{it("#vib").classList.toggle("off",st.v.vib===0),va("#vib",st.v.vib===0?"Вибрация: выкл":"Вибрация: вкл")};Jg();it("#vib").onclick=()=>{st.v.vib=st.v.vib===0?1:0,st.put(),Jg(),$e.win()};it("#tomap").onclick=()=>{pn(),re.pop(),ko()};it("#tomove").onclick=()=>{pn(),re.pop(),cd()};it("#totalk").onclick=()=>{pn(),re.pop(),fn?id():th()};it("#back").onclick=()=>{re.pop(500),Hs()};var Hc=async()=>{if(jn)ha(),we===we&&ki(jn.iv,{m:jn.m,show:!1,w:jn.w,rate:jn.rate});else if((Ft==="play"||Ft==="boss")&&xe&&!xe.taps.length)Kc(),xe.end({replay:1});else if(Qt.wait&&!Nn)ki(F.t.slice(1).map((t,e)=>t-F.t[e]),{m:F.m,w:Qt.beats[0].foe?te.w:tt,rate:Qt.beats[0].foe?te.B.rate:Qe.rate})};it("#hint").onclick=()=>{pn(),re.pop();let t=Jn[xa].tw;delete st.v["r"+(t?"u"+t:"ball3")],Gs(ya)};var Kg=-9,jg=()=>{if(["play","card"].includes(Ft)&&!tn&&!us&&Lt()-Kg>0.7)pn(),re.pop(),ko()};it("#depth").onclick=jg;it("#depth").addEventListener("pointerdown",(t)=>{if(Ce&&["play","boss"].includes(Ft)&&(Ft==="boss"||F.soft||xe?.taps.length||Qt.beats&&!Qt.wait||Lt()-$c<1.2))Kg=Lt(),Qf(Fg(t))});it("#depth").onkeydown=(t)=>{if(t.key==="Enter")jg()};it("#ear").onclick=()=>{pn(),Hc()};var Qg=()=>{for(let t of["#mute","#drop"])it(t).classList.toggle("off",yo());va("#mute",yo()?"Звук: выкл":"Звук: вкл"),it("#mute").setAttribute("aria-label",yo()?"Включить звук":"Выключить звук")};it("#mute").onclick=()=>{pn(),w0(!yo()),Qg(),ds("light")};Qg();var Ro=new ec,Vc={},Uc=0,Co=[],mg=0,t_=(t,e)=>{Ro.setFromCamera(new ht(t/jt*2-1,1-e/Yt*2),Ut.cam);for(let i of ci){let s=Ro.intersectObject(i.g,!0)[0];if(s&&!(Ro.intersectObject(tt.root,!0)[0]?.distance<s.distance))return{f:i,p:s.point}}if(te){let i=Ro.intersectObject(te.w.root,!0).find((s)=>s.object.visible);if(i)return{part:i.object.name||"body",p:i.point,foe:1}}let n=Ro.intersectObject(tt.root,!0).find((i)=>i.object.visible);return n&&{part:n.object.name||"body",p:n.point}};function ow(t){if(t.foe&&te){te.w.pokeAt(t.p,0.28),te.w.blink(),re.growl(te.B.rate*1.3),ds("light"),he.bubbles(t.p,4,0.3),setTimeout(Hc,250);return}let e=t.part,n=Lt();if(Co=Co.filter((i)=>n-i<2.2),Co.push(n),tt.pokeAt(t.p,e==="body"||e==="jaw"?0.3:0.14),re.boop(),ds("light"),he.bubbles(t.p,4,0.3),Co.length>=5){Co=[],tt.spin(),tt.setMood("joy"),setTimeout(()=>tt.mood==="joy"&&tt.setMood("calm"),1500),he.bubbles(tt.g.position,14,2.5);return}if(e==="eye")tt.blink();if(e==="tail"||e==="fin")tt.happy=Math.max(tt.happy,0.9),he.bubbles(t.p,8,0.8);if(Ft==="home"){let i=we;clearTimeout(mg),mg=setTimeout(()=>i===we&&Ft==="home"&&(ha(),ki(vn.types["1+1+3"].i,{m:Qn("1+1+3",5),show:!1})),260)}else if(Ft==="talk"&&xe&&!xe.taps.length)xe.end({replay:1});else setTimeout(Hc,200)}it("#gl").addEventListener("pointerdown",(t)=>{t.preventDefault(),pn();let{clientX:e,clientY:n}=t,i=Fg(t);if($t){$t.k=3.5;return}if(tn&&Ft==="card"){if(n<Yt*0.66&&n>70)Zf(G.wide?e<jt/2?"petlya":"uzel":n<Yt*0.385?"petlya":"uzel");return}if(Ce&&(Ft!=="talk"||n>G.top))return Qf(i);if(Tr&&Ft==="play")return zs.push({X:e,Y:n,t:Lt(),k:1.2}),re.pop(500),Tr();let s=t_(e,n);if(Vc[t.pointerId]={X:e,Y:n,h:s,t:Lt(),d:0},hd(e,n),s?.f)s.f.j=1.4,hi(`${Sc[s.f.i][0]}: ${Sc[s.f.i][2].toLowerCase()}`),re.pop(500+120*s.f.i),he.bubbles(s.p,6,0.4),ds("light")});it("#gl").addEventListener("pointermove",(t)=>{let{clientX:e,clientY:n}=t;hd(e,n);let i=Vc[t.pointerId];if(!i)return;let s=Math.hypot(e-i.X,n-i.Y);i.X=e,i.Y=n;let r=t_(e,n);if(r?.part&&!r.foe){if(i.d+=s,i.d>70){if(Lt()>Uc)re.purr(),ds("light"),kn(e,n,6,["#ff8fb0","#ffc1d4","#fff"]);Uc=Math.max(Uc,Lt()+0.9)}}});var lw=(t)=>{pn();let e=Vc[t.pointerId];if(delete Vc[t.pointerId],t.type==="pointerup"&&e?.h?.part&&e.d<22&&Lt()-e.t<0.6)ow(e.h)};for(let t of["pointerup","pointercancel"])addEventListener(t,lw);addEventListener("touchend",()=>pn(),{passive:!0});for(let[t,e]of[["pointerdown",!0],["pointermove"],["pointerup",!1],["pointercancel",!1]])addEventListener(t,(n)=>hs.touch(n.clientX,n.clientY,e),{capture:!0,passive:!0});var e_=-9,hd=(t,e)=>{_a.set(0.6,0,1).applyMatrix4(tt.root.matrixWorld).project(Ut.cam);let n=(_a.x*0.5+0.5)*jt,i=(-_a.y*0.5+0.5)*Yt;tt.lookTo.set(Me((t-n)/170,-1,1),Me((i-e)/170,-1,1)),e_=Lt()};addEventListener("keydown",(t)=>{if(t.code==="Space"&&!t.repeat&&Ce)t.preventDefault(),Qf(Lt())});addEventListener("contextmenu",(t)=>t.preventDefault());document.addEventListener("touchmove",(t)=>{if(!["map","move","crew"].includes(Ft))t.preventDefault()},{passive:!1});document.addEventListener("gesturestart",(t)=>t.preventDefault());addEventListener("resize",Ma);wn?.onEvent("viewportChanged",Ma);document.addEventListener("visibilitychange",()=>{if(A0(document.hidden),document.hidden){if(ha(),xe?.taps.length)xe.end({replay:1})}else Hc(),n_()});var n_=async()=>{if(await st.pull()){if(od(),Ft==="home")Hs(),hi(`Прогресс из Telegram: ${ad()}`)}};if(/[?&]noglass\b/.test(location.search))hs.fail("asked");var Wc=/[?&]fps\b/.test(location.search)?{d:[],j:[],at:0,e:Object.assign(document.createElement("div"),{id:"fps"})}:null;if(Wc)document.body.append(Wc.e);function cw(t,e){let n=Wc;if(t<1)n.d.push(t),n.j.push(e);while(n.d.reduce((f,u)=>f+u,0)>5)n.d.shift(),n.j.shift();if(Lt()<n.at||!n.d.length)return;n.at=Lt()+1;let i=n.d.length,s=(f)=>f.reduce((u,d)=>u+d,0),r=(f)=>[...f].sort((u,d)=>u-d),a=r(n.d),o=r(n.j),l=Math.min(i-1,Math.floor(i*0.95)),c=(f)=>(f*1000).toFixed(0),h=(f)=>(f*1000).toFixed(1);n.e.style.whiteSpace="pre",n.e.textContent=`${(i/s(n.d)).toFixed(0)} к/с  95% ${c(a[l])} мс  худший ${c(a[i-1])}  >20 мс: ${(a.filter((f)=>f>0.02).length/i*100).toFixed(0)}%
JS ${h(s(n.j)/i)} мс (95% ${h(o[l])})  ×${Xe.toFixed(2)} море ${Math.round(Ut.fine*100)}%  стекло ${hs.on?hs.cheap?"простое":"да":"нет"}
${Ft} ${jt}×${Yt}${hs.cost?`  кадр ${hs.cost.toFixed(0)} мс`:""}  вызовов ${Ut.calls}`}var vi={v:"",q:[],n:0,w:{}},i_=()=>["home","card","crew"].includes(Ft)&&!Nn&&!Ce&&!$t&&!document.hidden,s_=async(t)=>{for(let e of t){while(!i_())await qe(0.4);e(),await qe(0.12)}};function hw(t){t.seen=1,t.w.g.visible=!1;let e=()=>{t.w.g.visible=Ft!=="map"};Ut.warm(t.w.g).then(async(n)=>{for(let i of n){if(te!==t)return;i(),await qe(0.012)}e()},e)}function uw(){let t=Ft+(Oi?.id||""),e=i_();if(t!==vi.v){if(vi.v=t,vi.n=0,e)fw()}if(!e||++vi.n<(Ft==="card"?100:40)||vi.n%12||!vi.q.length)return;try{vi.q.shift()()}catch(n){console.warn("prep",n)}}function fw(){let t=Bn(),e=Math.min(4,Math.floor(t/5)),n=Jn[Ni(Math.min(24,t))];vi.q=[];let i=(r,a)=>{if(!vi.w[r])vi.q.push(()=>{vi.w[r]=1,a()})};i("p"+n.id+(jt<Yt),()=>{let r=he.load(n,jt<Yt),a=(o)=>Ut.r.initTexture(o);r.isTexture?a(r):r.then?.(a,()=>{})}),i("f"+n.id,()=>Fi.fetch(n,(r)=>Ut.r.initTexture(r)));let s=(r)=>i("w"+r,()=>{let a=new li({species:r});a.g.visible=!1,Ut.scene.add(a.g);let o=()=>Ut.scene.remove(a.g);Ut.warm(a.g).then((l)=>s_(l)).then(o,o)});if(st.v.zone<=e)s(Bo[e].s);if(Oi)for(let r of[1,-1])s(Ze[(Ze.indexOf(Oi)+r+Ze.length)%Ze.length].s)}var Pc=Lt(),Ic=0;function r_(){let t=Lt(),e=Math.min(0.05,t-Pc),n=Math.min(0.15,t-Pc),i=t-Pc;if(Pc=t,he.pu.uPx.value=Xe*Ut.fine,hs.tired&&i>0.034&&Xe>1.25){if(++Ic>90)Ic=0,Xe=1.25,Ut.r.setPixelRatio(Xe),Ut.r.setSize(jt,Yt,!1),ks.width=jt*Xe,ks.height=Yt*Xe}else Ic=Math.max(0,Ic-1);if(fn)be.tick(e,!document.hidden&&["play","boss","guess","card","dive"].includes(Ft));if($t)Gg(n);if(Sr.material.uniforms.uA.value+=((Ft==="map"?1:0)-Sr.material.uniforms.uA.value)*Math.min(1,e*10),Sr.visible=Sr.material.uniforms.uA.value>0.01,Ft==="map")aw(e);else if(!$t)he.u.uShift.value*=Math.exp(-e*6);{if(qb(e),$t)tt.lookTo.set(0.5,$t.u<0.8?-0.7*$t.dir:0);else if(t-e_>2.5)tt.lookTo.set(0.45*Math.sin(t*0.5),0.25*Math.sin(t*0.37)-(Ce?0.35:0));if(tt.pet=t<Uc,tt.u.uGlow.value+=((tt.gT||0)*(0.25+0.75*he.d)-tt.u.uGlow.value)*Math.min(1,e*1.5),tt.u.uCaus.value=Me(1-he.d*1.5),Ut.light(he.d),he.update(t,e),tt.update(t,e),$t&&!$t.calm){let r=tt.root.rotation;r.order="ZYX",r.z-=Hn.pose.pitch*$t.dir,r.x+=Hn.pose.roll}if(tn)tn.update(t+1.3,e);if(iw(t,e),Fi.lit=Math.min(1.1,he.u.uExp.value**0.7),Fi.update(t,e,["home","play","card","boss","guess","talk","dive","map"].includes(Ft)&&!tn,!G.wide),te){if(!te.seen)hw(te);let r=te.w,a=Me((t-te.t0)/1.5),o=1-(1-(1-a)**3);r.g.position.x=te.x+o*9,r.u.uGlow.value=0.25+0.5*he.d,r.u.uCaus.value=tt.u.uCaus.value,r.lookTo.set(0.7,-0.35),r.update(t,e)}Mr*=Math.exp(-e*5),Ut.cam.position.x=Mr>0.01?0.16*Mr*Math.sin(t*71):0;let s=Mr>0.01?0.1*Mr*Math.sin(t*57):0;Ut.cam.position.y+=s,P0(!!(xe||Qt.beats||Nn||jn));for(let r of ci){r.j=Math.max(0,r.j-e);let a=Me((t-r.t0)/1.4),o=1-Ab(a),l=Ut.cam.position.y-s,c=Ut.D-r.home.z,h=[r.home.x/c,(r.home.y-l)/c,r.sc/c,r.home.z];r.q=!r.q||!r.g.visible||r.qk!==Hn.key?h:r.q.map((_,x)=>_+(h[x]-_)*(1-Math.exp(-e*6))),r.qk=Hn.key;let f=Ut.D-r.q[3],u=Math.tan(Ut.cam.fov*Math.PI/360)*f,d=$t&&!$t.calm?W0[r.i]($t.u,$t.t/$t.T):null;if(r.g.position.set(r.q[0]*f+o*6*Math.sign(r.home.x||1)+0.1*Math.sin(t*0.8+r.i*2)+(d?d.x*u:0),l+r.q[1]*f+0.1*Math.sin(t*1.1+r.i)+(d?d.y*u*$t.dir:0),r.q[3]),r.g.scale.setScalar(r.q[2]*f),d){if(r.g.rotation.z=d.z*$t.dir,r.g.rotation.y=d.spin||0,$t.u>0.34&&$t.spun!==1&&r.i===2)$t.spun=1,r.g.userData.whale.spin()}r.g.userData.up(t,Math.min(1,r.j),e,d?$t.v:0)}hs.frame(t,e),Ut.cam.position.y-=s,Xb()}if(vr(t,e),$t)$0(gt,jt,Yt,$t.m,Math.max(70,Math.abs($t.m1-$t.m0)*0.45),$t.calm?0:Me(Math.min(($t.t-0.1)/0.35,($t.T-0.15-$t.t)/0.4)));if(uw(),Wc)cw(i,Lt()-t);requestAnimationFrame(r_)}var a_=()=>fetch("data/phrases.json").then((t)=>t.ok?t.json():Promise.reject(t.status)).catch(()=>(hi("Сеть пропала, пробую ещё раз"),qe(2).then(a_)));a_().then((t)=>{vn=t,od(),Hs(),he.set(he.to);for(let e of Ut.touch(he.spare()))e();if(r_(),/[#&?]k=/.test(location.hash)){let e=location.hash;if(history.replaceState(null,"",location.pathname+location.search),!ld(e))hi("Ссылка с прогрессом не подошла")}else if(st.old)hi("Звёзды теперь честные: по одной за пройденное, остальные можно заработать");n_(),window.READY=1});addEventListener("hashchange",()=>{if(/#k=/.test(location.hash)){let t=location.hash;history.replaceState(null,"",location.pathname+location.search),ld(t)}});window.T={T10:be,dive:ed,hold(t){if($t)$t.k=0,$t.t=t*$t.T},run(){if($t)$t.k=1},go(t){Pr(t)},sink(t,e){Go(Ni(t),e)},finish(){let t=ya;Mi(),nd({k:"test",sec:1,fails:0,stars:2,pct:85}),$g(t,2,85,{got:[1,1,0],G3:90,was:0,x0:Rc(st.v)})},get dv(){return $t&&{u:$t.u,m:$t.m,v:$t.v,T:$t.T,t:$t.t}},get atM(){return No},kit:Fc,feedback:id,encode:gr,decode:Mc,move:cd,boss:Ho,judge:Ps,foe:()=>te,music:()=>I0(),crew:Er,prize:Sa,get whale(){return tt},get hero(){return Qe.id},get s(){return{view:Ft,cur:ya,drumOn:Ce,along:Qt.beats?.map((t)=>[t.at,t.hit]),wait:!!Qt.wait,one:F.soft&&{n:F.soft.i,live:F.soft.live,early:F.soft.early,stand:F.soft.stand,first:F.soft.first},hear:!!Tr,talking:Nn,col:xe&&{n:xe.taps.length,want:xe.want,free:!!xe.free},lane:F.t,hid:F.hid,st:st.v.st,zone:st.v.zone,pos:st.v.pos,guess:jn?.k,cap:it("#cap").textContent,mood:tt.mood,friends:ci.length}},save:st,level:Gs,talk:th,map:ko,home:Hs,sea:he,PATH:He,now:Lt,L:()=>G,bench(t=60){let e=Ut.r.getContext(),n=new Uint8Array(4),i=performance.now();for(let s=0;s<t;s++)tt.update(Lt(),0.016),Ut.draw();return e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,n),(performance.now()-i)/t}};
