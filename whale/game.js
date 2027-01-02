var Gf="188";var Hf=0,ph=1,Vf=2;var Ra=1,Wf=2,Br=3,kr=0,wn=1,en=2,zs=0,Ca=1,Pa=2,mh=3,gh=4,ol=5;var ls=100,Xf=101,qf=102,$f=103,Yf=104,Zf=200,ll=201,Jf=202,Kf=203,jf=204,cl=205,Qf=206,tp=207,ep=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,lp=0,cp=1,hp=2,_h=3,up=4,dp=5,fp=6,pp=7,mp=0,gp=1,_p=2,vi=0,xh=1,vh=2,yh=3,Ia=4,Mh=5,Sh=6,bh=7;var Gs=301,cs=302,La=303,Da=304,xp=1000,hl=1001,vp=1002,Gn=1003,ul=1004;var wh=1005;var Tn=1006,yp=1007;var hs=1008;var ci=1009,Mp=1010,Sp=1011,Na=1012,Th=1013,us=1014,yi=1015,Mi=1016,Ah=1017,Eh=1018,Hs=1020,bp=35902,wp=35899,Tp=1021,Ap=1022,Oi=1023,Vs=1026,Bi=1027,Ep=1028,Rh=1029,Ws=1030,Ch=1031;var Ph=1033,dl=33776,fl=33777,pl=33778,ml=33779,Ih=35840,Lh=35841,Dh=35842,Nh=35843,Uh=36196,Fh=37492,Oh=37496,Bh=37488,kh=37489,gl=37490,zh=37491,Gh=37808,Hh=37809,Vh=37810,Wh=37811,Xh=37812,qh=37813,$h=37814,Yh=37815,Zh=37816,Jh=37817,Kh=37818,jh=37819,Qh=37820,tu=37821,eu=36492,nu=36494,iu=36495,su=36283,ru=36284,_l=36285,au=36286;var ou=0,Rp=1,Xs="",zr="srgb",lu="srgb-linear",cu="linear",Oe="srgb";var Cp=512,Pp=513,Ip=514,hu=515,Lp=516,Dp=517,uu=518,du=519;var Gr=35048;var fu="300 es",pu=2000;function Vg(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Wg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Wg.Float16Array=Float16Array;function Xg(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Nr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Np(){let t=Nr("canvas");return t.style.display="block",t}var tf={},Ur=null;function mu(...t){let e="THREE."+t.shift();if(Ur)Ur("log",e,...t);else console.log(e,...t)}function Up(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ee(...t){t=Up(t);let e="THREE."+t.shift();if(Ur)Ur("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function jt(...t){t=Up(t);let e="THREE."+t.shift();if(Ur)Ur("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Jn(...t){let e=t.join(" ");if(e in tf)return;tf[e]=!0,ee(...t)}function Fp(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Op={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ki{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Ma=Math.PI/180,Fr=180/Math.PI;function qs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[t&255]+Sn[t>>8&255]+Sn[t>>16&255]+Sn[t>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[n&63|128]+Sn[n>>8&255]+"-"+Sn[n>>16&255]+Sn[n>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function me(t,e,n){return Math.max(e,Math.min(n,t))}function gu(t,e){return(t%e+e)%e}function qg(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function $g(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function Sa(t,e,n){return(1-n)*t+n*e}function Yg(t,e,n,i){return Sa(t,e,1-Math.exp(-n*i))}function Zg(t,e=1){return e-Math.abs(gu(t,e*2)-e)}function Jg(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Kg(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function jg(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Qg(t,e){return t+Math.random()*(e-t)}function t_(t){return t*(0.5-Math.random())}function e_(t){if(t!==void 0)ef=t;let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n_(t){return t*Ma}function i_(t){return t*Fr}function s_(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function r_(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Ua(t){return Math.pow(2,Math.floor(Math.log2(t)))}function a_(t,e,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":t.set(o*h,l*d,l*u,o*c);break;case"YZY":t.set(l*u,o*h,l*d,o*c);break;case"ZXZ":t.set(l*d,l*u,o*h,o*c);break;case"XZX":t.set(o*h,l*_,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*_,o*c);break;case"ZYZ":t.set(l*_,l*p,o*h,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _u(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=_u(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function kp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=_u(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Fa={DEG2RAD:Ma,RAD2DEG:Fr,generateUUID:qs,clamp:me,euclideanModulo:gu,mapLinear:qg,inverseLerp:$g,lerp:Sa,damp:Yg,pingpong:Zg,smoothstep:Jg,smootherstep:Kg,randInt:jg,randFloat:Qg,randFloatSpread:t_,seededRandom:e_,degToRad:n_,radToDeg:i_,isPowerOfTwo:s_,ceilPowerOfTwo:r_,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:a_,normalize:kp,denormalize:Bp};class ht{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],p=s[r+2],_=s[r+3];if(h!==_||o!==d||l!==u||c!==p){let v=o*d+l*u+c*p+h*_;if(v<0)d=-d,u=-u,p=-p,_=-_,v=-v;let g=1-a;if(v<0.9995){let m=Math.acos(v),S=Math.sin(m);g=Math.sin(g*m)/S,a=Math.sin(a*m)/S,o=o*g+d*a,l=l*g+u*a,c=c*g+p*a,h=h*g+_*a}else{o=o*g+d*a,l=l*g+u*a,c=c*g+p*a,h=h*g+_*a;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return t[e]=a*p+c*h+o*u-l*d,t[e+1]=o*p+c*d+l*h-a*u,t[e+2]=l*p+c*u+a*d-o*h,t[e+3]=c*p-a*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var kc=new O,nf=new zi;class le{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],p=n[8],_=i[0],v=i[3],g=i[6],m=i[1],S=i[4],b=i[7],M=i[2],T=i[5],w=i[8];return s[0]=r*_+a*m+o*M,s[3]=r*v+a*S+o*T,s[6]=r*g+a*b+o*w,s[1]=l*_+c*m+h*M,s[4]=l*v+c*S+h*T,s[7]=l*g+c*b+h*w,s[2]=d*_+u*m+p*M,s[5]=d*v+u*S+p*T,s[8]=d*g+u*b+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,p=e*h+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(i*l-c*n)*_,t[2]=(a*n-i*r)*_,t[3]=d*_,t[4]=(c*e-i*o)*_,t[5]=(i*s-a*e)*_,t[6]=u*_,t[7]=(n*o-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var zc=new le,sf=new le().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),rf=new le().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function o_(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:sf,fromXYZ:rf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:sf,fromXYZ:rf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var we=o_();function Ui(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Dr(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var xr;class xu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(xr===void 0)xr=Nr("canvas");xr.width=t.width,xr.height=t.height;let i=xr.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ui(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Ui(e[n]/255)*255);else e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var l_=0;class Hr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Gc(i[r].image));else s.push(Gc(i[r]))}else s=Gc(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Gc(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return xu.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return ee("Texture: Unable to serialize Texture."),{}}var c_=0,Hc=new O;class un extends ki{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=un.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=qs(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=300;un.DEFAULT_ANISOTROPY=1;class Ue{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],p=o[9],_=o[2],v=o[6],g=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-_)<0.01&&Math.abs(p-v)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+_)<0.1&&Math.abs(p+v)<0.1&&Math.abs(l+u+g-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,b=(u+1)/2,M=(g+1)/2,T=(c+d)/4,w=(h+_)/4,f=(p+v)/4;if(S>b&&S>M)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=T/n,s=w/n;else if(b>M)if(b<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(b),n=T/i,s=f/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=w/s,i=f/s;return this.set(n,i,s,e),this}let m=Math.sqrt((v-p)*(v-p)+(h-_)*(h-_)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(v-p)/m,this.y=(h-_)/m,this.z=(d-c)/m,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vu extends ki{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new un({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends vu{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class xl extends un{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yu extends un{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Pe{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,h,d,u,p,_,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,h,d,u,p,_,v)}set(t,e,n,i,s,r,a,o,l,c,h,d,u,p,_,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=d,g[3]=u,g[7]=p,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/vr.setFromMatrixColumn(t,0).length(),s=1/vr.setFromMatrixColumn(t,1).length(),r=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*h,p=a*c,_=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=u+p*l,e[5]=d-_*l,e[9]=-a*o,e[2]=_-d*l,e[6]=p+u*l,e[10]=r*o}else if(t.order==="YXZ"){let d=o*c,u=o*h,p=l*c,_=l*h;e[0]=d+_*a,e[4]=p*a-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=u*a-p,e[6]=_+d*a,e[10]=r*o}else if(t.order==="ZXY"){let d=o*c,u=o*h,p=l*c,_=l*h;e[0]=d-_*a,e[4]=-r*h,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*c,e[9]=_-d*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let d=r*c,u=r*h,p=a*c,_=a*h;e[0]=o*c,e[4]=p*l-u,e[8]=d*l+_,e[1]=o*h,e[5]=_*l+d,e[9]=u*l-p,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let d=r*o,u=r*l,p=a*o,_=a*l;e[0]=o*c,e[4]=_-d*h,e[8]=p*h+u,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=u*h+p,e[10]=d-_*h}else if(t.order==="XZY"){let d=r*o,u=r*l,p=a*o,_=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=d*h+_,e[5]=r*c,e[9]=u*h-p,e[2]=p*h-u,e[6]=a*c,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h_,t,u_)}lookAt(t,e,n){let i=this.elements;if(kn.subVectors(t,e),kn.lengthSq()===0)kn.z=1;if(kn.normalize(),is.crossVectors(n,kn),is.lengthSq()===0){if(Math.abs(n.z)===1)kn.x+=0.0001;else kn.z+=0.0001;kn.normalize(),is.crossVectors(n,kn)}return is.normalize(),Ro.crossVectors(kn,is),i[0]=is.x,i[4]=Ro.x,i[8]=kn.x,i[1]=is.y,i[5]=Ro.y,i[9]=kn.y,i[2]=is.z,i[6]=Ro.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],p=n[2],_=n[6],v=n[10],g=n[14],m=n[3],S=n[7],b=n[11],M=n[15],T=i[0],w=i[4],f=i[8],x=i[12],y=i[1],R=i[5],C=i[9],I=i[13],L=i[2],D=i[6],k=i[10],H=i[14],U=i[3],Y=i[7],V=i[11],Q=i[15];return s[0]=r*T+a*y+o*L+l*U,s[4]=r*w+a*R+o*D+l*Y,s[8]=r*f+a*C+o*k+l*V,s[12]=r*x+a*I+o*H+l*Q,s[1]=c*T+h*y+d*L+u*U,s[5]=c*w+h*R+d*D+u*Y,s[9]=c*f+h*C+d*k+u*V,s[13]=c*x+h*I+d*H+u*Q,s[2]=p*T+_*y+v*L+g*U,s[6]=p*w+_*R+v*D+g*Y,s[10]=p*f+_*C+v*k+g*V,s[14]=p*x+_*I+v*H+g*Q,s[3]=m*T+S*y+b*L+M*U,s[7]=m*w+S*R+b*D+M*Y,s[11]=m*f+S*C+b*k+M*V,s[15]=m*x+S*I+b*H+M*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],p=t[3],_=t[7],v=t[11],g=t[15],m=o*u-l*d,S=a*u-l*h,b=a*d-o*h,M=r*u-l*c,T=r*d-o*c,w=r*h-a*c;return e*(_*m-v*S+g*b)-n*(p*m-v*M+g*T)+i*(p*S-_*M+g*w)-s*(p*b-_*T+v*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],p=t[12],_=t[13],v=t[14],g=t[15],m=e*a-n*r,S=e*o-i*r,b=e*l-s*r,M=n*o-i*a,T=n*l-s*a,w=i*l-s*o,f=c*_-h*p,x=c*v-d*p,y=c*g-u*p,R=h*v-d*_,C=h*g-u*_,I=d*g-u*v,L=m*I-S*C+b*R+M*y-T*x+w*f;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(a*I-o*C+l*R)*D,t[1]=(i*C-n*I-s*R)*D,t[2]=(_*w-v*T+g*M)*D,t[3]=(d*T-h*w-u*M)*D,t[4]=(o*y-r*I-l*x)*D,t[5]=(e*I-i*y+s*x)*D,t[6]=(v*b-p*w-g*S)*D,t[7]=(c*w-d*b+u*S)*D,t[8]=(r*C-a*y+l*f)*D,t[9]=(n*y-e*C-s*f)*D,t[10]=(p*T-_*b+g*m)*D,t[11]=(h*b-c*T-u*m)*D,t[12]=(a*x-r*R-o*f)*D,t[13]=(e*R-n*x+i*f)*D,t[14]=(_*S-p*M-v*m)*D,t[15]=(c*M-h*S+d*m)*D,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,p=s*h,_=r*c,v=r*h,g=a*h,m=o*l,S=o*c,b=o*h,{x:M,y:T,z:w}=n;return i[0]=(1-(_+g))*M,i[1]=(u+b)*M,i[2]=(p-S)*M,i[3]=0,i[4]=(u-b)*T,i[5]=(1-(d+g))*T,i[6]=(v+m)*T,i[7]=0,i[8]=(p+S)*w,i[9]=(v-m)*w,i[10]=(1-(d+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=vr.set(i[0],i[1],i[2]).length(),a=vr.set(i[4],i[5],i[6]).length(),o=vr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ri.copy(this);let l=1/r,c=1/a,h=1/o;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=c,ri.elements[5]*=c,ri.elements[6]*=c,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,e.setFromRotationMatrix(ri),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,_;if(o)p=s/(r-s),_=r*s/(r-s);else if(a===2000)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),p,_;if(o)p=1/(r-s),_=r/(r-s);else if(a===2000)p=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var vr=new O,ri=new Pe,h_=new O(0,0,0),u_=new O(1,1,1),is=new O,Ro=new O,kn=new O,af=new Pe,of=new zi;class Fi{constructor(t=0,e=0,n=0,i=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(me(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-me(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(me(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(me(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-me(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return of.setFromEuler(this),this.setFromQuaternion(of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Oa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var d_=0,lf=new O,yr=new zi,Ci=new Pe,Co=new O,pa=new O,f_=new O,p_=new zi,cf=new O(1,0,0),hf=new O(0,1,0),uf=new O(0,0,1),df={type:"added"},m_={type:"removed"},Mr={type:"childadded",child:null},Vc={type:"childremoved",child:null},Wc=!0,Xc=!0;class _n extends ki{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();let t=new O,e=new Fi,n=new zi,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new le}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=Xc,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(uf,t)}translateOnAxis(t,e){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Co.copy(t);else Co.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ci.lookAt(pa,Co,this.up);else Ci.lookAt(Co,pa,this.up);if(this.quaternion.setFromRotationMatrix(Ci),i)Ci.extractRotation(i.matrixWorld),yr.setFromRotationMatrix(Ci),this.quaternion.premultiply(yr.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return jt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null;else jt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(m_),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld);return t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,f_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,p_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc=t}}_n.DEFAULT_UP=new O(0,1,0);class ke extends _n{constructor(){super();this.isGroup=!0,this.type="Group"}}var g_={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let v=e.getJointPose(_,n),g=this._getHandJoint(l,_);if(v!==null)g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius;g.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,p=0.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(g_)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function qc(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=gu(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=qc(r,s,t+0.3333333333333333),this.g=qc(r,s,t),this.b=qc(r,s,t-0.3333333333333333)}return we.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=zp[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else ee("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return we.workingToColorSpace(bn.copy(this),t),Math.round(me(bn.r*255,0,255))*65536+Math.round(me(bn.g*255,0,255))*256+Math.round(me(bn.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(bn.copy(this),e);let{r:n,g:i,b:s}=bn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t="srgb"){we.workingToColorSpace(bn.copy(this),t);let{r:e,g:n,b:i}=bn;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(ai),t.getHSL(Ls),ai.s===0)ai.h=Ls.h;if(Ls.s===0)Ls.h=ai.h;let n=Sa(ai.h,Ls.h,e),i=Sa(ai.s,Ls.s,e),s=Sa(ai.l,Ls.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var bn=new Ot;Ot.NAMES=zp;class $s extends _n{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var oi=new O,Pi=new O,$c=new O,Ii=new O,Sr=new O,br=new O,ff=new O,Yc=new O,Zc=new O,Jc=new O,Kc=new Ue,jc=new Ue,Qc=new Ue;class Ni{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),oi.subVectors(t,e),i.cross(oi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){oi.subVectors(i,e),Pi.subVectors(n,e),$c.subVectors(t,e);let r=oi.dot(oi),a=oi.dot(Pi),o=oi.dot($c),l=Pi.dot(Pi),c=Pi.dot($c),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,p=(r*c-a*o)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Ii)===null)return!1;return Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Ii)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ii.x),o.addScaledVector(r,Ii.y),o.addScaledVector(a,Ii.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return Kc.setScalar(0),jc.setScalar(0),Qc.setScalar(0),Kc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),Qc.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Kc,s.x),r.addScaledVector(jc,s.y),r.addScaledVector(Qc,s.z),r}static isFrontFacing(t,e,n,i){return oi.subVectors(n,e),Pi.subVectors(t,e),oi.cross(Pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),oi.cross(Pi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Ni.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Sr.subVectors(i,n),br.subVectors(s,n),Yc.subVectors(t,n);let o=Sr.dot(Yc),l=br.dot(Yc);if(o<=0&&l<=0)return e.copy(n);Zc.subVectors(t,i);let c=Sr.dot(Zc),h=br.dot(Zc);if(c>=0&&h<=c)return e.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(Sr,r);Jc.subVectors(t,s);let u=Sr.dot(Jc),p=br.dot(Jc);if(p>=0&&u<=p)return e.copy(s);let _=u*l-o*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(br,a);let v=c*p-u*h;if(v<=0&&h-c>=0&&u-p>=0)return ff.subVectors(s,i),a=(h-c)/(h-c+(u-p)),e.copy(i).addScaledVector(ff,a);let g=1/(v+_+d);return r=_*g,a=d*g,e.copy(n).addScaledVector(Sr,r).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Gi{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,li);else li.fromBufferAttribute(s,r);li.applyMatrix4(t.matrixWorld),this.expandByPoint(li)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Po.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Po.copy(n.boundingBox)}Po.applyMatrix4(t.matrixWorld),this.union(Po)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(ma),Io.subVectors(this.max,ma),wr.subVectors(t.a,ma),Tr.subVectors(t.b,ma),Ar.subVectors(t.c,ma),!th(__,wr,Tr,Ar,Io))return!1;ss.subVectors(Tr,wr),rs.subVectors(Ar,Tr),Ds.subVectors(wr,Ar);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ds.z,Ds.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ds.z,0,-Ds.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ds.y,Ds.x,0];if(!th(e,wr,Tr,Ar,Io))return!1;return Lo.crossVectors(ss,rs),e=[Lo.x,Lo.y,Lo.z],th(e,wr,Tr,Ar,Io)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(li).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Li=[new O,new O,new O,new O,new O,new O,new O,new O],li=new O,Po=new Gi,wr=new O,Tr=new O,Ar=new O,ss=new O,rs=new O,Ds=new O,ma=new O,Io=new O,Lo=new O,Ns=new O,__=[1,0,0,0,1,0,0,0,1];function th(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Ns.fromArray(t,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=n.dot(Ns),h=i.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new O,Do=new ht,x_=0;class Pn extends ki{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?_u(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kp(t,this.array)}}class vl extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yl extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var v_=new Gi,ga=new O,eh=new O;class ds{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else v_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(ga,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(eh)),this.expandByPoint(ga.copy(t.center).sub(eh));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var y_=0,Zn=new Pe,nh=new _n,Er=new O,zn=new Gi,_a=new Gi,gi=new O,No=new O,Uo=new O;class We extends ki{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Vg(t))?yl:vl)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new le().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(zn.setFromBufferAttribute(s),this.morphTargetsRelative)No.addVectors(this.boundingBox.min,zn.min),Uo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Uo);else this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ds;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(_a.setFromBufferAttribute(a),this.morphTargetsRelative)No.addVectors(zn.min,_a.min),Uo.addVectors(zn.max,_a.max),zn.expandByPoint(No),zn.expandByPoint(Uo);else zn.expandByPoint(_a.min),zn.expandByPoint(_a.max)}zn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)gi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(gi));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(gi.fromBufferAttribute(a,l),o)Er.fromBufferAttribute(t,l),gi.add(Er);i=Math.max(i,n.distanceToSquared(gi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let x=0;x<n.count;x++)a[x]=new O,o[x]=new O;let c=new O,h=new O,d=new O,u=new ht,p=new ht,_=new ht,v=new O,g=new O;function m(x,y,R){l[x]=l[y]=l[R]=1,c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,R),u.fromBufferAttribute(s,x),p.fromBufferAttribute(s,y),_.fromBufferAttribute(s,R),h.sub(c),d.sub(c),p.sub(u),_.sub(u);let C=1/(p.x*_.y-_.x*p.y);if(!isFinite(C))return;v.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(C),a[x].add(v),a[y].add(v),a[R].add(v),o[x].add(g),o[y].add(g),o[R].add(g)}let S=this.groups;if(S.length===0)S=[{start:0,count:t.count}];for(let x=0,y=S.length;x<y;++x){let R=S[x],{start:C,count:I}=R;for(let L=C,D=Math.min(t.count,C+I);L<D;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new O,M=new O,T=new O,w=new O;function f(x){T.fromBufferAttribute(i,x),w.copy(T);let y=a[x];if(b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),b.lengthSq()===0){if(Math.abs(w.x)<0.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(w,b).normalize()}M.crossVectors(w,y);let C=M.dot(o[x])<0?-1:1;r.setXYZW(x,b.x,b.y,b.z,C)}for(let x=0,y=n.count;x<y;++x)if(l[x])f(x);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),v=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),a.add(c),o.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,p=0;for(let _=0,v=o.length;_<v;_++){if(a.isInterleavedBufferAttribute)u=o[_]*a.data.stride+a.offset;else u=o[_]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new Pn(d,c,h)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new We,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var ih=new O,M_=new O,S_=new le;class xi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ih.subVectors(n,e).cross(M_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ih),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||S_.getNormalMatrix(t),i=this.coplanarPoint(ih).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var b_=0;class fs extends ki{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Ot().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new xi().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ht().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Di=new O,sh=new O,Fo=new O,Oo=new O;class ka{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){sh.copy(t).add(e).multiplyScalar(0.5),Fo.copy(e).sub(t).normalize(),Oo.copy(this.origin).sub(sh);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Fo),a=Oo.dot(this.direction),o=-Oo.dot(Fo),l=Oo.lengthSq(),c=Math.abs(1-r*r),h,d,u,p;if(c>0)if(h=r*o-a,d=r*a-o,p=s*c,h>=0)if(d>=-p)if(d<=p){let _=1/c;h*=_,d*=_,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-p)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=p)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(sh).addScaledVector(Fo,d);return u}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h;else a=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,_=e.y-r.y,v=e.z-r.z,g=n.x-r.x,m=n.y-r.y,S=n.z-r.z,b=Math.abs(o),M=Math.abs(l),T=Math.abs(c),w,f,x,y,R,C,I,L,D,k,H,U;if(b>=M&&b>=T)if(x=o,C=h,D=p,U=g,o>=0)w=l,f=c,y=d,R=u,I=_,L=v,k=m,H=S;else w=c,f=l,y=u,R=d,I=v,L=_,k=S,H=m;else if(M>=T)if(x=l,C=d,D=_,U=m,l>=0)w=c,f=o,y=u,R=h,I=v,L=p,k=S,H=g;else w=o,f=c,y=h,R=u,I=p,L=v,k=g,H=S;else if(x=c,C=u,D=v,U=S,c>=0)w=o,f=l,y=h,R=d,I=p,L=_,k=g,H=m;else w=l,f=o,y=d,R=h,I=_,L=p,k=m,H=g;if(x===0)return null;let Y=w/x,V=f/x,Q=1/x,wt=y-Y*C,K=R-V*C,Z=I-Y*D,lt=L-V*D,Lt=k-Y*U,Xt=H-V*U,Ft=Lt*lt-Xt*Z,Tt=wt*Xt-K*Lt,Se=Z*K-lt*wt;if(i){if(Ft<0||Tt<0||Se<0)return null}else if((Ft<0||Tt<0||Se<0)&&(Ft>0||Tt>0||Se>0))return null;let ue=Ft+Tt+Se;if(ue===0)return null;let vt=Q*(Ft*C+Tt*D+Se*U);if(ue>0?vt<0:vt>0)return null;return this.at(vt/ue,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ps extends fs{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var pf=new Pe,Us=new ka,Bo=new ds,mf=new O,ko=new O,zo=new O,Go=new O,gf=new O,_f=new O,xf=new O,Ho=new ht,Vo=new ht,Wo=new ht,rh=new Ue,Xo=new Ue,vf=new O,qo=new O;class Jt extends _n{constructor(t=new We,e=new ps){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(rh.fromBufferAttribute(r[l],e),a)Xo.addScaledVector(rh,h);else Xo.addScaledVector(rh.sub(n),h)}n.add(Xo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Us.copy(t.ray).recast(t.near),Bo.containsPoint(Us.origin)===!1){if(Us.intersectSphere(Bo,mf)===null)return;if(Us.origin.distanceToSquared(mf)>(t.far-t.near)**2)return}if(pf.copy(s).invert(),Us.copy(t.ray).applyMatrix4(pf),n.boundingBox!==null){if(Us.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Us)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let v=d[p],g=r[v.materialIndex],m=Math.max(v.start,u.start),S=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let b=m,M=S;b<M;b+=3){let T=a.getX(b),w=a.getX(b+1),f=a.getX(b+2);if(i=$o(this,g,t,n,l,c,h,T,w,f),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let v=p,g=_;v<g;v+=3){let m=a.getX(v),S=a.getX(v+1),b=a.getX(v+2);if(i=$o(this,r,t,n,l,c,h,m,S,b),i)i.faceIndex=Math.floor(v/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let v=d[p],g=r[v.materialIndex],m=Math.max(v.start,u.start),S=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let b=m,M=S;b<M;b+=3){let T=b,w=b+1,f=b+2;if(i=$o(this,g,t,n,l,c,h,T,w,f),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,e.push(i)}}else{let p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let v=p,g=_;v<g;v+=3){let m=v,S=v+1,b=v+2;if(i=$o(this,r,t,n,l,c,h,m,S,b),i)i.faceIndex=Math.floor(v/3),e.push(i)}}}}function w_(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;qo.copy(o),qo.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(qo);if(c<n.near||c>n.far)return null;return{distance:c,point:qo.clone(),object:t}}function $o(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,ko),t.getVertexAttribute("position",l,zo),t.getVertexAttribute("position",c,Go);let h=w_(t,e,n,i,ko,zo,Go,vf);if(h){let d=new O;if(Ni.getBarycoord(vf,ko,zo,Go,d),s)t.getVertexAttribute("uv",o,Ho),t.getVertexAttribute("uv",l,Vo),t.getVertexAttribute("uv",c,Wo),h.uv=new ht().addScaledVector(Ho,d.x).addScaledVector(Vo,d.y).addScaledVector(Wo,d.z);if(r)t.getVertexAttribute("uv1",o,Ho),t.getVertexAttribute("uv1",l,Vo),t.getVertexAttribute("uv1",c,Wo),h.uv1=new ht().addScaledVector(Ho,d.x).addScaledVector(Vo,d.y).addScaledVector(Wo,d.z);if(a){if(t.getVertexAttribute("normal",o,gf),t.getVertexAttribute("normal",l,_f),t.getVertexAttribute("normal",c,xf),h.normal=new O().addScaledVector(gf,d.x).addScaledVector(_f,d.y).addScaledVector(xf,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new O,materialIndex:0};Ni.getNormal(ko,zo,Go,u.normal),h.face=u,h.barycoord=d}return h}class Ml extends un{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os extends Pn{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Rr=new Pe,yf=new Pe,Yo=[],Mf=new Gi,T_=new Pe,xa=new Jt,va=new ds;class Sl extends Jt{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T_)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Gi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),Mf.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Mf)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new ds;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rr),va.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Rr),yf.multiplyMatrices(n,Rr),xa.matrixWorld=yf,xa.raycast(t,Yo);for(let r=0,a=Yo.length;r<a;r++){let o=Yo[r];o.instanceId=s,o.object=this,e.push(o)}Yo.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ml(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Fs=new ds,A_=new ht(0.5,0.5),Zo=new O;class Bs{constructor(t=new xi,e=new xi,n=new xi,i=new xi,s=new xi,r=new xi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],_=s[9],v=s[10],g=s[11],m=s[12],S=s[13],b=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,g-p,M-m).normalize(),i[1].setComponents(l+r,u+c,g+p,M+m).normalize(),i[2].setComponents(l+a,u+h,g+_,M+S).normalize(),i[3].setComponents(l-a,u-h,g-_,M-S).normalize(),n)i[4].setComponents(o,d,v,b).normalize(),i[5].setComponents(l-o,u-d,g-v,M-b).normalize();else if(i[4].setComponents(l-o,u-d,g-v,M-b).normalize(),e===2000)i[5].setComponents(l+o,u+d,g+v,M+b).normalize();else if(e===2001)i[5].setComponents(o,d,v,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=A_.distanceTo(t.center);return Fs.radius=0.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Zo.x=i.normal.x>0?t.max.x:t.min.x,Zo.y=i.normal.y>0?t.max.y:t.min.y,Zo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Sf=new Pe;class bl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Sf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Bs;n[i].setFromProjectionMatrix(Sf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Bs;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new bl().copy(this)}}class Mu extends fs{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var bf=new Pe,hh=new ka,Jo=new ds,Ko=new O;class wl extends _n{constructor(t=new We,e=new Mu){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=s,t.ray.intersectsSphere(Jo)===!1)return;bf.copy(i).invert(),hh.copy(t.ray).applyMatrix4(bf);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let p=d,_=u;p<_;p++){let v=l.getX(p);Ko.fromBufferAttribute(h,v),wf(Ko,v,o,i,t,e,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let p=d,_=u;p<_;p++)Ko.fromBufferAttribute(h,p),wf(Ko,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wf(t,e,n,i,s,r,a){let o=hh.distanceSqToPoint(t);if(o<n){let l=new O;hh.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Tl extends un{constructor(t,e){super({width:t,height:e});this.isFramebufferTexture=!0,this.magFilter=1003,this.minFilter=1003,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this}}class Al extends un{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ms extends un{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class El extends ms{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Rl extends un{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vr extends We{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2));function p(_,v,g,m,S,b,M,T,w,f,x){let y=b/w,R=M/f,C=b/2,I=M/2,L=T/2,D=w+1,k=f+1,H=0,U=0,Y=new O;for(let V=0;V<k;V++){let Q=V*R-I;for(let wt=0;wt<D;wt++){let K=wt*y-C;Y[_]=K*m,Y[v]=Q*S,Y[g]=L,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[v]=0,Y[g]=T>0?1:-1,c.push(Y.x,Y.y,Y.z),h.push(wt/w),h.push(1-V/f),H+=1}}for(let V=0;V<f;V++)for(let Q=0;Q<w;Q++){let wt=d+Q+D*V,K=d+Q+D*(V+1),Z=d+(Q+1)+D*(V+1),lt=d+(Q+1)+D*V;o.push(wt,K,lt),o.push(K,Z,lt),U+=6}a.addGroup(u,U,x),u+=U,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Cl extends We{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],p=0,_=[],v=n/2,g=0;if(m(),r===!1){if(t>0)S(!0);if(e>0)S(!1)}this.setIndex(c),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(u,2));function m(){let b=new O,M=new O,T=0,w=(e-t)/n;for(let f=0;f<=s;f++){let x=[],y=f/s,R=y*(e-t)+t;for(let C=0;C<=i;C++){let I=C/i,L=I*o+a,D=Math.sin(L),k=Math.cos(L);M.x=R*D,M.y=-y*n+v,M.z=R*k,h.push(M.x,M.y,M.z),b.set(D,w,k).normalize(),d.push(b.x,b.y,b.z),u.push(I,1-y),x.push(p++)}_.push(x)}for(let f=0;f<i;f++)for(let x=0;x<s;x++){let y=_[x][f],R=_[x+1][f],C=_[x+1][f+1],I=_[x][f+1];if(t>0||x!==0)c.push(y,R,I),T+=3;if(e>0||x!==s-1)c.push(R,C,I),T+=3}l.addGroup(g,T,0),g+=T}function S(b){let M=p,T=new ht,w=new O,f=0,x=b===!0?t:e,y=b===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,v*y,0),d.push(0,y,0),u.push(0.5,0.5),p++;let R=p;for(let C=0;C<=i;C++){let L=C/i*o+a,D=Math.cos(L),k=Math.sin(L);w.x=x*k,w.y=v*y,w.z=x*D,h.push(w.x,w.y,w.z),d.push(0,y,0),T.x=D*0.5+0.5,T.y=k*0.5*y+0.5,u.push(T.x,T.y),p++}for(let C=0;C<i;C++){let I=M+C,L=R+C;if(b===!0)c.push(L,L+1,I);else c.push(L+1,L,I);f+=3}l.addGroup(g,f,b===!0?1:2),g+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class za extends Cl{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new za(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new ht:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new Pe;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,p))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(me(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)u=-u;for(let p=1;p<=t;p++)s[p].applyMatrix4(o.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ga extends jn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new ht){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Su extends Ga{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function bu(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Tf=new O,Af=new O,ah=new bu,oh=new bu,lh=new bu;class Ha extends jn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Af.subVectors(i[0],i[1]).add(i[0]),l=Af;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Tf.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Tf;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,p=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(c),u);if(_<0.0001)_=1;if(p<0.0001)p=_;if(v<0.0001)v=_;ah.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,_,v),oh.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,_,v),lh.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,_,v)}else if(this.curveType==="catmullrom")ah.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),oh.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),lh.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(ah.calc(o),oh.calc(o),lh.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ef(t,e,n,i,s){let r=(i-e)*0.5,a=(s-n)*0.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function E_(t,e){let n=1-t;return n*n*e}function R_(t,e){return 2*(1-t)*t*e}function C_(t,e){return t*t*e}function ba(t,e,n,i){return E_(t,e)+R_(t,n)+C_(t,i)}function P_(t,e){let n=1-t;return n*n*n*e}function I_(t,e){let n=1-t;return 3*n*n*t*e}function L_(t,e){return 3*(1-t)*t*t*e}function D_(t,e){return t*t*t*e}function wa(t,e,n,i,s){return P_(t,e)+I_(t,n)+L_(t,i)+D_(t,s)}class Pl extends jn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(wa(t,i.x,s.x,r.x,a.x),wa(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wu extends jn{constructor(t=new O,e=new O,n=new O,i=new O){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(wa(t,i.x,s.x,r.x,a.x),wa(t,i.y,s.y,r.y,a.y),wa(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Il extends jn{constructor(t=new ht,e=new ht){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends jn{constructor(t=new O,e=new O){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ll extends jn{constructor(t=new ht,e=new ht,n=new ht){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ba(t,i.x,s.x,r.x),ba(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dl extends jn{constructor(t=new O,e=new O,n=new O){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ba(t,i.x,s.x,r.x),ba(t,i.y,s.y,r.y),ba(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nl extends jn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ef(a,o.x,l.x,c.x,h.x),Ef(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var rl=Object.freeze({__proto__:null,ArcCurve:Su,CatmullRomCurve3:Ha,CubicBezierCurve:Pl,CubicBezierCurve3:wu,EllipseCurve:Ga,LineCurve:Il,LineCurve3:Tu,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:Dl,SplineCurve:Nl});class Au extends jn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new rl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class al extends Au{constructor(t){super();if(this.type="Path",this.currentPoint=new ht,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Il(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ll(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new Pl(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Nl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new Ga(t,e,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Va extends al{constructor(t){super(t);this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new al().fromJSON(i))}return this}}function N_(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Gp(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=k_(t,e,r,n);if(t.length>80*n){o=t[0],l=t[1];let h=o,d=l;for(let u=n;u<s;u+=n){let p=t[u],_=t[u+1];if(p<o)o=p;if(_<l)l=_;if(p>h)h=p;if(_>d)d=_}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ta(r,a,n,o,l,c,0),a}function Gp(t,e,n,i,s){let r;if(s===J_(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Rf(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Rf(a/i|0,t[a],t[a+1],r);if(r&&Or(r,r.next))Ea(r),r=r.next;return r}function ks(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Or(n,n.next)||Ve(n.prev,n,n.next)===0)){if(Ea(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Ta(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)W_(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?F_(t,i,s,r):U_(t)){e.push(l.i,t.i,c.i),Ea(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!a)Ta(ks(t),e,n,i,s,r,1);else if(a===1)t=O_(ks(t),e),Ta(t,e,n,i,s,r,2);else if(a===2)B_(t,e,n,i,s,r);break}}}function U_(t){let e=t.prev,n=t,i=t.next;if(Ve(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),_=i.next;while(_!==e){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=p&&ya(s,o,r,l,a,c,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function F_(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),_=Math.min(h,d,u),v=Math.max(o,l,c),g=Math.max(h,d,u),m=uh(p,_,e,n,i),S=uh(v,g,e,n,i),{prevZ:b,nextZ:M}=t;while(b&&b.z>=m&&M&&M.z<=S){if(b.x>=p&&b.x<=v&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&ya(o,h,l,d,c,u,b.x,b.y)&&Ve(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,M.x>=p&&M.x<=v&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&ya(o,h,l,d,c,u,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(b&&b.z>=m){if(b.x>=p&&b.x<=v&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&ya(o,h,l,d,c,u,b.x,b.y)&&Ve(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(M&&M.z<=S){if(M.x>=p&&M.x<=v&&M.y>=_&&M.y<=g&&M!==s&&M!==a&&ya(o,h,l,d,c,u,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function O_(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Or(i,s)&&Vp(i,n,n.next,s)&&Aa(i,s)&&Aa(s,i))e.push(i.i,n.i,s.i),Ea(n),Ea(n.next),n=t=s;n=n.next}while(n!==t);return ks(n)}function B_(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&$_(a,o)){let l=Wp(a,o);a=ks(a,a.next),l=ks(l,l.next),Ta(a,e,n,i,s,r,0),Ta(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function k_(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=Gp(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(q_(c))}s.sort(z_);for(let r=0;r<s.length;r++)n=G_(s[r],n);return n}function z_(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function G_(t,e){let n=H_(t,e);if(!n)return e;let i=Wp(n,t);return ks(i,i.next),ks(n,n.next)}function H_(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(Or(t,n))return n;do{if(Or(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Hp(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Aa(n,t)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&V_(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function V_(t,e){return Ve(t.prev,t,e.prev)<0&&Ve(e.next,t,t.next)<0}function W_(t,e,n,i){let s=t;do{if(s.z===0)s.z=uh(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,X_(s)}function X_(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function uh(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function q_(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Hp(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function ya(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&Hp(t,e,n,i,s,r,a,o)}function $_(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Y_(t,e)&&(Aa(t,e)&&Aa(e,t)&&Z_(t,e)&&(Ve(t.prev,t,e.prev)||Ve(t,e.prev,e))||Or(t,e)&&Ve(t.prev,t,t.next)>0&&Ve(e.prev,e,e.next)>0)}function Ve(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Or(t,e){return t.x===e.x&&t.y===e.y}function Vp(t,e,n,i){let s=Qo(Ve(t,e,n)),r=Qo(Ve(t,e,i)),a=Qo(Ve(n,i,t)),o=Qo(Ve(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&jo(t,n,e))return!0;if(r===0&&jo(t,i,e))return!0;if(a===0&&jo(n,t,i))return!0;if(o===0&&jo(n,e,i))return!0;return!1}function jo(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Qo(t){return t>0?1:t<0?-1:0}function Y_(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Vp(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Aa(t,e){return Ve(t.prev,t,t.next)<0?Ve(t,e,t.next)>=0&&Ve(t,t.prev,e)>=0:Ve(t,e,t.prev)<0||Ve(t,t.next,e)<0}function Z_(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Wp(t,e){let n=dh(t.i,t.x,t.y),i=dh(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Rf(t,e,n,i){let s=dh(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ea(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function dh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J_(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class Xp{static triangulate(t,e,n=2){return N_(t,e,n)}}class Os{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Os.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Cf(t),Pf(n,t);let r=t.length;e.forEach(Cf);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,Pf(n,e[o]);let a=Xp.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Cf(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Pf(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Wa extends We{constructor(t=new Va([new ht(0.5,0.5),new ht(-0.5,0.5),new ht(-0.5,-0.5),new ht(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new Ae(i,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,p=e.bevelSize!==void 0?e.bevelSize:u-0.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,m=e.UVGenerator!==void 0?e.UVGenerator:K_,S,b=!1,M,T,w,f;if(g){S=g.getSpacedPoints(c),b=!0,d=!1;let it=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(c,it),T=new O,w=new O,f=new O}if(!d)v=0,u=0,p=0,_=0;let x=a.extractPoints(l),{shape:y,holes:R}=x;if(!Os.isClockWise(y))y=y.reverse();for(let it=0,dt=R.length;it<dt;it++){let mt=R[it];if(Os.isClockWise(mt))R[it]=mt.reverse()}function I(it){let Pt=it[0];for(let Dt=1;Dt<=it.length;Dt++){let qt=Dt%it.length,zt=it[qt],fe=zt.x-Pt.x,he=zt.y-Pt.y,Te=fe*fe+he*he,F=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Xe=0.000000000000000000010000000000000001*F*F;if(Te<=Xe){it.splice(qt,1),Dt--;continue}Pt=zt}}I(y),R.forEach(I);let L=R.length,D=y;for(let it=0;it<L;it++){let dt=R[it];y=y.concat(dt)}function k(it,dt,mt){if(!dt)jt("ExtrudeGeometry: vec does not exist");return it.clone().addScaledVector(dt,mt)}let H=y.length;function U(it,dt,mt){let Pt,Dt,qt,zt=it.x-dt.x,fe=it.y-dt.y,he=mt.x-it.x,Te=mt.y-it.y,F=zt*zt+fe*fe,Xe=zt*Te-fe*he;if(Math.abs(Xe)>Number.EPSILON){let Qt=Math.sqrt(F),Je=Math.sqrt(he*he+Te*Te),yt=dt.x-fe/Qt,De=dt.y+zt/Qt,te=mt.x-Te/Je,ae=mt.y+he/Je,nn=((te-yt)*Te-(ae-De)*he)/(zt*Te-fe*he);Pt=yt+zt*nn-it.x,Dt=De+fe*nn-it.y;let P=Pt*Pt+Dt*Dt;if(P<=2)return new ht(Pt,Dt);else qt=Math.sqrt(P/2)}else{let Qt=!1;if(zt>Number.EPSILON){if(he>Number.EPSILON)Qt=!0}else if(zt<-Number.EPSILON){if(he<-Number.EPSILON)Qt=!0}else if(Math.sign(fe)===Math.sign(Te))Qt=!0;if(Qt)Pt=-fe,Dt=zt,qt=Math.sqrt(F);else Pt=zt,Dt=fe,qt=Math.sqrt(F/2)}return new ht(Pt/qt,Dt/qt)}let Y=[];for(let it=0,dt=D.length,mt=dt-1,Pt=it+1;it<dt;it++,mt++,Pt++){if(mt===dt)mt=0;if(Pt===dt)Pt=0;Y[it]=U(D[it],D[mt],D[Pt])}let V=[],Q,wt=Y.concat();for(let it=0,dt=L;it<dt;it++){let mt=R[it];Q=[];for(let Pt=0,Dt=mt.length,qt=Dt-1,zt=Pt+1;Pt<Dt;Pt++,qt++,zt++){if(qt===Dt)qt=0;if(zt===Dt)zt=0;Q[Pt]=U(mt[Pt],mt[qt],mt[zt])}V.push(Q),wt=wt.concat(Q)}let K;if(v===0)K=Os.triangulateShape(D,R);else{let it=[],dt=[];for(let mt=0;mt<v;mt++){let Pt=mt/v,Dt=u*Math.cos(Pt*Math.PI/2),qt=p*Math.sin(Pt*Math.PI/2)+_;for(let zt=0,fe=D.length;zt<fe;zt++){let he=k(D[zt],Y[zt],qt);if(Tt(he.x,he.y,-Dt),Pt===0)it.push(he)}for(let zt=0,fe=L;zt<fe;zt++){let he=R[zt];Q=V[zt];let Te=[];for(let F=0,Xe=he.length;F<Xe;F++){let Qt=k(he[F],Q[F],qt);if(Tt(Qt.x,Qt.y,-Dt),Pt===0)Te.push(Qt)}if(Pt===0)dt.push(Te)}}K=Os.triangulateShape(it,dt)}let Z=K.length,lt=p+_;for(let it=0;it<H;it++){let dt=d?k(y[it],wt[it],lt):y[it];if(!b)Tt(dt.x,dt.y,0);else w.copy(M.normals[0]).multiplyScalar(dt.x),T.copy(M.binormals[0]).multiplyScalar(dt.y),f.copy(S[0]).add(w).add(T),Tt(f.x,f.y,f.z)}for(let it=1;it<=c;it++)for(let dt=0;dt<H;dt++){let mt=d?k(y[dt],wt[dt],lt):y[dt];if(!b)Tt(mt.x,mt.y,h/c*it);else w.copy(M.normals[it]).multiplyScalar(mt.x),T.copy(M.binormals[it]).multiplyScalar(mt.y),f.copy(S[it]).add(w).add(T),Tt(f.x,f.y,f.z)}for(let it=v-1;it>=0;it--){let dt=it/v,mt=u*Math.cos(dt*Math.PI/2),Pt=p*Math.sin(dt*Math.PI/2)+_;for(let Dt=0,qt=D.length;Dt<qt;Dt++){let zt=k(D[Dt],Y[Dt],Pt);Tt(zt.x,zt.y,h+mt)}for(let Dt=0,qt=R.length;Dt<qt;Dt++){let zt=R[Dt];Q=V[Dt];for(let fe=0,he=zt.length;fe<he;fe++){let Te=k(zt[fe],Q[fe],Pt);if(!b)Tt(Te.x,Te.y,h+mt);else Tt(Te.x,Te.y+S[c-1].y,S[c-1].x+mt)}}}Lt(),Xt();function Lt(){let it=i.length/3;if(d){let dt=0,mt=H*dt;for(let Pt=0;Pt<Z;Pt++){let Dt=K[Pt];Se(Dt[2]+mt,Dt[1]+mt,Dt[0]+mt)}dt=c+v*2,mt=H*dt;for(let Pt=0;Pt<Z;Pt++){let Dt=K[Pt];Se(Dt[0]+mt,Dt[1]+mt,Dt[2]+mt)}}else{for(let dt=0;dt<Z;dt++){let mt=K[dt];Se(mt[2],mt[1],mt[0])}for(let dt=0;dt<Z;dt++){let mt=K[dt];Se(mt[0]+H*c,mt[1]+H*c,mt[2]+H*c)}}n.addGroup(it,i.length/3-it,0)}function Xt(){let it=i.length/3,dt=0;Ft(D,dt),dt+=D.length;for(let mt=0,Pt=R.length;mt<Pt;mt++){let Dt=R[mt];Ft(Dt,dt),dt+=Dt.length}n.addGroup(it,i.length/3-it,1)}function Ft(it,dt){let mt=it.length;while(--mt>=0){let Pt=mt,Dt=mt-1;if(Dt<0)Dt=it.length-1;for(let qt=0,zt=c+v*2;qt<zt;qt++){let fe=H*qt,he=H*(qt+1),Te=dt+Pt+fe,F=dt+Dt+fe,Xe=dt+Dt+he,Qt=dt+Pt+he;ue(Te,F,Xe,Qt)}}}function Tt(it,dt,mt){o.push(it),o.push(dt),o.push(mt)}function Se(it,dt,mt){vt(it),vt(dt),vt(mt);let Pt=i.length/3,Dt=m.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);oe(Dt[0]),oe(Dt[1]),oe(Dt[2])}function ue(it,dt,mt,Pt){vt(it),vt(dt),vt(Pt),vt(dt),vt(mt),vt(Pt);let Dt=i.length/3,qt=m.generateSideWallUV(n,i,Dt-6,Dt-3,Dt-2,Dt-1);oe(qt[0]),oe(qt[1]),oe(qt[3]),oe(qt[1]),oe(qt[2]),oe(qt[3])}function vt(it){i.push(o[it*3+0]),i.push(o[it*3+1]),i.push(o[it*3+2])}function oe(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return j_(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new rl[i.type]().fromJSON(i);return new Wa(n,t.options)}}var K_={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],_=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ht(a,1-l),new ht(c,1-d),new ht(u,1-_),new ht(v,1-m)];else return[new ht(o,1-l),new ht(h,1-d),new ht(p,1-_),new ht(g,1-m)]}};function j_(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Xa extends We{constructor(t=[new ht(0,-0.5),new ht(0.5,0),new ht(0,0.5)],e=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=me(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/e,h=new O,d=new ht,u=new O,p=new O,_=new O,v=0,g=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:v=t[m+1].x-t[m].x,g=t[m+1].y-t[m].y,u.x=g*1,u.y=-v,u.z=g*0,_.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:v=t[m+1].x-t[m].x,g=t[m+1].y-t[m].y,u.x=g*1,u.y=-v,u.z=g*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),o.push(u.x,u.y,u.z),_.copy(p)}for(let m=0;m<=e;m++){let S=n+m*c*i,b=Math.sin(S),M=Math.cos(S);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*b,h.y=t[T].y,h.z=t[T].x*M,r.push(h.x,h.y,h.z),d.x=m/e,d.y=T/(t.length-1),a.push(d.x,d.y);let w=o[3*T+0]*b,f=o[3*T+1],x=o[3*T+0]*M;l.push(w,f,x)}}for(let m=0;m<e;m++)for(let S=0;S<t.length-1;S++){let b=S+m*t.length,M=b,T=b+t.length,w=b+t.length+1,f=b+1;s.push(M,T,f),s.push(w,f,T)}this.setIndex(s),this.setAttribute("position",new Ae(r,3)),this.setAttribute("uv",new Ae(a,2)),this.setAttribute("normal",new Ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.points,t.segments,t.phiStart,t.phiLength)}}class hi extends We{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,d=e/o,u=[],p=[],_=[],v=[];for(let g=0;g<c;g++){let m=g*d-r;for(let S=0;S<l;S++){let b=S*h-s;p.push(b,-m,0),_.push(0,0,1),v.push(S/a),v.push(1-g/o)}}for(let g=0;g<o;g++)for(let m=0;m<a;m++){let S=m+l*g,b=m+l*(g+1),M=m+1+l*(g+1),T=m+1+l*g;u.push(S,b,T),u.push(b,M,T)}this.setIndex(u),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ze extends We{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,d=new O,u=[],p=[],_=[],v=[];for(let g=0;g<=n;g++){let m=[],S=g/n,b=r+S*a,M=t*Math.cos(b),T=Math.sqrt(t*t-M*M),w=0;if(g===0&&r===0)w=0.5/e;else if(g===n&&o===Math.PI)w=-0.5/e;for(let f=0;f<=e;f++){let x=f/e,y=i+x*s;h.x=-T*Math.cos(y),h.y=M,h.z=T*Math.sin(y),p.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),v.push(x+w,1-S),m.push(l++)}c.push(m)}for(let g=0;g<n;g++)for(let m=0;m<e;m++){let S=c[g][m+1],b=c[g][m],M=c[g+1][m],T=c[g+1][m+1];if(g!==0||r>0)u.push(S,b,T);if(g!==n-1||o<Math.PI)u.push(b,M,T)}this.setIndex(u),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qn extends We{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new O,u=new O,p=new O;for(let _=0;_<=n;_++){let v=r+_/n*a;for(let g=0;g<=i;g++){let m=g/i*s;u.x=(t+e*Math.cos(v))*Math.cos(m),u.y=(t+e*Math.cos(v))*Math.sin(m),u.z=e*Math.sin(v),l.push(u.x,u.y,u.z),d.x=t*Math.cos(m),d.y=t*Math.sin(m),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(g/i),h.push(_/n)}}for(let _=1;_<=n;_++)for(let v=1;v<=i;v++){let g=(i+1)*_+v-1,m=(i+1)*(_-1)+v-1,S=(i+1)*(_-1)+v,b=(i+1)*_+v;o.push(g,m,b),o.push(m,S,b)}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class qa extends We{constructor(t=new Dl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new O,o=new O,l=new ht,c=new O,h=[],d=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(u,2));function _(){for(let S=0;S<e;S++)v(S);v(s===!1?e:0),m(),g()}function v(S){c=t.getPointAt(S/e,c);let b=r.normals[S],M=r.binormals[S];for(let T=0;T<=i;T++){let w=T/i*Math.PI*2,f=Math.sin(w),x=-Math.cos(w);o.x=x*b.x+f*M.x,o.y=x*b.y+f*M.y,o.z=x*b.z+f*M.z,o.normalize(),d.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let b=1;b<=i;b++){let M=(i+1)*(S-1)+(b-1),T=(i+1)*S+(b-1),w=(i+1)*S+b,f=(i+1)*(S-1)+b;p.push(M,T,f),p.push(T,w,f)}}function m(){for(let S=0;S<=e;S++)for(let b=0;b<=i;b++)l.x=S/e,l.y=b/i,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qa(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ys(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(If(s))if(s.isRenderTargetTexture)ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function An(t){let e={};for(let n=0;n<t.length;n++){let i=Ys(t[n]);for(let s in i)e[s]=i[s]}return e}function If(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Q_(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Eu(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return we.workingColorSpace}var qp={clone:Ys,merge:An},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends fs{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Q_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Ru extends $e{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hi extends fs{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hn extends Hi{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){if(this._diffuseRoughness>0!==t>0)this.version++;this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get reflectivity(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+0.4*t)/(1-0.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){if(this._retroreflectivity>0!==t>0)this.version++;this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Cu extends fs{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pu extends fs{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Cr(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function tl(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Zs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Iu extends Zs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),_=p*p,v=_*p,g=-d*v+2*d*_-d*p,m=(1+d)*v+(-1.5-2*d)*_+(-0.5+d)*p+1,S=(-1-u)*v+(1.5+u)*_+0.5*p,b=u*v-u*_;for(let M=0;M!==a;++M)s[M]=g*r[c+M]+m*r[l+M]+S*r[o+M]+b*r[h+M];return s}}class Lu extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class Du extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Nu extends Zs{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),_=1-p;for(let v=0;v!==a;++v)s[v]=r[l+v]*_+r[o+v]*p;return s}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let _=r[l+p],v=r[o+p],g=u*d+p*2,m=h[g],S=h[g+1],b=t*d+p*2,M=c[b],T=c[b+1],w=ix(n,e,m,M,i);s[p]=$p(w,_,S,T,v)}return s}}function $p(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function nx(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function ix(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=$p(r,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=nx(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ti{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(tl(t.settings))n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nu(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(tl(this.settings))Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(tl(this.settings))Df(this.settings.inTangents,t),Df(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)jt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)jt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){jt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){jt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(Xg(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[d+p]||_!==e[u+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,tl(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Lf(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Df(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=2301;class Js extends ti{constructor(t,e,n){super(t,e,n)}}Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=2300;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class Uu extends ti{constructor(t,e,n,i){super(t,e,n,i)}}Uu.prototype.ValueTypeName="color";class Fu extends ti{constructor(t,e,n,i){super(t,e,n,i)}}Fu.prototype.ValueTypeName="number";class Ou extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)zi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Ul extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ou(this.times,this.values,this.getValueSize(),t)}}Ul.prototype.ValueTypeName="quaternion";Ul.prototype.InterpolantFactoryMethodSmooth=void 0;class Ks extends ti{constructor(t,e,n){super(t,e,n)}}Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=2300;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends ti{constructor(t,e,n,i){super(t,e,n,i)}}Bu.prototype.ValueTypeName="vector";var sl={enabled:!1,files:{},add:function(t,e){if(this.enabled===!1)return;if(Nf(t))return;this.files[t]=e},get:function(t){if(this.enabled===!1)return;if(Nf(t))return;return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Nf(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}class ku{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Yp=new ku;class $a{constructor(t){if(this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=new WeakMap;class zu extends $a{constructor(t){super(t)}load(t,e,n,i){if(this.path!==void 0)t=this.path+t;t=this.manager.resolveURL(t);let s=this,r=sl.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){if(e)e(r);s.manager.itemEnd(t)},0);else{let h=Pr.get(r);if(h===void 0)h=[],Pr.set(r,h);h.push({onLoad:e,onError:i})}return r}let a=Nr("img");function o(){if(c(),e)e(this);let h=Pr.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];if(u.onLoad)u.onLoad(this)}Pr.delete(this),s.manager.itemEnd(t)}function l(h){if(c(),i)i(h);sl.remove(`image:${t}`);let d=Pr.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];if(p.onError)p.onError(h)}Pr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return sl.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Wr extends $a{constructor(t){super(t)}load(t,e,n,i){let s=new un,r=new zu(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){if(s.image=a,s.needsUpdate=!0,e!==void 0)e(s)},n,i),s}}class Fl extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Ol extends Fl{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var ch=new Pe,Uf=new O,Ff=new O;class Gu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var el=new O,nl=new zi,_i=new O;class Xr extends _n{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,_i),_i.x===1&&_i.y===1&&_i.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(el,nl,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(el,nl,_i),_i.x===1&&_i.y===1&&_i.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(el,nl,_i.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var as=new O,Of=new ht,Bf=new ht;class Dn extends Xr{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ma*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Ma*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Bf),e.subVectors(Bf,Of)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ma*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Bl extends Xr{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Zp extends Gu{constructor(){super(new Bl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class qr extends Fl{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Zp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class kl extends We{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}var Ir=-90,Lr=1;class Ya extends _n{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(Ir,Lr,t,e);i.layers=this.layers,this.add(i);let s=new Dn(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Ir,Lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;if(t.isWebGLRenderer===!0)v=t.state.buffers.depth.getReversed();else v=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),v&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Hu extends Dn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Vu="\\[\\]\\.:\\/",sx=new RegExp("["+Vu+"]","g"),Wu="[^"+Vu+"]",rx="[^"+Vu.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",Wu),ox=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),hx=new RegExp("^"+ax+ox+lx+cx+"$"),ux=["material","materials","bones","map"],il=["__proto__","constructor","prototype"];class Jp{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ne{constructor(t,e,n){this.path=e,this.parsedPath=n||Ne.parseTrackName(e),this.node=Ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Ne(t,e,n);else return new Ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(ux.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=Ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(e.objectIndex)||il.includes(i)||il.includes(s)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ne.Composite=Jp;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ub=new Float32Array(1);var kf=new Pe;class zl{constructor(t,e,n=0,i=1/0){this.ray=new ka(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(t,e=!0,n=[]){return fh(t,this,n,e),n.sort(zf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)fh(t[i],this,n,e);return n.sort(zf),n}}function zf(t,e){return t.distance-e.distance}function fh(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)fh(r[a],e,n,!0)}}class Kp{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function Xu(t,e,n,i){let s=dx(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dx(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ee("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function vm(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function fx(t){let e=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let _=1;_<u.length;_++){let v=u[p],g=u[_];if(g.start<=v.start+v.count+1)v.count=Math.max(v.count,g.start+g.count-v.start);else++p,u[p]=g}u.length=p+1;for(let _=0,v=u.length;_<v;_++){let g=u[_];t.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ox=`#define PI 3.141592653589793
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
} // validated`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tv=`#ifdef USE_GRADIENTMAP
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
}`,ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rv=`#ifdef USE_ANISOTROPY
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
#endif`,av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hv=`PhysicalMaterial material;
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
#endif`,uv=`uniform sampler2D dfgLUT;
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
}`,dv=`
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bv=`#if defined( USE_POINTS_UV )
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
#endif`,wv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ev=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`#ifdef USE_MORPHTARGETS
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
#endif`,Pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fv=`#ifdef USE_NORMALMAP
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
#endif`,Ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jv=`float getShadowMask() {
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
}`,Qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform float backgroundBlurriness;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,S1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#define LAMBERT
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
}`,P1=`#define LAMBERT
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
}`,I1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,D1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,k1=`#define TOON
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
}`,z1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,q1=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:_x,alphatest_fragment:xx,alphatest_pars_fragment:vx,aomap_fragment:yx,aomap_pars_fragment:Mx,batching_pars_vertex:Sx,batching_vertex:bx,begin_vertex:wx,beginnormal_vertex:Tx,bsdfs:Ax,iridescence_fragment:Ex,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Nx,color_pars_vertex:Ux,color_vertex:Fx,common:Ox,defaultnormal_vertex:Bx,displacementmap_pars_vertex:kx,displacementmap_vertex:zx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Hx,colorspace_fragment:Vx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:$x,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:rv,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:Kx,fog_fragment:jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:tv,lightmap_pars_fragment:ev,lights_lambert_fragment:nv,lights_lambert_pars_fragment:iv,lights_pars_begin:sv,lights_toon_fragment:av,lights_toon_pars_fragment:ov,lights_phong_fragment:lv,lights_phong_pars_fragment:cv,lights_physical_fragment:hv,lights_physical_pars_fragment:uv,lights_fragment_begin:dv,lights_fragment_maps:fv,lights_fragment_end:pv,lightprobes_pars_fragment:mv,logdepthbuf_fragment:gv,logdepthbuf_pars_fragment:_v,logdepthbuf_pars_vertex:xv,logdepthbuf_vertex:vv,map_fragment:yv,map_pars_fragment:Mv,map_particle_fragment:Sv,map_particle_pars_fragment:bv,metalnessmap_fragment:wv,metalnessmap_pars_fragment:Tv,morphinstance_vertex:Av,morphcolor_vertex:Ev,morphnormal_vertex:Rv,morphtarget_pars_vertex:Cv,morphtarget_vertex:Pv,normal_fragment_begin:Iv,normal_fragment_maps:Lv,normal_pars_fragment:Dv,normal_pars_vertex:Nv,normal_vertex:Uv,normalmap_pars_fragment:Fv,clearcoat_normal_fragment_begin:Ov,clearcoat_normal_fragment_maps:Bv,clearcoat_pars_fragment:kv,iridescence_pars_fragment:zv,opaque_fragment:Gv,packing:Hv,premultiplied_alpha_fragment:Vv,project_vertex:Wv,dithering_fragment:Xv,dithering_pars_fragment:qv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Yv,shadowmap_pars_fragment:Zv,shadowmap_pars_vertex:Jv,shadowmap_vertex:Kv,shadowmask_pars_fragment:jv,skinbase_vertex:Qv,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:s1,tonemapping_fragment:r1,tonemapping_pars_fragment:a1,transmission_fragment:o1,transmission_pars_fragment:l1,uv_pars_fragment:c1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:d1,background_vert:f1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:_1,cube_frag:x1,depth_vert:v1,depth_frag:y1,distance_vert:M1,distance_frag:S1,equirect_vert:b1,equirect_frag:w1,linedashed_vert:T1,linedashed_frag:A1,meshbasic_vert:E1,meshbasic_frag:R1,meshlambert_vert:C1,meshlambert_frag:P1,meshmatcap_vert:I1,meshmatcap_frag:L1,meshnormal_vert:D1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:F1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:k1,meshtoon_frag:z1,points_vert:G1,points_frag:H1,shadow_vert:V1,shadow_frag:W1,sprite_vert:X1,sprite_frag:q1};class Wl extends Kn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Al(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vr(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:zs});s.uniforms.tEquirect.value=e;let r=new Jt(i,s),a=e.minFilter;if(e.minFilter===hs)e.minFilter=Tn;return new Ya(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Zu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new Jt(new Vr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Gs||t.mapping===cs){if(this._cubemapMaterial===null)this._cubemapMaterial=Qp(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=jp(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=jp(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Vl(t,e,n){return new Wl(t,{minFilter:hs,generateMipmaps:e,type:Mi,colorSpace:lu,depthBuffer:n})}function Yr(t,e,n){return new $e({name:t,uniforms:e,vertexShader:ge.cube_vert,fragmentShader:n,side:wn,blending:zs,depthTest:!1,depthWrite:!1})}function jp(t){return Yr(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(t){return Yr(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $1=256,tm=256,Y1=512;class ym{constructor(t){this._cubeMapGenerator=new Zu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ua(6/s),16),$1),a=Math.min(2*r,tm),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Vl(r,!1,!1),n.texture.minFilter=Tn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Z1();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Gs||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ua(i),tm),Y1);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Vl(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Z1(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ht(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},bi={basic:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:An([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:An([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:An([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:An([Rt.points,Rt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:An([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:An([Rt.common,Rt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:An([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:An([Rt.sprite,Rt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:An([Rt.common,Rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:An([Rt.lights,Rt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};bi.physical={uniforms:An([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Gl={r:0,b:0,g:0},J1=new Pe,Mm=new le;Mm.set(-1,0,0,0,1,0,0,0,1);function K1(t,e,n,i,s,r){let a=new Ot(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,_=null;function v(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let f=w.mapping;if((f===Gs||f===cs||f===La||f===Da)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=g(T);else w=e.get(w)}return w}function g(T){let w=T.background,f=p.get(T);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f);let x=T.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==x){let y=w.image;if(!(y&&(w.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;if(_===null)_=new ym(t);if(f.renderTarget=_.fromTexture(w,x,f.renderTarget),f.texture!==w){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);w.addEventListener("dispose",f.onTextureDispose),f.texture=w}f.version=w.pmremVersion,f.blurriness=x}return f.renderTarget.texture}function m(T){let w=!1,f=v(T);if(f===null)b(a,o);else if(f&&f.isColor)b(f,1),w=!0;let x=t.xr.getEnvironmentBlendMode();if(x==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(x==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(T,w){let f=v(w);if(f&&f.isCubeTexture){if(c===void 0)c=new Jt(new Vr(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ys(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(J1.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Mm);if(c.material.toneMapped=we.getTransfer(f.colorSpace)!==Oe,h!==f||d!==f.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new Jt(new hi(2,2),new $e({name:"BackgroundMaterial",uniforms:Ys(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=we.getTransfer(f.colorSpace)!==Oe,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||d!==f.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=f,d=f.version,u=t.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function b(T,w){T.getRGB(Gl,Eu(t)),n.buffers.color.setClear(Gl.r,Gl.g,Gl.b,w,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:m,addToRenderList:S,dispose:M}}function j1(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,I,L,D,k){let H=!1,U=d(C,D,L,I);if(r!==U)r=U,c(r.object);if(H=p(C,D,L,k),H)_(C,D,L,k);if(k!==null)e.update(k,t.ELEMENT_ARRAY_BUFFER);if(H||a){if(a=!1,M(C,I,L,D),k!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function d(C,I,L,D){let k=D.wireframe===!0,H=i[I.id];if(H===void 0)H={},i[I.id]=H;let U=C.isInstancedMesh===!0?C.id:0,Y=H[U];if(Y===void 0)Y={},H[U]=Y;let V=Y[L.id];if(V===void 0)V={},Y[L.id]=V;let Q=V[k];if(Q===void 0)Q=u(l()),V[k]=Q;return Q}function u(C){let I=[],L=[],D=[];for(let k=0;k<n;k++)I[k]=0,L[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,I,L,D){let k=r.attributes,H=I.attributes,U=0,Y=L.getAttributes();for(let V in Y)if(Y[V].location>=0){let wt=k[V],K=H[V];if(K===void 0){if(V==="instanceMatrix"&&C.instanceMatrix)K=C.instanceMatrix;if(V==="instanceColor"&&C.instanceColor)K=C.instanceColor}if(wt===void 0)return!0;if(wt.attribute!==K)return!0;if(K&&wt.data!==K.data)return!0;U++}if(r.attributesNum!==U)return!0;if(r.index!==D)return!0;return!1}function _(C,I,L,D){let k={},H=I.attributes,U=0,Y=L.getAttributes();for(let V in Y)if(Y[V].location>=0){let wt=H[V];if(wt===void 0){if(V==="instanceMatrix"&&C.instanceMatrix)wt=C.instanceMatrix;if(V==="instanceColor"&&C.instanceColor)wt=C.instanceColor}let K={};if(K.attribute=wt,wt&&wt.data)K.data=wt.data;k[V]=K,U++}r.attributes=k,r.attributesNum=U,r.index=D}function v(){let C=r.newAttributes;for(let I=0,L=C.length;I<L;I++)C[I]=0}function g(C){m(C,0)}function m(C,I){let L=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;if(L[C]=1,D[C]===0)t.enableVertexAttribArray(C),D[C]=1;if(k[C]!==I)t.vertexAttribDivisor(C,I),k[C]=I}function S(){let C=r.newAttributes,I=r.enabledAttributes;for(let L=0,D=I.length;L<D;L++)if(I[L]!==C[L])t.disableVertexAttribArray(L),I[L]=0}function b(C,I,L,D,k,H,U){if(U===!0)t.vertexAttribIPointer(C,I,L,k,H);else t.vertexAttribPointer(C,I,L,D,k,H)}function M(C,I,L,D){v();let k=D.attributes,H=L.getAttributes(),U=I.defaultAttributeValues;for(let Y in H){let V=H[Y];if(V.location>=0){let Q=k[Y];if(Q===void 0){if(Y==="instanceMatrix"&&C.instanceMatrix)Q=C.instanceMatrix;if(Y==="instanceColor"&&C.instanceColor)Q=C.instanceColor}if(Q!==void 0){let wt=Q.normalized,K=Q.itemSize,Z=e.get(Q);if(Z===void 0)continue;let{buffer:lt,type:Lt,bytesPerElement:Xt}=Z,Ft=Lt===t.INT||Lt===t.UNSIGNED_INT||Q.gpuType===Th;if(Q.isInterleavedBufferAttribute){let Tt=Q.data,Se=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,ue=Q.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)m(V.location+vt,Tt.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Tt.meshPerAttribute*Tt.count}else for(let vt=0;vt<V.locationSize;vt++)g(V.location+vt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let vt=0;vt<V.locationSize;vt++)b(V.location+vt,K/V.locationSize,Lt,wt,Se*Xt,(ue+K/V.locationSize*vt)*Xt,Ft)}else{if(Q.isInstancedBufferAttribute){for(let Tt=0;Tt<V.locationSize;Tt++)m(V.location+Tt,Q.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Q.meshPerAttribute*Q.count}else for(let Tt=0;Tt<V.locationSize;Tt++)g(V.location+Tt);t.bindBuffer(t.ARRAY_BUFFER,lt);for(let Tt=0;Tt<V.locationSize;Tt++)b(V.location+Tt,K/V.locationSize,Lt,wt,K*Xt,K/V.locationSize*Tt*Xt,Ft)}}else if(U!==void 0){let wt=U[Y];if(wt!==void 0)switch(wt.length){case 2:t.vertexAttrib2fv(V.location,wt);break;case 3:t.vertexAttrib3fv(V.location,wt);break;case 4:t.vertexAttrib4fv(V.location,wt);break;default:t.vertexAttrib1fv(V.location,wt)}}}}S()}function T(){y();for(let C in i){let I=i[C];for(let L in I){let D=I[L];for(let k in D){let H=D[k];for(let U in H)h(H[U].object),delete H[U];delete D[k]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let L in I){let D=I[L];for(let k in D){let H=D[k];for(let U in H)h(H[U].object),delete H[U];delete D[k]}}delete i[C.id]}function f(C){for(let I in i){let L=i[I];for(let D in L){let k=L[D];if(k[C.id]===void 0)continue;let H=k[C.id];for(let U in H)h(H[U].object),delete H[U];delete k[C.id]}}}function x(C){for(let I in i){let L=i[I],D=C.isInstancedMesh===!0?C.id:0,k=L[D];if(k===void 0)continue;for(let H in k){let U=k[H];for(let Y in U)h(U[Y].object),delete U[Y];delete k[H]}if(delete L[D],Object.keys(L).length===0)delete i[I]}}function y(){if(R(),a=!0,r===s)return;r=s,c(r.object)}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:y,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function Q1(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ty(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){if(f!==Oi&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(f){let x=f===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==ci&&f!==yi&&!x&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:w}}function ey(t){let e=this,n=null,i=0,s=!1,r=!1,a=new xi,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:_,clipIntersection:v,clipShadows:g}=d,m=t.get(d);if(!s||_===null||_.length===0||r&&!g)if(r)h(null);else c();else{let S=r?0:i,b=S*4,M=m.clippingState||null;l.value=M,M=h(_,u,b,p);for(let T=0;T!==b;++T)M[T]=n[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,p,_){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,_!==!0||g===null){let m=p+v*4,S=u.matrixWorldInverse;if(o.getNormalMatrix(S),g===null||g.length<m)g=new Float32Array(m);for(let b=0,M=p;b!==v;++b,M+=4)a.copy(d[b]).applyMatrix4(S,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var em=256,ny=3,iy=20,Sm=256,bm=16,sy=3,ry=new O,ay=new Ot;class $r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=ry}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=o,_=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)t.background=o.getClearColor(ay);let v=new Ya(n,i,c);if(v.position.copy(a),v.update(o,t),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=p,t.background=_,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(em,Ua(t))}_fromTexture(t,e){if(t.mapping===Gs||t.mapping===cs)this._setSize(t.image.length===0?em:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-ny;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Vl(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=oy(),this._integrationMaterial=ly();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/bm);for(let r=0;r<=n;r++){let a=$r.lodToRoughness(r,n);if(r>n-sy)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+0.5*Math.log2(6/(Sm*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=cy();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function oy(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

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
	`)}function ly(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bm}},`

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
	`)}function cy(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iy}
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
	`)}function hy(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===La||p===Da)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new Wl(_.height);return v.fromEquirectangularTexture(t,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===La||p===Da,v=p===Gs||p===cs;if(_||v){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new $r(t);return g=_?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let S=u.image;if(_&&S&&S.height>0||v&&S&&l(S)){if(i===null)i=new $r(t);return g=_?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture}else return null}}}return u}function o(u,p){if(p===La)u.mapping=Gs;else if(p===Da)u.mapping=cs;return u}function l(u){let p=0,_=6;for(let v=0;v<_;v++)if(u[v]!==void 0)p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=e.get(p);if(_!==void 0)e.delete(p),_.dispose()}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=n.get(p);if(_!==void 0)n.delete(p),_.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function uy(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Jn("WebGLRenderer: "+i+" extension not supported.");return s}}}function dy(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);if(v)e.remove(v),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function c(_,v){if(s[v.id]!==void 0)return v;return v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),n.memory.geometries++,v}function h(_){let v=_.attributes;for(let g in v)e.update(v[g],t.ARRAY_BUFFER)}function d(_){let v=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let S=v!==null?v.count:g.count-1,M=new(g.count>=65535?yl:vl)(Math.ceil(S/3)*6,1),T=M.array;if(v!==null){let f=v.array;m=v.version;for(let x=0,y=0;x<S;x+=3){let R=f[x+0],C=f[x+1],I=f[x+2];T[y++]=R,T[y++]=C,T[y++]=C,T[y++]=I,T[y++]=I,T[y++]=R}}else{m=g.version;for(let f=0,x=0;f<S;f+=3){let y=f+0,R=f+1,C=f+2;T[x++]=y,T[x++]=R,T[x++]=R,T[x++]=C,T[x++]=C,T[x++]=y}}M.version=m;let w=r.get(_);if(w)e.remove(w);r.set(_,M)}function u(_){let v=r.get(_);if(v){let g=_.index;if(g!==null){if(v.version<g.version)d(_)}}else d(_);return r.get(_)}function p(){for(let _ in s){let v=s[_].deref();if(v!==void 0)l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function fy(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,p){if(p===0)return;t.drawElementsInstanced(i,u,r,d*a,p),n.update(u,i,p)}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let v=0;for(let g=0;g<p;g++)v+=u[g];n.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function py(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function my(t,e,n){let i=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let y=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",y)};if(u!==void 0)u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;if(p===!0)b=1;if(_===!0)b=2;if(v===!0)b=3;let M=o.attributes.position.count*b,T=1;if(M>e.maxTextureSize)T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let w=new Float32Array(M*T*4*d),f=new xl(w,M,T,d);f.type=yi,f.needsUpdate=!0;let x=b*4;for(let R=0;R<d;R++){let C=g[R],I=m[R],L=S[R],D=M*T*4*R;for(let k=0;k<C.count;k++){let H=k*x;if(p===!0)s.fromBufferAttribute(C,k),w[D+H+0]=s.x,w[D+H+1]=s.y,w[D+H+2]=s.z,w[D+H+3]=0;if(_===!0)s.fromBufferAttribute(I,k),w[D+H+4]=s.x,w[D+H+5]=s.y,w[D+H+6]=s.z,w[D+H+7]=0;if(v===!0)s.fromBufferAttribute(L,k),w[D+H+8]=s.x,w[D+H+9]=s.y,w[D+H+10]=s.z,w[D+H+11]=L.itemSize===4?s.w:1}}u={count:d,texture:f,size:new ht(M,T)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function gy(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var _y={[xh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function xy(t,e,n,i,s,r){let a=new Kn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new Ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Jt(h,d),p=new Bl(-1,1,1,-1,0,1),_=null,v=null,g=!1,m,S=null,b=[],M=!1,T=performance.now();this.setSize=function(w,f){if(a.setSize(w,f),o!==null)o.setSize(w,f);if(l!==null)l.setSize(w,f);for(let x=0;x<b.length;x++){let y=b[x];if(y.setSize)y.setSize(w,f)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;let{width:f,height:x}=a;if(b.length>0&&o===null)o=new Kn(f,x,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(f,x,{type:Mi,depthBuffer:!1,stencilBuffer:!1});let y=s===!0&&b.some((R)=>R.needsDepthTexture===!0);if(y!==(a.depthTexture!==null)){if(y===!0&&c===null){if(c=new ms(f,x),r===!0)c.format=Bi,c.type=Hs}a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y}for(let R=0;R<b.length;R++){let C=b[R];if(C.setSize)C.setSize(f,x);if(y&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(w,f){if(g)return!1;if(w.toneMapping===vi&&b.length===0)return!1;if(S=f,f!==null){let{width:x,height:y}=f;if(a.width!==x||a.height!==y)this.setSize(x,y)}if(M===!1)w.setRenderTarget(a);return m=w.toneMapping,w.toneMapping=vi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;let f=performance.now(),x=(f-T)/1000;T=f;let y=a,R=o;for(let C=0;C<b.length;C++){let I=b[C];if(I.enabled===!1)continue;if(I.render(w,R,y,x),I.needsSwap!==!1)y=R,R=R===o?l:o}if(_!==w.outputColorSpace||v!==w.toneMapping){if(_=w.outputColorSpace,v=w.toneMapping,d.defines={},we.getTransfer(_)===Oe)d.defines.SRGB_TRANSFER="";let C=_y[v];if(C)d.defines[C]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(S),w.render(u,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var wm=new un,Tm=new ms(1,1),Am=new El(1),Em=new xl,Rm=new yu,Cm=new Al,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),am=new Float32Array(4);function Zr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=nm[s];if(r===void 0)r=new Float32Array(s),nm[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function rn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function an(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Xl(t,e){let n=im[e];if(n===void 0)n=new Int32Array(e),im[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function vy(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function yy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(rn(n,e))return;t.uniform2fv(this.addr,e),an(n,e)}}function My(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(rn(n,e))return;t.uniform3fv(this.addr,e),an(n,e)}}function Sy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(rn(n,e))return;t.uniform4fv(this.addr,e),an(n,e)}}function by(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),an(n,e)}else{if(rn(n,i))return;am.set(i),t.uniformMatrix2fv(this.addr,!1,am),an(n,i)}}function wy(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),an(n,e)}else{if(rn(n,i))return;rm.set(i),t.uniformMatrix3fv(this.addr,!1,rm),an(n,i)}}function Ty(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(rn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),an(n,e)}else{if(rn(n,i))return;sm.set(i),t.uniformMatrix4fv(this.addr,!1,sm),an(n,i)}}function Ay(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Ey(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(rn(n,e))return;t.uniform2iv(this.addr,e),an(n,e)}}function Ry(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(rn(n,e))return;t.uniform3iv(this.addr,e),an(n,e)}}function Cy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(rn(n,e))return;t.uniform4iv(this.addr,e),an(n,e)}}function Py(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Iy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(rn(n,e))return;t.uniform2uiv(this.addr,e),an(n,e)}}function Ly(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(rn(n,e))return;t.uniform3uiv(this.addr,e),an(n,e)}}function Dy(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(rn(n,e))return;t.uniform4uiv(this.addr,e),an(n,e)}}function ql(t){if(t.version===0)t.compareFunction=du,t.needsUpdate=!0;return t}function Ny(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=ql(Tm);else r=wm;n.setTexture2D(e||r,s)}function Uy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Rm,s)}function Fy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=ql(Am);else r=Cm;n.setTextureCube(e||r,s)}function Oy(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Em,s)}function By(t){switch(t){case 5126:return vy;case 35664:return yy;case 35665:return My;case 35666:return Sy;case 35674:return by;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ay;case 35667:case 35671:return Ey;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Oy}}function ky(t,e){t.uniform1fv(this.addr,e)}function zy(t,e){let n=Zr(e,this.size,2);t.uniform2fv(this.addr,n)}function Gy(t,e){let n=Zr(e,this.size,3);t.uniform3fv(this.addr,n)}function Hy(t,e){let n=Zr(e,this.size,4);t.uniform4fv(this.addr,n)}function Vy(t,e){let n=Zr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Wy(t,e){let n=Zr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Xy(t,e){let n=Zr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function qy(t,e){t.uniform1iv(this.addr,e)}function $y(t,e){t.uniform2iv(this.addr,e)}function Yy(t,e){t.uniform3iv(this.addr,e)}function Zy(t,e){t.uniform4iv(this.addr,e)}function Jy(t,e){t.uniform1uiv(this.addr,e)}function Ky(t,e){t.uniform2uiv(this.addr,e)}function jy(t,e){t.uniform3uiv(this.addr,e)}function Qy(t,e){t.uniform4uiv(this.addr,e)}function tM(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!rn(i,r))t.uniform1iv(this.addr,r),an(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=ql(Tm);else a=wm;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function eM(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!rn(i,r))t.uniform1iv(this.addr,r),an(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Rm,r[a])}function nM(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!rn(i,r))t.uniform1iv(this.addr,r),an(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=ql(Am);else a=Cm;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function iM(t,e,n){let i=this.cache,s=e.length,r=Xl(n,s);if(!rn(i,r))t.uniform1iv(this.addr,r),an(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Em,r[a])}function sM(t){switch(t){case 5126:return ky;case 35664:return zy;case 35665:return Gy;case 35666:return Hy;case 35674:return Vy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return $y;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return Ky;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}class Pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=By(e.type)}}class Im{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sM(e.type)}}class Lm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var qu=/(\w+)(\])?(\[|\.)?/g;function om(t,e){t.seq.push(e),t.map[e.id]=e}function rM(t,e,n){let i=t.name,s=i.length;qu.lastIndex=0;while(!0){let r=qu.exec(i),a=qu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){om(n,c===void 0?new Pm(o,t,e):new Im(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new Lm(o),om(n,d);n=d}}}class Ka{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);rM(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function lm(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var aM=37297,oM=0;function lM(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var cm=new le;function cM(t){we._getMatrix(cm,we.workingColorSpace,t);let e=`mat3( ${cm.elements.map((n)=>n.toFixed(4))} )`;switch(we.getTransfer(t)){case cu:return[e,"LinearTransferOETF"];case Oe:return[e,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function hm(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+lM(t.getShaderSource(e),o)}else return r}function hM(t,e){let n=cM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uM={[xh]:"Linear",[vh]:"Reinhard",[yh]:"Cineon",[Ia]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[Mh]:"Custom"};function dM(t,e){let n=uM[e];if(n===void 0)return ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Hl=new O;function fM(){we.getLuminanceCoefficients(Hl);let t=Hl.x.toFixed(4),e=Hl.y.toFixed(4),n=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function pM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function mM(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function gM(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ja(t){return t!==""}function um(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _M=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(t){return t.replace(_M,xM)}function xM(t,e){let n=ge[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(n)}var vM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fm(t){return t.replace(vM,yM)}function yM(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pm(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var MM={[Ra]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function SM(t){return MM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bM={[cs]:"ENVMAP_MODE_REFRACTION"};function wM(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return bM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TM={[mp]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function AM(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return TM[t.combine]||"ENVMAP_BLENDING_NONE"}function EM(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=SM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wM(n),d=AM(n),u=pM(n),p=mM(r),_=s.createProgram(),v,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ja).join(`
`),v.length>0)v+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ja).join(`
`),g.length>0)g+=`
`}else v=[pm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),g=[pm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vi?"#define TONE_MAPPING":"",n.toneMapping!==vi?ge.tonemapping_pars_fragment:"",n.toneMapping!==vi?dM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,hM("linearToOutputTexel",n.outputColorSpace),fM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ja).join(`
`);if(a=Yu(a),a=um(a,n),a=dm(a,n),o=Yu(o),o=um(o,n),o=dm(o,n),a=fm(a),o=fm(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let S=m+v+a,b=m+g+o,M=lm(s,s.VERTEX_SHADER,S),T=lm(s,s.FRAGMENT_SHADER,b);if(s.attachShader(_,M),s.attachShader(_,T),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function w(R){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(T)||"",D=C.trim(),k=I.trim(),H=L.trim(),U=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,M,T);else{let V=hm(s,M,"vertex"),Q=hm(s,T,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+V+`
`+Q)}else if(D!=="")ee("WebGLProgram: Program Info Log:",D);else if(k===""||H==="")Y=!1;if(Y)R.diagnostics={runnable:U,programLog:D,vertexShader:{log:k,prefix:v},fragmentShader:{log:H,prefix:g}}}s.deleteShader(M),s.deleteShader(T),f=new Ka(s,_),x=gM(s,_)}let f;this.getUniforms=function(){if(f===void 0)w(this);return f};let x;this.getAttributes=function(){if(x===void 0)w(this);return x};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(y===!1)y=s.getProgramParameter(_,aM);return y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=T,this}var RM=0;class Dm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Nm(t),e.set(t,n);return n}}class Nm{constructor(t){this.id=RM++,this.code=t,this.usedTimes=0}}function CM(t){return t===Ws||t===gl||t===_l}function PM(t,e,n,i,s,r){let a=new Oa,o=new Dm,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function _(f,x,y,R,C,I){let L=R.fog,D=C.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,U=e.get(f.envMap||k,H),Y=u[f.type],V=i.precision;if(f.precision!==null){if(V=i.getMaxPrecision(f.precision),V!==f.precision)ee("WebGLProgram.getParameters:",f.precision,"not supported, using",V,"instead.")}let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,wt=Q!==void 0?Q.length:0,K=0;if(D.morphAttributes.position!==void 0)K=1;if(D.morphAttributes.normal!==void 0)K=2;if(D.morphAttributes.color!==void 0)K=3;let Z,lt,Lt,Xt;if(Y){let Et=bi[Y];Z=Et.vertexShader,lt=Et.fragmentShader}else{Z=f.vertexShader,lt=f.fragmentShader;let Et=o.getVertexShaderStage(f),_e=o.getFragmentShaderStage(f);o.update(f,Et,_e),Lt=Et.id,Xt=_e.id}let Ft=t.getRenderTarget(),Tt=t.state.buffers.depth.getReversed(),Se=C.isInstancedMesh===!0,ue=C.isBatchedMesh===!0,vt=!!f.map,oe=!!f.matcap,it=!!U,dt=it&&U.isPMREMTexture===!0,mt=!!f.aoMap,Pt=!!f.lightMap,Dt=!!f.bumpMap&&f.wireframe===!1,qt=!!f.normalMap,zt=!!f.displacementMap,fe=!!f.emissiveMap,he=!!f.metalnessMap,Te=!!f.roughnessMap,F=f.anisotropy>0,Xe=f.clearcoat>0,Qt=f.diffuseRoughness>0,Je=f.dispersion>0,yt=f.retroreflectivity>0,De=f.iridescence>0,te=f.sheen>0,ae=f.transmission>0,nn=F&&!!f.anisotropyMap,P=Xe&&!!f.clearcoatMap,A=Xe&&!!f.clearcoatNormalMap,G=Xe&&!!f.clearcoatRoughnessMap,ct=Qt&&!!f.diffuseRoughnessMap,rt=De&&!!f.iridescenceMap,gt=De&&!!f.iridescenceThicknessMap,Mt=te&&!!f.sheenColorMap,j=te&&!!f.sheenRoughnessMap,nt=!!f.specularMap,xt=!!f.specularColorMap,Yt=!!f.specularIntensityMap,N=ae&&!!f.transmissionMap,tt=ae&&!!f.thicknessMap,at=!!f.gradientMap,pt=!!f.alphaMap,At=f.alphaTest>0,Ct=!!f.alphaHash,Nt=!!f.extensions,_t=vi;if(f.toneMapped){if(Ft===null||Ft.isXRRenderTarget===!0)_t=t.toneMapping}let pe=dt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Vt={shaderID:Y,shaderType:f.type,shaderName:f.name,vertexShader:Z,fragmentShader:lt,defines:f.defines,customVertexShaderID:Lt,customFragmentShaderID:Xt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:V,batching:ue,batchingColor:ue&&C._colorsTexture!==null,instancing:Se,instancingColor:Se&&C.instanceColor!==null,instancingMorph:Se&&C.morphTexture!==null,outputColorSpace:Ft===null?t.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:vt,matcap:oe,envMap:it,envMapMode:it&&U.mapping,envMapPMREM:dt,envMapMaxLod:dt?pe.length-1:null,envMapSize:dt?pe[0].width:null,aoMap:mt,lightMap:Pt,bumpMap:Dt,normalMap:qt,displacementMap:zt,emissiveMap:fe,normalMapObjectSpace:qt&&f.normalMapType===Rp,normalMapTangentSpace:qt&&f.normalMapType===ou,packedNormalMap:qt&&f.normalMapType===ou&&CM(f.normalMap.format),metalnessMap:he,roughnessMap:Te,anisotropy:F,anisotropyMap:nn,clearcoat:Xe,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:Qt,diffuseRoughnessMap:ct,dispersion:Je,retroreflection:yt,iridescence:De,iridescenceMap:rt,iridescenceThicknessMap:gt,sheen:te,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:nt,specularColorMap:xt,specularIntensityMap:Yt,transmission:ae,transmissionMap:N,thicknessMap:tt,gradientMap:at,opaque:f.transparent===!1&&f.blending===Ca&&f.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:Ct,combine:f.combine,mapUv:vt&&p(f.map.channel),aoMapUv:mt&&p(f.aoMap.channel),lightMapUv:Pt&&p(f.lightMap.channel),bumpMapUv:Dt&&p(f.bumpMap.channel),normalMapUv:qt&&p(f.normalMap.channel),displacementMapUv:zt&&p(f.displacementMap.channel),emissiveMapUv:fe&&p(f.emissiveMap.channel),metalnessMapUv:he&&p(f.metalnessMap.channel),roughnessMapUv:Te&&p(f.roughnessMap.channel),anisotropyMapUv:nn&&p(f.anisotropyMap.channel),clearcoatMapUv:P&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(f.sheenRoughnessMap.channel),specularMapUv:nt&&p(f.specularMap.channel),specularColorMapUv:xt&&p(f.specularColorMap.channel),specularIntensityMapUv:Yt&&p(f.specularIntensityMap.channel),transmissionMapUv:N&&p(f.transmissionMap.channel),thicknessMapUv:tt&&p(f.thicknessMap.channel),alphaMapUv:pt&&p(f.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(qt||F),vertexNormals:!!D.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(vt||pt),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||D.attributes.normal===void 0&&qt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:K,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter((Et)=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&y.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:vt&&f.map.isVideoTexture===!0&&we.getTransfer(f.map.colorSpace)===Oe,decodeVideoTextureEmissive:fe&&f.emissiveMap.isVideoTexture===!0&&we.getTransfer(f.emissiveMap.colorSpace)===Oe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===en,flipSided:f.side===wn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Nt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&f.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function v(f){let x=[];if(f.shaderID)x.push(f.shaderID);else x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let y in f.defines)x.push(y),x.push(f.defines[y]);if(f.isRawShaderMaterial===!1)g(x,f),m(x,f);return x.push(f.customProgramCacheKey),x.join()}function g(f,x){f.push(x.precision),f.push(x.outputColorSpace),f.push(x.envMapMode),f.push(x.envMapPMREM),f.push(x.envMapMaxLod),f.push(x.envMapSize),f.push(x.mapUv),f.push(x.alphaMapUv),f.push(x.lightMapUv),f.push(x.aoMapUv),f.push(x.bumpMapUv),f.push(x.normalMapUv),f.push(x.displacementMapUv),f.push(x.emissiveMapUv),f.push(x.metalnessMapUv),f.push(x.roughnessMapUv),f.push(x.anisotropyMapUv),f.push(x.clearcoatMapUv),f.push(x.clearcoatNormalMapUv),f.push(x.clearcoatRoughnessMapUv),f.push(x.diffuseRoughnessMapUv),f.push(x.iridescenceMapUv),f.push(x.iridescenceThicknessMapUv),f.push(x.sheenColorMapUv),f.push(x.sheenRoughnessMapUv),f.push(x.specularMapUv),f.push(x.specularColorMapUv),f.push(x.specularIntensityMapUv),f.push(x.transmissionMapUv),f.push(x.thicknessMapUv),f.push(x.combine),f.push(x.fogExp2),f.push(x.sizeAttenuation),f.push(x.morphTargetsCount),f.push(x.numSunLights),f.push(x.numDirLights),f.push(x.numPointLights),f.push(x.numSpotLights),f.push(x.numSpotLightMaps),f.push(x.numHemiLights),f.push(x.numRectAreaLights),f.push(x.numSunLightShadows),f.push(x.numDirLightShadows),f.push(x.numPointLightShadows),f.push(x.numSpotLightShadows),f.push(x.numSpotLightShadowsWithMaps),f.push(x.numLightProbeGrids),f.push(x.shadowMapType),f.push(x.toneMapping),f.push(x.numClippingPlanes),f.push(x.numClipIntersection),f.push(x.depthPacking)}function m(f,x){if(a.disableAll(),x.instancing)a.enable(0);if(x.instancingColor)a.enable(1);if(x.instancingMorph)a.enable(2);if(x.matcap)a.enable(3);if(x.envMap)a.enable(4);if(x.normalMapObjectSpace)a.enable(5);if(x.normalMapTangentSpace)a.enable(6);if(x.clearcoat)a.enable(7);if(x.iridescence)a.enable(8);if(x.alphaTest)a.enable(9);if(x.vertexColors)a.enable(10);if(x.vertexAlphas)a.enable(11);if(x.vertexUv1s)a.enable(12);if(x.vertexUv2s)a.enable(13);if(x.vertexUv3s)a.enable(14);if(x.vertexTangents)a.enable(15);if(x.anisotropy)a.enable(16);if(x.alphaHash)a.enable(17);if(x.batching)a.enable(18);if(x.dispersion)a.enable(19);if(x.retroreflection)a.enable(24);if(x.diffuseRoughness)a.enable(25);if(x.batchingColor)a.enable(20);if(x.gradientMap)a.enable(21);if(x.packedNormalMap)a.enable(22);if(x.vertexNormals)a.enable(23);if(f.push(a.mask),a.disableAll(),x.fog)a.enable(0);if(x.useFog)a.enable(1);if(x.flatShading)a.enable(2);if(x.logarithmicDepthBuffer)a.enable(3);if(x.reversedDepthBuffer)a.enable(4);if(x.skinning)a.enable(5);if(x.morphTargets)a.enable(6);if(x.morphNormals)a.enable(7);if(x.morphColors)a.enable(8);if(x.premultipliedAlpha)a.enable(9);if(x.shadowMapEnabled)a.enable(10);if(x.doubleSided)a.enable(11);if(x.flipSided)a.enable(12);if(x.useDepthPacking)a.enable(13);if(x.dithering)a.enable(14);if(x.transmission)a.enable(15);if(x.sheen)a.enable(16);if(x.opaque)a.enable(17);if(x.pointsUvs)a.enable(18);if(x.decodeVideoTexture)a.enable(19);if(x.decodeVideoTextureEmissive)a.enable(20);if(x.alphaToCoverage)a.enable(21);if(x.numLightProbeGrids>0)a.enable(22);if(x.hasPositionAttribute)a.enable(23);f.push(a.mask)}function S(f){let x=u[f.type],y;if(x){let R=bi[x];y=qp.clone(R.uniforms)}else y=f.uniforms;return y}function b(f,x){let y=h.get(x);if(y!==void 0)++y.usedTimes;else y=new EM(t,x,f,s),c.push(y),h.set(x,y);return y}function M(f){if(--f.usedTimes===0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function IM(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function LM(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function mm(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function gm(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function o(u,p,_,v,g,m){let S=t[e];if(S===void 0)S={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},t[e]=S;else S.id=u.id,S.object=u,S.geometry=p,S.material=_,S.materialVariant=a(u),S.groupOrder=v,S.renderOrder=u.renderOrder,S.z=g,S.group=m;return e++,S}function l(u,p,_,v,g,m,S){if(S.reversedDepth===!0)g=-g;let b=o(u,p,_,v,g,m);if(_.transmission>0)i.push(b);else if(_.transparent===!0)s.push(b);else n.push(b)}function c(u,p,_,v,g,m){let S=o(u,p,_,v,g,m);if(_.transmission>0)i.unshift(S);else if(_.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,p){if(n.length>1)n.sort(u||LM);if(i.length>1)i.sort(p||mm);if(s.length>1)s.sort(p||mm)}function d(){for(let u=e,p=t.length;u<p;u++){let _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function DM(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new gm,t.set(i,[a]);else if(s>=r.length)a=new gm,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function NM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Ot};break;case"SpotLight":n={position:new O,direction:new O,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":n={color:new Ot,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function UM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var FM=0;function OM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function BM(t){let e=new NM,n=UM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Pe,a=new Pe;function o(c){let h=0,d=0,u=0,p=0,_=0,v=0,g=0,m=0,S=0,b=0,M=0,T=0,w=0,f=0,x=0,y=0;c.sort(OM);for(let C=0,I=c.length;C<I;C++){let L=c[C],{color:D,intensity:k,distance:H}=L,U=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===Ws)U=L.shadow.map.texture;else U=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)h+=D.r*k,d+=D.g*k,u+=D.b*k;else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Q=n.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[_]=Q,i.sunShadowMap[_]=U;let wt=V.getViewportCount();for(let K=0;K<wt;K++)i.sunShadowMatrix[v+K]=V.getMatrix(K),i.sunShadowCascade[v+K]=V._cascadeData[K];v+=wt,_++}i.sun[p]=Y,p++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Q=n.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=L.shadow.matrix,T++}i.directional[g]=Y,g++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(D).multiplyScalar(k),Y.distance=H,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[S]=Y;let V=L.shadow;if(L.map){if(i.spotLightMap[x]=L.map,x++,V.updateMatrices(L),L.castShadow)y++}if(i.spotLightMatrix[S]=V.matrix,L.castShadow){let Q=n.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.spotShadow[S]=Q,i.spotShadowMap[S]=U,f++}S++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(D).multiplyScalar(k),Y.halfWidth.set(L.width*0.5,0,0),Y.halfHeight.set(0,L.height*0.5,0),i.rectArea[b]=Y,b++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let V=L.shadow,Q=n.get(L);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(k),Y.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[M]=Y,M++}}if(b>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2;else i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;if(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==S||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==f||R.numSpotMaps!==x)i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=b,i.point.length=m,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+x-y,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=y,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=S,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=f,R.numSpotMaps=x,i.version=FM++}function l(c,h){let d=0,u=0,p=0,_=0,v=0,g=0,m=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let M=c[S];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(M.isSpotLight){let T=i.spot[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*0.5,0,0),T.halfHeight.set(0,M.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function _m(t){let e=new BM(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kM(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new _m(t),e.set(s,[o]);else if(r>=a.length)o=new _m(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
}`,HM=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],VM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],xm=new Pe,Za=new O,$u=new O;function WM(t,e,n){let i=new Bs,s=new ht,r=new ht,a=new Ue,o=new Cu,l=new Pu,c={},h=n.maxTextureSize,d={[kr]:wn,[wn]:kr,[en]:en},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:zM,fragmentShader:GM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new We;_.setAttribute("position",new Pn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Jt(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let m=this.type;this.render=function(w,f,x){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Wf)ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ra;let y=t.getRenderTarget(),R=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),I=t.state;if(I.setBlending(zs),I.buffers.depth.getReversed()===!0)I.buffers.color.setClear(0,0,0,0);else I.buffers.color.setClear(1,1,1,1);I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=m!==this.type;if(L)f.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((k)=>k.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,k=w.length;D<k;D++){let H=w[D],U=H.shadow;if(U===void 0){ee("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let Y=U.getFrameExtents();if(s.multiply(Y),r.copy(U.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,U.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,U.mapSize.y=r.y}let V=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||L===!0){if(U.map!==null){if(U.map.depthTexture!==null)U.map.depthTexture.dispose(),U.map.depthTexture=null;U.map.dispose()}if(this.type===Br){if(H.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Kn(s.x,s.y,{format:Ws,type:Mi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new ms(s.x,s.y,yi),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=Vs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gn,U.map.depthTexture.magFilter=Gn}else{if(H.isPointLight)U.map=new Wl(s.x),U.map.depthTexture=new El(s.x,us);else U.map=new Kn(s.x,s.y),U.map.depthTexture=new ms(s.x,s.y,us);if(U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=Vs,this.type===Ra)U.map.depthTexture.compareFunction=V?uu:hu,U.map.depthTexture.minFilter=Tn,U.map.depthTexture.magFilter=Tn;else U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Gn,U.map.depthTexture.magFilter=Gn}U.camera.updateProjectionMatrix()}if(U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y))U.map.setSize(s.x,s.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();if(H.isPointLight!==!0)U.updateMatrices(H,x);let wt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:x.layers;for(let K=0;K<Q;K++){let Z=U.getCamera(K);if(H.isPointLight){let{camera:lt,matrix:Lt}=U,Xt=H.distance||lt.far;if(Xt!==lt.far)lt.far=Xt,lt.updateProjectionMatrix();Za.setFromMatrixPosition(H.matrixWorld),lt.position.copy(Za),$u.copy(lt.position),$u.add(HM[K]),lt.up.copy(VM[K]),lt.lookAt($u),lt.updateMatrixWorld(),Lt.makeTranslation(-Za.x,-Za.y,-Za.z),xm.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),U._frustum.setFromProjectionMatrix(xm,lt.coordinateSystem,lt.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,K),t.clear();else{if(K===0)t.setRenderTarget(U.map),t.clear();let lt=U.getViewport(K);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),I.viewport(a)}i=U.getFrustum(K),M(f,x,Z,H,wt,this.type)}if(U.isPointLightShadow!==!0&&this.type===Br)S(U,x);U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(y,R,C)};function S(w,f){let x=e.update(v);if(u.defines.VSM_SAMPLES!==w.blurSamples)u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new Kn(s.x,s.y,{format:Ws,type:Mi});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(f,null,x,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(f,null,x,p,v,null)}function b(w,f,x,y){let R=null,C=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)R=C;else if(R=x.isPointLight===!0?l:o,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let I=R.uuid,L=f.uuid,D=c[I];if(D===void 0)D={},c[I]=D;let k=D[L];if(k===void 0)k=R.clone(),D[L]=k,f.addEventListener("dispose",T);R=k}if(R.visible=f.visible,R.wireframe=f.wireframe,y===Br)R.side=f.shadowSide!==null?f.shadowSide:f.side;else R.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=t.properties.get(R);I.light=x}return R}function M(w,f,x,y,R,C){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&C===Br)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let D=e.update(w),k=w.material;if(Array.isArray(k)){let H=D.groups;for(let U=0,Y=H.length;U<Y;U++){let V=H[U],Q=k[V.materialIndex];if(Q&&Q.visible){let wt=b(w,Q,y,C);w.onBeforeShadow(t,w,f,x,D,wt,V),t.renderBufferDirect(x,null,D,wt,w,V),w.onAfterShadow(t,w,f,x,D,wt,V)}}}else if(k.visible){let H=b(w,k,y,C);w.onBeforeShadow(t,w,f,x,D,H,null),t.renderBufferDirect(x,null,D,H,w,null),w.onAfterShadow(t,w,f,x,D,H,null)}}}let L=w.children;for(let D=0,k=L.length;D<k;D++)M(L[D],f,x,y,R,C)}function T(w){w.target.removeEventListener("dispose",T);for(let x in c){let y=c[x],R=w.target.uuid;if(R in y)y[R].dispose(),delete y[R]}}}function XM(t,e){function n(){let N=!1,tt=new Ue,at=null,pt=new Ue(0,0,0,0);return{setMask:function(At){if(at!==At&&!N)t.colorMask(At,At,At,At),at=At},setLocked:function(At){N=At},setClear:function(At,Ct,Nt,_t,pe){if(pe===!0)At*=_t,Ct*=_t,Nt*=_t;if(tt.set(At,Ct,Nt,_t),pt.equals(tt)===!1)t.clearColor(At,Ct,Nt,_t),pt.copy(tt)},reset:function(){N=!1,at=null,pt.set(-1,0,0,0)}}}function i(){let N=!1,tt=!1,at=null,pt=null,At=null;return{setReversed:function(Ct){if(tt!==Ct){let Nt=e.get("EXT_clip_control");if(Ct)Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT);else Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);tt=Ct;let _t=At;At=null,this.setClear(_t)}},getReversed:function(){return tt},setTest:function(Ct){if(Ct)Tt(t.DEPTH_TEST);else Se(t.DEPTH_TEST)},setMask:function(Ct){if(at!==Ct&&!N)t.depthMask(Ct),at=Ct},setFunc:function(Ct){if(tt)Ct=Op[Ct];if(pt!==Ct){switch(Ct){case lp:t.depthFunc(t.NEVER);break;case cp:t.depthFunc(t.ALWAYS);break;case hp:t.depthFunc(t.LESS);break;case _h:t.depthFunc(t.LEQUAL);break;case up:t.depthFunc(t.EQUAL);break;case dp:t.depthFunc(t.GEQUAL);break;case fp:t.depthFunc(t.GREATER);break;case pp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}pt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){if(At!==Ct){if(At=Ct,tt)Ct=1-Ct;t.clearDepth(Ct)}},reset:function(){N=!1,at=null,pt=null,At=null,tt=!1}}}function s(){let N=!1,tt=null,at=null,pt=null,At=null,Ct=null,Nt=null,_t=null,pe=null;return{setTest:function(Vt){if(!N)if(Vt)Tt(t.STENCIL_TEST);else Se(t.STENCIL_TEST)},setMask:function(Vt){if(tt!==Vt&&!N)t.stencilMask(Vt),tt=Vt},setFunc:function(Vt,Et,_e){if(at!==Vt||pt!==Et||At!==_e)t.stencilFunc(Vt,Et,_e),at=Vt,pt=Et,At=_e},setOp:function(Vt,Et,_e){if(Ct!==Vt||Nt!==Et||_t!==_e)t.stencilOp(Vt,Et,_e),Ct=Vt,Nt=Et,_t=_e},setLocked:function(Vt){N=Vt},setClear:function(Vt){if(pe!==Vt)t.clearStencil(Vt),pe=Vt},reset:function(){N=!1,tt=null,at=null,pt=null,At=null,Ct=null,Nt=null,_t=null,pe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,_=[],v=null,g=!1,m=null,S=null,b=null,M=null,T=null,w=null,f=null,x=new Ot(0,0,0),y=0,R=!1,C=null,I=null,L=null,D=null,k=null,H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Y=0,V=t.getParameter(t.VERSION);if(V.indexOf("WebGL")!==-1)Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=Y>=1;else if(V.indexOf("OpenGL ES")!==-1)Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=Y>=2;let Q=null,wt={},K=t.getParameter(t.SCISSOR_BOX),Z=t.getParameter(t.VIEWPORT),lt=new Ue().fromArray(K),Lt=new Ue().fromArray(Z);function Xt(N,tt,at,pt){let At=new Uint8Array(4),Ct=t.createTexture();t.bindTexture(N,Ct),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Nt=0;Nt<at;Nt++)if(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texImage3D(tt,0,t.RGBA,1,1,pt,0,t.RGBA,t.UNSIGNED_BYTE,At);else t.texImage2D(tt+Nt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,At);return Ct}let Ft={};Ft[t.TEXTURE_2D]=Xt(t.TEXTURE_2D,t.TEXTURE_2D,1),Ft[t.TEXTURE_CUBE_MAP]=Xt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[t.TEXTURE_2D_ARRAY]=Xt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ft[t.TEXTURE_3D]=Xt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(t.DEPTH_TEST),a.setFunc(_h),qt(!1),zt(ph),Tt(t.CULL_FACE),Pt(zs);function Tt(N){if(h[N]!==!0)t.enable(N),h[N]=!0}function Se(N){if(h[N]!==!1)t.disable(N),h[N]=!1}function ue(N,tt){if(N===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===tt&&u[t.READ_FRAMEBUFFER]===tt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,tt),u[t.DRAW_FRAMEBUFFER]=tt,u[t.READ_FRAMEBUFFER]=tt,!0}if(u[N]===tt)return!1;return t.bindFramebuffer(N,tt),u[N]=tt,!0}function vt(N){if(N===t.FRAMEBUFFER)N=t.DRAW_FRAMEBUFFER;return u[N]||null}function oe(N,tt){let at=_,pt=!1;if(N){if(at=p.get(tt),at===void 0)at=[],p.set(tt,at);let At=N.textures;if(at.length!==At.length||at[0]!==t.COLOR_ATTACHMENT0){for(let Ct=0,Nt=At.length;Ct<Nt;Ct++)at[Ct]=t.COLOR_ATTACHMENT0+Ct;at.length=At.length,pt=!0}}else if(at[0]!==t.BACK)at[0]=t.BACK,pt=!0;if(pt)t.drawBuffers(at)}function it(N){if(v!==N)return t.useProgram(N),v=N,!0;return!1}let dt={[ls]:t.FUNC_ADD,[Xf]:t.FUNC_SUBTRACT,[qf]:t.FUNC_REVERSE_SUBTRACT};dt[$f]=t.MIN,dt[Yf]=t.MAX;let mt={[Zf]:t.ZERO,[ll]:t.ONE,[Jf]:t.SRC_COLOR,[jf]:t.SRC_ALPHA,[ip]:t.SRC_ALPHA_SATURATE,[ep]:t.DST_COLOR,[Qf]:t.DST_ALPHA,[Kf]:t.ONE_MINUS_SRC_COLOR,[cl]:t.ONE_MINUS_SRC_ALPHA,[np]:t.ONE_MINUS_DST_COLOR,[tp]:t.ONE_MINUS_DST_ALPHA,[sp]:t.CONSTANT_COLOR,[rp]:t.ONE_MINUS_CONSTANT_COLOR,[ap]:t.CONSTANT_ALPHA,[op]:t.ONE_MINUS_CONSTANT_ALPHA};function Pt(N,tt,at,pt,At,Ct,Nt,_t,pe,Vt){if(N===zs){if(g===!0)Se(t.BLEND),g=!1;return}if(g===!1)Tt(t.BLEND),g=!0;if(N!==ol){if(N!==m||Vt!==R){if(S!==ls||T!==ls)t.blendEquation(t.FUNC_ADD),S=ls,T=ls;if(Vt)switch(N){case Ca:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Pa:t.blendFunc(t.ONE,t.ONE);break;case mh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:jt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ca:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case mh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",N);break}b=null,M=null,w=null,f=null,x.set(0,0,0),y=0,m=N,R=Vt}return}if(At=At||tt,Ct=Ct||at,Nt=Nt||pt,tt!==S||At!==T)t.blendEquationSeparate(dt[tt],dt[At]),S=tt,T=At;if(at!==b||pt!==M||Ct!==w||Nt!==f)t.blendFuncSeparate(mt[at],mt[pt],mt[Ct],mt[Nt]),b=at,M=pt,w=Ct,f=Nt;if(_t.equals(x)===!1||pe!==y)t.blendColor(_t.r,_t.g,_t.b,pe),x.copy(_t),y=pe;m=N,R=!1}function Dt(N,tt){N.side===en?Se(t.CULL_FACE):Tt(t.CULL_FACE);let at=N.side===wn;if(tt)at=!at;qt(at),N.blending===Ca&&N.transparent===!1?Pt(zs):Pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let pt=N.stencilWrite;if(o.setTest(pt),pt)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);he(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Tt(t.SAMPLE_ALPHA_TO_COVERAGE):Se(t.SAMPLE_ALPHA_TO_COVERAGE)}function qt(N){if(C!==N){if(N)t.frontFace(t.CW);else t.frontFace(t.CCW);C=N}}function zt(N){if(N!==Hf){if(Tt(t.CULL_FACE),N!==I)if(N===ph)t.cullFace(t.BACK);else if(N===Vf)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Se(t.CULL_FACE);I=N}function fe(N){if(N!==L){if(U)t.lineWidth(N);L=N}}function he(N,tt,at){if(N){if(Tt(t.POLYGON_OFFSET_FILL),D!==tt||k!==at){if(D=tt,k=at,a.getReversed())tt=-tt,at=-at;t.polygonOffset(tt,at)}}else Se(t.POLYGON_OFFSET_FILL)}function Te(N){if(N)Tt(t.SCISSOR_TEST);else Se(t.SCISSOR_TEST)}function F(N){if(N===void 0)N=t.TEXTURE0+H-1;if(Q!==N)t.activeTexture(N),Q=N}function Xe(N,tt,at){if(at===void 0)if(Q===null)at=t.TEXTURE0+H-1;else at=Q;let pt=wt[at];if(pt===void 0)pt={type:void 0,texture:void 0},wt[at]=pt;if(pt.type!==N||pt.texture!==tt){if(Q!==at)t.activeTexture(at),Q=at;t.bindTexture(N,tt||Ft[N]),pt.type=N,pt.texture=tt}}function Qt(){let N=wt[Q];if(N!==void 0&&N.type!==void 0)t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function Je(){try{t.compressedTexImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function yt(){try{t.compressedTexImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function De(){try{t.texSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function te(){try{t.texSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function ae(){try{t.compressedTexSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function nn(){try{t.compressedTexSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function P(){try{t.texStorage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function A(){try{t.texStorage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function G(){try{t.texImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function ct(){try{t.texImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function rt(N){if(d[N]!==void 0)return d[N];else return t.getParameter(N)}function gt(N,tt){if(d[N]!==tt)t.pixelStorei(N,tt),d[N]=tt}function Mt(N){if(lt.equals(N)===!1)t.scissor(N.x,N.y,N.z,N.w),lt.copy(N)}function j(N){if(Lt.equals(N)===!1)t.viewport(N.x,N.y,N.z,N.w),Lt.copy(N)}function nt(N,tt){let at=c.get(tt);if(at===void 0)at=new WeakMap,c.set(tt,at);let pt=at.get(N);if(pt===void 0)pt=t.getUniformBlockIndex(tt,N.name),t.uniformBlockBinding(tt,pt,pt),at.set(N,pt)}function xt(N,tt,at){let At=c.get(tt).get(N);if(l[At]!==at)t.bindBufferBase(t.UNIFORM_BUFFER,At,at),l[At]=at}function Yt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,wt={},u={},l={},p=new WeakMap,_=[],v=null,g=!1,m=null,S=null,b=null,M=null,T=null,w=null,f=null,x=new Ot(0,0,0),y=0,R=!1,C=null,I=null,L=null,D=null,k=null,lt.set(0,0,t.canvas.width,t.canvas.height),Lt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Se,bindFramebuffer:ue,getBoundFramebuffer:vt,drawBuffers:oe,useProgram:it,setBlending:Pt,setMaterial:Dt,setFlipSided:qt,setCullFace:zt,setLineWidth:fe,setPolygonOffset:he,setScissorTest:Te,activeTexture:F,bindTexture:Xe,unbindTexture:Qt,compressedTexImage2D:Je,compressedTexImage3D:yt,texImage2D:G,texImage3D:ct,pixelStorei:gt,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:xt,texStorage2D:P,texStorage3D:A,texSubImage2D:De,texSubImage3D:te,compressedTexSubImage2D:ae,compressedTexSubImage3D:nn,scissor:Mt,viewport:j,reset:Yt}}function qM(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set,u,p=new WeakMap,_=new Set,v=new FinalizationRegistry((P)=>_.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function m(P,A){return g?new OffscreenCanvas(P,A):Nr("canvas")}function S(P,A,G){let ct=1,rt=nn(P);if(rt.width>G||rt.height>G)ct=G/Math.max(rt.width,rt.height);if(ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let gt=Math.floor(ct*rt.width),Mt=Math.floor(ct*rt.height);if(u===void 0)u=m(gt,Mt);let j=A?m(gt,Mt):u;return j.width=gt,j.height=Mt,j.getContext("2d").drawImage(P,0,0,gt,Mt),ee("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+Mt+")."),j}else{if("data"in P)ee("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+").");return P}return P}function b(P){if(P.type===yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return P.generateMipmaps}function M(P){t.generateMipmap(P)}function T(P){if(P.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function w(P,A,G,ct,rt,gt=!1){if(P!==null){if(t[P]!==void 0)return t[P];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Mt;if(ct){if(Mt=e.get("EXT_texture_norm16"),!Mt)ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=A;if(A===t.RED){if(G===t.FLOAT)j=t.R32F;if(G===t.HALF_FLOAT)j=t.R16F;if(G===t.UNSIGNED_BYTE)j=t.R8;if(G===t.UNSIGNED_SHORT&&Mt)j=Mt.R16_EXT;if(G===t.SHORT&&Mt)j=Mt.R16_SNORM_EXT}if(A===t.RED_INTEGER){if(G===t.UNSIGNED_BYTE)j=t.R8UI;if(G===t.UNSIGNED_SHORT)j=t.R16UI;if(G===t.UNSIGNED_INT)j=t.R32UI;if(G===t.BYTE)j=t.R8I;if(G===t.SHORT)j=t.R16I;if(G===t.INT)j=t.R32I}if(A===t.RG){if(G===t.FLOAT)j=t.RG32F;if(G===t.HALF_FLOAT)j=t.RG16F;if(G===t.UNSIGNED_BYTE)j=t.RG8;if(G===t.UNSIGNED_SHORT&&Mt)j=Mt.RG16_EXT;if(G===t.SHORT&&Mt)j=Mt.RG16_SNORM_EXT}if(A===t.RG_INTEGER){if(G===t.UNSIGNED_BYTE)j=t.RG8UI;if(G===t.UNSIGNED_SHORT)j=t.RG16UI;if(G===t.UNSIGNED_INT)j=t.RG32UI;if(G===t.BYTE)j=t.RG8I;if(G===t.SHORT)j=t.RG16I;if(G===t.INT)j=t.RG32I}if(A===t.RGB_INTEGER){if(G===t.UNSIGNED_BYTE)j=t.RGB8UI;if(G===t.UNSIGNED_SHORT)j=t.RGB16UI;if(G===t.UNSIGNED_INT)j=t.RGB32UI;if(G===t.BYTE)j=t.RGB8I;if(G===t.SHORT)j=t.RGB16I;if(G===t.INT)j=t.RGB32I}if(A===t.RGBA_INTEGER){if(G===t.UNSIGNED_BYTE)j=t.RGBA8UI;if(G===t.UNSIGNED_SHORT)j=t.RGBA16UI;if(G===t.UNSIGNED_INT)j=t.RGBA32UI;if(G===t.BYTE)j=t.RGBA8I;if(G===t.SHORT)j=t.RGBA16I;if(G===t.INT)j=t.RGBA32I}if(A===t.RGB){if(G===t.UNSIGNED_SHORT&&Mt)j=Mt.RGB16_EXT;if(G===t.SHORT&&Mt)j=Mt.RGB16_SNORM_EXT;if(G===t.UNSIGNED_INT_5_9_9_9_REV)j=t.RGB9_E5;if(G===t.UNSIGNED_INT_10F_11F_11F_REV)j=t.R11F_G11F_B10F}if(A===t.RGBA){let nt=gt?cu:we.getTransfer(rt);if(G===t.FLOAT)j=t.RGBA32F;if(G===t.HALF_FLOAT)j=t.RGBA16F;if(G===t.UNSIGNED_BYTE)j=nt===Oe?t.SRGB8_ALPHA8:t.RGBA8;if(G===t.UNSIGNED_SHORT&&Mt)j=Mt.RGBA16_EXT;if(G===t.SHORT&&Mt)j=Mt.RGBA16_SNORM_EXT;if(G===t.UNSIGNED_SHORT_4_4_4_4)j=t.RGBA4;if(G===t.UNSIGNED_SHORT_5_5_5_1)j=t.RGB5_A1}if(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)e.get("EXT_color_buffer_float");return j}function f(P,A){let G;if(P){if(A===null||A===us||A===Hs)G=t.DEPTH24_STENCIL8;else if(A===yi)G=t.DEPTH32F_STENCIL8;else if(A===Na)G=t.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(A===null||A===us||A===Hs)G=t.DEPTH_COMPONENT24;else if(A===yi)G=t.DEPTH_COMPONENT32F;else if(A===Na)G=t.DEPTH_COMPONENT16;return G}function x(P,A){if(b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Gn&&P.minFilter!==Tn)return Math.log2(Math.max(A.width,A.height))+1;else if(P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return A.mipmaps.length;else return 1}function y(P){let A=new WeakRef(P);i.get(P).__ref=A,_.add(A),v.register(P,A,A)}function R(P){let A=i.get(P).__ref;if(A===void 0)return;_.delete(A),v.unregister(A)}function C(P){L(P.target)}function I(P){D(P.target)}function L(P){if(P.removeEventListener("dispose",C),R(P),H(P),P.isVideoTexture)h.delete(P);if(P.isHTMLTexture)d.delete(P)}function D(P){P.removeEventListener("dispose",I),R(P),Y(P)}function k(){for(let P of _){let A=P.deref();if(A===void 0)continue;if(A.isRenderTarget===!0)D(A);else L(A)}_.clear(),d.clear()}function H(P){let A=i.get(P);if(A.__webglInit===void 0)return;let G=P.source,ct=p.get(G);if(ct){let rt=ct[A.__cacheKey];if(rt.usedTimes--,rt.usedTimes===0)U(P);if(Object.keys(ct).length===0)p.delete(G)}i.remove(P)}function U(P){let A=i.get(P);t.deleteTexture(A.__webglTexture);let G=P.source,ct=p.get(G);delete ct[A.__cacheKey],a.memory.textures--}function Y(P){let A=i.get(P);if(A.__depthDisposeCallback)A.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P)L(G);if(P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let gt=0;gt<A.__webglFramebuffer[rt].length;gt++)t.deleteFramebuffer(A.__webglFramebuffer[rt][gt]);else t.deleteFramebuffer(A.__webglFramebuffer[rt]);if(A.__webglDepthbuffer)t.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)t.deleteFramebuffer(A.__webglFramebuffer[rt]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer)t.deleteRenderbuffer(A.__webglDepthbuffer);if(A.__webglMultisampledFramebuffer)t.deleteFramebuffer(A.__webglMultisampledFramebuffer);if(A.__webglColorRenderbuffer){for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)if(A.__webglColorRenderbuffer[rt])t.deleteRenderbuffer(A.__webglColorRenderbuffer[rt])}if(A.__webglDepthRenderbuffer)t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ct=P.textures;for(let rt=0,gt=ct.length;rt<gt;rt++){let Mt=i.get(ct[rt]);if(Mt.__webglTexture)t.deleteTexture(Mt.__webglTexture),a.memory.textures--;i.remove(ct[rt])}i.remove(P)}let V=0;function Q(){V=0}function wt(){return V}function K(P){V=P}function Z(){let P=V;if(P>=s.maxTextures)ee("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures);return V+=1,P}function lt(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function Lt(P,A){let G=i.get(P);if(P.isVideoTexture)te(P);if(P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ct=P.image;if(ct===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(G,P,A);return}}else if(P.isExternalTexture)G.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+A)}function Xt(P,A){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Pt(G,P,A);return}else if(P.isExternalTexture)G.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+A)}function Ft(P,A){let G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Pt(G,P,A);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+A)}function Tt(P,A){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Dt(G,P,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+A)}let Se={[xp]:t.REPEAT,[hl]:t.CLAMP_TO_EDGE,[vp]:t.MIRRORED_REPEAT},ue={[Gn]:t.NEAREST,[ul]:t.NEAREST_MIPMAP_NEAREST,[wh]:t.NEAREST_MIPMAP_LINEAR,[Tn]:t.LINEAR,[yp]:t.LINEAR_MIPMAP_NEAREST,[hs]:t.LINEAR_MIPMAP_LINEAR},vt={[Cp]:t.NEVER,[du]:t.ALWAYS,[Pp]:t.LESS,[hu]:t.LEQUAL,[Ip]:t.EQUAL,[uu]:t.GEQUAL,[Lp]:t.GREATER,[Dp]:t.NOTEQUAL};function oe(P,A){let{magFilter:G,minFilter:ct}=A;if(A.type===yi&&A.format!==Vs&&A.format!==Bi&&e.has("OES_texture_float_linear")===!1){if(G!==Gn||ct!==Gn&&ct!==ul)Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");G=Gn,ct=ct!==Gn&&ct!==Tn&&A.mipmaps.length>0?ul:Gn}if(t.texParameteri(P,t.TEXTURE_WRAP_S,Se[A.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,Se[A.wrapT]),P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)t.texParameteri(P,t.TEXTURE_WRAP_R,Se[A.wrapR]);if(t.texParameteri(P,t.TEXTURE_MAG_FILTER,ue[G]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,ue[ct]),A.compareFunction)t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,vt[A.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gn)return;if(A.minFilter!==wh&&A.minFilter!==hs)return;if(A.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let rt=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function it(P,A){let G=!1;if(P.__webglInit===void 0)P.__webglInit=!0,A.addEventListener("dispose",C),y(A);let ct=A.source,rt=p.get(ct);if(rt===void 0)rt={},p.set(ct,rt);let gt=lt(A);if(gt!==P.__cacheKey){if(rt[gt]===void 0)rt[gt]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0;rt[gt].usedTimes++;let Mt=rt[P.__cacheKey];if(Mt!==void 0){if(rt[P.__cacheKey].usedTimes--,Mt.usedTimes===0)U(A)}P.__cacheKey=gt,P.__webglTexture=rt[gt].texture}return G}function dt(P,A,G){return Math.floor(Math.floor(P/G)/A)}function mt(P,A,G,ct){let gt=P.updateRanges;if(gt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,G,ct,A.data);else{gt.sort((Yt,N)=>Yt.start-N.start);let Mt=0;for(let Yt=1;Yt<gt.length;Yt++){let N=gt[Mt],tt=gt[Yt],at=N.start+N.count,pt=dt(tt.start,A.width,4),At=dt(N.start,A.width,4);if(tt.start<=at+1&&pt===At&&dt(tt.start+tt.count-1,A.width,4)===pt)N.count=Math.max(N.count,tt.start+tt.count-N.start);else++Mt,gt[Mt]=tt}gt.length=Mt+1;let j=n.getParameter(t.UNPACK_ROW_LENGTH),nt=n.getParameter(t.UNPACK_SKIP_PIXELS),xt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let Yt=0,N=gt.length;Yt<N;Yt++){let tt=gt[Yt],at=Math.floor(tt.start/4),pt=Math.ceil(tt.count/4),At=at%A.width,Ct=Math.floor(at/A.width),Nt=pt,_t=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,At),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ct),n.texSubImage2D(t.TEXTURE_2D,0,At,Ct,Nt,1,G,ct,A.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,j),n.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(t.UNPACK_SKIP_ROWS,xt)}}function Pt(P,A,G){let ct=t.TEXTURE_2D;if(A.isDataArrayTexture||A.isCompressedArrayTexture)ct=t.TEXTURE_2D_ARRAY;if(A.isData3DTexture)ct=t.TEXTURE_3D;let rt=it(P,A),gt=A.source;n.bindTexture(ct,P.__webglTexture,t.TEXTURE0+G);let Mt=i.get(gt);if(gt.version!==Mt.__version||rt===!0){if(n.activeTexture(t.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let _t=we.getPrimaries(we.workingColorSpace),pe=A.colorSpace===Xs?null:we.getPrimaries(A.colorSpace),Vt=A.colorSpace===Xs||_t===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=S(A.image,!1,s.maxTextureSize);nt=ae(A,nt);let xt=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),N=w(A.internalFormat,xt,Yt,A.normalized,A.colorSpace,A.isVideoTexture);oe(ct,A);let tt,at=A.mipmaps,pt=A.isVideoTexture!==!0,At=Mt.__version===void 0||rt===!0,Ct=gt.dataReady,Nt=x(A,nt);if(A.isDepthTexture){if(N=f(A.format===Bi,A.type),At)if(pt)n.texStorage2D(t.TEXTURE_2D,1,N,nt.width,nt.height);else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,xt,Yt,null)}else if(A.isDataTexture)if(at.length>0){if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Nt,N,at[0].width,at[0].height);for(let _t=0,pe=at.length;_t<pe;_t++)if(tt=at[_t],pt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,tt.width,tt.height,xt,Yt,tt.data)}else n.texImage2D(t.TEXTURE_2D,_t,N,tt.width,tt.height,0,xt,Yt,tt.data);A.generateMipmaps=!1}else if(pt){if(At)n.texStorage2D(t.TEXTURE_2D,Nt,N,nt.width,nt.height);if(Ct)mt(A,nt,xt,Yt)}else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,xt,Yt,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){if(pt&&At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Nt,N,at[0].width,at[0].height,nt.depth);for(let _t=0,pe=at.length;_t<pe;_t++)if(tt=at[_t],A.format!==Oi)if(xt!==null)if(pt){if(Ct)if(A.layerUpdates.size>0){let Vt=Xu(tt.width,tt.height,A.format,A.type);for(let Et of A.layerUpdates){let _e=tt.data.subarray(Et*Vt/tt.data.BYTES_PER_ELEMENT,(Et+1)*Vt/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,Et,tt.width,tt.height,1,xt,_e)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,tt.width,tt.height,nt.depth,xt,tt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_t,N,tt.width,tt.height,nt.depth,0,tt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Ct)n.texSubImage3D(t.TEXTURE_2D_ARRAY,_t,0,0,0,tt.width,tt.height,nt.depth,xt,Yt,tt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,_t,N,tt.width,tt.height,nt.depth,0,xt,Yt,tt.data);if(A.layerUpdates.size>0)A.clearLayerUpdates()}else{if(pt&&At)n.texStorage2D(t.TEXTURE_2D,Nt,N,at[0].width,at[0].height);for(let _t=0,pe=at.length;_t<pe;_t++)if(tt=at[_t],A.format!==Oi)if(xt!==null)if(pt){if(Ct)n.compressedTexSubImage2D(t.TEXTURE_2D,_t,0,0,tt.width,tt.height,xt,tt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,_t,N,tt.width,tt.height,0,tt.data);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(pt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,tt.width,tt.height,xt,Yt,tt.data)}else n.texImage2D(t.TEXTURE_2D,_t,N,tt.width,tt.height,0,xt,Yt,tt.data)}else if(A.isDataArrayTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Nt,N,nt.width,nt.height,nt.depth);if(Ct)if(A.layerUpdates.size>0){let _t=Xu(nt.width,nt.height,A.format,A.type);for(let pe of A.layerUpdates){let Vt=nt.data.subarray(pe*_t/nt.data.BYTES_PER_ELEMENT,(pe+1)*_t/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,pe,nt.width,nt.height,1,xt,Yt,Vt)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Yt,nt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,xt,Yt,nt.data);else if(A.isData3DTexture)if(pt){if(At)n.texStorage3D(t.TEXTURE_3D,Nt,N,nt.width,nt.height,nt.depth);if(Ct)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Yt,nt.data)}else n.texImage3D(t.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,xt,Yt,nt.data);else if(A.isFramebufferTexture){if(At)if(pt)n.texStorage2D(t.TEXTURE_2D,Nt,N,nt.width,nt.height);else{let _t=nt.width,pe=nt.height;for(let Vt=0;Vt<Nt;Vt++)n.texImage2D(t.TEXTURE_2D,Vt,N,_t,pe,0,xt,Yt,null),_t>>=1,pe>>=1}}else if(A.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let _t=t.canvas;if(_t.getAttribute("content")!=="drawable")_t.setAttribute("content","drawable");if(!nt.hasAttribute("drawable"))nt.setAttribute("drawable","");if(nt.parentNode!==_t){_t.appendChild(nt),d.add(A),_t.onpaint=(_e)=>{let Qe=_e.changedElements;for(let Yn of d)if(Qe.includes(Yn.image))Yn.needsUpdate=!0},_t.requestPaint();return}let pe;try{pe=_t.getElementImageDefaultSize(nt)}catch(_e){if(_e.name!=="InvalidStateError")throw _e;_t.requestPaint();return}let Vt=Math.ceil(pe.width),Et=Math.ceil(pe.height);if(Vt===0||Et===0)return;if(At||P.__width!==Vt||P.__height!==Et)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Vt,Et,0,t.RGBA,t.UNSIGNED_BYTE,null),P.__width=Vt,P.__height=Et;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,nt,{width:Vt,height:Et}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(at.length>0){if(pt&&At){let _t=nn(at[0]);n.texStorage2D(t.TEXTURE_2D,Nt,N,_t.width,_t.height)}for(let _t=0,pe=at.length;_t<pe;_t++)if(tt=at[_t],pt){if(Ct)n.texSubImage2D(t.TEXTURE_2D,_t,0,0,xt,Yt,tt)}else n.texImage2D(t.TEXTURE_2D,_t,N,xt,Yt,tt);A.generateMipmaps=!1}else if(pt){if(At){let _t=nn(nt);n.texStorage2D(t.TEXTURE_2D,Nt,N,_t.width,_t.height)}if(Ct)n.texSubImage2D(t.TEXTURE_2D,0,0,0,xt,Yt,nt)}else n.texImage2D(t.TEXTURE_2D,0,N,xt,Yt,nt);if(b(A)&&A.mipmapsAutoUpdate===!0)M(ct);if(Mt.__version=gt.version,A.onUpdate)A.onUpdate(A)}P.__version=A.version}function Dt(P,A,G){if(A.image.length!==6)return;let ct=it(P,A),rt=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+G);let gt=i.get(rt);if(rt.version!==gt.__version||ct===!0){n.activeTexture(t.TEXTURE0+G);let Mt=we.getPrimaries(we.workingColorSpace),j=A.colorSpace===Xs?null:we.getPrimaries(A.colorSpace),nt=A.colorSpace===Xs||Mt===j?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=A.isCompressedTexture||A.image[0].isCompressedTexture,Yt=A.image[0]&&A.image[0].isDataTexture,N=[];for(let Et=0;Et<6;Et++){if(!xt&&!Yt)N[Et]=S(A.image[Et],!0,s.maxCubemapSize);else N[Et]=Yt?A.image[Et].image:A.image[Et];N[Et]=ae(A,N[Et])}let tt=N[0],at=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),At=w(A.internalFormat,at,pt,A.normalized,A.colorSpace),Ct=A.isVideoTexture!==!0,Nt=gt.__version===void 0||ct===!0,_t=rt.dataReady,pe=x(A,tt);oe(t.TEXTURE_CUBE_MAP,A);let Vt;if(A.isDepthTexture){if(At=f(A.format===Bi,A.type),Nt)if(Ct)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,At,tt.width,tt.height);else for(let Et=0;Et<6;Et++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,tt.width,tt.height,0,at,pt,null)}else if(xt){if(Ct&&Nt)n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,At,tt.width,tt.height);for(let Et=0;Et<6;Et++){Vt=N[Et].mipmaps;for(let _e=0;_e<Vt.length;_e++){let Qe=Vt[_e];if(A.format!==Oi)if(at!==null)if(Ct){if(_t)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e,0,0,Qe.width,Qe.height,at,Qe.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e,At,Qe.width,Qe.height,0,Qe.data);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e,0,0,Qe.width,Qe.height,at,pt,Qe.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e,At,Qe.width,Qe.height,0,at,pt,Qe.data)}}}else{if(Vt=A.mipmaps,Ct&&Nt){if(Vt.length>0)pe++;let Et=nn(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,pe,At,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Yt){if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,N[Et].width,N[Et].height,at,pt,N[Et].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,N[Et].width,N[Et].height,0,at,pt,N[Et].data);for(let _e=0;_e<Vt.length;_e++){let Yn=Vt[_e].image[Et].image;if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e+1,0,0,Yn.width,Yn.height,at,pt,Yn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e+1,At,Yn.width,Yn.height,0,at,pt,Yn.data)}}else{if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,at,pt,N[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,at,pt,N[Et]);for(let _e=0;_e<Vt.length;_e++){let Qe=Vt[_e];if(Ct){if(_t)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e+1,0,0,at,pt,Qe.image[Et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_e+1,At,at,pt,Qe.image[Et])}}}if(b(A)&&A.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(gt.__version=rt.version,A.onUpdate)A.onUpdate(A)}P.__version=A.version}function qt(P,A,G,ct,rt,gt){let Mt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),nt=w(G.internalFormat,Mt,j,G.normalized,G.colorSpace),xt=i.get(A),Yt=i.get(G);if(Yt.__renderTarget=A,!xt.__hasExternalTextures){let N=Math.max(1,A.width>>gt),tt=Math.max(1,A.height>>gt);if(rt===t.TEXTURE_3D||rt===t.TEXTURE_2D_ARRAY)n.texImage3D(rt,gt,nt,N,tt,A.depth,0,Mt,j,null);else n.texImage2D(rt,gt,nt,N,tt,0,Mt,j,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,P),De(A))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ct,rt,Yt.__webglTexture,0,yt(A));else if(rt===t.TEXTURE_2D||rt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ct,rt,Yt.__webglTexture,gt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function zt(P,A,G){if(t.bindRenderbuffer(t.RENDERBUFFER,P),A.depthBuffer){let ct=A.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,gt=f(A.stencilBuffer,rt),Mt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(De(A))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(A),gt,A.width,A.height);else if(G)t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(A),gt,A.width,A.height);else t.renderbufferStorage(t.RENDERBUFFER,gt,A.width,A.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Mt,t.RENDERBUFFER,P)}else{let ct=A.textures;for(let rt=0;rt<ct.length;rt++){let gt=ct[rt],Mt=r.convert(gt.format,gt.colorSpace),j=r.convert(gt.type),nt=w(gt.internalFormat,Mt,j,gt.normalized,gt.colorSpace);if(De(A))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(A),nt,A.width,A.height);else if(G)t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(A),nt,A.width,A.height);else t.renderbufferStorage(t.RENDERBUFFER,nt,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function fe(P,A,G){let ct=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(A.depthTexture);rt.__renderTarget=A;let gt=ct?A.depthTexture.image[0]:A.depthTexture.image;if(!rt.__webglTexture||gt.width!==A.width||gt.height!==A.height)gt.width=A.width,gt.height=A.height,A.depthTexture.needsUpdate=!0;if(ct)Tt(A.depthTexture,0);else Lt(A.depthTexture,0);let Mt=rt.__webglTexture,j=yt(A),nt=ct?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,xt=A.depthTexture.format===Bi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===Vs)if(De(A))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xt,nt,Mt,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,xt,nt,Mt,0);else if(A.depthTexture.format===Bi)if(De(A))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xt,nt,Mt,0,j);else t.framebufferTexture2D(t.FRAMEBUFFER,xt,nt,Mt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(P){let A=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(A.__depthDisposeCallback)A.__depthDisposeCallback();if(ct){let rt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),A.__depthDisposeCallback=rt}A.__boundDepthTexture=ct}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ct=0;ct<6;ct++)fe(A.__webglFramebuffer[ct],P,ct);else if(P.texture.mipmaps.length>0)fe(A.__webglFramebuffer[0],P,0);else fe(A.__webglFramebuffer,P,0);else if(G){A.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[ct]),A.__webglDepthbuffer[ct]===void 0)A.__webglDepthbuffer[ct]=t.createRenderbuffer(),zt(A.__webglDepthbuffer[ct],P,!1);else{let rt=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[ct];t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,rt,t.RENDERBUFFER,gt)}}else{if(P.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer);if(A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),zt(A.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,gt),t.framebufferRenderbuffer(t.FRAMEBUFFER,rt,t.RENDERBUFFER,gt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Te(P,A,G){let ct=i.get(P);if(A!==void 0)qt(ct.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(G!==void 0)he(P)}function F(P){let A=P.texture,G=i.get(P),ct=i.get(A);P.addEventListener("dispose",I),y(P);let rt=P.textures,gt=P.isWebGLCubeRenderTarget===!0,Mt=rt.length>1;if(!Mt){if(ct.__webglTexture===void 0)ct.__webglTexture=t.createTexture();ct.__version=A.version,a.memory.textures++}if(gt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let nt=0;nt<A.mipmaps.length;nt++)G.__webglFramebuffer[j][nt]=t.createFramebuffer()}else G.__webglFramebuffer[j]=t.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)G.__webglFramebuffer[j]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(Mt)for(let j=0,nt=rt.length;j<nt;j++){let xt=i.get(rt[j]);if(xt.__webglTexture===void 0)xt.__webglTexture=t.createTexture(),a.memory.textures++}if(P.samples>0&&De(P)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<rt.length;j++){let nt=rt[j];G.__webglColorRenderbuffer[j]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let xt=r.convert(nt.format,nt.colorSpace),Yt=r.convert(nt.type),N=w(nt.internalFormat,xt,Yt,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),tt=yt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,tt,N,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+j,t.RENDERBUFFER,G.__webglColorRenderbuffer[j])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer)G.__webglDepthRenderbuffer=t.createRenderbuffer(),zt(G.__webglDepthRenderbuffer,P,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(gt){n.bindTexture(t.TEXTURE_CUBE_MAP,ct.__webglTexture),oe(t.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)qt(G.__webglFramebuffer[j][nt],P,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt);else qt(G.__webglFramebuffer[j],P,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(b(A))M(t.TEXTURE_CUBE_MAP);else if(A.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1);n.unbindTexture()}else if(Mt){for(let j=0,nt=rt.length;j<nt;j++){let xt=rt[j],Yt=i.get(xt),N=t.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)N=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(N,Yt.__webglTexture),oe(N,xt),qt(G.__webglFramebuffer,P,xt,t.COLOR_ATTACHMENT0+j,N,0),b(xt))M(N)}n.unbindTexture()}else{let j=t.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)j=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(j,ct.__webglTexture),oe(j,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)qt(G.__webglFramebuffer[nt],P,A,t.COLOR_ATTACHMENT0,j,nt);else qt(G.__webglFramebuffer,P,A,t.COLOR_ATTACHMENT0,j,0);if(b(A))M(j);else if(A.mipmaps.length>0)t.texParameteri(j,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1);n.unbindTexture()}if(P.depthBuffer)he(P)}function Xe(P){let A=P.textures;for(let G=0,ct=A.length;G<ct;G++){let rt=A[G];if(b(rt)&&rt.mipmapsAutoUpdate===!0){let gt=T(P),Mt=i.get(rt).__webglTexture;n.bindTexture(gt,Mt),M(gt),n.unbindTexture()}}}let Qt=[];function Je(P){if(P.samples>0){if(De(P)===!1){let{textures:A,width:G,height:ct}=P,rt=t.COLOR_BUFFER_BIT,gt=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Mt=i.get(P),j=A.length>1;if(j)for(let xt=0;xt<A.length;xt++)n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<A.length;xt++){if(P.resolveDepthBuffer){if(P.depthBuffer)rt|=t.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)rt|=t.STENCIL_BUFFER_BIT}if(j){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let Yt=i.get(A[xt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Yt,0)}if(t.blitFramebuffer(0,0,G,ct,0,0,G,ct,rt,t.NEAREST),l===!0){if(Qt.length=0,Qt.push(t.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1)Qt.push(gt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Qt)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),j)for(let xt=0;xt<A.length;xt++){n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let Yt=i.get(A[xt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xt,t.TEXTURE_2D,Yt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function De(P){let A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function te(P){let A=a.render.frame;if(h.get(P)!==A)h.set(P,A),P.update()}function ae(P,A){let{colorSpace:G,format:ct,type:rt}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return A;if(G!==lu&&G!==Xs)if(we.getTransfer(G)===Oe){if(ct!==Oi||rt!==ci)ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else jt("WebGLTextures: Unsupported texture color space:",G);return A}function nn(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)c.width=P.displayWidth,c.height=P.displayHeight;else c.width=P.width,c.height=P.height;return c}this.allocateTextureUnit=Z,this.resetTextureUnits=Q,this.getTextureUnits=wt,this.setTextureUnits=K,this.setTexture2D=Lt,this.setTexture2DArray=Xt,this.setTexture3D=Ft,this.setTextureCube=Tt,this.rebindTextures=Te,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=De,this.dispose=k}function $M(t,e){function n(i,s=Xs){let r,a=we.getTransfer(s);if(i===ci)return t.UNSIGNED_BYTE;if(i===Ah)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===bp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===wp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mp)return t.BYTE;if(i===Sp)return t.SHORT;if(i===Na)return t.UNSIGNED_SHORT;if(i===Th)return t.INT;if(i===us)return t.UNSIGNED_INT;if(i===yi)return t.FLOAT;if(i===Mi)return t.HALF_FLOAT;if(i===Tp)return t.ALPHA;if(i===Ap)return t.RGB;if(i===Oi)return t.RGBA;if(i===Vs)return t.DEPTH_COMPONENT;if(i===Bi)return t.DEPTH_STENCIL;if(i===Ep)return t.RED;if(i===Rh)return t.RED_INTEGER;if(i===Ws)return t.RG;if(i===Ch)return t.RG_INTEGER;if(i===Ph)return t.RGBA_INTEGER;if(i===dl||i===fl||i===pl||i===ml)if(a===Oe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Lh||i===Dh||i===Nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Fh||i===Oh||i===Bh||i===kh||i===gl||i===zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uh||i===Fh)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bh)return r.COMPRESSED_R11_EAC;if(i===kh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gl)return r.COMPRESSED_RG11_EAC;if(i===zh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gh||i===Hh||i===Vh||i===Wh||i===Xh||i===qh||i===$h||i===Yh||i===Zh||i===Jh||i===Kh||i===jh||i===Qh||i===tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tu)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===nu||i===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===eu)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===su||i===ru||i===_l||i===au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Hs)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var YM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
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

}`;class Um{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rl(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:YM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new hi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fm extends ki{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",v=new Um,g={},m=e.getContextAttributes(),S=null,b=null,M=[],T=[],w=new ht,f=null,x=null,y=new Dn;y.viewport=new Ue;let R=new Dn;R.viewport=new Ue;let C=[y,R],I=new Hu,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=M[Z];if(lt===void 0)lt=new Ba,M[Z]=lt;return lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=M[Z];if(lt===void 0)lt=new Ba,M[Z]=lt;return lt.getGripSpace()},this.getHand=function(Z){let lt=M[Z];if(lt===void 0)lt=new Ba,M[Z]=lt;return lt.getHandSpace()};function k(Z){let lt=T.indexOf(Z.inputSource);if(lt===-1)return;let Lt=M[lt];if(Lt!==void 0)Lt.update(Z.inputSource,Z.frame,l||r),Lt.dispatchEvent({type:Z.type,data:Z.inputSource})}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",U);for(let Z=0;Z<M.length;Z++){let lt=T[Z];if(lt===null)continue;T[Z]=null,M[Z].disconnect(lt)}L=null,D=null,v.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(S),u=null,d=null,h=null,i=null,b=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(w.width,w.height,!1),x!==null){let Z=x.camera;Z.fov=x.fov,Z.zoom=x.zoom,Z.updateProjectionMatrix(),x=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){if(s=Z,n.isPresenting===!0)ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){if(a=Z,n.isPresenting===!0)ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&_)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(w),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Kn(u.framebufferWidth,u.framebufferHeight,{format:Oi,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt=null,Xt=null,Ft=null;if(m.depth)Ft=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=m.stencil?Bi:Vs,Xt=m.stencil?Hs:us;let Tt={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Tt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Kn(d.textureWidth,d.textureHeight,{format:Oi,type:ci,depthTexture:new ms(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(Z){for(let lt=0;lt<Z.removed.length;lt++){let Lt=Z.removed[lt],Xt=T.indexOf(Lt);if(Xt>=0)T[Xt]=null,M[Xt].disconnect(Lt)}for(let lt=0;lt<Z.added.length;lt++){let Lt=Z.added[lt],Xt=T.indexOf(Lt);if(Xt===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=T.length){T.push(Lt),Xt=Tt;break}else if(T[Tt]===null){T[Tt]=Lt,Xt=Tt;break}if(Xt===-1)break}let Ft=M[Xt];if(Ft)Ft.connect(Lt)}}function Y(Z,lt){if(lt===null)Z.matrixWorld.copy(Z.matrix);else Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix);Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let{near:lt,far:Lt}=Z;if(v.texture!==null){if(v.depthNear>0)lt=v.depthNear;if(v.depthFar>0)Lt=v.depthFar}if(I.near=R.near=y.near=lt,I.far=R.far=y.far=Lt,L!==I.near||D!==I.far)i.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,D=I.far;I.layers.mask=Z.layers.mask|6,y.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let Xt=Z.parent,Ft=I.cameras;Y(I,Xt);for(let Tt=0;Tt<Ft.length;Tt++)Y(Ft[Tt],Xt);if(I.projectionMatrix.copy(y.projectionMatrix),I.projectionMatrixInverse.copy(y.projectionMatrixInverse),x===null&&Z.isPerspectiveCamera)x={camera:Z,fov:Z.fov,zoom:Z.zoom};V(Z,I,Xt)};function V(Z,lt,Lt){if(Lt===null)Z.matrix.copy(lt.matrixWorld);else Z.matrix.copy(Lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld);if(Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera)Z.fov=Fr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(Z){if(o=Z,d!==null)d.fixedFoveation=Z;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Z},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let Q=null;function wt(Z,lt){if(c=lt.getViewerPose(l||r),p=lt,c!==null){let Lt=c.views;if(u!==null)t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b);let Xt=!1;if(Lt.length!==I.cameras.length)I.cameras.length=0,Xt=!0;for(let ue=0;ue<Lt.length;ue++){let vt=Lt[ue],oe=null;if(u!==null)oe=u.getViewport(vt);else{let dt=h.getViewSubImage(d,vt);if(oe=dt.viewport,ue===0)t.setRenderTargetTextures(b,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(b)}let it=C[ue];if(it===void 0)it=new Dn,it.layers.enable(ue),it.viewport=new Ue,C[ue]=it;if(it.matrix.fromArray(vt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(vt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(oe.x,oe.y,oe.width,oe.height),ue===0)I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(Xt===!0)I.cameras.push(it)}let Ft=i.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let ue=h.getDepthInformation(Lt[0]);if(ue&&ue.isValid&&ue.texture)v.init(ue,i.renderState)}if(Ft&&Ft.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let ue=0;ue<Lt.length;ue++){let vt=Lt[ue].camera;if(vt){let oe=g[vt];if(!oe)oe=new Rl,g[vt]=oe;let it=h.getCameraImage(vt);oe.sourceTexture=it}}}}for(let Lt=0;Lt<M.length;Lt++){let Xt=T[Lt],Ft=M[Lt];if(Xt!==null&&Ft!==void 0)Ft.update(Xt,lt,l||r)}if(Q)Q(Z,lt);if(lt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:lt});p=null}let K=new vm;K.setAnimationLoop(wt),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}}var JM=new Pe,Om=new le;Om.set(-1,0,0,0,1,0,0,0,1);function KM(t,e){function n(g,m){if(g.matrixAutoUpdate===!0)g.updateMatrix();m.value.copy(g.matrix)}function i(g,m){if(m.color.getRGB(g.fogColor.value,Eu(t)),m.isFog)g.fogNear.value=m.near,g.fogFar.value=m.far;else if(m.isFogExp2)g.fogDensity.value=m.density}function s(g,m,S,b,M){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(g,m);else if(m.isMeshLambertMaterial){if(r(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(g,m),d(g,m);else if(m.isMeshPhongMaterial){if(r(g,m),h(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(g,m),u(g,m),m.isMeshPhysicalMaterial)p(g,m,M)}else if(m.isMeshMatcapMaterial)r(g,m),_(g,m);else if(m.isMeshDepthMaterial)r(g,m);else if(m.isMeshDistanceMaterial)r(g,m),v(g,m);else if(m.isMeshNormalMaterial)r(g,m);else if(m.isLineBasicMaterial){if(a(g,m),m.isLineDashedMaterial)o(g,m)}else if(m.isPointsMaterial)l(g,m,S,b);else if(m.isSpriteMaterial)c(g,m);else if(m.isShadowMaterial)g.color.value.copy(m.color),g.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(g,m){if(g.opacity.value=m.opacity,m.color)g.diffuse.value.copy(m.color);if(m.emissive)g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.bumpMap){if(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn)g.bumpScale.value*=-1}if(m.normalMap){if(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn)g.normalScale.value.negate()}if(m.displacementMap)g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias;if(m.emissiveMap)g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform);if(m.specularMap)g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest;let S=e.get(m),{envMap:b,envMapRotation:M}=S;if(b){if(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(JM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(Om);g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio}if(m.lightMap)g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform);if(m.aoMap)g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform)}function a(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map)g.map.value=m.map,n(m.map,g.mapTransform)}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,b){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=b*0.5,m.map)g.map.value=m.map,n(m.map,g.uvTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function c(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,0.0001)}function d(g,m){if(m.gradientMap)g.gradientMap.value=m.gradientMap}function u(g,m){if(g.metalness.value=m.metalness,m.metalnessMap)g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=m.roughness,m.roughnessMap)g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform);if(m.envMap)g.envMapIntensity.value=m.envMapIntensity}function p(g,m,S){if(g.ior.value=m.ior,m.diffuseRoughness>0){if(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(m.sheen>0){if(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform);if(m.sheenRoughnessMap)g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform);if(m.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn)g.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)g.dispersion.value=m.dispersion;if(m.retroreflectivity>0)g.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform);if(m.iridescenceThicknessMap)g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(m.transmission>0){if(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap)g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=m.thickness,m.thicknessMap)g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap)g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform);if(m.specularIntensityMap)g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform)}function _(g,m){if(m.matcap)g.matcap.value=m.matcap}function v(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jM(t,e,n,i){let s={},r={};function a(S,b){let M=b.program;i.uniformBlockBinding(S,M,s[S.id])}function o(S,b){let M=s[S.id];if(M===void 0)_(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",g);let T=b.program;i.updateUBOMapping(S,T);let w=e.render.frame;if(r[S.id]!==w)c(S),r[S.id]=w}function l(S){let b=t.createBuffer(),{__size:M,usage:T}=S;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,M,T),t.bindBuffer(t.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],{uniforms:M,__cache:T}=S;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let w=0,f=M.length;w<f;w++){let x=M[w];if(Array.isArray(x))for(let y=0,R=x.length;y<R;y++)h(x[y],w,y,T);else h(x,w,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(S,b,M,T){if(u(S,b,M,T)===!0){let{__offset:w,value:f}=S;if(Array.isArray(f)){let x=0;for(let y=0;y<f.length;y++){let R=f[y],C=v(R,!0);d(R,S.__data,x),x+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,S.__data)}}function d(S,b,M){if(typeof S==="number"||typeof S==="boolean")b[M]=S;else if(S.isMatrix3)b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0;else if(ArrayBuffer.isView(S))b.set(S.subarray(0,b.length-M),M);else S.toArray(b,M)}function u(S,b,M,T){let w=S.value,f=b+"_"+M;if(Array.isArray(w)){if(T[f]===void 0)T[f]=[];let x=T[f],y=!1;for(let R=0;R<w.length;R++)if(p(w[R],x,R)===!0)y=!0;return y}return p(w,T,f)}function p(S,b,M){if(b[M]===void 0){if(typeof S==="number"||typeof S==="boolean")b[M]=S;else if(ArrayBuffer.isView(S))b[M]=S.slice();else b[M]=S.clone();return!0}else{let T=b[M];if(typeof S==="number"||typeof S==="boolean"){if(T!==S)return b[M]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function _(S){let b=S.uniforms,M=0,T=16;for(let f=0,x=b.length;f<x;f++){let y=Array.isArray(b[f])?b[f]:[b[f]];for(let R=0,C=y.length;R<C;R++){let I=y[R],L=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(b[f])||Array.isArray(I.value),k=M;for(let U=0,Y=L.length;U<Y;U++){let V=L[U],Q=v(V,D),wt=M%T,K=wt%Q.boundary,Z=wt+K;if(M+=K,Z!==0&&T-Z<Q.storage)M+=T-Z;if(U===0)k=M;M+=Q.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((M-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let w=M%T;if(w>0)M+=T-w;return S.__size=M,S.__cache={},this}function v(S,b){let M={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")M.boundary=4,M.storage=4;else if(S.isVector2)M.boundary=8,M.storage=8;else if(S.isVector3||S.isColor)M.boundary=16,M.storage=12;else if(S.isVector4)M.boundary=16,M.storage=16;else if(S.isMatrix3)M.boundary=16,M.storage=48;else if(S.isMatrix4)M.boundary=16,M.storage=64;else if(S.isTexture)ee("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))M.boundary=16,M.storage=S.byteLength;else ee("WebGLRenderer: Unsupported uniform value type.",S);if(b===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function g(S){let b=S.target;b.removeEventListener("dispose",g),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let S in s)t.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var QM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function tS(){if(Si===null)Si=new Ml(QM,16,16,Ws,Mi),Si.name="DFG_LUT",Si.minFilter=Tn,Si.magFilter=Tn,Si.wrapS=hl,Si.wrapT=hl,Si.generateMipmaps=!1,Si.needsUpdate=!0;return Si}class Ju{constructor(t={}){let{canvas:e=Np(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ci}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let _=u,v=new Set([Ph,Ch,Rh]),g=new Set([ci,us,Na,Hs,Ah,Eh]),m=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,w=[],f=[],x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1,C=null,I=null,L=null,D=null;this._outputColorSpace=zr;let k=0,H=0,U=null,Y=-1,V=null,Q=new Ue,wt=new Ue,K=null,Z=new Ot(0),lt=0,{width:Lt,height:Xt}=e,Ft=1,Tt=null,Se=null,ue=new Ue(0,0,Lt,Xt),vt=new Ue(0,0,Lt,Xt),oe=!1,it=new Bs,dt=new bl,mt=!1,Pt=!1,Dt=new Pe,qt=new O,zt=new Ue,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Te(){return U===null?Ft:1}let F=n;function Xe(E,B){return e.getContext(E,B)}let Qt,Je,yt,De,te,ae,nn,P,A,G,ct,rt,gt,Mt,j,nt,xt,Yt,N,tt,at,pt,At;try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Gf}`);if(e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),F===null){if(F=Xe("webgl2",E),F===null)if(Xe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(E){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),jt("WebGLRenderer: "+E.message),E}function Ct(){if(Qt=new uy(F),Qt.init(),at=new $M(F,Qt),Je=new ty(F,Qt,t,at),yt=new XM(F,Qt),Je.reversedDepthBuffer&&d)yt.buffers.depth.setReversed(!0);I=F.createFramebuffer(),L=F.createFramebuffer(),D=F.createFramebuffer(),De=new py(F),te=new IM,ae=new qM(F,Qt,yt,te,Je,at,De),nn=new hy(y),P=new fx(F),pt=new j1(F,P),A=new dy(F,P,De,pt),G=new gy(F,A,P,pt,De),Yt=new my(F,Je,ae),j=new ey(te),ct=new PM(y,nn,Qt,Je,pt,j),rt=new KM(y,te),gt=new DM,Mt=new kM(Qt),xt=new K1(y,nn,yt,G,p,o),nt=new WM(y,G,Je),At=new jM(F,De,Je,yt),N=new Q1(F,Qt,De),tt=new fy(F,Qt,De),De.programs=ct.programs,y.capabilities=Je,y.extensions=Qt,y.properties=te,y.renderLists=gt,y.shadowMap=nt,y.state=yt,y.info=De}if(_!==ci)x=new xy(_,e.width,e.height,a,i,s);let Nt=new Fm(y,F);this.xr=Nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Qt.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=Qt.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(E){if(E===void 0||E===Ft)return;Ft=E,this.setSize(Lt,Xt,!1)},this.getSize=function(E){return E.set(Lt,Xt)},this.setSize=function(E,B,J=!0){if(Nt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Lt=E,Xt=B,e.width=Math.floor(E*Ft),e.height=Math.floor(B*Ft),J===!0)e.style.width=E+"px",e.style.height=B+"px";if(x!==null)x.setSize(e.width,e.height);this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Lt*Ft,Xt*Ft).floor()},this.setDrawingBufferSize=function(E,B,J){if(Lt=E,Xt=B,Ft=J,e.width=Math.floor(E*J),e.height=Math.floor(B*J),x!==null)x.setSize(e.width,e.height);this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===ci){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,B,J,W){if(E.isVector4)ue.set(E.x,E.y,E.z,E.w);else ue.set(E,B,J,W);yt.viewport(Q.copy(ue).multiplyScalar(Te()).round())},this.getScissor=function(E){return E.copy(vt)},this.setScissor=function(E,B,J,W){if(E.isVector4)vt.set(E.x,E.y,E.z,E.w);else vt.set(E,B,J,W);yt.scissor(wt.copy(vt).multiplyScalar(Te()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){yt.setScissorTest(oe=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){Se=E},this.getClearColor=function(E){return E.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,J=!0){let W=0;if(E){let X=!1;if(U!==null){let St=U.texture.format;X=v.has(St)}if(X){let St=U.texture.type,Bt=g.has(St),bt=xt.getClearColor(),It=xt.getClearAlpha(),{r:Zt,g:ie,b:be}=bt;if(Bt)m[0]=Zt,m[1]=ie,m[2]=be,m[3]=It,F.clearBufferuiv(F.COLOR,0,m);else S[0]=Zt,S[1]=ie,S[2]=be,S[3]=It,F.clearBufferiv(F.COLOR,0,S)}else W|=F.COLOR_BUFFER_BIT}if(B)W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){if(e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),x!==null)x.dispose();xt.dispose(),gt.dispose(),Mt.dispose(),ae.dispose(),te.dispose(),nn.dispose(),G.dispose(),A.dispose(),pt.dispose(),At.dispose(),ct.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Wd),Nt.removeEventListener("sessionend",Xd),Cs.stop()};function _t(E){E.preventDefault(),mu("WebGLRenderer: Context Lost."),R=!0}function pe(){mu("WebGLRenderer: Context Restored."),R=!1;let E=De.autoReset,B=nt.enabled,J=nt.autoUpdate,W=nt.needsUpdate,X=nt.type;Ct(),De.autoReset=E,nt.enabled=B,nt.autoUpdate=J,nt.needsUpdate=W,nt.type=X}function Vt(E){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Et(E){let B=E.target;B.removeEventListener("dispose",Et),_e(B)}function _e(E){Qe(E),te.remove(E)}function Qe(E){let B=te.get(E).programs;if(B!==void 0){if(B.forEach(function(J){ct.releaseProgram(J)}),E.isShaderMaterial||E.isNodeMaterial)ct.releaseShaderCache(E)}}this.renderBufferDirect=function(E,B,J,W,X,St){if(B===null)B=fe;let Bt=X.isMesh&&X.matrixWorld.determinantAffine()<0,bt=zg(E,B,J,W,X);yt.setMaterial(W,Bt);let It=J.index,Zt=1;if(W.wireframe===!0){if(It=A.getWireframeAttribute(J),It===void 0)return;Zt=2}let ie=J.drawRange,be=J.attributes.position,Ht=ie.start*Zt,xe=(ie.start+ie.count)*Zt;if(St!==null)Ht=Math.max(Ht,St.start*Zt),xe=Math.min(xe,(St.start+St.count)*Zt);if(It!==null)Ht=Math.max(Ht,0),xe=Math.min(xe,It.count);else if(be!==void 0&&be!==null)Ht=Math.max(Ht,0),xe=Math.min(xe,be.count);let qe=xe-Ht;if(qe<0||qe===1/0)return;pt.setup(X,W,bt,J,It);let Be,Fe=N;if(It!==null)Be=P.get(It),Fe=tt,Fe.setIndex(Be);if(X.isMesh)if(W.wireframe===!0)yt.setLineWidth(W.wireframeLinewidth*Te()),Fe.setMode(F.LINES);else Fe.setMode(F.TRIANGLES);else if(X.isLine){let yn=W.linewidth;if(yn===void 0)yn=1;if(yt.setLineWidth(yn*Te()),X.isLineSegments)Fe.setMode(F.LINES);else if(X.isLineLoop)Fe.setMode(F.LINE_LOOP);else Fe.setMode(F.LINE_STRIP)}else if(X.isPoints)Fe.setMode(F.POINTS);else if(X.isSprite)Fe.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(!Qt.get("WEBGL_multi_draw")){let{_multiDrawStarts:yn,_multiDrawCounts:kt,_multiDrawCount:Cn}=X,Ce=It?P.get(It).bytesPerElement:1,Ps=te.get(W).currentProgram.getUniforms();for(let Mn=0;Mn<Cn;Mn++)Ps.setValue(F,"_gl_DrawID",Mn),Fe.render(yn[Mn]/Ce,kt[Mn])}else Fe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)Fe.renderInstances(Ht,qe,X.count);else if(J.isInstancedBufferGeometry){let yn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,kt=Math.min(J.instanceCount,yn);Fe.renderInstances(Ht,qe,kt)}else Fe.render(Ht,qe)};function Yn(E,B,J,W){if(C!==null&&E.isNodeMaterial)C.setObject(W,E);if(mt===!0)j.setState(E,J,!1);if(E.transparent===!0&&E.side===en&&E.forceSinglePass===!1)E.side=wn,E.needsUpdate=!0,fa(E,B,W),E.side=kr,E.needsUpdate=!0,fa(E,B,W),E.side=en;else fa(E,B,W)}this.compile=function(E,B,J=null){if(J===null)J=E;if(C!==null)C.renderStart(E,B,J);if(T=Mt.get(J),T.init(B),f.push(T),J.traverseVisible(function(X){if(X.isLight&&X.layers.test(B.layers)){if(T.pushLight(X),X.castShadow)T.pushShadow(X)}}),E!==J)E.traverseVisible(function(X){if(X.isLight&&X.layers.test(B.layers)){if(T.pushLight(X),X.castShadow)T.pushShadow(X)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(Pt=this.localClippingEnabled,mt=j.init(this.clippingPlanes,Pt),mt===!0)j.setGlobalState(this.clippingPlanes,B);if(C!==null)nt.render(T.state.shadowsArray,J,B);let W=new Set;if(E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let St=X.material;if(St)if(Array.isArray(St))for(let Bt=0;Bt<St.length;Bt++){let bt=St[Bt];Yn(bt,J,B,X),W.add(bt)}else Yn(St,J,B,X),W.add(St)}),T=f.pop(),C!==null)C.renderEnd();return W},this.compileAsync=function(E,B,J=null){let W=this.compile(E,B,J);return new Promise((X)=>{function St(){if(W.forEach(function(Bt){let It=te.get(Bt).currentProgram;if(It===void 0||It.isReady())W.delete(Bt)}),W.size===0){X(E);return}setTimeout(St,10)}if(Qt.get("KHR_parallel_shader_compile")!==null)St();else setTimeout(St,10)})};let Oc=null;function Bg(E){if(Oc)Oc(E)}function Wd(){Cs.stop()}function Xd(){Cs.start()}let Cs=new vm;if(Cs.setAnimationLoop(Bg),typeof self<"u")Cs.setContext(self);this.setAnimationLoop=function(E){Oc=E,Nt.setAnimationLoop(E),E===null?Cs.stop():Cs.start()},Nt.addEventListener("sessionstart",Wd),Nt.addEventListener("sessionend",Xd),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C!==null)C.renderStart(E,B);let J=Nt.enabled===!0&&Nt.isPresenting===!0,W=x!==null&&(U===null||J)&&x.begin(y,U);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Nt.enabled===!0&&Nt.isPresenting===!0&&(x===null||x.isCompositing()===!1)){if(Nt.cameraAutoUpdate===!0)Nt.updateCamera(B);B=Nt.getCamera()}if(E.isScene===!0)E.onBeforeRender(y,E,B,U);if(T=Mt.get(E,f.length),T.init(B),T.state.textureUnits=ae.getTextureUnits(),f.push(T),Dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)dt.setFromArrayCamera(B);else it.setFromProjectionMatrix(Dt,pu,B.reversedDepth);if(Pt=this.localClippingEnabled,mt=j.init(this.clippingPlanes,Pt),M=gt.get(E,w.length),M.init(),w.push(M),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let Bt=y.xr.getDepthSensingMesh();if(Bt!==null)Bc(Bt,B,-1/0,y.sortObjects)}if(Bc(E,B,0,y.sortObjects),M.finish(),C!==null)C.updateLights(T.state.lightsArray);if(y.sortObjects===!0)M.sort(Tt,Se);if(he=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,he)xt.addToRenderList(M,E);if(this.info.autoReset===!0)this.info.reset();if(mt===!0)j.beginShadows();let X=T.state.shadowsArray;if(nt.render(X,E,B),mt===!0)j.endShadows();if((W&&x.hasRenderPass())===!1){let Bt=M.opaque,bt=M.transmissive;if(T.setupLights(),B.isArrayCamera){let It=B.cameras;if(bt.length>0)for(let Zt=0,ie=It.length;Zt<ie;Zt++){let be=It[Zt];$d(Bt,bt,E,be)}if(he)xt.render(E);for(let Zt=0,ie=It.length;Zt<ie;Zt++){let be=It[Zt];qd(M,E,be,be.viewport)}}else{if(bt.length>0)$d(Bt,bt,E,B);if(he)xt.render(E);qd(M,E,B)}}if(U!==null&&H===0)ae.updateMultisampleRenderTarget(U),ae.updateRenderTargetMipmap(U);if(W)x.end(y);if(E.isScene===!0)E.onAfterRender(y,E,B);if(pt.resetDefaultState(),Y=-1,V=null,f.pop(),f.length>0){if(T=f[f.length-1],ae.setTextureUnits(T.state.textureUnits),mt===!0)j.setGlobalState(y.clippingPlanes,T.state.camera)}else T=null;if(w.pop(),w.length>0)M=w[w.length-1];else M=null;if(C!==null)C.renderEnd()};function Bc(E,B,J,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(B)}else if(E.isLight){if(T.pushLight(E),E.castShadow)T.pushShadow(E)}else if(E.isSprite){let Bt=B.isArrayCamera?dt:it;if(!E.frustumCulled||E.intersectsFrustum(Bt)){if(W)zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Dt);let bt=G.update(E),It=E.material;if(It.visible)M.push(E,bt,It,J,zt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Bt=B.isArrayCamera?dt:it;if(!E.frustumCulled||E.intersectsFrustum(Bt)){let bt=G.update(E),It=E.material;if(W){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();zt.copy(E.boundingSphere.center)}else{if(bt.boundingSphere===null)bt.computeBoundingSphere();zt.copy(bt.boundingSphere.center)}zt.applyMatrix4(E.matrixWorld).applyMatrix4(Dt)}if(Array.isArray(It)){let Zt=bt.groups;for(let ie=0,be=Zt.length;ie<be;ie++){let Ht=Zt[ie],xe=It[Ht.materialIndex];if(xe&&xe.visible)M.push(E,bt,xe,J,zt.z,Ht,B)}}else if(It.visible)M.push(E,bt,It,J,zt.z,null,B)}}}let St=E.children;for(let Bt=0,bt=St.length;Bt<bt;Bt++)Bc(St[Bt],B,J,W)}function qd(E,B,J,W){let{opaque:X,transmissive:St,transparent:Bt}=E;if(T.setupLightsView(J),mt===!0)j.setGlobalState(y.clippingPlanes,J);if(W)yt.viewport(Q.copy(W));if(X.length>0)Ao(X,B,J);if(St.length>0)Ao(St,B,J);if(Bt.length>0)Ao(Bt,B,J);yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function $d(E,B,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let Ht=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Kn(1,1,{generateMipmaps:!0,type:Ht?Mi:ci,minFilter:hs,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let St=T.state.transmissionRenderTarget[W.id],Bt=W.viewport||Q;St.setSize(Bt.z*y.transmissionResolutionScale,Bt.w*y.transmissionResolutionScale);let bt=y.getRenderTarget(),It=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();if(y.setRenderTarget(St),y.getClearColor(Z),lt=y.getClearAlpha(),lt<1)y.setClearColor(16777215,0.5);if(y.clear(),he)xt.render(J);let ie=y.toneMapping;y.toneMapping=vi;let be=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(T.setupLightsView(W),mt===!0)j.setGlobalState(y.clippingPlanes,W);if(Ao(E,J,W),ae.updateMultisampleRenderTarget(St),ae.updateRenderTargetMipmap(St),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let xe=0,qe=B.length;xe<qe;xe++){let Be=B[xe],{object:Fe,geometry:yn,material:kt,group:Cn}=Be;if(kt.side===en&&Fe.layers.test(W.layers)){let Ce=kt.side;kt.side=wn,kt.needsUpdate=!0,Yd(Fe,J,W,yn,kt,Cn),kt.side=Ce,kt.needsUpdate=!0,Ht=!0}}if(Ht===!0)ae.updateMultisampleRenderTarget(St),ae.updateRenderTargetMipmap(St)}if(y.setRenderTarget(bt,It,Zt),y.setClearColor(Z,lt),be!==void 0)W.viewport=be;y.toneMapping=ie}function Ao(E,B,J){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,St=E.length;X<St;X++){let Bt=E[X],{object:bt,geometry:It,group:Zt}=Bt,ie=Bt.material;if(ie.allowOverride===!0&&W!==null)ie=W;if(bt.layers.test(J.layers))Yd(bt,B,J,It,ie,Zt)}}function Yd(E,B,J,W,X,St){if(C!==null&&X.isNodeMaterial)C.setObject(E,X);if(E.onBeforeRender(y,B,J,W,X,St),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(y,B,J,W,E,St),X.transparent===!0&&X.side===en&&X.forceSinglePass===!1)X.side=wn,X.needsUpdate=!0,y.renderBufferDirect(J,B,W,X,E,St),X.side=kr,X.needsUpdate=!0,y.renderBufferDirect(J,B,W,X,E,St),X.side=en;else y.renderBufferDirect(J,B,W,X,E,St);E.onAfterRender(y,B,J,W,X,St)}function Zd(E){let B=0;for(let J of E)if(J.texture!==null)B++;return B}function fa(E,B,J){if(B.isScene!==!0)B=fe;let W=te.get(E),X=T.state.lights,St=T.state.shadowsArray,Bt=X.state.version,bt=ct.getParameters(E,X.state,St,B,J,T.state.lightProbeGridArray),It=ct.getProgramCacheKey(bt),Zt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(W.envMap=nn.get(E.envMap||W.environment,ie),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Zt===void 0)E.addEventListener("dispose",Et),Zt=new Map,W.programs=Zt,W.programVariants=new Map;let be=Zt.get(It);if(be!==void 0){if(W.currentProgram===be&&W.lightsStateVersion===Bt)return Kd(E,bt),be}else{if(bt.uniforms=ct.getUniforms(E),C!==null&&E.isNodeMaterial)C.build(E,J,bt);E.onBeforeCompile(bt,y),be=ct.acquireProgram(bt,It),Zt.set(It,be),W.uniforms=bt.uniforms}let Ht=W.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Ht.clippingPlanes=j.uniform;if(Kd(E,bt),W.needsLights=Hg(E),W.lightsStateVersion=Bt,W.needsLights)Ht.ambientLightColor.value=X.state.ambient,Ht.sunLights.value=X.state.sun,Ht.sunLightShadows.value=X.state.sunShadow,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.sunShadowMatrix.value=X.state.sunShadowMatrix,Ht.sunShadowCascade.value=X.state.sunShadowCascade,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix;return W.numLightProbeGrids=Zd(T.state.lightProbeGridArray),W.currentProgram=be,W.uniformsList=null,be}function kg(E,B,J,W,X){let St=te.get(E),Bt=St.currentProgram.id+","+W+","+X,bt=St.programVariants.get(Bt);if(bt===void 0)bt=fa(E,B,J),St.programVariants.set(Bt,bt);else St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=W,St.toneMapping=X;return bt}function Jd(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ka.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Kd(E,B){let J=te.get(E);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function zg(E,B,J,W,X){if(B.isScene!==!0)B=fe;ae.resetTextureUnits();let St=B.fog,Bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,bt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:we.workingColorSpace,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Zt=nn.get(W.envMap||Bt,It),ie=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,be=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ht=!!J.morphAttributes.position,xe=!!J.morphAttributes.normal,qe=!!J.morphAttributes.color,Be=vi;if(W.toneMapped){if(U===null||U.isXRRenderTarget===!0)Be=y.toneMapping}let Fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yn=Fe!==void 0?Fe.length:0,kt=te.get(W),Cn=T.state.lights;if(mt===!0){if(Pt===!0||E!==V){let He=E===V&&W.id===Y;j.setState(W,E,He)}}let Ce=!1,Ps=!1;if(W.version===kt.__version){if(kt.needsLights&&kt.lightsStateVersion!==Cn.state.version)Ce=!0;else if(X.isBatchedMesh&&kt.batching===!1)Ce=!0;else if(!X.isBatchedMesh&&kt.batching===!0)Ce=!0;else if(X.isBatchedMesh&&kt.batchingColor===!0&&X._colorsTexture===null)Ce=!0;else if(X.isBatchedMesh&&kt.batchingColor===!1&&X._colorsTexture!==null)Ce=!0;else if(X.isInstancedMesh&&kt.instancing===!1)Ce=!0;else if(!X.isInstancedMesh&&kt.instancing===!0)Ce=!0;else if(X.isSkinnedMesh&&kt.skinning===!1)Ce=!0;else if(!X.isSkinnedMesh&&kt.skinning===!0)Ce=!0;else if(X.isInstancedMesh&&kt.instancingColor===!0&&X.instanceColor===null)Ce=!0;else if(X.isInstancedMesh&&kt.instancingColor===!1&&X.instanceColor!==null)Ce=!0;else if(X.isInstancedMesh&&kt.instancingMorph===!0&&X.morphTexture===null)Ce=!0;else if(X.isInstancedMesh&&kt.instancingMorph===!1&&X.morphTexture!==null)Ce=!0;else if(kt.envMap!==Zt)Ce=!0;else if(W.fog===!0&&kt.fog!==St)Ce=!0;else if(kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==j.numPlanes||kt.numIntersection!==j.numIntersection))Ce=!0;else if(kt.vertexAlphas!==ie)Ce=!0;else if(kt.vertexTangents!==be)Ce=!0;else if(kt.morphTargets!==Ht)Ce=!0;else if(kt.morphNormals!==xe)Ce=!0;else if(kt.morphColors!==qe)Ce=!0;else if(kt.morphTargetsCount!==yn)Ce=!0;else if(kt.numLightProbeGrids!==Zd(T.state.lightProbeGridArray))Ce=!0;else if(kt.outputColorSpace!==bt||kt.toneMapping!==Be)Ps=!0}else Ce=!0,kt.__version=W.version;let Mn=kt.currentProgram;if(Ce===!0||Ps===!0){if(Mn=Ps===!0?kg(W,B,X,bt,Be):fa(W,B,X),C&&W.isNodeMaterial)C.onUpdateProgram(W,Mn,kt)}let Eo=!1,ns=!1,Is=!1,Ee=Mn.getUniforms(),hn=kt.uniforms;if(yt.useProgram(Mn.program))Eo=!0,ns=!0,Is=!0;if(W.id!==Y)Y=W.id,ns=!0;if(Eo||V!==E){if(yt.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();Ee.setValue(F,"projectionMatrix",E.projectionMatrix),Ee.setValue(F,"viewMatrix",E.matrixWorldInverse);let sn=Ee.map.cameraPosition;if(sn!==void 0)sn.setValue(F,qt.setFromMatrixPosition(E.matrixWorld));if(Je.logarithmicDepthBuffer)Ee.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)Ee.setValue(F,"isOrthographic",E.isOrthographicCamera===!0);if(V!==E)V=E,ns=!0,Is=!0}if(kt.needsLights){if(Cn.state.sunShadowMap.length>0)Ee.setValue(F,"sunShadowMap",Cn.state.sunShadowMap,ae);if(Cn.state.directionalShadowMap.length>0)Ee.setValue(F,"directionalShadowMap",Cn.state.directionalShadowMap,ae);if(Cn.state.spotShadowMap.length>0)Ee.setValue(F,"spotShadowMap",Cn.state.spotShadowMap,ae);if(Cn.state.pointShadowMap.length>0)Ee.setValue(F,"pointShadowMap",Cn.state.pointShadowMap,ae)}if(X.isSkinnedMesh){Ee.setOptional(F,X,"bindMatrix"),Ee.setOptional(F,X,"bindMatrixInverse");let He=X.skeleton;if(He){if(He.boneTexture===null)He.computeBoneTexture();Ee.setValue(F,"boneTexture",He.boneTexture,ae)}}if(X.isBatchedMesh){if(Ee.setOptional(F,X,"batchingTexture"),Ee.setValue(F,"batchingTexture",X._matricesTexture,ae),Ee.setOptional(F,X,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",X._indirectTexture,ae),Ee.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null)Ee.setValue(F,"batchingColorTexture",X._colorsTexture,ae)}let si=J.morphAttributes;if(si.position!==void 0||si.normal!==void 0||si.color!==void 0)Yt.update(X,J,Mn);if(ns||kt.receiveShadow!==X.receiveShadow)kt.receiveShadow=X.receiveShadow,Ee.setValue(F,"receiveShadow",X.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null)hn.envMapIntensity.value=B.environmentIntensity;if(hn.dfgLUT!==void 0)hn.dfgLUT.value=tS();if(ns){if(Ee.setValue(F,"toneMappingExposure",y.toneMappingExposure),kt.needsLights)Gg(hn,Is);if(St&&W.fog===!0)rt.refreshFogUniforms(hn,St);if(rt.refreshMaterialUniforms(hn,W,Ft,Xt,T.state.transmissionRenderTarget[E.id]),kt.needsLights&&kt.numLightProbeGrids>0){let He=b,sn=0;for(let mi of T.state.lightProbeGridArray){if(mi.texture===null)continue;He.textures[sn]=mi.texture,He.min[sn]=mi.boundingBox.min,He.max[sn]=mi.boundingBox.max,He.resolution[sn]=mi.resolution,He.intensity[sn]=mi.intensity,sn++}for(let mi in He)He[mi].length=sn;hn.probesSH.value=He.textures,hn.probesMin.value=He.min,hn.probesMax.value=He.max,hn.probesResolution.value=He.resolution,hn.probesIntensity.value=He.intensity}Ka.upload(F,Jd(kt),hn,ae)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Ka.upload(F,Jd(kt),hn,ae),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)Ee.setValue(F,"center",X.center);if(Ee.setValue(F,"modelViewMatrix",X.modelViewMatrix),Ee.setValue(F,"normalMatrix",X.normalMatrix),Ee.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let He=W.uniformsGroups;for(let sn=0,mi=He.length;sn<mi;sn++){let Qd=He[sn];At.update(Qd,Mn),At.bind(Qd,Mn)}}return Mn}function Gg(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Hg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,B,J){let W=te.get(E);if(W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;te.get(E.texture).__webglTexture=B,te.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let J=te.get(E);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,J=0){U=E,k=B,H=J;let W=null,X=!1,St=!1;if(E){let bt=te.get(E);if(bt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(F.FRAMEBUFFER,bt.__webglFramebuffer),Q.copy(E.viewport),wt.copy(E.scissor),K=E.scissorTest,yt.viewport(Q),yt.scissor(wt),yt.setScissorTest(K),Y=-1;return}else if(bt.__webglFramebuffer===void 0)ae.setupRenderTarget(E);else if(bt.__hasExternalTextures)ae.rebindTextures(E,te.get(E.texture).__webglTexture,te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(bt.__boundDepthTexture!==ie){if(ie!==null&&te.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(E)}}let It=E.texture;if(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)St=!0;let Zt=te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Zt[B]))W=Zt[B][J];else W=Zt[B];X=!0}else if(E.samples>0&&ae.useMultisampledRTT(E)===!1)W=te.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Zt))W=Zt[J];else W=Zt;Q.copy(E.viewport),wt.copy(E.scissor),K=E.scissorTest}else Q.copy(ue).multiplyScalar(Ft).round(),wt.copy(vt).multiplyScalar(Ft).round(),K=oe;if(J!==0)W=I;if(yt.bindFramebuffer(F.FRAMEBUFFER,W))yt.drawBuffers(E,W);if(yt.viewport(Q),yt.scissor(wt),yt.setScissorTest(K),X){let bt=te.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,J)}else if(St){let bt=B;for(let It=0;It<E.textures.length;It++){let Zt=te.get(E.textures[It]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+It,Zt.__webglTexture,J,bt)}}else if(E!==null&&J!==0){let bt=te.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,J)}Y=-1};function jd(E){let B=te.get(E);if(B.__readFormat!==E.format||B.__readType!==E.type)B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Je.textureFormatReadable(E.format),B.__typeReadable=Je.textureTypeReadable(E.type);return B}if(this.readRenderTargetPixels=function(E,B,J,W,X,St,Bt,bt=0){if(!(E&&E.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0)It=It[Bt];if(Array.isArray(It))It=It[0];if(It){let Zt=yt.getBoundFramebuffer(F.READ_FRAMEBUFFER);yt.bindFramebuffer(F.READ_FRAMEBUFFER,It);try{let ie=E.textures[bt],{format:be,type:Ht}=ie;if(E.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+bt);let xe=jd(ie);if(xe.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=E.width-W&&(J>=0&&J<=E.height-X))F.readPixels(B,J,W,X,at.convert(be),at.convert(Ht),St)}finally{yt.bindFramebuffer(F.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(E,B,J,W,X,St,Bt,bt=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0)It=It[Bt];if(Array.isArray(It))It=It[0];if(It)if(B>=0&&B<=E.width-W&&(J>=0&&J<=E.height-X)){let Zt=yt.getBoundFramebuffer(F.READ_FRAMEBUFFER);yt.bindFramebuffer(F.READ_FRAMEBUFFER,It);let ie=E.textures[bt],{format:be,type:Ht}=ie;if(E.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+bt);let xe=jd(ie);if(xe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,qe),F.bufferData(F.PIXEL_PACK_BUFFER,St.byteLength,F.STREAM_READ),F.readPixels(B,J,W,X,at.convert(be),at.convert(Ht),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(F.READ_FRAMEBUFFER,Zt);let Be=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Fp(F,Be,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,St),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(qe),F.deleteSync(Be),St}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,J=0){let W=Math.pow(2,-J),X=Math.floor(E.image.width*W),St=Math.floor(E.image.height*W),Bt=B!==null?B.x:0,bt=B!==null?B.y:0;ae.setTexture2D(E,0),yt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Bt,bt,X,St),yt.unbindTexture()},this.copyTextureToTexture=function(E,B,J=null,W=null,X=0,St=0){let Bt,bt,It,Zt,ie,be,Ht,xe,qe,Be=E.isCompressedTexture?E.mipmaps[St]:E.image;if(J!==null)Bt=J.max.x-J.min.x,bt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Zt=J.min.x,ie=J.min.y,be=J.isBox3?J.min.z:0;else{let Ee=Math.pow(2,-X);if(Bt=Math.floor(E.width*Ee),bt=Math.floor(E.height*Ee),E.isDataArrayTexture)It=Be.depth;else if(E.isData3DTexture)It=Math.floor(Be.depth*Ee);else It=1;Zt=0,ie=0,be=0}if(W!==null)Ht=W.x,xe=W.y,qe=W.z;else Ht=0,xe=0,qe=0;let Fe=at.convert(B.format),yn=at.convert(B.type),kt;if(B.isData3DTexture)ae.setTexture3D(B,0),kt=F.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)ae.setTexture2DArray(B,0),kt=F.TEXTURE_2D_ARRAY;else ae.setTexture2D(B,0),kt=F.TEXTURE_2D;yt.activeTexture(F.TEXTURE0),yt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),yt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),yt.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Cn=yt.getParameter(F.UNPACK_ROW_LENGTH),Ce=yt.getParameter(F.UNPACK_IMAGE_HEIGHT),Ps=yt.getParameter(F.UNPACK_SKIP_PIXELS),Mn=yt.getParameter(F.UNPACK_SKIP_ROWS),Eo=yt.getParameter(F.UNPACK_SKIP_IMAGES);yt.pixelStorei(F.UNPACK_ROW_LENGTH,Be.width),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Be.height),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,Zt),yt.pixelStorei(F.UNPACK_SKIP_ROWS,ie),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,be);let ns=E.isDataArrayTexture||E.isData3DTexture,Is=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Ee=te.get(E),hn=te.get(B),si=te.get(Ee.__renderTarget),He=te.get(hn.__renderTarget);yt.bindFramebuffer(F.READ_FRAMEBUFFER,si.__webglFramebuffer),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let sn=0;sn<It;sn++){if(ns)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.get(E).__webglTexture,X,be+sn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.get(B).__webglTexture,St,qe+sn);F.blitFramebuffer(Zt,ie,Zt+Bt,ie+bt,Ht,xe,Ht+Bt,xe+bt,F.DEPTH_BUFFER_BIT,F.NEAREST)}yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||te.has(E)){let Ee=te.get(E),hn=te.get(B);yt.bindFramebuffer(F.READ_FRAMEBUFFER,L),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let si=0;si<It;si++){if(ns)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,X,be+si);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,X);if(Is)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,St,qe+si);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,St);if(X!==0)F.blitFramebuffer(Zt,ie,Zt+Bt,ie+bt,Ht,xe,Ht+Bt,xe+bt,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Is)F.copyTexSubImage3D(kt,St,Ht,xe,qe+si,Zt,ie,Bt,bt);else F.copyTexSubImage2D(kt,St,Ht,xe,Zt,ie,Bt,bt)}yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Is)if(E.isDataTexture||E.isData3DTexture)F.texSubImage3D(kt,St,Ht,xe,qe,Bt,bt,It,Fe,yn,Be.data);else if(B.isCompressedArrayTexture)F.compressedTexSubImage3D(kt,St,Ht,xe,qe,Be.width,Be.height,It,Fe,Be.data);else F.texSubImage3D(kt,St,Ht,xe,qe,Bt,bt,It,Fe,yn,Be);else if(E.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,St,Ht,xe,Bt,bt,Fe,yn,Be.data);else if(E.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,St,Ht,xe,Be.width,Be.height,Fe,Be.data);else F.texSubImage2D(F.TEXTURE_2D,St,Ht,xe,Bt,bt,Fe,yn,Be);if(yt.pixelStorei(F.UNPACK_ROW_LENGTH,Cn),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ps),yt.pixelStorei(F.UNPACK_SKIP_ROWS,Mn),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,Eo),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)F.generateMipmap(kt);yt.unbindTexture()},this.initRenderTarget=function(E){if(te.get(E).__webglFramebuffer===void 0)ae.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)ae.setTextureCube(E,0);else if(E.isData3DTexture)ae.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)ae.setTexture2DArray(E,0);else ae.setTexture2D(E,0);yt.unbindTexture()},this.resetState=function(){k=0,H=0,U=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}var eS=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Ku=2.7,ja=Math.PI/2,Jr=(t,e,n)=>Math.exp(-(((t-e)/n)**2));function km(t){let e=t.P,n=t.cap??0.74,i=t.capE??2.5,s=e.at(-1)[0],r=t.mouth,a=(b,M)=>{for(let T=0;T<e.length-1;T++)if(b<=e[T+1][0]){let w=(b-e[T][0])/(e[T+1][0]-e[T][0]),f=e[Math.max(0,T-1)][M],x=e[T][M],y=e[T+1][M],R=e[Math.min(e.length-1,T+2)][M];return 0.5*(2*x+(y-f)*w+(2*f-5*x+4*y-R)*w*w+(3*x-f-3*y+R)*w*w*w)}return e.at(-1)[M]},o=(b)=>b<n?Math.pow(Math.max(0,1-Math.pow(1-b/n,i)),1/i):1,l=(b,M)=>{let T=o(b),w=a(b,2)*T,f=a(b,3)*T,x=a(b,4),y=Math.cos(M),R=Math.sin(M),C=f*Math.sign(y)*Math.pow(Math.abs(y),2/x),I=w*Math.sign(R)*Math.pow(Math.abs(R),2/x);if(R<0&&t.flat)I*=t.flat;if(R>0.5&&t.hump)I+=t.hump(b)*(R-0.5)*2;if(R<0&&b<2.7&&t.tuck){let L=-R*Math.max(0,1-(b/2.7)**3);C*=1-t.tuck*L,I*=1-t.tuck*0.37*L}return[2.7-b,a(b,1)+I,C]},{x:c,y:h,dip:d,rise:u}=r,p=(b)=>{let M=eS((b-c)/1.85);return h-d*Math.sin(Math.min(1,M*1.25)*ja)+u*M*M},_=(b,M,T=-ja,w=0.8)=>{for(let f=0;f<40;f++){let x=(T+w)/2;l(b,x)[1]<M?T=x:w=x}return(T+w)/2},v=(b)=>{let M=p(2.7-b);return l(b,-ja)[1]>=M?-ja:_(b,M)},g=0.001,m=1.2;for(let b=0;b<40;b++){let M=(g+m)/2;l(M,-ja)[1]>=p(2.7-M)?g=M:m=M}return{surf:l,prof:a,nrm:(b,M)=>{if(b<0.0001)return[1,0,0];let T=0.001,w=l(b+T,M),f=l(Math.max(0,b-T),M),x=l(b,M+T),y=l(b,M-T),R=[0,1,2].map((H)=>f[H]-w[H]),C=[0,1,2].map((H)=>x[H]-y[H]),I=[R[1]*C[2]-R[2]*C[1],R[2]*C[0]-R[0]*C[2],R[0]*C[1]-R[1]*C[0]],L=Math.hypot(...I)||1,D=l(b,M),k=I[1]*(D[1]-a(b,1))+I[2]*D[2]<0?-1:1;return I.map((H)=>H/L*k)},lipA:v,angleAt:_,XC:c,YC:h,S0:m,SC:2.7-c,LEN:s,CAP:n}}var nS=[[0,0.1,1.1,0.92,2.9],[0.6,0.1,1.18,1,2.9],[1.3,0.08,1.26,1.1,2.7],[2.1,0.02,1.3,1.18,2.45],[2.9,-0.02,1.27,1.18,2.2],[3.6,0,1.12,1.05,2.1],[4.2,0.06,0.9,0.82,2],[4.8,0.13,0.64,0.55,2],[5.4,0.19,0.42,0.34,2],[6,0.23,0.27,0.21,2],[6.6,0.25,0.19,0.13,2]],iS=(t)=>0.15*Jr(t,4.35,0.24)+0.07*Jr(t,4.85,0.15)+0.045*Jr(t,5.2,0.12),Vi={pattern:"sperm",shape:{P:nS,hump:iS,tuck:0.16,mouth:{x:0.74,y:-0.55,dip:0.27,rise:0.07}},eye:[0.62,-0.06,1],line:[-0.1,-0.36],blush:[0.18,-0.46],fin:[-0.3,-0.66,0.92,1,1],top:"#2a7cc4",deep:"#123f7c",belly:"#e8f4f6",lid:"#2f80c2",brow:"#0d2c52",iris:["#0d6b9e","#1accdb"],rim:"#7af6ff",scale:1},sS=[[0,-0.34,2.02,2.06,2],[0.5,-0.34,2.02,2.06,2],[1.1,-0.34,2.02,2.06,2],[1.7,-0.34,2.02,2.06,2],[2.15,-0.34,2.02,2.06,2],[2.7,-0.34,1.961,2,2],[3.2,-0.34,1.797,1.833,2],[3.6,-0.34,1.568,1.599,2],[3.95,-0.34,1.257,1.282,2],[4.2,-0.34,0.916,0.934,2],[4.38,-0.4,0.495,0.504,2],[4.6,-0.4,0.18,0.22,2],[4.95,-0.4,0.1,0.12,2]],Bm={...Vi,pattern:"knit",shape:{P:sS,cap:2.15,capE:2,flat:0.62,mouth:{x:0.55,y:-0.66,dip:0.05,rise:0.03}},eye:[1.98,-0.02,0.82],eyeYaw:0.8,line:[0,-0.64],blush:[1.6,-0.38],fin:[0.72,-0.62,1.88,0.42,1.6],tail:[-1.86,-0.34,0.62],vent:2,bead:!0,ring:!0,dx:-0.55,mag:1,belly:"#f0dcc0",arc:"#101820",rim:"#dff4ff"},zm={knitA:{...Bm,top:"#a9c9ee",deep:"#7fa6d8",lid:"#a5c5ea",brow:"#5f82ad",lip:"#e9d6ba"},knitB:{...Bm,top:"#4a86d6",deep:"#2456a4",lid:"#376fbe",brow:"#16386e",lip:"#ead7bb"},sperm:Vi,calf:{...Vi,top:"#5aa9dc",deep:"#3578b8",lid:"#57a3d8",brow:"#1f4f80"},orca:{...Vi,pattern:"orca",shape:{P:[[0,0.02,0.66,0.62,2.2],[0.5,0.04,0.82,0.78,2.2],[1.2,0.07,1,0.97,2.1],[2,0.08,1.15,1.11,2.05],[2.9,0.06,1.2,1.13,2],[3.7,0.06,1.08,0.98,2],[4.4,0.1,0.82,0.72,2],[5.1,0.15,0.54,0.44,2],[5.8,0.2,0.33,0.25,2],[6.6,0.23,0.19,0.13,2]],cap:1,capE:2.15,mouth:{x:0.98,y:-0.3,dip:0.22,rise:0.1}},eye:[0.86,0.1,0.82],line:[-0.05,-0.5],blush:[0.45,-0.3],fin:[-0.25,-0.62,0.9,1.05,1.5],dorsal:[-0.7,1.02,1.12,0.7],top:"#2b3a4c",deep:"#0a1019",belly:"#f4fafb",lid:"#1c2836",brow:"#6d8294",lip:"#05080d",arc:"#d8ecf6",rim:"#86d8ff"},narwhal:{...Vi,pattern:"narwhal",shape:{P:[[0,0.08,0.74,0.72,2.1],[0.5,0.1,0.88,0.85,2.1],[1.2,0.09,1,0.98,2.1],[2.1,0.05,1.08,1.07,2],[3,0.03,1.03,1,2],[3.9,0.06,0.84,0.78,2],[4.7,0.11,0.59,0.51,2],[5.6,0.17,0.35,0.27,2],[6.6,0.22,0.19,0.13,2]],cap:0.92,capE:2.2,mouth:{x:1.22,y:-0.32,dip:0.17,rise:0.12}},eye:[0.98,0.08,0.8],line:[-0.08,-0.4],blush:[0.62,-0.26],fin:[-0.15,-0.6,0.86,0.72,1.1],tusk:!0,top:"#9db4c4",deep:"#5d7a90",belly:"#f3f8f8",lid:"#8aa4b6",brow:"#2c3d4c",rim:"#b8f4ff"},humpback:{...Vi,pattern:"humpback",shape:{P:[[0,-0.1,0.6,0.78,2.4],[0.6,-0.08,0.8,0.92,2.4],[1.4,-0.02,1.02,1.05,2.3],[2.2,0.02,1.2,1.17,2.1],[3,0.02,1.23,1.18,2],[3.8,0.05,1.06,0.98,2],[4.5,0.1,0.78,0.68,2],[5.2,0.16,0.5,0.41,2],[5.9,0.21,0.31,0.24,2],[6.6,0.24,0.19,0.13,2]],cap:0.98,capE:2.3,hump:(t)=>0.16*Jr(t,4.15,0.3)+0.05*Jr(t,4.8,0.16),mouth:{x:0.66,y:-0.42,dip:0.1,rise:0.34}},eye:[0.5,0,0.86],line:[-0.02,-0.3],blush:[0.1,-0.36],fin:[-0.1,-0.6,0.95,2.05,1],knobs:!0,top:"#4b6078",deep:"#1b2738",belly:"#eef3f2",lid:"#40546b",brow:"#8b9db0",lip:"#0c121b",arc:"#e2f0f7",rim:"#8fe4ff"},blue:{...Vi,pattern:"blue",shape:{P:[[0,-0.08,0.5,0.82,2.4],[0.8,-0.05,0.72,1.02,2.4],[1.8,0,0.95,1.12,2.2],[2.8,0.02,1.04,1.1,2.1],[3.7,0.04,0.92,0.92,2],[4.5,0.09,0.68,0.64,2],[5.3,0.15,0.44,0.38,2],[6,0.2,0.28,0.22,2],[6.6,0.23,0.18,0.13,2]],cap:1.1,capE:2.3,hump:(t)=>0.13*Jr(t,4.9,0.16),mouth:{x:0.6,y:-0.32,dip:0.05,rise:0.27}},eye:[0.46,0.03,0.74],line:[-0.02,-0.24],blush:[0.08,-0.26],fin:[-0.2,-0.52,0.92,1.15,0.9],top:"#7fb2d2",deep:"#3f769d",belly:"#dfeadf",lid:"#6ba0c2",brow:"#183a52",rim:"#a6f0ff",scale:1.08},white:{...Vi,pattern:"white",shape:{...Vi.shape},top:"#eef2f4",deep:"#a9bccb",belly:"#fbfaf5",lid:"#d3dde4",brow:"#4b5b68",iris:["#0d6b9e","#1accdb"],rim:"#d8fbff",scale:1.06}};var ju=new WeakMap,rS=new O(0,0,1),Qs=Fa.smoothstep,td=[{n:"Мель",a:"#35c4d8",b:"#1180b4",c:"#0a4a80"},{n:"Голубая глубина",a:"#25a9d4",b:"#0c5f9f",c:"#083262"},{n:"Сумерки",a:"#1f6fb8",b:"#123f86",c:"#0a1f4d"},{n:"Полночь",a:"#28408f",b:"#17235c",c:"#080f30"},{n:"Бездна",a:"#23246a",b:"#101440",c:"#04061a"},{n:"Дно",a:"#1c1a52",b:"#0c0d30",c:"#030412"}],Gm=(t)=>122*Math.exp(-1.36*t),Qu=(t)=>t<=0.04045?t/12.92:((t+0.055)/1.055)**2.4,aS=(t)=>t>=1?1:t<=0.0031308?t*12.92:1.055*t**0.4166666666666667-0.055,Wm=(t,e,n)=>0.2126*t+0.7152*e+0.0722*n,Hm=(t,e)=>{let n=-4,i=2.5;for(let s=0;s<16;s++){let r=(n+i)/2,a=Math.exp(r),o=0;for(let l of t)o+=aS(l*a);o*255/t.length<e?n=r:i=r}return Math.exp((n+i)/2)},Xm=(t,e)=>1-0.38*Math.hypot((t-0.5)*0.95,(e-0.5)*1.05)**2.2;function oS(t,e){let n=document.createElement("canvas"),s=t.width/t.height,r=s/e,[a,o,l,c]=r<1?[0,1,0.225*(1-r),0.225*(1-r)+r]:[0.5-0.5/r,0.5+0.5/r,0,1],{width:h,height:d}=t;n.width=n.height=16;let u=n.getContext("2d",{willReadFrequently:!0});u.imageSmoothingQuality="high",u.drawImage(t,a*h,(1-c)*d,(o-a)*h,(c-l)*d,0,0,16,16);let p=u.getImageData(0,0,16,16).data,_=[];for(let v=0;v<p.length;v+=4){let g=v/4;_.push(Wm(Qu(p[v]/255),Qu(p[v+1]/255),Qu(p[v+2]/255))*Xm((g%16+0.5)/16,1-((g/16|0)+0.5)/16))}return _}var Vm=td.map((t)=>({a:new Ot(t.a),b:new Ot(t.b),c:new Ot(t.c)}));class $l{constructor(t,e,n,i,s){let r=this.mesh=new Sl(e,n,i);r.instanceMatrix.setUsage(Gr),r.frustumCulled=r.visible=!1,r.count=0,this.tint=new os(new Float32Array(4*i),4).setUsage(Gr),e.setAttribute("tint",this.tint),t.add(r),this.items=Array.from({length:i},()=>({p:new O,v:new O,c:new Ot,life:0,t:null,k:0,delay:0,source:null})),this.next=0,this.obj=new _n,this.animate=s}add(t,e,n,i,s=null){let r=this.items[this.next];return this.next=(this.next+1)%this.items.length,r.p.copy(t),r.c.set(e),r.k=n,r.life=i,r.t=s,this.mesh.visible=!0,r}update(t){let e=this.mesh,n=this.obj;if(!e.visible)return;e.count=0;for(let i of this.items){if(!i.life)continue;let s=(t-(i.t??=t))/i.life;if(s>=1){i.life=0,i.source=null;continue}let r=this.animate(n,i,s);n.updateMatrix(),e.setMatrixAt(e.count,n.matrix),this.tint.setXYZW(e.count++,i.c.r,i.c.g,i.c.b,r)}if(e.visible=e.count>0,e.visible)e.instanceMatrix.needsUpdate=this.tint.needsUpdate=!0}}function lS(t,e,n){let i=Math.max(0,(n-e.delay)/(1-e.delay)),s=1-Qs(i,0.67,1),r=e.k*(0.45+0.55*s);return t.position.copy(e.p).addScaledVector(e.v,i*(2-i)),t.position.y=e.p.y+e.v.y*4*i*(1-i),t.scale.set(r,r*(1+0.85*(1-i)**4),r),s*Qs(i,0,0.05)}function cS(t,e,n){if(e.source?.g.parent)e.source.blowhole(e.p);let i=1-Qs(n,0.42,1),s=(0.06+0.94*Qs(n,0,0.38))*(0.04+0.96*i);return t.position.copy(e.p),t.scale.set(e.k,e.k*s,e.k),i}function hS(t,e,n){let i=n*(2-n),s=e.k*(0.09+0.56*i);return t.position.copy(e.p).addScaledVector(e.v,e.k*1.3*i),t.position.y+=e.k*n*(0.3+1.15*n),t.quaternion.setFromUnitVectors(rS,e.v),t.scale.set(s,s*(0.93+0.07*Math.sin(n*10)),s),1-Qs(n,0.38,1)}class Qa{static forObject(t){while(t&&!ju.has(t))t=t.parent;return ju.get(t)}constructor(t){this.u={uT:{value:0},uA:{value:new Ot},uB:{value:new Ot},uC:{value:new Ot},uD:{value:0},uAsp:{value:0.5},uRush:{value:0},uPic:{value:null},uK:{value:0},uPA:{value:1.78},uExp:{value:1},uShift:{value:0},uSee:{value:1},uFall:{value:0}},this.rush=0;let e=new Jt(new hi(2,2),new $e({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;uniform float uT,uD,uAsp,uRush,uK,uPA,uExp,uShift,uSee,uFall;uniform vec3 uA,uB,uC;uniform sampler2D uPic;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float y=v.y;vec3 c=mix(uC,uB,smoothstep(0.,.62,y));c=mix(c,uA,smoothstep(.45,1.05,y));
if(uK>0.){vec2 q=v;if(uAsp>uPA)q.y=mix(v.y*uPA/uAsp,(v.y-.5)*uPA/uAsp+.5,.45);else q.x=(v.x-.5)*uAsp/uPA+.5;q.y-=uShift;float ew=clamp(abs(uShift)*3.,1e-4,.22),ed=smoothstep(0.,ew,q.y)*(1.-smoothstep(1.-ew,1.,q.y));q+=vec2(sin(q.y*18.+uT*.7),cos(q.x*15.+uT*.6))*.0022;vec3 g=texture2D(uPic,q).rgb;g=mix(g*uExp,mix(uC,uB,y),.34*uD);c=mix(c,g,uK*uSee*ed);}
if(uRush>.01){float k=v.x*uAsp;c*=1.-.10*uRush;c+=vec3(.55,.92,1.)*uRush*mix(.36,.02,min(1.,uD*1.3))*(smoothstep(.66,1.,n(vec2(k*30.,(y-uFall)*1.7)))*.22+smoothstep(.70,1.,n(vec2(k*64.+9.,(y-uFall*1.7)*2.6)))*.16);}
vec2 p=vec2((v.x-.62)*uAsp,1.35-y);float an=atan(p.x,p.y),r=length(p);float s=n(vec2(an*9.+uT*.05,uT*.10))*.6+n(vec2(an*21.-uT*.07,uT*.16+3.))*.4;s=smoothstep(.42,.95,s)*smoothstep(1.5,.15,r);c+=mix(vec3(.55,.95,.95),vec3(.35,.5,.9),uD)*s*mix(.32,.0,smoothstep(0.,.75,uD))*(1.-.6*uK);
float g=exp(-pow(length((v-vec2(.62,1.04))*vec2(uAsp,1.)),2.)*7.);c+=vec3(.75,1.,.95)*g*mix(.34,0.,smoothstep(0.,.45,uD))*(1.-.75*uK);
float w=n(vec2(v.x*uAsp*14.+uT*.6,y*40.-uT*.4))*n(vec2(v.x*uAsp*9.-uT*.5,y*26.+uT*.3));c+=vec3(.8,1.,1.)*smoothstep(.35,.6,w)*smoothstep(.93,1.03,y)*(1.-smoothstep(0.,.18,uD))*.35*(1.-uK);
c*=1.-.38*pow(length((v-.5)*vec2(.95,1.05)),2.2);c+=(h(v*917.+uT)-.5)*.012;gl_FragColor=vec4(pow(c,vec3(1.)),1.);
#include <colorspace_fragment>
}`}));e.frustumCulled=!1,e.renderOrder=-10,t.add(e);let n=240,i=new Float32Array(n*3),s=new Float32Array(n);for(let c=0;c<n;c++)i[c*3]=Math.random(),i[c*3+1]=Math.random(),i[c*3+2]=Math.random(),s[c]=Math.random();let r=new We;r.setAttribute("position",new Pn(i,3)),r.setAttribute("s",new Pn(s,1)),this.pu={uT:this.u.uT,uD:this.u.uD,uOff:{value:0},uPx:{value:2}};let a=new wl(r,new $e({transparent:!0,depthWrite:!1,blending:Pa,uniforms:this.pu,vertexShader:"attribute float s;uniform float uT,uOff,uPx;varying float a,k;void main(){vec3 p=position;p.y=fract(p.y+uT*(.006+.012*s)+uOff*(.5+p.z));p.x=fract(p.x+.01*sin(uT*.4+s*30.));a=(.25+.75*s)*(.6+.4*sin(uT*(1.+2.*s)+s*40.));k=s;gl_Position=vec4(p.xy*2.2-1.1,.5,1.);gl_PointSize=uPx*(1.2+4.6*s*s);}",fragmentShader:"varying float a,k;uniform float uD;void main(){float d=length(gl_PointCoord-.5);vec3 c=mix(vec3(.8,1.,1.),mix(vec3(.3,1.,.85),vec3(.6,.6,1.),k),smoothstep(.3,.8,uD));gl_FragColor=vec4(c,a*smoothstep(.5,.05,d)*mix(.32,.75,uD));}"}));a.frustumCulled=!1,a.renderOrder=-9,t.add(a),this.bub=[],this.bg=new ze(1,20,14),this.bm=new $e({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n,e;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,e;void main(){float f=pow(1.-max(0.,dot(n,e)),2.2);float h=smoothstep(.90,.97,dot(n,normalize(vec3(-.4,.6,.7))));gl_FragColor=vec4(vec3(.75,1.,1.),f*.75+h*.9);}"}),this.scene=t,this.d=0,this.to=0,this.set(0),ju.set(t,this);let o=new $e({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
}`}),l=[[0.08,-0.06],[0.052,0.18],[0.07,0.63],[0.14,0.92],[0.1,1],[0,1.04]].map(([c,h])=>new ht(c,h));this.jets=new $l(t,new Xa(l,12),o,4,cS),this.drops=new $l(t,new ze(1,10,7),o,80,lS),this.rings=new $l(t,new Qn(1,0.09,8,48),o,8,hS)}load(t,e){let n=t.id+(e?"_p":"_l"),i=this.pics||={};return i[n]||=new Promise((s,r)=>new Wr().load(`assets/places/${n}.webp`,(a)=>{a.colorSpace=zr,a.generateMipmaps=!1,a.minFilter=Tn,i[n]=a,s(a)},null,()=>{delete i[n],r(n)}))}place(t,e){let n=t.id+(e?"_p":"_l");if(this.key===n)return;this.key=n,this.want=t,this.next=null;let i=this.load(t,e);if(i.isTexture)this.next=i;else i.then((s)=>{if(this.key===n)this.next=s},()=>{})}swap(){let t=this.u,e=this.next;if(t.uPic.value===e)return;if(t.uPic.value=e,t.uK.value=e?1:0,e)t.uPA.value=e.image.width/e.image.height;this.set(this.d)}tint(t){return(this.tints||={})[t.id]||={a:new Ot(t.a[0]),b:new Ot(t.a[1]),c:new Ot(t.a[2])}}set(t){this.d=t;let e=Math.min(td.length-1.001,t*(td.length-1)),n=Math.floor(e),i=e-n,s=Vm[n],r=Vm[n+1];if(this.u.uA.value.lerpColors(s.a,r.a,i),this.u.uB.value.lerpColors(s.b,r.b,i),this.u.uC.value.lerpColors(s.c,r.c,i),this.u.uD.value=t,this.want){let p=this.tint(this.want);this.u.uA.value.lerp(p.a,0.72),this.u.uB.value.lerp(p.b,0.72),this.u.uC.value.lerp(p.c,0.72)}let a=this.u.uA.value,o=this.u.uB.value,l=this.u.uC.value,c=Gm(t)*(1-0.14*t),h=[];for(let p=0;p<8;p++){let _=(p+0.5)/8,v=Qs(_,0,0.62),g=Qs(_,0.45,1.05),m=(S)=>(l[S]+(o[S]-l[S])*v)*(1-g)+a[S]*g;for(let S of[0.1,0.3,0.5])h.push(Wm(m("r"),m("g"),m("b"))*Xm(S,_))}let d=Hm(h,c);a.multiplyScalar(d),o.multiplyScalar(d),l.multiplyScalar(d);let u=this.u.uPic.value;if(u){let p=Math.round(t*100),_=this.u.uAsp.value;if(u.asp!==_)u.asp=_,u.px=oS(u.image,_),u.exp=[];this.u.uExp.value=u.exp[p]||=Hm(u.px,Gm(p/100))}}fountain(t,e=1,n=7991295,i=null){if(e<=0)return;let s=Math.min(1.35,e),r=18+Math.round(12*Math.min(1,s)),a=this.jets.add(t,n,s,0.31,i?.t);a.source=i;for(let o=0;o<r;o++){let l=2*(o+Math.random())/r-1,c=this.drops.add(t,a.c,s*(0.034+0.055*Math.random()),0.94+0.16*Math.random(),a.t);c.delay=0.12*Math.random(),c.v.set(1.12*l,(1.08+0.65*Math.random())*(1-0.34*l*l),0.85*(Math.random()-0.5)).multiplyScalar(s)}}ringBubble(t,e,n=1,i=null){if(n<=0)return;this.rings.add(t,7534591,Math.min(1.35,n),1.2,i?.t).v.copy(e).normalize()}bubbles(t,e=8,n=0.5){for(let i=0;i<e;i++){let s=new Jt(this.bg,this.bm);s.position.copy(t).add(new O((Math.random()-0.5)*n,(Math.random()-0.5)*n,(Math.random()-0.5)*n)),s.userData={r:0.03+Math.random()*0.1,v:0.8+Math.random()*1.3,s:Math.random()*9,t:0},s.scale.setScalar(0.001),this.scene.add(s),this.bub.push(s)}}update(t,e){if(this.u.uT.value=t,this.u.uRush.value=this.rush,this.rush)this.u.uFall.value+=this.rush*e*2.6,this.pu.uOff.value+=this.rush*e*1.5;{let i=this.u,s=i.uPic.value;if(this.next&&s!==this.next){if(i.uK.value=Math.max(0,i.uK.value-e*1.8),i.uK.value<=0)i.uPic.value=this.next,i.uPA.value=this.next.image.width/this.next.image.height,this.set(this.d)}else if(s&&this.next)i.uK.value=Math.min(1,i.uK.value+e*1.3)}if(Math.abs(this.to-this.d)>0.0005){let i=(this.to-this.d)*Math.min(1,e*0.9);this.pu.uOff.value+=Math.abs(i)*7+e*0.12,this.set(this.d+i)}this.jets.update(t),this.drops.update(t),this.rings.update(t);let n=0;for(let i of this.bub){let s=i.userData;if(s.t+=e,i.position.y+=(s.v+7*this.rush)*e,i.position.x+=Math.sin(t*3+s.s)*0.3*e,i.scale.setScalar(s.r*Math.min(1,s.t*7)*(s.t>2.4?Math.max(0.001,1-(s.t-2.4)*2.5):1)),s.t>2.8)this.scene.remove(i);else this.bub[n++]=i}this.bub.length=n}}var ei=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Yl=(t,e,n)=>t+(e-t)*n,gs=(t,e,n)=>{let i=ei((n-t)/(e-t));return i*i*(3-2*i)},ed=(t)=>gs(0,0.3,t)-1.65*gs(0.3,0.72,t)+0.65*gs(0.72,1,t),uS=`
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float caus(vec2 p,float t){float c=0.;vec2 i=p;for(int n=0;n<3;n++){float k=t*(1.-.35*float(n));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));c+=1./length(vec2(p.x/(sin(i.x+k)/.09),p.y/(cos(i.y+k)/.09)));}c/=3.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.);}`,dS=(t,{XC:e,YC:n})=>`
const float XC=${e.toFixed(3)},YC=${n.toFixed(3)};
float jawW(vec3 p){${t===1||t===3?"return 0.;":`float b=smoothstep(0.,.42,YC-p.y);${t===0?"return uJaw*b*smoothstep(XC-1.25,XC,p.x);":"return uJaw*mix(b,1.,smoothstep(XC,XC+.35,p.x));"}`}}
vec3 turn(vec3 p,vec3 c,float a){float s=sin(-a),k=cos(a);vec2 q=p.xy-c.xy;return vec3(c.x+q.x*k-q.y*s,c.y+q.x*s+q.y*k,p.z);}
vec3 slim(vec3 p){${t===2||t===4?"float f=smoothstep(XC,XC+1.3,p.x);p.x-=.10*f*(p.x-XC)/1.8;p.z*=1.-.05*f;":""}return p;}`,qm=[new Ot("#c23b12"),new Ot("#ffb01f")],fS=`
float q_=max(0.,(1.3-position.x)/5.2), a_=uPh-1.15*q_;
float dy_=(uAmp*sin(a_)+.36+uKick*q_)*q_*q_;
float sl=(uAmp*(2.*q_*sin(a_)-1.15*q_*q_*cos(a_))+.72*q_+3.*uKick*q_*q_)*(-1./5.2);
if(uSing>0.){
  float phase_=uT*4.8+1.3*position.x,s_=uSing*sin(phase_);
  dy_+=.11*q_*s_;sl+=.11*(1.3*q_*uSing*cos(phase_)-s_/5.2);
  vSong=.5*(uSing+s_);
}
objectNormal.x-=sl*objectNormal.y;`,pS=(t,e)=>`
const vec3 KC=vec3(.52,-.34,0.);
vec3 knitQ(vec3 o){${e==="fin"?"float ri=floor(o.z/.165);return vec3(ri,fract(o.z/.165)-.5,o.x/.19+mod(ri,2.)*.5);":"vec3 v=(o-KC)/vec3(2.22,o.y>KC.y?2.02:1.25,2.06);float th=acos(clamp(v.y/max(.001,length(v)),-1.,1.));float row=th*2.1/.196,ri=floor(row);float n=max(5.,floor(6.2832*sin(min(3.,(ri+.5)*.196/2.1))*2.1/.196));return vec3(ri,row-ri-.5,(atan(v.z,v.x)/6.2832+.5)*n+mod(ri,2.)*.5);"}}
float knitH(vec3 o){vec3 q=knitQ(o);float cx=fract(q.z+q.y*.26)-.5,ry=q.y+.10*cos(cx*6.2832);float ridge=1.-smoothstep(.18,.50,abs(ry));float bead=sqrt(max(0.,1.-min(1.,cx*cx*4.6)));float fz=n3(o*30.)*.55+n3(o*66.)*.45;float fib=.93+.07*sin((q.y*1.5-cx*.8)*30.);return clamp(ridge*(.16+.84*bead)*fib*(.80+.34*fz),0.,1.);}
float seam(vec3 o){float a=atan(o.z,o.x-KC.x)*13.;return abs(fract(a)-.5)*2.;}`;class Wi{constructor({species:t="sperm",calf:e=!1}={}){let n=this.sp=zm[e?"calf":t];this.h=km(n.shape),this.g=new ke,this.root=new ke,this.g.add(this.root),this.u={uT:{value:0},uPh:{value:0},uAmp:{value:0.26},uPoke:{value:new Ue(0,0,0,0)},uWave:{value:9},uGlow:{value:0},uCaus:{value:1},uRim:{value:new Ot(n.rim)},uBlush:{value:0.75},uTop:{value:new Ot(n.top)},uDeep:{value:new Ot(n.deep)},uBelly:{value:new Ot(n.belly)},uAng:{value:0},uSil:{value:0},uPuff:{value:0},uJaw:{value:0}},this.calf=e,this.look=new ht,this.lookTo=new ht,this.lid=0,this.happy=0,this.sad=0,this.ang=0,this.mood="calm",this.jaw=0,this.jawT=0,this.poke={a:0,v:0},this.nextBlink=2,this.blinkT=-9,this.spinT=-9,this.wob=0,this.u.uSing={value:0},this.u.uKick={value:0},this.song=0,this.beats=Array.from({length:12},()=>({kind:"",t:0,k:0,note:0})),this.beatIndex=0;let i=n.pattern==="sperm"||n.pattern==="white",s=n.vent?n.vent:i?this.h.CAP*0.92:n.ring?1.38:1.65,r=Math.PI/2+(i?0.16:0),a=this.h.S0+0.27;this.vent=new O().fromArray(this.h.surf(s,r)),this.ventN=new O().fromArray(this.h.nrm(s,r)),this.lip=new O().fromArray(this.h.surf(a,this.h.lipA(a))),this.point=new O,this.dir=new O,this.iris=n.iris.map((o)=>new Ot(o)),this.body(),this.eyes(),this.fins()}skin(t,e={},n=0){let{XC:i,YC:s}=this.h,r=this.sp,a=r.pattern,o=new Hn({color:"#ffffff",roughness:0.46,clearcoat:0.45,clearcoatRoughness:0.3,envMapIntensity:0.55,...e,...a==="knit"&&t!=="in"?{roughness:0.95,clearcoat:0,envMapIntensity:0.25,sheen:0.45,sheenRoughness:0.6,sheenColor:new Ot(r.top).lerp(new Ot("#ffffff"),0.5)}:{}});return o.onBeforeCompile=(l)=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uPh,uAmp,uT,uPuff,uJaw,uSing,uKick;uniform vec4 uPoke;varying float vSong;${dS(n,this.h)}varying vec3 vO;varying vec3 vWN;varying vec3 vWP;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vSong=0.;${t==="body"||t==="in"?`float jw=jawW(position);objectNormal=turn(objectNormal,vec3(0.),jw);${fS}`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;vWN=normalize(mat3(modelMatrix)*objectNormal);${t==="body"||t==="in"?"transformed=turn(slim(transformed),vec3(XC,YC,0.),jw);transformed.y+=dy_;transformed.yz*=1.+uPuff*.05*smoothstep(-.5,1.6,position.x);float pd=distance(position,uPoke.xyz);transformed-=objectNormal*uPoke.w*exp(-pd*pd*2.4);":""}vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uWave,uGlow,uCaus,uBlush,uAng,uSil;uniform vec3 uRim,uTop,uDeep,uBelly;varying float vSong;const float XC=${i.toFixed(3)},YC=${s.toFixed(3)};varying vec3 vO;varying vec3 vWN;varying vec3 vWP;${uS}${a==="knit"?pS(this.h,t):""}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 o=vO;float nz=n3(o*vec3(1.5,2.2,2.2))*.6+n3(o*5.)*.4;
        ${t==="body"?`
        float up=smoothstep(-.55,1.15,o.y+nz*.25);vec3 c=mix(uDeep,uTop,up);
        ${n===1&&a==="knit"?"float b=1.-smoothstep(0.,.05,o.y-(YC-.05+.17*seam(o)));":n===1?"float b=0.;":n===2?"float b=1.;":`float line=mix(YC+(${r.line[0].toFixed(3)}),${r.line[1].toFixed(3)},1.-smoothstep(-1.6,XC,o.x))${a==="orca"?"+.62*exp(-pow((o.x+2.05)/.52,2.))":""}${a==="knit"?"+.12*seam(o)":"+.06*(nz-.5)"};float b=(1.-smoothstep(line-.10,line+.10,o.y))*smoothstep(-3.5,-2.2,o.x);`}
        c=mix(c,uBelly,b);
        float gr=${a==="knit"?"0.*":""}smoothstep(.35,.9,sin(o.z*22.))*b*smoothstep(-1.6,-.4,o.x)*(1.-smoothstep(.7,1.7,o.x));c*=1.-.13*gr;
        vec2 fp=vec2(o.x*4.2,atan(o.z,o.y)*5.);vec2 fi=floor(fp),ff=fract(fp)-.5;float f1=h31(vec3(fi,2.)),f2=h31(vec3(fi,6.));float fd=length(ff-(vec2(f1,f2)-.5)*.5);c=mix(c,uTop*1.55+.06,(1.-smoothstep(.05,.05+.13*f2,fd))*step(.45,f1)*smoothstep(.25,.95,o.y)*smoothstep(-2.4,-1.2,o.x)*${a==="knit"?"0.":".55"});
        float wr=smoothstep(.45,.62,n3(vec3(o.x*7.,o.y*1.6,o.z*1.6)))*(1.-smoothstep(-2.2,-.6,o.x));c*=1.-${a==="knit"?"0.":".11"}*wr*(1.-b);
        ${a==="orca"?"vec2 ep=vec2(o.x-.02,o.y-.50);ep=vec2(ep.x*.94-ep.y*.34,ep.x*.34+ep.y*.94);c=mix(c,vec3(.95,.98,1.),1.-smoothstep(.85,1.05,length(ep/vec2(.50,.20))));c=mix(c,vec3(.42,.50,.58),(1.-smoothstep(.6,1.1,length(vec2((o.x+1.75)/.62,(o.y-1.0)/.42))))*.8*(1.-b));":""}
        ${a==="narwhal"?"float sp1=smoothstep(.52,.60,n3(o*vec3(6.,7.,7.)))*smoothstep(-.35,.75,o.y);c=mix(c,vec3(.17,.23,.30),sp1*.75);":""}
        ${a==="blue"?"float mt=smoothstep(.44,.66,n3(o*vec3(2.6,4.2,4.2)));c=mix(c,uTop*1.28,mt*.45*(1.-b));float g2=smoothstep(.2,.9,sin(o.z*26.))*b*smoothstep(-2.2,-.8,o.x);c*=1.-.16*g2;":""}
        ${a==="humpback"?"float g2=smoothstep(.1,.8,sin(o.z*18.))*b*smoothstep(-2.0,-.8,o.x);c*=1.-.26*g2;c=mix(c,vec3(.86,.90,.92),smoothstep(.66,.74,n3(o*vec3(4.,5.,5.)+3.))*.55*(1.-b));":""}
        ${a==="white"?"float s1=abs(n3(o*vec3(1.1,2.6,2.6)+11.)-.5);c=mix(c,vec3(.55,.60,.68),(1.-smoothstep(.004,.018,s1))*.55*smoothstep(-.3,.4,o.y));float s2=abs(n3(o*vec3(3.4,1.2,1.2)+31.)-.5);c=mix(c,vec3(.60,.62,.70),(1.-smoothstep(.003,.012,s2))*.45*smoothstep(-.2,.5,o.y));":""}
        ${a==="knit"?"float kh=knitH(o);vec3 kq=knitQ(o);c*=mix(.34,1.16,kh)*(.93+.14*h31(vec3(kq.x,floor(kq.z),3.)));":""}
        c=mix(c,c*vec3(1.05,.62,.62),uAng*.40);
        vec3 ck=vec3(${r.blush.map((c)=>c.toFixed(3)).join()},1.);float bl=exp(-(pow((o.x-ck.x)/.26,2.)+pow((o.y-ck.y)/.17,2.)))*step(.3,abs(o.z));c=mix(c,vec3(1.,.42,.47),bl*uBlush);`:t==="in"?n===3?"vec3 c=vec3(.16,.02,.06);":"vec3 c=mix(vec3(.30,.04,.10),vec3(.86,.24,.32),exp(-o.z*o.z*5.));":a==="knit"?"float kh=knitH(o);vec3 c=mix(uDeep,uTop,.6)*mix(.40,1.14,kh);":"vec3 c=mix(uDeep,uTop,.45+.4*nz);"}
        diffuseColor.rgb=c*(1.-.96*uSil);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>${a==="knit"&&t!=="in"?`
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float kb=knitH(vO)*.075;vec2 dH=vec2(dFdx(kb),dFdy(kb));vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-sign(dt)*(dH.x*r1+dH.y*r2));}`:""}`).replace("#include <emissivemap_fragment>",t==="in"?"#include <emissivemap_fragment>":`#include <emissivemap_fragment>
        vec3 N=normalize(vWN);float fr=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);
        totalEmissiveRadiance+=mix(uRim,vec3(1.,.25,.18),uAng*.85)*fr*(.10+.30*smoothstep(-.2,.9,N.y));
        float cs=caus(vWP.xz*1.7+vWP.y*.5,uT*.9);totalEmissiveRadiance+=vec3(.55,.95,1.)*cs*smoothstep(.05,.95,N.y)*uCaus*.30;
        float an=atan(o.y,abs(o.z));vec2 gp=vec2(o.x*3.4,an*3.6);vec2 ci=floor(gp),cf=fract(gp)-.5;float r1=h31(vec3(ci,1.)),r2=h31(vec3(ci,5.)),r3=h31(vec3(ci,9.));
        float dt=(1.-smoothstep(.02,.13*(.5+r3),length(cf-(vec2(r1,r2)-.5)*.6)))*step(.42,r3);
        dt*=1.-uSil;float wv=exp(-pow((o.x-uWave)*1.25,2.));
        totalEmissiveRadiance+=uRim*.10*vSong*vSong+vec3(.25,1.,.92)*dt*uGlow*(.35+.25*sin(uT*1.4+r1*6.28)+2.6*wv)+mix(vec3(.2,.85,1.),vec3(1.,.28,.15),uAng)*wv*(.05+.16*uGlow+.22*uAng);totalEmissiveRadiance*=1.-.75*uSil;`)},o.customProgramCacheKey=()=>"skin-"+t+n+a,o}shell(t,e,n,i){let s=[],r=[],a=[];for(let[c,h,d]of t)for(let u=0;u<=e;u++){let p=Yl(h,d,u/e);s.push(...this.h.surf(c,p)),r.push(...this.h.nrm(c,p))}for(let c=0;c<t.length-1;c++)for(let h=0;h<e;h++){let d=c*(e+1)+h,u=d+e+1;a.push(d,d+1,u,u,d+1,u+1)}let o=new We;o.setAttribute("position",new Ae(s,3)),o.setAttribute("normal",new Ae(r,3)),o.setIndex(a);let l=new Jt(o,this.skin("body",{},n));return l.name=i,this.root.add(l),l}body(){let{S0:t,SC:e,CAP:n,LEN:i,lipA:s}=this.h,r=Math.PI/2,a=[],o=[],l=[];for(let h=0;h<=56;h++)a.push([e+(i-e)*h/56,-r,3*r]);let c=[];for(let h=0;h<=22;h++)c.push(n*(1-Math.cos(r*h/22)));for(let h=1;h<=26;h++)c.push(n+(e-n)*h/26);for(let h=0;h<14;h++)c.push(t+0.16*(h/14)**2);c.sort((h,d)=>h-d);for(let h of c){let d=s(h);o.push([h,d,Math.PI-d])}for(let h=0;h<=44;h++){let d=t+(e-t)*(h/44)**1.8,u=s(d);l.push([d,-Math.PI-u,u])}this.bodyM=this.shell(a,72,0,"body"),this.headM=this.shell(o,64,1,"body"),this.jawM=this.shell(l,40,2,"jaw"),this.mouth(l)}mouth(t){let{surf:e,nrm:n,lipA:i,angleAt:s,S0:r,SC:a,YC:o}=this.h,c=(m,S)=>{let b=[],M=[];for(let[f,,x]of t){let y=e(f,x),R=Math.abs(y[2]),C=Math.max(0,y[1]-e(f,-Math.PI/2)[1]),I=Math.min(0.2,C*0.5);for(let L=0;L<=22;L++){let D=L/22*2-1,k=Math.sqrt(Math.max(0,1-D*D)),H=ei((f-r)/0.5)*ei((a-f)/0.5+0.15);b.push(y[0],y[1]+(m?0.3*k*H:(-I*k+I*0.85*Math.exp(-D*D*5))*H),D*R*0.985)}}for(let f=0;f<t.length-1;f++)for(let x=0;x<22;x++){let y=f*23+x,R=y+22+1;M.push(y,R,y+1,R,R+1,y+1)}let T=new We;T.setAttribute("position",new Ae(b,3)),T.setIndex(M),T.computeVertexNormals();let w=new Jt(T,S);return w.name="jaw",this.root.add(w),w};c(!0,this.skin("in",{side:en,clearcoat:0.2},3)),c(!1,this.skin("in",{side:en,clearcoat:0.7,roughness:0.3},4));let h=(m,S,b=0.004)=>{let M=e(m,S),T=n(m,S);return new O(M[0]+T[0]*b,M[1]+T[1]*b,M[2]+T[2]*b)},d=[],u=40;for(let m=0;m<=u;m++){let S=r+(a-r)*(m/u)**1.6;d.push([S,i(S)])}let p=(this.sp.ring?[[0.1,0.004],[0.2,0.008]]:[[0.09,0.035],[0.17,0.1],[0.22,0.18]]).map(([m,S])=>{let b=a+m;return[b,s(b,o+S,-1.4)]}),_=[...d,...p].map(([m,S])=>h(m,S)),v=[..._.map((m)=>new O(m.x,m.y,-m.z)).reverse(),..._.slice(1)],g=new Jt(new qa(new Ha(v,!1,"centripetal"),220,0.021,8),new Hi({color:this.sp.lip||this.sp.brow,roughness:0.7}));g.name="jaw",this.root.add(g);for(let m of[v[0],v.at(-1)]){let S=new Jt(new ze(0.021,10,8),g.material);S.position.copy(m),S.name="jaw",this.root.add(S)}}eyes(){this.eye=[1,-1].map((t)=>{let e=new ke,[n,i,s]=this.sp.eye,r=this.h.angleAt(Ku-n,i,-1.2,1.2),a=this.h.surf(Ku-n,r);e.position.set(n,i,(Math.abs(a[2])-0.1*s)*t);let o=this.sp.eyeYaw??0.16;e.rotation.set(0,t>0?o:Math.PI-o,0),e.scale.set(0.335*s,0.365*s,0.235*s);let l={uLook:{value:new ht},uFl:{value:t},uBead:{value:this.sp.bead?1:0},uIa:{value:this.iris[0].clone()},uIb:{value:this.iris[1].clone()}},c=new Hn({color:"#fff",roughness:0.12,clearcoat:1,clearcoatRoughness:0.05,envMapIntensity:0.8});c.onBeforeCompile=(S)=>{Object.assign(S.uniforms,l),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vE=normalize(position);`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vE;uniform vec2 uLook;uniform float uFl,uBead;uniform vec3 uIa,uIb;`).replace("#include <color_fragment>",`#include <color_fragment>
vec2 e=vE.xy-uLook*.24;float d=length(e*vec2(1.,.94));vec3 w=mix(vec3(.80,.90,.96),vec3(1.),smoothstep(-.9,.3,vE.y));vec3 ir=mix(uIa,uIb,1.-smoothstep(-.55,.25,e.y));ir=mix(ir,vec3(.02,.10,.20),smoothstep(.56,.68,d));vec3 ec=mix(ir,w,smoothstep(.68,.72,d));ec=mix(vec3(.008,.02,.045),ec,smoothstep(.40,.46,d));ec=mix(ec,vec3(.008,.010,.016),uBead);diffuseColor.rgb=ec;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec2 hq=vE.xy-uLook*.16;hq.x*=uFl;float hl=smoothstep(.20,.16,length(hq-vec2(.20,.30)))+.8*smoothstep(.10,.07,length(hq-vec2(-.20,-.24)))+.6*smoothstep(.06,.04,length(hq-vec2(-.30,.10)));totalEmissiveRadiance+=vec3(hl)*1.2;`)};let h=new Jt(new ze(1,48,32),c);h.name="eye",e.add(h);let d=new Hn({color:this.sp.lid,roughness:0.5,clearcoat:0.3,emissive:new Ot(this.sp.lid).multiplyScalar(0.12),side:en,envMapIntensity:0.6}),u=new ze(1.075,40,20,0,Math.PI*2,0,Math.PI/2),p=new Jt(u,d),_=new Jt(u,d);p.name=_.name="eye",e.add(p,_);let v=new Jt(new Qn(1.15,0.085,10,24,0.86),new Hi({color:this.sp.brow,roughness:0.6}));v.rotation.z=Math.PI/2-0.43,v.position.y=-1.12;let g=new ke;g.add(v),e.add(g);let m=new Jt(new Qn(0.62,0.115,12,36,Math.PI*0.92),new Hi({color:this.sp.arc||"#0b2444",roughness:0.5}));return m.rotation.z=Math.PI*0.04,m.position.set(0,-0.22,0.92),m.scale.z=0.7,m.visible=!1,e.add(m),this.root.add(e),{g:e,u:l,up:p,lo:_,bg:g,s:t,ball:h,arc:m}})}wing(t,e,n){let r=[],a=[];for(let h of[1,-1])for(let d=0;d<=26;d++){let u=Math.sin(d/26*Math.PI/2),[p,_,v,g]=t(u);for(let m=0;m<=22;m++){let S=m/22,b=0.5-0.5*Math.cos(Math.PI*S),M=Math.sqrt(Math.max(0,1-Math.pow(u,4))),T=p*0.42+_*0.58;r.push(Yl(T+(p-T)*M,T+(_-T)*M,b),g+h*e*Math.pow(Math.max(0,4*b*(1-b)),0.55)*Math.pow(Math.max(0,1-u**3),0.6)*(1-0.45*u),v)}}let o=621;for(let h=0;h<2;h++)for(let d=0;d<26;d++)for(let u=0;u<22;u++){let p=h*o+d*23+u,_=p+22+1;h?a.push(p,p+1,_,_,p+1,_+1):a.push(p,_,p+1,_,_+1,p+1)}let l=new We;l.setAttribute("position",new Ae(r,3)),l.setIndex(a),l.computeVertexNormals();let c=new Jt(l,this.skin("fin",{side:en}));return c.name=n,c}fins(){let[t,e,n,i,s]=this.sp.fin;if(this.fin=[1,-1].map((r)=>{let a=new ke;a.position.set(t,e,n*r);let o=this.wing((l)=>[0.34-(0.55*l*l+0.1*l)*Math.sqrt(i),-0.36*(s>1.3?1.25:1)-0.62*l*Math.sqrt(i)+0.18*s*Math.sin(l*Math.PI),1.18*l*i,0],0.1,"fin");return o.scale.z=r,a.add(o),this.root.add(a),a}),this.tail=new ke,this.root.add(this.tail),this.fluke=[1,-1].map((r)=>{let a=new ke,o=this.wing((l)=>[0.42-1.02*Math.pow(l,1.5),-0.34-0.92*Math.pow(l,1.25)+0.42*Math.sin(l*Math.PI)*(1-l*0.5)-(l<0.12?-0.16*(1-l/0.12):0),1.62*l,0],0.11,"tail");return o.scale.z=r,a.add(o),this.tail.add(a),a}),this.sp.dorsal){let[r,a,o,l]=this.sp.dorsal,c=this.wing((h)=>[l*(0.55-0.95*Math.pow(h,1.15)),l*(-0.55-0.62*h+0.3*Math.sin(h*Math.PI)),o*h,0],0.1,"fin");c.rotation.x=-Math.PI/2,c.position.set(r,a,0),this.root.add(c),this.dorsal=c}if(this.sp.ring){let r=this.h.surf(2.75,Math.PI/2),a=new Hn({color:"#d8dde2",metalness:1,roughness:0.22,envMapIntensity:1.6}),o=new Jt(new Qn(0.3,0.035,12,40),a),l=new Jt(new Qn(0.085,0.028,10,24),a);o.position.set(r[0],r[1]+0.36,0),l.position.set(r[0],r[1]+0.04,0),l.rotation.y=Math.PI/2,o.name=l.name="body",this.root.add(o,l),this.keyring=o}if(this.sp.tusk){let o=[],l=[];for(let u=0;u<=90;u++){let p=u/90,_=0.088*(1-p)**0.8+0.006;for(let v=0;v<=14;v++){let g=v/14*Math.PI*2,m=_*(1+0.2*Math.sin(g*2+p*58));o.push(2.42+p*2.5,-0.02+0.1*p+Math.sin(g)*m,0.2+Math.cos(g)*m)}}for(let u=0;u<90;u++)for(let p=0;p<14;p++){let _=u*15+p,v=_+14+1;l.push(_,_+1,v,v,_+1,v+1)}let h=new We;h.setAttribute("position",new Ae(o,3)),h.setIndex(l),h.computeVertexNormals();let d=new Jt(h,new Hn({color:"#fbf1d8",roughness:0.4,clearcoat:0.6,side:en}));d.name="tusk",this.root.add(d)}if(this.sp.knobs){let r=this.skin("fin"),a=new ze(1,14,10);for(let[o,l,c]of[[0.45,1.15,0.07],[0.45,2,0.07],[0.85,0.85,0.075],[0.85,1.57,0.06],[0.85,2.29,0.075],[1.3,0.65,0.07],[1.3,1.25,0.06],[1.3,1.9,0.06],[1.3,2.5,0.07],[0.35,0.45,0.06],[0.35,2.7,0.06],[0.8,0.32,0.06],[0.8,2.82,0.06],[1.75,1,0.055],[1.75,2.14,0.055]]){let h=this.h.surf(o,l),d=new Jt(a,r);d.position.set(...h),d.scale.setScalar(c),d.name="body",this.root.add(d)}}this.g.scale.setScalar(1)}bend(t){let e=this.u,n=Math.max(0,(1.3-t)/5.2),i=e.uPh.value-1.15*n;return(e.uAmp.value*Math.sin(i)+0.36+e.uKick.value*n)*n*n+(e.uSing.value?0.11*n*e.uSing.value*Math.sin(e.uT.value*4.8+1.3*t):0)}blowhole(t){let e=this.vent,n=this.u.uPoke.value,i=1+0.05*this.u.uPuff.value*gs(-0.5,1.6,e.x);if(t.set(e.x,(e.y+this.bend(e.x))*i,e.z*i),n.w)t.addScaledVector(this.ventN,-n.w*Math.exp(-2.4*e.distanceToSquared(n)));return this.root.localToWorld(t)}click(t,e=1){this.jawT=t,this.jawK=e,this.waveT=t,this.u.uPuff.value=1}accent(t,e=1,n=0,i=null){if(e<=0)return;let s=this.beats[this.beatIndex];this.beatIndex=(this.beatIndex+1)%this.beats.length,s.kind=t,s.k=ei(e,0,1.35),s.note=ei(n),s.t=null,s.at=i}sing(t){this.song=ei(t)}setMood(t){this.mood=t,this.moodT=this.t||0}pokeAt(t,e=0.32){let n=this.bodyM.worldToLocal(t.clone());this.u.uPoke.value.set(n.x,n.y,n.z,0),this.poke.v=e*14,this.wob=1}spin(){this.spinReq=1}blink(){this.blinkReq=1}update(t,e){if(this.t=t,e=Math.min(e,0.05),this.spinReq)this.spinT=t,this.spinReq=0;if(this.blinkReq)this.blinkT=t,this.blinkReq=0;let n=this.u;n.uT.value=t;let i=this.mood==="joy"?1:0,s=this.mood==="sleep"?1:0,r=this.mood==="sad"?1:0,a=this.mood==="curious"?1:0,o=this.mood==="angry"?1:0;this.ang+=(o-this.ang)*Math.min(1,e*4),this.u.uAng.value=this.ang,this.happy+=((i||this.pet?1:0)-this.happy)*Math.min(1,e*9),this.sad+=(r-this.sad)*Math.min(1,e*7);let l=t,c=0,h=0,d=0,u=0,p=0,_=0,v=0,g=0;for(let K of this.beats){if(!K.kind)continue;if(K.t===null){if(K.t=K.at!==null&&t>K.at&&t-K.at<0.12?K.at:t,l=K.t,K.kind==="mouth")c=K.k*(0.56+0.54*K.note);if(K.kind==="spout")v=K.k;if(K.kind==="ring"){g=K.k,K.kind="";continue}}let Z=(t-K.t)/(K.kind==="fins"?0.35:K.kind==="tail"?0.4:K.kind==="spout"?0.46:0.26);if(Z>=1){K.kind="";continue}if(K.kind==="mouth")h+=K.k*gs(0,0.24,Z)*(1-gs(0.24,1,Z));if(K.kind==="spout")_+=K.k*ed(Z);if(K.kind==="fins")d+=K.k*ed(Z);if(K.kind==="tail")u+=K.k*ed(Z),p+=K.k*Math.sin(Z*Math.PI)**2}if(c||g)this.click(l,c||0.58*g);if(n.uKick.value=-0.52*ei(u,-1.1,1.35),n.uSing.value+=(this.song-n.uSing.value)*Math.min(1,e*14),n.uSing.value<0.0001)n.uSing.value=0;let m=this.rush||0;n.uPh.value+=e*(1.7+3.4*this.happy+7*m),n.uAmp.value+=(0.24+0.16*this.happy+0.16*m-n.uAmp.value)*Math.min(1,e*3);let S=this.poke;S.v+=(-190*S.a-11*S.v)*e,S.a+=S.v*e,n.uPoke.value.w=S.a,n.uPuff.value*=Math.exp(-e*9);let b=t-(this.waveT??-9);n.uWave.value=b<1.1?2.9-b*7.2:9,n.uBlush.value+=(0.72+0.28*this.happy-n.uBlush.value)*Math.min(1,e*5);let M=t-this.jawT,T=M<0.05?M/0.05:M<0.24?1-gs(0.05,0.24,M):0,w=n.uSing.value*(0.21+0.045*Math.sin(t*4.8));if(this.jaw+=(T*(this.jawK||1)+w+0.42*this.happy+0.1*this.ang-this.jaw)*Math.min(1,e*34),n.uJaw.value=this.jaw*0.52,t>this.nextBlink)this.blinkT=t,this.nextBlink=t+2.2+Math.random()*3.6;let f=t-this.blinkT,x=f<0.22?Math.sin(f/0.22*Math.PI):0;this.look.lerp(this.lookTo,Math.min(1,e*7));let y=ei(this.happy*1.15),R=ei(Math.max(x,s*0.93,y<0.75?y*0.95:0,this.sad*0.26,this.ang*0.3)),C=ei(x*0.25+y*0.5+this.ang*0.16),I=n.uSil.value>0.5;for(let K of this.eye){K.g.visible=!I;let Z=y>0.72;if(K.arc.visible=Z,K.ball.visible=!Z,K.up.visible=K.lo.visible=!Z&&!this.sp.bead,this.sp.bead)K.ball.scale.set(1,1-0.9*x,1),K.bg.visible=this.ang>0.1||this.sad>0.3;K.u.uLook.value.set(this.look.x*K.s,this.look.y);let lt=Yl(2.62,1.02,R),Lt=Yl(2.66,1.72,C);K.up.rotation.x=Math.PI/2-lt,K.lo.rotation.x=Math.PI/2+Lt,K.up.rotation.z=K.s*(-0.16*this.sad+0.3*this.ang),K.u.uIa.value.copy(this.iris[0]).lerp(qm[0],this.ang),K.u.uIb.value.copy(this.iris[1]).lerp(qm[1],this.ang),K.bg.position.set(0,1.42+0.16*a+0.1*this.happy-0.1*this.sad-0.3*this.ang,0.55+0.12*this.ang),K.bg.scale.setScalar(1+0.22*this.ang),K.bg.rotation.z=K.s*(-0.1+0.38*this.sad-0.14*this.happy-0.42*this.ang)}let L=0.62+0.22*Math.sin(n.uPh.value*0.8)+0.55*this.happy*Math.sin(t*9)*0.5+0.68*ei(d,-1,1.25),[D,k,H]=this.sp.tail||[-3.72,0.25,1],U=this.bend(D)+k,Y=(this.bend(D+0.2)-this.bend(D-0.2))/0.4;this.tail.position.set(D,U,0),this.tail.scale.set(H,H*(this.sp.tail?2.4:1),H),this.tail.rotation.z=Math.atan(Y)*1.5-(this.sp.tail?0.95+0.22*Math.sin(n.uPh.value*1.6):0.42);let V=0.1+0.26*Math.sin(n.uPh.value-2.1);for(let K=0;K<2;K++){let Z=K?-1:1;this.fin[K].rotation.set(Z*L,Z*(-0.18-0.55*m),0),this.fluke[K].rotation.x=-Z*V}let Q=t-this.spinT,wt=Q<1.25?gs(0,1.25,Q):0;if(this.wob*=Math.exp(-e*4),this.root.rotation.set(wt*Math.PI*2+0.05*Math.sin(t*9)*this.wob,0,0.035*Math.sin(t*0.9)-0.07*this.sad+0.05*a+0.16*Math.sin(Math.min(1,Q/1.25)*Math.PI)*(Q<1.25)),this.root.position.x=(this.sp.dx||0)+0.05*this.ang*Math.sin(t*13),this.sp.mag)this.root.scale.setScalar(this.sp.mag);if(this.keyring)this.keyring.rotation.set(0.25*Math.sin(t*2.1),0.3,0.12*Math.sin(t*1.7));if(this.dorsal)this.dorsal.rotation.y=0.06*Math.sin(t*1.1);if(this.root.position.y=0.07*Math.sin(t*1.25)+(Q<1.25?0.5*Math.sin(Q/1.25*Math.PI):0)+0.1*this.happy*Math.abs(Math.sin(t*5)),this.root.position.x+=0.17*Math.min(1.35,h),this.root.position.y+=0.18*Math.min(1.35,p)-0.15*ei(_,-1,1.35),v||g){let K=Qa.forObject(this.g);if(!K)return;if(v)K.fountain(this.blowhole(this.point),v*1.45*this.g.scale.x,n.uRim.value,this);if(g){this.root.updateWorldMatrix(!0,!1);let Z=this.root.matrixWorld,lt=Z.elements[10]<0?-1:1,Lt=1+0.05*n.uPuff.value;this.point.set(this.lip.x,this.lip.y*Lt-0.09,lt*this.lip.z*Lt).applyMatrix4(Z),this.dir.set(1,0.24,lt*0.78).transformDirection(Z),K.ringBubble(this.point,this.dir,g*this.g.scale.x,this)}}}}function $m(t,e,n,i){let s=new Ju({canvas:t,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(i),s.toneMapping=Ia,s.toneMappingExposure=1.12,s.autoClear=!0;let r=new $s,a=new Dn(26,e/n,0.1,80),o=new $s,l=new Jt(new ze(10,32,16),new $e({side:wn,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);vec3 c=mix(vec3(.02,.08,.16),vec3(.12,.50,.62),smoothstep(-.6,.7,d.y));c+=vec3(1.,1.,.95)*3.2*smoothstep(.93,.985,dot(d,normalize(vec3(.35,.85,.45))));c+=vec3(.5,.9,1.)*1.2*smoothstep(.86,.96,dot(d,normalize(vec3(-.7,.35,.6))));gl_FragColor=vec4(c,1.);}"}));o.add(l);let c=new $r(s);r.environment=c.fromScene(o,0.03).texture;let h=new Ol("#bff4ff","#0c4a80",1.05),d=new qr("#fff3dc",2.5),u=new qr("#5fe6ff",2),p=new qr("#9fd4ff",0.55);d.position.set(3,6,5),u.position.set(-4,3,-5),p.position.set(2,-2,6),r.add(h,d,u,p);let _={r:s,scene:r,cam:a,hemi:h,key:d,rim:u,W:e,H:n,size(v,g,m){if(_.W=v,_.H=g,m)s.setPixelRatio(m);s.setSize(v,g,!1),t.style.width=v+"px",t.style.height=g+"px",a.aspect=v/g,a.updateProjectionMatrix()},light(v){d.intensity=2.5*(1-0.72*v),h.intensity=1.05*(1-0.52*v),p.intensity=0.55*(1-0.4*v),u.intensity=2-0.3*v,r.environmentIntensity=1-0.55*v},place(v,{yaw:g=-0.86,cy:m=0.5,fit:S=0.99,maxH:b=0.9}={}){v.rotation.order="XYZ",v.rotation.set(0.13,g,0),v.scale.setScalar(1),v.position.set(0,0,0),v.updateMatrixWorld(!0);let M=new O,T=9,w=-9;for(let[y,R]of[[2.75,0],[2.4,0.9],[2.4,-0.9],[0,1.2],[-3.2,0.3],[-4.2,0.9],[-4.2,-0.9]]){M.set(y,0,R).applyMatrix4(v.matrixWorld);let C=15/(15-M.z);T=Math.min(T,M.x*C),w=Math.max(w,M.x*C)}let f=Math.tan(a.fov*Math.PI/360),x=Math.max((w-T)/S/2/f/a.aspect,3.4/b/2/f);a.position.set(0,0.5,x),a.lookAt(0,0.5,0),a.position.y+=(0.5-m)*2*f*x,a.position.y-=0.5,a.lookAt(0,a.position.y,0),v.position.x=-(T+w)/2,_.D=x},draw(){s.render(r,a)}};return _.size(e,n),_}var Xi=24,Zl=34,to={light:[-0.5,-0.866],n:1.5,depth:1.3,bevel:[0.36,11,28],spread:0.035,blur:[4,11],melt:40,rim:1,dark:1,shadow:1,glow:0.2,swell:2.5,kinds:{regular:{top:0.112,knee:0.15,sat:1.38,frost:1,blur:1,milk:0.05},clear:{top:0.25,knee:0.27,sat:1.18,frost:0.35,blur:0.5,milk:0.02},tint:{top:0.55,knee:9,sat:1.25,frost:0.9,blur:1,milk:0},dark:{top:0.045,knee:0.09,sat:1.25,frost:1,blur:1.1,milk:0}}},mS=`
uniform vec2 uView;uniform float uP;uniform vec2 uB;uniform sampler2D uS;
attribute vec4 aBox;attribute vec4 aIn;attribute vec4 aClip;attribute vec3 aRange;
varying vec2 vP;varying float vS;flat varying vec3 vG;flat varying vec4 vC;flat varying vec4 vL;
void main(){
  vec2 p=mix(aBox.xy,aBox.zw,position.xy);vP=p;vG=aRange;vC=aClip;
  // the average light behind the whole element: five wide looks at a small mip
  vec2 c=(aIn.xy+aIn.zw)*.5,h=(aIn.zw-aIn.xy)*.5;vS=dot((p-c)/h,vec2(-.35,-.65));float l=log2(max(2.,min(h.x,h.y)*uP));vec3 s=vec3(0.);
  for(int i=0;i<5;i++){vec2 o=i==0?vec2(0.):vec2(i<3?-.6:.6,(i&1)==0?-.5:.5);vec2 q=clamp(c+o*h,vec2(0.),uView);s+=textureLod(uS,vec2(q.x,uView.y-q.y)*uP/uB,l).rgb;}
  s*=.2;vL=vec4(s,dot(pow(s,vec3(2.2)),vec3(.2126,.7152,.0722)));
  gl_Position=vec4(p.x/uView.x*2.-1.,1.-p.y/uView.y*2.,0.,1.);
}`,gS=`
#define N ${Xi}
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

vec2 uv(vec2 p){return vec2(p.x,uView.y-p.y)*uP/uB;}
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
}`,_S=(t,e,n)=>Math.max(e,Math.min(n,t)),xS=(t,e)=>{let n=parseFloat(t)||0;return t.endsWith("%")?n/100*e:n};class nd{constructor(t){this.S=t,this.on=!1,this.look=to,this.items=[],this.nodes=new Map,this.dirty=!0,this.hot=0,this.f=0,this.count=0,this.finger={x:0,y:0,down:!1,k:0,r:60},this.last=0,this.slow=0,this.cheap=0,this.trial=0,this.costs=[],this.rest=0,this.pause=4000;let e=this.gl=t.r.getContext(),n=(d)=>new Float32Array(4*d);this.works=!!e.texStorage2D,this.lost=!1,this.tired=!1;let i=(d)=>window.matchMedia?matchMedia(d):{matches:!1},s=i("(prefers-reduced-transparency: reduce)");this.still=i("(prefers-reduced-motion: reduce)");let r=i("(prefers-contrast: more)");this.more=r.matches,r.addEventListener?.("change",()=>{this.more=r.matches,this.hot=0.8}),this.plain=s.matches,s.addEventListener?.("change",()=>{this.plain=s.matches,this.set()});let a=t.r.domElement;a.addEventListener("webglcontextlost",()=>{this.lost=!0,this.set()}),a.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.checked=!1,this.set()});let o=this.geo=new kl,l=(d,u)=>{let p=new os(new Float32Array(Xi*u),u).setUsage(Gr);return o.setAttribute(d,p),p};o.setAttribute("position",new Pn(new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),3)),o.setIndex([0,2,1,1,2,3]),this.a={box:l("aBox",4),in:l("aIn",4),clip:l("aClip",4),range:l("aRange",3)};let c=(d)=>({value:d});this.u={uS:c(null),uB:c(new ht(1,1)),uView:c(new ht(1,1)),uP:c(1),uLight:c(new ht),uIor:c(1.5),uSpread:c(0),uRim:c(1),uDark:c(1),uShade:c(1),uSwell:c(0),uCheap:c(0),uTouch:c(new Ue),uR:c(n(Xi)),uC:c(n(Xi)),uQ:c(n(Xi)),uM:c(n(Xi)),uK:c(n(Xi)),uO:c(n(Xi))},this.mat=new $e({uniforms:this.u,vertexShader:mS,fragmentShader:gS,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:ol,blendSrc:ll,blendDst:cl,blendEquation:ls,side:en});let h=new Jt(o,this.mat);h.frustumCulled=!1,this.scene=new $s,this.scene.add(h),this.cam=new Xr,new MutationObserver(()=>{this.dirty=!0,this.hot=0.8}).observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-glass","data-melt","data-glass-clip","class","hidden","data-v"]}),this.set()}set(){this.on=this.works&&!this.lost&&!this.plain&&!this.tired,document.documentElement.classList.toggle("gl-glass",this.on&&!!this.live)}fail(t){console.warn("glass off:",t),this.works=!1,this.set()}size(){this.fit()}fit(){let t=this.S.r.getDrawingBufferSize(this.buf||=new ht);if(this.tex&&this.tex.image.width===t.x&&this.tex.image.height===t.y)return;this.slow=this.cheap=0,this.tex?.dispose();let e=this.tex=new Tl(t.x,t.y);e.minFilter=hs,e.magFilter=Tn,e.generateMipmaps=!1,this.u.uS.value=e,this.u.uB.value.copy(t)}touch(t,e,n){let i=this.finger;if(n===!1){i.down=!1;return}if(n&&!i.down)i.down=this.items.some((r)=>r.b&&t>r.b.left-10&&t<r.b.right+10&&e>r.b.top-10&&e<r.b.bottom+10),i.r=55;if(i.down)i.x=t,i.y=e}scan(){this.dirty=!1;let t=new Map(this.items.map((i)=>[i.el,i])),e=new Map,n=(i)=>{if(!i||i===document.documentElement)return null;let s=e.get(i);if(!s)e.set(i,s=this.nodes.get(i)||{el:i,cs:getComputedStyle(i),f:-1,o:1,bf:-1,b:null});return s.up=n(i.parentElement),s};this.items=[...document.querySelectorAll("[data-glass]")].map((i)=>{let s=t.get(i)||{el:i,r:null};s.kind=to.kinds[i.dataset.glass]?i.dataset.glass:"regular",s.melt=i.dataset.melt||"",s.node=n(i),s.clips=[];for(let r=i.parentElement;r;r=r.parentElement)if(r.hasAttribute("data-glass-clip"))s.clips.push(n(r));return s}),this.nodes=e}opacity(t){if(!t)return 1;if(t.f!==this.f)t.f=this.f,t.o=+t.cs.opacity*this.opacity(t.up);return t.o}frame4(t){if(t.bf!==this.f)t.bf=this.f,t.b=t.el.getBoundingClientRect();return t.b}style(t,e){let n=t.node.cs,i=t.el.offsetWidth||e.width,s=t.el.offsetHeight||e.height,r=Math.min(e.width/i,e.height/s),a=[n.borderTopLeftRadius,n.borderTopRightRadius,n.borderBottomRightRadius,n.borderBottomLeftRadius].map((o)=>xS(o.split(" ")[0],Math.min(i,s))*r);if(t.r=a,t.rw=e.width,t.rh=e.height,t.tint=null,t.k=parseFloat(n.getPropertyValue("--melt"))||to.melt,t.kind==="tint"){let o=n.getPropertyValue("--tint").trim().split(/[\s,]+/).map(Number),l=parseFloat(n.getPropertyValue("--tint-a"));t.tint=[...o.length>2&&o.every(isFinite)?o.slice(0,3):[255,210,63],isFinite(l)?l:0.75]}}read(t){if(this.dirty)this.scan();this.hot=Math.max(0,this.hot-t),this.f++;let{W:e,H:n}=this.S,i=[];for(let s=0;s<this.items.length&&i.length<Xi;s++){let r=this.items[s],a=r.el.getBoundingClientRect();if(r.b=null,a.width<2||a.height<2)continue;let o=0,l=0,c=e,h=n;for(let u of r.clips){let p=this.frame4(u);o=Math.max(o,p.left),l=Math.max(l,p.top),c=Math.min(c,p.right),h=Math.min(h,p.bottom)}if(a.left-Zl>c||a.right+Zl<o||a.top-Zl>h||a.bottom+Zl<l||c<=o||h<=l||r.node.cs.visibility==="hidden")continue;let d=this.opacity(r.node);if(d<0.01)continue;if(!r.r||this.hot||(this.f+s)%6===0)this.style(r,a);r.b=a,r.o=d,r.clip=r.clips.length?[o,l,c,h]:[-99,-99,e+99,n+99],i.push(r)}return i}groups(t){let e=[],n={};for(let i of t){if(!i.melt){e.push([i]);continue}let s=n[i.melt]||=[],r=s.filter((o)=>o.some((l)=>Math.hypot(Math.max(0,i.b.left-l.b.right,l.b.left-i.b.right),Math.max(0,i.b.top-l.b.bottom,l.b.top-i.b.bottom))<i.k));if(!r.length){let o=[i];s.push(o),e.push(o);continue}let a=r[0];a.push(i);for(let o of r.slice(1))a.push(...o),s.splice(s.indexOf(o),1),e.splice(e.indexOf(o),1)}return e}fill(t){let e=this.u,n=this.u.uP.value,i=e.uR.value,s=e.uC.value,r=e.uQ.value,a=e.uM.value,o=e.uK.value,l=e.uO.value,c=this.a,h=to,d=0,u=0;for(let p of this.groups(t)){let _=1e5,v=1e5,g=-1e5,m=-1e5,S=d,b=p[0].clip;for(let M of p){let T=M.b,{width:w,height:f}=T,x=Math.min(w,f),y=d*4,R=h.kinds[this.more&&M.kind!=="tint"?"dark":M.kind],C=M.rw?Math.min(w/M.rw,f/M.rh):1;_=Math.min(_,T.left),v=Math.min(v,T.top),g=Math.max(g,T.right),m=Math.max(m,T.bottom),i[y]=T.left+w/2,i[y+1]=T.top+f/2,i[y+2]=w/2,i[y+3]=f/2;let I=M.r.map((V)=>V*C),L=Math.min(1,w/Math.max(I[0]+I[1],I[2]+I[3],0.01),f/Math.max(I[0]+I[3],I[1]+I[2],0.01)),D=0;for(let V=0;V<4;V++)D=Math.max(D,s[y+V]=I[V]*L);let k=Math.min(_S(x*h.bevel[0],h.bevel[1],h.bevel[2]),Math.max(D,9),x/2),H=Fa.smoothstep(x,64,260),U=(h.blur[0]+(h.blur[1]-h.blur[0])*H)*R.blur;a[y]=k,a[y+1]=k*h.depth*(0.35+0.65*M.o),a[y+2]=Math.max(0,Math.log2(U*n/0.65)),a[y+3]=M.o;let Y=M.tint;r[y]=Y?Y[0]/255:0,r[y+1]=Y?Y[1]/255:0,r[y+2]=Y?Y[2]/255:0,r[y+3]=Y?Y[3]:0,o[y]=R.top,o[y+1]=R.knee,o[y+2]=R.sat,o[y+3]=R.frost,l[y]=R.milk,l[y+1]=p.length>1?(1-M.o)*M.k:0,d++}c.in.setXYZW(u,_,v,g,m),c.clip.setXYZW(u,...b),c.range.setXYZ(u,S,d,p[0].k),c.box.setXYZW(u++,Math.max(_-25,b[0]),Math.max(v-18,b[1]),Math.min(g+25,b[2]),Math.min(m+32,b[3]))}for(let p in c)c[p].needsUpdate=!0;this.geo.instanceCount=u,this.count=d}frame(t,e){if(this.on&&this.trial)return this.probe(t,e);if(this.S.draw(),this.on)this.paint(t,e),this.watch()}paint(t,e){try{let n=this.finger,i=to,s=this.u,r=this.S.r;n.k+=((n.down?1:0)-n.k)*(1-Math.exp(-e*(n.down?16:6))),n.r+=(165-n.r)*(1-Math.exp(-e*7));let a=this.read(e);if(!a.length){this.count=0;return}this.fit(),s.uView.value.set(this.S.W,this.S.H),s.uP.value=this.buf.x/this.S.W,this.fill(a),s.uLight.value.set(...i.light),s.uIor.value=i.n,s.uSpread.value=i.spread,s.uRim.value=i.rim,s.uDark.value=i.dark,s.uShade.value=i.shadow,s.uSwell.value=this.still.matches?0:i.swell,s.uCheap.value=this.cheap,s.uTouch.value.set(n.x,n.y,n.k>0.01?n.k*i.glow:0,n.r),s.uSwell.value/=Math.max(i.glow,0.01),this.grab();let o=r.autoClear;if(r.autoClear=!1,r.render(this.scene,this.cam),r.autoClear=o,!this.checked)this.check();if(this.on&&!this.live)this.live=!0,this.set()}catch(n){this.fail(n)}}grab(){let t=this.S.r,e=this.gl;t.copyFramebufferToTexture(this.tex),t.state.bindTexture(e.TEXTURE_2D,t.properties.get(this.tex).__webglTexture),e.generateMipmap(e.TEXTURE_2D),t.state.unbindTexture()}check(){this.checked=!0;let t=this.gl,e=this.S.r,n=e.properties.get(this.mat).currentProgram;if(n?.diagnostics&&!n.diagnostics.runnable)return this.fail("shader");let i=t.createFramebuffer(),s=new Uint8Array(4),r=(o)=>{if(t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.properties.get(this.tex).__webglTexture,o),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)return 1;let l=2**o;return t.readPixels(this.buf.x/2/l|0,this.buf.y*0.7/l|0,1,1,t.RGBA,t.UNSIGNED_BYTE,s),s[0]+s[1]+s[2]};e.state.bindFramebuffer(t.FRAMEBUFFER,i);let a=r(0)>0&&r(4)>0;if(e.state.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(i),!a)this.fail("empty copy")}watch(){let t=performance.now(),e=t-this.last;if(this.last=t,e>250)return;if(this.slow=e>22?this.slow+1:Math.max(0,this.slow-2),this.slow>110&&t>this.rest)this.slow=0,this.trial=7,this.costs.length=0}wait(){this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,this.one||=new Uint8Array(4))}probe(t,e){this.wait();let n=performance.now();if(this.S.draw(),this.paint(t,e),this.wait(),this.costs.push(performance.now()-n),this.last=performance.now(),--this.trial)return;let i=this.cost=this.costs.sort((s,r)=>s-r)[3];if(i<=22){this.rest=performance.now()+(this.pause=Math.min(240000,this.pause*4));return}if(!this.cheap)this.cheap=1;else this.tired=!0,console.warn("glass off: a frame takes",Math.round(i),"ms"),this.set()}}var vS=["mute","snail","music","vib"];function Ym(t){let e=document.querySelector("#tools"),n=e.querySelector("#drop"),i=[...e.querySelectorAll(".tool")],s=!1,r=0,a=()=>i.filter((c)=>!c.hidden).forEach((c,h,d)=>{let u=c.firstElementChild.offsetWidth;c.style.setProperty("--n",h+1),c.style.setProperty("--last",d.length),c.style.setProperty("--w",(u?u+60:44)+"px")}),o=()=>{if(clearTimeout(r),s&&t())r=setTimeout(()=>l(!1),5000)},l=(c)=>{if(c)a();s=c,e.classList.toggle("open",c),e.classList.toggle("shut",!c),n.setAttribute("aria-expanded",c),o()};return n.onclick=()=>l(!s),e.addEventListener("click",(c)=>{let h=c.target.closest(".tool");if(h)vS.includes(h.id)?(a(),o()):l(!1)}),addEventListener("pointerdown",(c)=>{if(s&&!e.contains(c.target))l(!1)},{capture:!0,passive:!0}),addEventListener("keydown",(c)=>{if(s&&c.key==="Escape")l(!1),n.focus()}),{close:()=>s&&l(!1),fit:a,get on(){return s}}}var Jl=(t,e={})=>new Hn({color:t,roughness:0.4,clearcoat:0.5,clearcoatRoughness:0.25,envMapIntensity:0.6,...e});function id(t,e,n,i,s=1){let r=new Hn({color:"#06121f",roughness:0.1,clearcoat:1}),a=new ps({color:"#fff"}),o=new Hi({color:"#ff8fa0",roughness:0.7});for(let c of[1,-1]){let h=new Jt(new ze(0.11*s,20,14),r);h.position.set(c*e,n,i),h.scale.set(1,1.15,0.6),t.add(h);let d=new Jt(new ze(0.036*s,10,8),a);d.position.set(c*e+0.035*s,n+0.05*s,i+0.062*s),t.add(d);let u=new Jt(new ze(0.07*s,12,8),o);u.position.set(c*(e+0.13*s),n-0.13*s,i-0.035*s),u.scale.set(1,0.6,0.4),t.add(u)}let l=new Jt(new Qn(0.055*s,0.016*s,8,16,Math.PI),r);l.position.set(0,n-0.07*s,i+0.03*s),l.rotation.z=Math.PI,t.add(l)}function yS(){let t=new ke,e=["#ffb037","#ff7d5c","#ffd84d","#ff9ac0","#ffb037"];return t.userData.f=e.map((n,i)=>{let s=new ke,r=new Jt(new ze(0.2,20,14),Jl(n));r.scale.set(1.35,0.92,0.55);let a=new Jt(new za(0.15,0.24,14),Jl(n));a.scale.z=0.3,a.rotation.z=-Math.PI/2,a.position.x=-0.33,s.add(r,a);for(let o of[1,-1]){let l=new Jt(new ze(0.05,12,10),new Hn({color:"#06121f",roughness:0.1,clearcoat:1}));l.position.set(0.15,0.04,0.085*o),s.add(l);let c=new Jt(new ze(0.017,8,6),new ps({color:"#fff"}));c.position.set(0.17,0.06,0.125*o),s.add(c)}return s.userData={o:[Math.cos(i*2.4)*0.55,Math.sin(i*2.4)*0.42,(i-2)*0.2],t:a},t.add(s),s}),t.userData.up=(n,i)=>t.userData.f.forEach((s,r)=>{let a=s.userData.o;s.position.set(a[0]+0.08*Math.sin(n*1.7+r),a[1]+0.07*Math.sin(n*2.1+r*2)+i*0.3*Math.abs(Math.sin(n*9+r)),a[2]),s.rotation.y=0.25*Math.sin(n*6+r*1.3)*0.5,s.userData.t.rotation.y=0.6*Math.sin(n*11+r)}),t}function MS(){let t=new ke,e=new ke;t.add(e);let n=new Jt(new ze(0.42,36,20,0,6.284,0,1.75),new Hn({color:"#ff9fe0",emissive:"#c03cff",emissiveIntensity:0.35,transparent:!0,opacity:0.78,roughness:0.15,clearcoat:1,side:en}));e.add(n);let i=new Jt(new ze(0.22,20,14),new ps({color:"#ffd9f6",transparent:!0,opacity:0.55}));i.position.y=0.08,e.add(i),id(e,0.15,0.05,0.39,0.8);let s=new ps({color:"#ffb4ec",transparent:!0,opacity:0.6}),r=[];for(let o=0;o<7;o++){let l=o/7*6.283,c=[];for(let h=0;h<7;h++){let d=new Jt(new ze(0.052-h*0.005,10,8),s);e.add(d),c.push(d)}r.push([l,c])}let a=0;return t.userData.up=(o,l,c,h=0)=>{a+=c*(2.4+l*5+h*8);let d=Math.sin(a);n.scale.set(1+0.08*d,1-0.1*d,1+0.08*d),e.position.y=0.1*Math.sin(o*1.2-1);for(let[u,p]of r)p.forEach((_,v)=>_.position.set(Math.cos(u)*(0.28-0.012*v+0.03*Math.sin(o*2.6-v*0.7+u))*(1-0.1*h*v),-0.08-v*0.105*(1+0.7*h),Math.sin(u)*0.28*(1-0.1*h*v)+0.04*Math.sin(o*2.2-v*0.6+u*2)))},t}function SS(){let t=new Wi({calf:!0}),e=new ke;return t.g.scale.setScalar(0.3),t.g.rotation.y=-0.7,e.add(t.g),e.userData={up:(n,i,s,r=0)=>{if(t.rush=r,i>0.5&&t.mood!=="joy")t.setMood("joy");if(i<0.2&&t.mood==="joy")t.setMood("calm");t.update(n,s)},whale:t},e}function bS(){let t=new ke,e=new ke;t.add(e);let n=Jl("#ff8a5c",{emissive:"#7a1f3a",emissiveIntensity:0.25}),i=new Jt(new ze(0.38,32,24),n);i.scale.set(1,1.05,0.95),e.add(i);let s=[1,-1].map((o)=>{let l=new ke,c=new Jt(new ze(0.2,20,14),n);return c.scale.set(1.25,0.55,0.22),c.position.x=o*0.2,l.position.set(o*0.28,0.22,0),l.add(c),e.add(l),[l,o]});id(e,0.15,0.02,0.36,0.95);let r=[];for(let o=0;o<8;o++){let l=o/8*6.283+0.2,c=new ke;for(let h=0;h<4;h++){let d=new Jt(new ze(0.12-h*0.02,14,10),n);d.position.set(0.1+h*0.075,-h*0.055,0),c.add(d)}c.position.y=-0.24,c.rotation.y=l,e.add(c),r.push(c)}let a=0;return t.userData.up=(o,l,c,h=0)=>{a+=c*(3+l*8);for(let[d,u]of s)d.rotation.z=u*(0.25+0.5*Math.sin(a)*(1-h)+1*h);e.position.y=0.08*Math.sin(o*1.5),r.forEach((d,u)=>d.rotation.z=(-0.25+0.18*Math.sin(o*2.2+u))*(1-h)+(0.95+0.1*Math.sin(o*13+u))*h)},t}function wS(){let t=new ke,e=new ke;t.add(e);let n=new Va;for(let s=0;s<=10;s++){let r=s/10*6.283+Math.PI/2,a=s%2?0.24:0.5;s?n.lineTo(Math.cos(r)*a,Math.sin(r)*a):n.moveTo(Math.cos(r)*a,Math.sin(r)*a)}let i=new Jt(new Wa(n,{depth:0.06,bevelEnabled:!0,bevelSize:0.09,bevelThickness:0.09,bevelSegments:8,curveSegments:4}),Jl("#ffd23f",{emissive:"#ffb300",emissiveIntensity:0.55}));return i.position.z=-0.03,e.add(i),id(e,0.12,0.02,0.15,0.8),t.userData.up=(s,r)=>{e.rotation.z=0.18*Math.sin(s*1.3)+r*Math.sin(s*10)*0.4,e.scale.setScalar(1+0.04*Math.sin(s*3))},t}var Kl=[{n:"Рыбки",mk:yS,at:[-0.6,0.62,-1],s:1},{n:"Медуза",mk:MS,at:[0.62,0.66,-0.6],s:1.05},{n:"Китёнок",mk:SS,at:[-0.56,-0.64,1.2],s:1},{n:"Осьминожек",mk:bS,at:[0.66,-0.6,0.6],s:1.05},{n:"Звезда",mk:wS,at:[-0.02,0.5,1.4],s:0.72}];var eo=[["3R","4R2","5R3","3D","1+31"],["1+1+3","4D","6R","2+3","1+32"],["4R1","5R2","7R","7D1","5R1"],["8R","7D2","9R","8D","10R"],["6i","7i","8i","9i","10i"]],Ge=eo.flat(),Kr={"1+1+3":"Раз, два, тра-та-та","5R1":"Горошек","5R3":"Метроном","4R2":"Четыре шага","5R2":"Пять ступенек","4D":"Разбег","6i":"Шестерёнка","8i":"Молния","7D1":"Мячик","7i":"Трещотка","9i":"Мотор","4R1":"Дробь","2+3":"Та-та, раз-два-три","1+32":"Пауза и трель","6R":"Часы","3D":"Спотык","8R":"Поезд","10i":"Швейная машинка","1+31":"Шаг и бегом","9R":"Длинный поезд","7D2":"Два прыжка","10R":"Товарняк","7R":"Дождик","3R":"Три капли","8D":"Тяжёлый мячик"},ui=(t)=>t.reduce((e,n)=>e+n,0),tr=(t)=>t.reduce((e,n)=>(e.push(e.at(-1)+n),e),[0]),Ql=(t)=>eo.findIndex((e)=>e.includes(t)),TS=[0.46,0.36,0.28,0.25,0.2];function di(t,e,n=1){let i=TS[Ql(e)]??0.28;return t.map((s)=>s*Math.max(1,Math.min(i/Math.min(...t),1.15/Math.max(...t)))*n)}var AS=(t,e)=>{let n=ui(t),i=ui(e);return 0.5*t.reduce((s,r,a)=>s+Math.abs(r/n-e[a]/i),0)},jl=0.215,ES=0.125,RS=(t)=>{let e=[...t].sort((i,s)=>i-s),n=e.length>>1;return e.length%2?e[n]:(e[n-1]+e[n])/2};function _s(t,e,n=0){let i=t.length-e.length;if(i===1&&n>1){let u=tr(t),p=null;for(let _=1;_<u.length;_++){let v=u.filter((m,S)=>S!==_),g=_s(v.slice(1).map((m,S)=>m-v[S]),e,n);if(!p||g.e<p.e)p=g}if(p.ok)return{...p,great:!1}}if(i)return{ok:!1,diff:i,pct:0,e:9,why:"count"};let s=t.map((u,p)=>Math.log(Math.max(0.03,u)/e[p])),r=s.length>2?RS(s):ui(s)/s.length,a=s.map((u)=>u-r),o=Math.sqrt(ui(a.map((u)=>u*u))/a.length),l=a.reduce((u,p,_)=>Math.abs(p)>Math.abs(a[u])?_:u,0),c=Math.exp(r),h=Math.round(100*Math.max(0,Math.min(1,1.06-1.9*o-0.45*Math.max(0,Math.abs(r)-0.3)))),d=Math.abs(r)>0.52+0.1*n;return{ok:(o<=jl||o<=jl+0.05*n&&PS(t,e))&&!d,great:o<=ES&&Math.abs(r)<0.34,diff:0,pct:h,e:o,tempo:c,bad:l,long:a[l]>0,...CS(t,e,c,l),why:d?r>0?"slow":"fast":"shape"}}function CS(t,e,n,i){let s=t.map((l,c)=>l/n-e[c]),r=(l)=>s[l]!==void 0&&s[l]*s[i]<0&&Math.abs(s[l])>0.5*Math.abs(s[i])?Math.abs(s[l]):0,a=i>0?r(i-1):0,o=r(i+1);return a&&a>=o?{tap:i,early:s[i-1]<0}:{tap:i+1,early:s[i]<0}}function PS(t,e){let n=Math.min(...e),i=Math.max(...e);if(i/n<1.35)return!0;let s=Math.sqrt(n*i),r=(l,c)=>{let h=l.filter((d,u)=>c(e[u])).map((d)=>Math.log(Math.max(0.03,d)));return ui(h)/h.length},a=(l)=>l>s,o=(l)=>l<=s;return r(t,a)-r(t,o)>=0.5*(r(e,a)-r(e,o))}function Zm(t,e){let n=null;for(let[i,s]of Object.entries(e)){if(s.i.length!==t.length)continue;let r=AS(t,s.i),a=r+0.03*Math.abs(Math.log(ui(t)/ui(s.i)));if(!n||a<n.c)n={k:i,c:a,s:_s(t,s.i).pct}}return n}var Jm=(t)=>{let e=Math.random()*ui(Object.values(t));for(let[n,i]of Object.entries(t))if((e-=i)<=0)return n;return Object.keys(t)[0]};var IS=[[0,2,4,7,9,12],[0,2,4,7,10,12],[0,2,3,7,9,12],[0,3,5,7,10,12],[0,2,3,7,8,12]],LS={"3R":[0,3,0],"4R2":[0,2,4,3],"5R3":[2,3,2,5,3],"3D":[4,2,0],"1+31":[3,5,1,0],"1+1+3":[0,2,4,3,0],"4D":[1,2,5,3],"6R":[3,1,3,1,4,0],"2+3":[3,5,4,1,0],"1+32":[0,4,2,3],"4R1":[2,2,3,0],"5R2":[5,4,3,2,0],"7R":[4,2,3,1,2,1,0],"7D1":[0,5,1,4,1,3,0],"5R1":[1,3,2,4,0],"8R":[0,0,2,3,3,4,5,3],"7D2":[1,4,1,2,5,4,3],"9R":[0,1,3,0,1,4,5,4,3],"8D":[5,0,4,0,3,1,2,0],"10R":[0,3,3,1,4,4,2,5,3,0],"6i":[0,2,1,3,4,3],"7i":[3,2,3,2,4,1,0],"8i":[0,3,2,5,4,3,2,0],"9i":[0,2,0,2,3,1,4,1,0],"10i":[3,1,4,2,5,3,4,2,1,0]};function DS(t,e){let n=2166136261,i=(r)=>(n=Math.imul(n^n>>>15,2246822519)>>>0,n=n+1831565813>>>0,n%r);for(let r of t)n=Math.imul(n^r.charCodeAt(0),16777619)>>>0;let s=[i(4)];while(s.length<e){let r=[-2,-1,1,1,2,3][i(6)],a=s.at(-1)+r;s.push(a<0||a>5?s.at(-1)-r<0?1:Math.min(5,Math.max(0,s.at(-1)-r)):a)}return s}function Qm(t,e,n=0){let i=Math.max(0,Ql(t)),s=IS[i],r=LS[t]||DS(t,e),a=r.slice(0,e);if(e!==r.length&&e){while(a.length<e)a.push(a.at(-1)===3?1:3);if(e>1&&!a[e-2])a[e-2]=3;a[e-1]=0}let o=a.indexOf(Math.max(...a)),l=0;for(let u of t+"/"+n)l=Math.imul(l^u.charCodeAt(0),16777619)>>>0;if(n){let u=[];for(let p=0;p<e-1;p++)for(let _ of[a[p]-1,a[p]+1]){if(s[_]==null||p!==o&&_>=a[o])continue;if(p===o&&a.some((g,m)=>m!==p&&g>=_))continue;let v=(g)=>(a[p]-a[g])*(_-a[g])>0;if((!p||v(p-1))&&v(p+1))u.push([p,_])}if(u.length){let[p,_]=u[l%u.length];a[p]=_}}let c=a.map((u)=>s[u]),h=c.map((u,p)=>p===o?"spout":p===e-1?u?"ring":"tail":!p||u===c[p-1]?"mouth":u>c[p-1]?"fins":"ring"),d={formant:740-i*60+l%283,vibrato:3.6+l%13*0.12,depth:6+l%7,breath:0.07+l%9*0.008,glide:0.12+l%11*0.007};return{notes:c,top:o,fx:h,timbre:d}}var Km=(t)=>Math.max(0,Math.min(1,t));function jm(t,e){let n=t.value;t.cancelScheduledValues(e),t.setValueAtTime(n,e)}function t0(t,e){let n=new Set,i=t.sampleRate,s=t.createBuffer(1,i,i),r=t.createBuffer(2,Math.ceil(i*0.6),i),a,o=193,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/2147483648-1,c=s.getChannelData(0);for(let m=0;m<c.length;m++)c[m]=l();for(let m=0;m<2;m++){let S=r.getChannelData(m),b=Math.round(i*(0.021+m*0.006)),M=0;for(let T=b;T<S.length;T++)M=M*0.72+l()*0.28,S[T]=M*Math.sqrt(0.18/i)*Math.exp(-10*(T-b)/i)}let h=t.createConvolver();h.normalize=!1,h.buffer=r,h.connect(e);let d=t.createPeriodicWave(new Float32Array(8),Float32Array.of(0,1,0.34,0.18,0.09,0.065,0.035,0.02));function u(m,{formant:S=760,vibrato:b=4.2,depth:M=9,breath:T=0.1,glide:w=0.16}={},f=1){let x=t.createOscillator(),y=t.createOscillator(),R=t.createGain(),C=t.createBufferSource(),I=t.createGain(),L=t.createBiquadFilter(),D=t.createBiquadFilter(),k=t.createGain(),H=t.createGain(),U=[x,y,C],Y=x.frequency,V=R.gain,Q=D.frequency,wt=k.gain,K=540+0.2*S,Z=M*(0.45+0.55*f);if(f)x.setPeriodicWave(d);y.frequency.value=b,V.value=0,y.connect(R).connect(x.detune),C.buffer=s,C.loop=!0,I.gain.value=T*f,C.connect(I).connect(L),L.type="peaking",L.frequency.value=S,L.Q.value=1.7,L.gain.value=4*f,D.type="lowpass",D.Q.value=-3,Q.value=K,wt.value=0,x.connect(L).connect(D).connect(k).connect(H),H.connect(e),H.connect(h);let lt,Lt,Xt=!1,Ft={beat:ue,stop:Se,end:1/0};n.add(Ft),x.onended=()=>{if(n.delete(Ft),a===Ft)a=null;for(let vt of[...U,R,I,L,D,k,H])vt.disconnect()};for(let vt of U)vt.start(m);function Tt(vt){Ft.end=vt;for(let oe of U)oe.stop(vt)}function Se(vt=0.06){let oe=t.currentTime,it=Math.min(Ft.end,oe+Math.max(0.008,vt));if(oe>=Ft.end||Xt&&it>=Ft.end)return;if(Xt)jm(H.gain,oe);else H.gain.setValueAtTime(oe<=m?0:1,oe);H.gain.linearRampToValueAtTime(0,it),Xt=!0,Tt(it)}function ue(vt,oe,it,dt,mt,Pt,Dt=!1){let qt=oe%it.length,zt=130.81*mt*2**((it[qt]??0)/12),fe=qt===it.indexOf(Math.max(...it)),he=0.18*Km(Pt)*(0.25+0.75*f),Te=he*0.37;if(Dt&&lt){for(let Qt of[Y,V,wt,Q])jm(Qt,vt);Y.linearRampToValueAtTime(zt,vt+0.038)}else{if(lt){let Qt=vt-Math.min(w,(vt-Lt)*0.48);Y.setValueAtTime(lt,Qt),Y.exponentialRampToValueAtTime(zt,vt),V.setValueAtTime(Z,Qt),V.linearRampToValueAtTime(0,vt)}else Y.setValueAtTime(zt,vt),V.setValueAtTime(0,vt);wt.setValueAtTime(lt?Te:0,vt),Q.setValueAtTime(K,vt)}lt=zt,Lt=vt;let F=Math.min(0.13,(dt||0.4)*0.48),Xe=Math.min(0.007,F*0.24);if(wt.linearRampToValueAtTime(he*(fe?1.08:1),vt+Xe),wt.linearRampToValueAtTime(he*0.91,vt+F*0.29),wt.linearRampToValueAtTime(he*0.52,vt+F*0.62),wt.linearRampToValueAtTime(Te,vt+F),Q.linearRampToValueAtTime(K+S*(0.25+1.3*f)*(fe?1.24:1),vt+Xe),Q.linearRampToValueAtTime(K,vt+F),V.linearRampToValueAtTime(Z,vt+F),!dt){let Qt=vt+(Dt?0.9:0.38);if(Dt)wt.setValueAtTime(Te,vt+0.48);wt.linearRampToValueAtTime(0,Qt),Tt(Qt+0.005)}}return Ft}function p({times:m,notes:S,timbre:b,at:M=0,rate:T=1,vol:w=1,body:f=1}){if(!m.length)return{stop(){}};let x=t.currentTime+M,y=u(x+m[0],b,Km(f));return m.forEach((R,C)=>y.beat(x+R,C,S,C+1<m.length?m[C+1]-R:0,T,w)),{stop:y.stop}}function _(m,S,b,{rate:M=1,vol:T=1}={}){let w=t.currentTime;if(!a||w>=a.end)a=u(w,b);a.beat(w,m,S,0,M,T,!0)}function v(){a?.stop(),a=null}function g(m=0.06){for(let S of n)S.stop(m);a=null}return{sing:p,tapOn:_,tapOff:v,stopAll:g}}var jr,sd=(()=>{try{return localStorage.whalemute==="1"}catch(t){return!1}})(),ao=()=>sd;function i0(t){sd=t;try{localStorage.whalemute=t?"1":"0"}catch(e){}if(jr)jr.gain.cancelScheduledValues(ft.currentTime),jr.gain.setValueAtTime(t?0:1,ft.currentTime)}var ft,In,ec,nc=[],xs,NS={},US={},tc=[0,4,7,9,12,16,19,21,24,28],qi=(t)=>261.63*2**(t/12),rd=(t)=>NS[t]||=fetch("assets/"+t).then((e)=>e.arrayBuffer()).catch(()=>null),FS=["hello","listen","together","you","memory","good1","good2","good3","almost","repeat","guess","deeper","friend","final","talk","bossin","waves","deal","ouch"];rd("click.wav");FS.forEach((t)=>rd(`voice/${t}.mp3`));var ad=async(t)=>US[t]||=await(async()=>{let e=await rd(t);return e&&new Promise((n)=>ft.decodeAudioData(e.slice(0),n,()=>n(null))?.catch?.(()=>n(null)))})();async function dn(){if(!ft){try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(t){}ft=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),In=ft.createDynamicsCompressor(),In.threshold.value=-14,In.ratio.value=4,jr=ft.createGain(),jr.gain.value=sd?0:1,In.connect(jr).connect(ft.destination),ft.resume?.(),OS();{let t=ft.createGain();t.gain.value=1.9,t.connect(In),so=t0(ft,t)}ec=await ad("click.wav")}if(ft.state!=="running")ft.resume?.()}var s0=()=>!!ec,r0=()=>ft?.outputLatency||ft?.baseLatency||0.02;function Ke(t,e,{g:n=0.2,d:i=0.35,type:s="sine",slide:r=0,keep:a=!1}={}){let o=ft.createOscillator(),l=ft.createGain(),c=ft.currentTime+e;if(o.type=s,o.frequency.setValueAtTime(t,c),r)o.frequency.exponentialRampToValueAtTime(Math.max(30,t*r),c+i);if(l.gain.setValueAtTime(0.0001,c),l.gain.exponentialRampToValueAtTime(n,c+0.006),l.gain.exponentialRampToValueAtTime(0.0001,c+i),o.connect(l).connect(In),o.start(c),o.stop(c+i+0.02),a)nc.push(o)}var so=null,ic=new Set;function od(t,e,{at:n=0,rate:i=1,vol:s=1,body:r=1}={}){if(!so)return;let a={times:e,timbre:t.timbre,at:Math.max(n,0.002-ft.currentTime),rate:i,body:r};if(ic.add(so.sing({...a,notes:t.notes,vol:s})),ld)ic.add(so.sing({...a,notes:t.notes.map((o)=>o+7),vol:s*0.38}))}var a0=(t,e,n=1)=>so?.tapOn(Math.min(e,t.notes.length-1),t.notes,t.timbre,{rate:n,vol:0.9}),ld=!1,sc=(t)=>{ld=t};function rc(t=0,e=0,{who:n="me",vol:i=0.8,rate:s=1,dry:r=!0}={}){if(!ec)return;let a=ft.createBufferSource(),o=ft.createGain();if(a.buffer=ec,a.playbackRate.value=n==="whale"?0.82*s:1.15,o.gain.value=i*(n==="whale"?0.95:0.65),a.connect(o).connect(In),a.start(Math.max(0,ft.currentTime+e)),n==="whale")nc.push(a);if(r)return;let l=qi(tc[t%10]-(n==="whale"?12:0))*(n==="whale"?s:1);if(ld)for(let c of[1,1.004,1.5])Ke(l*c,e,{g:0.075*i,d:0.75,type:"triangle",keep:n==="whale"});else Ke(l,e,{g:0.16*i,d:0.5,keep:n==="whale"});Ke(l*4,e,{g:0.035*i,d:0.12,keep:n==="whale"})}function Qr(){for(let t of ic)t?.stop?.(0.06);ic.clear();for(let t of nc)try{t.stop()}catch(e){}nc=[]}var no=null,ce={boop(){if(!ft)return;Ke(420,0,{g:0.22,d:0.2,slide:0.45}),Ke(640,0.09,{g:0.1,d:0.14,slide:1.5})},ready(){if(ft)Ke(523,0,{g:0.1,d:0.16}),Ke(784,0.09,{g:0.11,d:0.26})},pop(t=700){if(ft)Ke(t,0,{g:0.12,d:0.09,slide:1.8})},pearl(t){if(ft)Ke(qi(tc[t%10]+12),0,{g:0.09,d:0.45})},star(t){if(!ft)return;[0,4,7].forEach((e,n)=>Ke(qi(12+e+t*3),n*0.05,{g:0.12,d:0.55}))},win(){if(!ft)return;[0,4,7,12,16,19,24].forEach((t,e)=>{Ke(qi(t),e*0.075,{g:0.13,d:0.6}),Ke(qi(t+12),e*0.075+0.02,{g:0.05,d:0.5})})},purr(){if(!ft)return;let t=ft.createOscillator(),e=ft.createOscillator(),n=ft.createGain(),i=ft.createGain(),s=ft.currentTime;t.type="triangle",t.frequency.setValueAtTime(92,s),t.frequency.linearRampToValueAtTime(118,s+0.5),t.frequency.linearRampToValueAtTime(84,s+1.1),e.frequency.value=17,n.gain.value=0.1,i.gain.setValueAtTime(0.0001,s),i.gain.linearRampToValueAtTime(0.17,s+0.15),i.gain.linearRampToValueAtTime(0.0001,s+1.15),e.connect(n).connect(i.gain),t.connect(i).connect(In),t.start(s),e.start(s),t.stop(s+1.2),e.stop(s+1.2)},growl(t=1){if(!ft)return;let e=ft.currentTime,n=ft.createOscillator(),i=ft.createOscillator(),s=ft.createGain(),r=ft.createBiquadFilter(),a=ft.createOscillator(),o=ft.createGain();n.type="sawtooth",i.type="sawtooth";for(let[l,c]of[[n,1],[i,1.013]])l.frequency.setValueAtTime(62*t*c,e),l.frequency.linearRampToValueAtTime(98*t*c,e+0.35),l.frequency.linearRampToValueAtTime(46*t*c,e+1.2);r.type="lowpass",r.Q.value=5,r.frequency.setValueAtTime(240,e),r.frequency.linearRampToValueAtTime(980,e+0.35),r.frequency.linearRampToValueAtTime(180,e+1.2),a.frequency.value=23,o.gain.value=0.08,s.gain.setValueAtTime(0.0001,e),s.gain.linearRampToValueAtTime(0.2,e+0.12),s.gain.linearRampToValueAtTime(0.0001,e+1.25),a.connect(o).connect(s.gain),n.connect(r),i.connect(r),r.connect(s).connect(In);for(let l of[n,i,a])l.start(e),l.stop(e+1.3)},splash(){if(!ft)return;let t=ft.sampleRate*0.6,e=ft.createBuffer(1,t,ft.sampleRate),n=e.getChannelData(0);for(let a=0;a<t;a++)n[a]=(Math.random()*2-1)*Math.exp(-a/t*5);let i=ft.createBufferSource(),s=ft.createBiquadFilter(),r=ft.createGain();i.buffer=e,s.type="lowpass",s.frequency.setValueAtTime(2600,ft.currentTime),s.frequency.exponentialRampToValueAtTime(260,ft.currentTime+0.5),r.gain.value=0.4,i.connect(s).connect(r).connect(In),i.start(),Ke(90,0,{g:0.3,d:0.3,slide:0.5})},parry(t){if(ft)Ke(qi(tc[t%10]+24),0,{g:0.1,d:0.3}),Ke(qi(tc[t%10]+12),0.03,{g:0.08,d:0.4})},rush(t=2){if(!ft)return;let e=ft.currentTime,n=Math.ceil(ft.sampleRate*t),i=ft.createBuffer(1,n,ft.sampleRate),s=i.getChannelData(0),r=0;for(let c=0;c<n;c++)r=r*0.96+(Math.random()*2-1)*0.2,s[c]=r;let a=ft.createBufferSource(),o=ft.createBiquadFilter(),l=ft.createGain();a.buffer=i,o.type="lowpass",o.frequency.setValueAtTime(300,e),o.frequency.exponentialRampToValueAtTime(1900,e+t*0.22),o.frequency.exponentialRampToValueAtTime(160,e+t),l.gain.setValueAtTime(0.0001,e),l.gain.linearRampToValueAtTime(0.3,e+t*0.22),l.gain.exponentialRampToValueAtTime(0.001,e+t),a.connect(o).connect(l).connect(In),a.start(e),a.stop(e+t),no=l},calmRush(){if(ft&&no)no.gain.cancelScheduledValues(ft.currentTime),no.gain.setTargetAtTime(0,ft.currentTime,0.06),no=null},tick(t=0){if(ft)Ke(880-260*t,0,{g:0.035,d:0.05})},land(){if(ft)Ke(118,0,{g:0.22,d:0.55,slide:0.6}),Ke(qi(12),0.03,{g:0.07,d:0.5}),Ke(qi(19),0.1,{g:0.06,d:0.6})},dive(){if(!ft)return;Ke(520,0,{g:0.12,d:1.5,slide:0.22});for(let t=0;t<12;t++)Ke(500+Math.random()*700,0.1+t*0.1,{g:0.05,d:0.09,slide:1.7})}};function OS(){let t=ft.sampleRate*4,e=ft.createBuffer(1,t,ft.sampleRate),n=e.getChannelData(0),i=0;for(let o=0;o<t;o++)i=i*0.998+(Math.random()*2-1)*0.02,n[o]=i;for(let o=0;o<9000;o++){let l=o/9000;n[o]=n[o]*l+n[t-9000+o]*(1-l)}let s=ft.createBufferSource(),r=ft.createGain(),a=ft.createBiquadFilter();s.buffer=e,s.loop=!0,s.loopEnd=(t-9000)/ft.sampleRate,a.type="lowpass",a.frequency.value=300,r.gain.value=0.35,s.connect(a).connect(r).connect(In),s.start(),xs=ft.createGain(),xs.gain.value=0.0001,xs.gain.linearRampToValueAtTime(0.006,ft.currentTime+4),xs.connect(In),xs.o=[130.8,196,261.6,329.6].map((o,l)=>{let c=ft.createOscillator(),h=ft.createGain(),d=ft.createOscillator(),u=ft.createGain();return c.type="triangle",c.frequency.value=o,c.detune.value=l*4-6,h.gain.value=0.5,d.frequency.value=0.05+l*0.023,u.gain.value=0.4,d.connect(u).connect(h.gain),c.connect(h).connect(xs),c.start(),d.start(),[c,o]})}var BS={calm:80,deep:80,boss:60.95238095238095},io=null,$i,ro,er=null,e0=null,nr=(()=>{try{return localStorage.whalemusic!=="0"}catch(t){return!0}})(),cd=()=>nr;function o0(){nr=!nr;try{localStorage.whalemusic=nr?"1":"0"}catch(e){}let t=er;return er=null,ir(nr?t||"calm":null,t),nr}async function ir(t,e){if(!nr)er=t||e||er,t=null;else if(er===t&&io?.n===t)return;else er=t;if(!ft)return;if(!$i)$i=ft.createBiquadFilter(),$i.type="lowpass",$i.frequency.value=16000,ro=ft.createGain(),ro.gain.value=1,$i.connect(ro).connect(In);let n=t&&await ad(`music/${t}.mp3`);if(t&&er!==t)return;let i=ft.currentTime,s=io;if(s)s.g.gain.cancelScheduledValues(i),s.g.gain.setValueAtTime(s.g.gain.value,i),s.g.gain.linearRampToValueAtTime(0,i+(t==="boss"?0.8:2.5)),s.s.stop(i+2.8);if(io=null,!n)return;let r=ft.createBufferSource(),a=ft.createGain();r.buffer=n,r.loop=!0,r.loopStart=0.1,r.loopEnd=0.1+BS[t],a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(t==="boss"?0.62:0.8,i+(t==="boss"?0.5:3.5)),r.connect(a).connect($i),r.start(i,0.1),io={n:t,s:r,g:a}}function l0(t){if(!$i||e0===t)return;e0=t;let e=ft.currentTime;$i.frequency.cancelScheduledValues(e),ro.gain.cancelScheduledValues(e),$i.frequency.setTargetAtTime(t?620:16000,e,t?0.12:0.5),ro.gain.setTargetAtTime(t?0.42:1,e,t?0.1:0.5)}var c0=()=>io?.n||null;function h0(t){if(xs)for(let[e,n]of xs.o)e.frequency.linearRampToValueAtTime(n*2**(-Math.round(t*7)/12),ft.currentTime+2)}var n0;async function Nn(t){if(!ft)return;let e=await ad(`voice/${t}.mp3`);if(!e)return;try{n0?.stop()}catch(s){}let n=ft.createBufferSource(),i=ft.createGain();i.gain.value=1,n.buffer=e,n.connect(i).connect(In),n.start(),n0=n,await new Promise((s)=>{n.onended=s,setTimeout(s,e.duration*1000+120)})}var u0="0123456789ABCDEFGHJKMNPQRSTVWXYZ",zS=Ge.length,GS={О:"0",O:"0",I:"1",L:"1",А:"A",В:"B",С:"C",Е:"E",Н:"H",К:"K",М:"M",Р:"P",Т:"T",Х:"X",У:"Y"},d0=(t)=>(t%127n*31n+77n)%128n;function sr(t){let e=0n;for(let i of Ge)e=e*4n+BigInt(Math.min(3,t.st[i]||0));e=e*8n+BigInt(Math.min(5,t.zone||0)),e=e*32n+BigInt(Math.min(25,t.pos||0)),e=e*128n+d0(e);let n="";for(let i=0;i<13;i++)n=u0[Number(e%32n)]+n,e/=32n;return`${n.slice(0,4)}-${n.slice(4,8)}-${n.slice(8)}`}var f0=(t,e)=>{let n=Ge.findIndex((s)=>(t[s]||0)<2),i={};for(let s of Ge)if(t[s]>=2)i[s]=1;return{st:i,zone:e,pos:n<0?Ge.length:n}};function oc(t){let e=[...String(t||"").toUpperCase()].map((l)=>GS[l]||l).filter((l)=>/[0-9A-Z]/.test(l)).join("");if(e.length!==12&&e.length!==13)return null;let n=e.length===12,i=0n;for(let l of e){let c=u0.indexOf(l);if(c<0)return null;i=i*32n+BigInt(c)}let s=i%128n;if(i/=128n,d0(i)!==s)return null;let r=0;if(!n)r=Number(i%32n),i/=32n;let a=Number(i%8n);i/=8n;let o={};for(let l=zS;l--;){let c=Number(i%4n);if(i/=4n,c)o[Ge[l]]=c}return a>5||r>25||i?null:n?f0(o,a):{st:o,zone:a,pos:r}}var ac=/[?&]test\b/.test(location.search)?"whaletest":/[?&]final\b/.test(location.search)?"whalefinal":"whaletalk";function p0(t){let e=ac==="whaletalk"&&t?.isVersionAtLeast?.("6.9")&&t.initData?t.CloudStorage:null,n,i={v:{st:{},zone:0,pos:0,hint:0,ver:2},cloud:!!e,load(){try{let s=JSON.parse(localStorage[ac]||"{}");if(Object.assign(i.v,s),localStorage[ac]&&s.ver!==2)Object.assign(i.v,f0(s.st||{},s.zone||0),{ver:2}),i.old=!0,i.put()}catch(s){}},put(){try{localStorage[ac]=JSON.stringify(i.v)}catch(s){}if(e)clearTimeout(n),n=setTimeout(()=>e.setItem("whaletalk",sr(i.v)),400)},merge(s){if(!s)return!1;let r=!1;for(let a of Ge)if((s.st[a]||0)>(i.v.st[a]||0))i.v.st[a]=s.st[a],r=!0;if((s.zone||0)>i.v.zone)i.v.zone=s.zone,r=!0;if((s.pos||0)>i.v.pos)i.v.pos=s.pos,r=!0;return r},pull:()=>new Promise((s)=>{if(!e)return s(!1);let r=setTimeout(()=>s(!1),4000);e.getItem("whaletalk",(a,o)=>{clearTimeout(r);let l=!a&&oc(o),c=i.merge(l);if(!a&&sr(i.v)!==o)i.put();else if(c)i.put();s(c)})}),link:()=>location.origin+location.pathname.replace(/index\.html$/,"")+"#k="+sr(i.v).replace(/-/g,"")};return i}var on=[{id:"koda",s:"sperm",n:"Кода",who:"кашалотиха",need:0,rate:1,bio:"Выросла у острова Доминика, в семье, где щёлкают с утра до ночи. Первым её словом было «Раз, два, тра-та-та».",why:"Хочет, чтобы её наконец понял кто-нибудь с руками."},{id:"petlya",s:"knitA",n:"Петля",who:"вязаная китиха",need:10,rate:1.22,bio:"Связана крючком, куплена на ярмарке в Берлине. До моря доехала в кармане.",why:"Внутри у неё вата, щёлкает тихо. Учит язык, чтобы её расслышали.",up:"Улитка",upd:"кнопка, с которой кит говорит медленнее",prize:1},{id:"uzel",s:"knitB",n:"Узел",who:"вязаный кит",need:20,rate:1.12,bio:"Брат Петли. Думал, что он брелок, пока не увидел море.",why:"Хочет спросить у настоящих китов, как они держатся без ниток.",up:"Вязаный щит",upd:"в схватке прощает три пропущенные волны",prize:1},{id:"groza",s:"orca",n:"Гроза",who:"косатка",need:28,zone:2,rate:1.05,bio:"Сторожила каньон и гоняла всех, кто шумит. Оказалось, ей просто не с кем было поговорить.",why:"Учит чужой язык, чтобы ругаться вежливо.",up:"Грозный вид",upd:"первый ход в схватке уже твой"},{id:"zanoza",s:"narwhal",n:"Заноза",who:"нарвал",need:36,zone:3,rate:1.3,bio:"Спорит со всеми, даже с эхом. Говорят, бивень вырос от упрямства.",why:"Поспорил, что выучит все двадцать пять фраз первым.",up:"Ещё попытка",upd:"без подсказки можно ошибиться на раз больше"},{id:"basok",s:"humpback",n:"Басок",who:"горбач",need:44,zone:1,rate:0.78,bio:"Поёт одну и ту же песню третью зиму подряд. Уверен, что она каждый раз новая.",why:"Собирает чужие ритмы для припева.",up:"Хор",upd:"щелчки звучат как песня"},{id:"gul",s:"blue",n:"Гул",who:"синий кит",need:54,zone:4,rate:0.56,bio:"Самый большой на свете и самый сонный. Его слышно за сотни километров, а он думает, что шепчет.",why:"Хочет научиться говорить потише.",up:"Радуга",upd:"круги от щелчков переливаются"},{id:"sivyi",s:"white",n:"Сивый",who:"белый кашалот",need:64,zone:5,rate:0.66,bio:"Помнит деревянные корабли. На каждый шрам у него своя история, и все разные.",why:"Знает язык лучше всех, но сто лет ждал собеседника.",up:"Сияние",upd:"киты светятся на любой глубине"}],lc=[["Пятеро","рыбки","Говорят только хором и только «да»"],["Люмик","медуза","Светится, когда угадывает ритм"],["Щёлк","китёнок","Знает одно слово, зато громко"],["Думка","осьминожек","Считает щелчки на восьми ногах"],["Искра","звезда","Упала с неба, ищет, кому рассказать"]],vs=(t)=>Object.values(t).reduce((e,n)=>e+n,0),En=(t,e)=>{let n=on.find((i)=>i.id===e);return vs(t.st)>=n.need&&(t.zone||0)>=(n.zone||0)};var ln=/[?&]test\b/.test(location.search);var oo=[{p:"3R"},{p:"4R2"},{p:"1+31"},{b:0,own:["4R2","1+31","3R"]},{p:"1+1+3"},{p:"4D"},{p:"2+3"},{b:1,own:["1+1+3","4D","2+3"]},{p:"5R2"},{p:"7D1"},{b:2,own:["5R2","7D1","1+1+3"]},{p:"6i"}];var ye={i:0,sec:0,log:[],last:0,load(){try{Object.assign(ye,JSON.parse(localStorage["whaletest.log"]||"{}"))}catch(t){}ye.last=0},put(){try{localStorage["whaletest.log"]=JSON.stringify({i:ye.i,sec:Math.round(ye.sec),log:ye.log})}catch(t){}},tick(t,e){let n=performance.now()/1000,i=ye.at?Math.min(2,n-ye.at):0;if(ye.at=n,e)ye.sec+=i},note(t){ye.log.push(t),ye.put()},over:()=>ye.i>=oo.length||ye.sec>=600,reset(){ye.i=0,ye.sec=0,ye.log=[],ye.put()}},m0=[["like","Как тебе игра?",["1","2","3","4","5"]],["when","Было понятно, когда стучать?",["Да","Не сразу","Нет"]],["hard","По сложности",["Легко","В самый раз","Сложно"]],["age","Кто играл?",["до 6","7–10","11–17","18+"]]];function HS(t,e){let n=(s)=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,"0")}`,i=ye.log.map((s)=>s.boss?`${s.boss}: ${n(s.sec)}, промахов ${s.fails}`:`${s.k}: ${n(s.sec)}, ошибок ${s.fails}${s.why?" ("+s.why+")":""}, звёзд ${s.stars}, точность ${s.pct}%${s.ease?", помощь "+s.ease:""}`);return["Плейтест «Поговори с кашалотом»",`Играл ${n(ye.sec)}, шагов ${ye.i} из ${oo.length}, звёзд ${e}`,...m0.map(([s,r])=>`${r} ${t[s]||"без ответа"}`),t.text?`Своими словами: ${t.text}`:"","",...i,"",`${innerWidth}×${innerHeight}, ${/iPad|Macintosh.*Mobile/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)?"iPad":/iPhone/.test(navigator.userAgent)?"iPhone":/Android/.test(navigator.userAgent)?"Android":"компьютер"}`].filter((s,r,a)=>s||a[r-1]).join(`
`)}function g0(t,{stars:e,tg:n,onDone:i,toast:s}){let r={};t.innerHTML=`<h2>Спасибо!</h2><p>Пять быстрых вопросов, и отзыв готов.</p><div class="q">${m0.map(([c,h,d])=>`<fieldset data-k="${c}"><legend>${h}</legend>${d.map((u)=>`<button type="button">${u}</button>`).join("")}</fieldset>`).join("")}<label for="fbt">Что понравилось, а что бесило?</label><textarea id="fbt" rows="3" maxlength="800"></textarea></div>`,t.querySelectorAll("fieldset button").forEach((c)=>c.onclick=()=>{let h=c.parentElement;r[h.dataset.k]=c.textContent,h.querySelectorAll("button").forEach((d)=>d.classList.toggle("on",d===c))});let a=Object.assign(document.createElement("button"),{className:"go",textContent:"Отправить",onclick:async()=>{r.text=t.querySelector("#fbt").value.trim();let c=HS(r,e);if(n?.openTelegramLink)return n.openTelegramLink("https://t.me/share/url?url="+encodeURIComponent(location.origin+location.pathname+"?test")+"&text="+encodeURIComponent(`
`+c));if(navigator.share)try{return await navigator.share({text:c}),s("Спасибо!")}catch(h){if(h.name==="AbortError")return}try{await navigator.clipboard.writeText(c),s("Скопировано. Вставь в чат тому, кто дал ссылку")}catch(h){t.querySelector("#fbt").value=c,t.querySelector("#fbt").select()}}}),o=Object.assign(document.createElement("button"),{className:"go s",textContent:"Играть дальше",onclick:i}),l=document.createElement("div");l.className="acts",l.append(a,o),t.append(l)}var VS={soft:10,light:16,medium:24,rigid:20,heavy:42};function _0(t,e,n,i){let s=[],r=0,a=(h="light")=>{if(!i())return;try{if(t)t.HapticFeedback.impactOccurred(h);else if(navigator.vibrate)navigator.vibrate(VS[h]||16);else e?.()}catch(d){}},o=(h,d)=>n?.animate&&(n.style.setProperty("--c",h),n.animate([{opacity:d},{opacity:0}],{duration:300,easing:"cubic-bezier(.2,.6,.3,1)"})),l=(h,d)=>{let u=setTimeout(()=>{s=s.filter((p)=>p!==u),d()},h*1000);s.push(u)},c={accents(h){let d=Math.min(...h);return[2,...h.map((u,p)=>p===h.length-1?2:u>d*1.35?2:1)]},whale(h,d){a(h>1?"heavy":"light"),o(d?"255,96,70":"120,240,235",h>1?0.75:0.4)},guide(h){a(h>1?"medium":"soft"),o("120,240,235",h>1?0.4:0.22)},tap(h,d){if(a(d===!1?"soft":h>1||r?"heavy":"rigid"),d!==!1)o("255,214,80",r?1:h>1?0.8:0.5);if(r&&d!==!1)l(0.07,()=>a("rigid"))},go(){c.stop(),a("medium"),o("255,255,255",0.5)},win(){c.stop(),["light","light","medium","heavy"].forEach((h,d)=>l([0,0.09,0.18,0.33][d],()=>{a(h),o("255,214,80",0.3+d*0.22)}))},ouch(){c.stop(),a("heavy"),l(0.08,()=>a("heavy")),o("255,80,60",0.9)},touch:()=>a("light"),stop(){s.forEach(clearTimeout),s=[]},get flow(){return r},set flow(h){r=h,document.body.classList.toggle("flow",!!h)}};return c}var ni=[{id:"dominica",n:"Доминика",sub:"Карибское море",geo:"15° с. ш., 61° з. д.",fact:"Здесь круглый год живут семьи кашалотов. Все фразы в игре записаны у них.",d:[0.02,0.18],a:["#35c4d8","#1180b4","#0a4a80"],fauna:[[1.5,0.34,1.6],[1.15,0.3,0.4],[1.3,0.42,2.3],[0.55,0.5,-0.2]]},{id:"bleik",n:"Каньон Блейк",sub:"Норвегия, за полярным кругом",geo:"69° с. ш., 15° в. д.",fact:"Сюда приплывают взрослые самцы. Зимой солнце здесь не встаёт, светит сияние.",tw:"echo",rule:["Эхо каньона","Бледная капля это эхо, пропускай её. Стучи, когда в кольце яркая."],d:[0.2,0.34],a:["#2c8f94","#12506a","#08203a"],fauna:[[2.3,0.26,1.9],[1.6,0.32,0.2],[0.62,0.55,2.8],[0.8,0.6,3.2]]},{id:"pond",n:"Понд-Инлет",sub:"Арктика, пролив среди льдов",geo:"72° с. ш., 78° з. д.",fact:"Первого кашалота охотники-инуиты увидели здесь в 2014 году: льда летом стало меньше.",tw:"ice",rule:["Под льдиной","Льдина прячет капли почти до кольца. Слушай ритм кита и стучи так же."],d:[0.36,0.5],a:["#9fdde6","#4aa3c4","#1c5b8c"],fauna:[[2.7,0.2,1.4],[0.95,0.4,2.7],[1.15,0.28,3],[0.6,0.55,0.3]]},{id:"pico",n:"Остров Пику",sub:"Азоры, склон вулкана",geo:"38° с. ш., 28° з. д.",fact:"Синие киты весной останавливаются здесь подкрепиться по дороге на север.",tw:"mirror",rule:["Встречное течение","Вода повернула: теперь капли плывут слева. Кольцо на месте."],d:[0.52,0.66],a:["#2f8fe0","#1450a8","#0a2560"],fauna:[[1.25,0.5,2.2],[1.45,0.34,0.3],[0.95,0.22,3],[1.2,0.55,1.2]]},{id:"sardinia",n:"Сардиния",sub:"Средиземное море",geo:"41° с. ш., 10° в. д.",fact:"В августе 2015 года здесь пятнадцать минут наблюдали настоящего белого кашалота.",tw:"dusk",rule:["Сумерки","Капля гаснет перед кольцом, но плывёт дальше. Стучи, когда она должна доплыть."],d:[0.7,0.84],a:["#8a6fc4","#3d3a86","#141640"],fauna:[[1.2,0.5,2.4],[3.1,0.24,1],[1.7,0.28,0.2],[0.95,0.22,3.1]]}],Yi=(t)=>Math.min(ni.length-1,Math.max(0,Math.floor(t/5)));var WS="uniform float uT,uAmp,uK;varying vec2 v;void main(){v=uv;vec3 p=position;float w=pow(1.-uv.x,1.6);p.y+=uAmp*w*sin(uT-uv.x*uK);p.x+=uAmp*.12*sin(uT*2.)*w;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",XS=`uniform sampler2D uMap;uniform vec3 uHaze;uniform float uFog,uA,uLit;varying vec2 v;void main(){vec4 c=texture2D(uMap,v);if(c.a<.02)discard;vec3 q=mix(c.rgb,uHaze,uFog)*uLit;gl_FragColor=vec4(q,c.a*uA);
#include <colorspace_fragment>
}`;class hd{constructor(t,e){this.scene=t,this.cam=e,this.load=new Wr,this.sets={},this.id=null,this.k=0,this.dy=0,this.see=1,this.lit=1}set(t){if(this.id===t.id)return;this.id=t.id;for(let e of Object.values(this.sets))for(let n of e)n.m.visible=!1;this.sets[t.id]||=t.fauna.map(([e,n,i],s)=>{let r=new Jt(new hi(1,1,24,1),new $e({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:WS,fragmentShader:XS,uniforms:{uT:{value:0},uAmp:{value:0.07},uK:{value:3.2},uMap:{value:null},uHaze:{value:new Ot(t.a[1])},uFog:{value:0.42+0.08*(s%2)},uA:{value:0},uLit:{value:1}}}));r.frustumCulled=!1,r.renderOrder=-5,r.visible=!1,this.scene.add(r);let a={m:r,size:e,speed:n,y:i,i:s,dir:s%2?-1:1,x:null,wait:1.5+s*3.2,asp:1.8};return this.load.load(`assets/places/${t.id}_${s}.webp`,(o)=>{o.colorSpace=zr,r.material.uniforms.uMap.value=o,a.asp=o.image.width/o.image.height,a.ready=1}),a})}update(t,e,n,i){let r=Math.tan(this.cam.fov*Math.PI/360)*(this.cam.position.z- -9),a=r*this.cam.aspect;this.k+=((n?1:0)-this.k)*Math.min(1,e*3);for(let o of this.sets[this.id]||[]){if(!o.ready||i&&o.i>1){o.m.visible=!1;continue}let l=o.size*o.asp*1.25,c=a+l*0.6;if(o.x===null){if(o.wait-=e*this.k,o.wait>0){o.m.visible=!1;continue}o.x=-o.dir*c}if(o.x+=o.dir*o.speed*e*1.5,Math.abs(o.x)>c+0.5&&Math.sign(o.x)===o.dir){o.x=null,o.wait=2+Math.random()*6,o.dir*=Math.random()<0.5?-1:1,o.m.visible=!1;continue}let h=o.m.material.uniforms;o.m.visible=this.k>0.02,h.uA.value=this.k*0.92*this.see,h.uLit.value=this.lit,h.uT.value=t*(3.4/Math.sqrt(o.size))+o.i*2,h.uK.value=2.6,o.m.scale.set(l*o.dir,o.size*1.25,1),o.m.position.set(o.x,this.cam.position.y+this.dy*2*r+o.y*(i?1.25:1)+0.18*Math.sin(t*0.5+o.i*2),-9-o.i*0.2),o.m.rotation.z=0.05*Math.sin(t*0.6+o.i)*o.dir}}}var pn=(t,e,n)=>(n=Math.max(0,Math.min(1,(n-t)/(e-t))),n*n*(3-2*n)),ud=(t,e,n,i,s)=>pn(t,e,s)*(1-pn(n,i,s)),fn=(t,e,n)=>n<=t||n>=e?0:Math.sin((n-t)/(e-t)*Math.PI)**2,lo=Math.PI*2,dd=(t)=>pn(0.05,0.22,t)*(1-pn(0.22,1,t))**1.3;var ta=[0];for(let t=1;t<=400;t++)ta.push(ta[t-1]+dd((t-0.5)/400));var qS=ta[400],v0=(t)=>{let e=Math.max(0,Math.min(1,t))*400,n=Math.min(399,Math.floor(e));return(ta[n]+(ta[n+1]-ta[n])*(e-n))/qS},y0=0.38,cc=0.55,x0={sperm:{p:1.22,blow:1},white:{p:1.18,blow:1,bank:0.35},humpback:{p:0.98,blow:1,bank:-0.85},blue:{p:0.8,blow:1,slow:1.18},orca:{p:1.05,roll:1},narwhal:{p:1.28,roll:2},knitA:{flip:1},knitB:{flip:1}},hc=(t)=>x0[t]||x0.sperm;function M0(t,e,n=e){let i=hc(t),s=ud(0.08,0.28,0.5,0.9,e);return{pitch:i.flip?lo*pn(0.1,0.7,e)-0.2*fn(0,0.14,e):i.p*s-0.24*fn(0,0.16,e)-0.12*fn(0.82,1,e),roll:lo*(i.roll||0)*pn(0.2,0.72,e)+(i.bank||0)*fn(0.16,0.84,e),y:0.07*fn(0,0.18,e)-0.46*pn(0.1,0.36,e)*(1-pn(0.62,1,n)),k:pn(0.06,0.3,e)*(1-pn(0.58,1,n))}}var S0=[(t)=>({y:0.16*fn(0,0.22,t)-0.4*fn(0.12,0.8,t),x:0.1*fn(0.2,0.8,t),z:-1.2*ud(0.06,0.2,0.46,0.74,t)}),(t)=>({y:0.34*fn(0.02,0.5,t)-0.26*fn(0.46,1,t),x:0,z:Math.PI*(pn(0.16,0.38,t)+pn(0.66,0.96,t))}),(t)=>({y:0.14*fn(0.04,0.36,t)-0.2*fn(0.26,0.98,t),x:0,z:-1.05*ud(0.16,0.36,0.58,0.96,t)+0.25*fn(0.9,1,t)}),(t,e)=>({y:0.26*fn(0.02,0.44,t)-0.36*pn(0.36,0.6,t)*(1-pn(0.62,1,e)),x:0,z:0.22*Math.sin(t*14)*fn(0.1,0.9,t),spin:lo*2*pn(0.1,0.92,t)}),(t)=>({y:0.2*fn(0,0.4,t)-0.3*fn(0.3,1,t),x:0.2*Math.sin(t*lo*1.5)*fn(0.08,0.96,t),z:-lo*2*pn(0.08,0.94,t)})],b0=(t)=>({shift:(t<0.5?t:t-1)*1.15,see:pn(0.05,0.36,Math.abs(t-0.5))});function w0(t,e){let n=Math.min(1,t/y0),i=Math.max(0,Math.min(1,(t-e+cc)/cc)),s=1+2.2*(n-1)**3+1.2*(n-1)**2;return i>0?1-pn(0,1,i):s}function T0(t,e,n,i,s,r){if(r<=0.01)return;let a=s>500?100:s>220?50:s>90?20:5,o=n/s;t.save(),t.globalAlpha=r*0.8,t.strokeStyle=t.fillStyle="#f2fdff",t.lineCap="round",t.font="700 13px Rubik",t.textBaseline="middle";for(let l=Math.ceil((i-s/2)/a);l*a<i+s/2;l++){if(l<0)continue;let c=n/2+(l*a-i)*o,h=l%(a===20?5:2)===0,d=1-Math.abs(c/n*2-1)**3;if(t.globalAlpha=r*d*(h?0.85:0.5),t.lineWidth=h?3.5:2.5,t.beginPath(),t.moveTo(e-8,c),t.lineTo(e-(h?30:18),c),t.stroke(),h)t.textAlign="right",t.fillText(l*a,e-36,c+1)}t.restore()}var y2=Math.PI*2,Zi=(t,e=0,n=1)=>Math.max(e,Math.min(n,t));function fd(t,e,n,i,s,r,a=1){let o=Math.hypot(i,s),l=Math.atan2(s,i),c=r*(1+Math.min(1.7,o/260));t.save(),t.translate(e,n),t.rotate(l-Math.PI/2),t.globalAlpha*=a;let h=t.createRadialGradient(-r*0.3,r*0.05,r*0.1,0,0,r*1.25);h.addColorStop(0,"#ffffff"),h.addColorStop(0.5,"#bdf4ff"),h.addColorStop(1,"#49cdf2"),t.fillStyle=h,t.shadowColor="#bff6ff",t.shadowBlur=16,t.beginPath(),t.moveTo(0,-c),t.bezierCurveTo(r*0.32,-r*0.95,r,-r*0.55,r,0),t.arc(0,0,r,0,Math.PI),t.bezierCurveTo(-r,-r*0.55,-r*0.32,-r*0.95,0,-c),t.fill(),t.shadowBlur=0,t.fillStyle="rgba(255,255,255,.9)",t.beginPath(),t.ellipse(-r*0.34,-r*0.06,r*0.18,r*0.3,0.3,0,7),t.fill(),t.restore()}var wi=320,R0=168,Vn=160,A0=84,$S=4.6,rr=[0,0.95,1.9,2.4,2.9],co=(t,e,n,i,s="#f2fdff",r=1,a=15)=>{if(r<=0.02)return;t.save(),t.globalAlpha=r,t.font=`700 ${a}px Rubik,system-ui`,t.textAlign="center",t.textBaseline="middle",t.lineWidth=4,t.lineJoin="round",t.strokeStyle="rgba(4,30,62,.75)",t.strokeText(e,n,i),t.fillStyle=s,t.fillText(e,n,i),t.restore()};function YS(t,e,n,i){if(t.save(),t.translate(e,n+13*(1-i)),t.rotate(-0.22),i>0.2)t.strokeStyle=`rgba(255,255,255,${0.8*i})`,t.lineWidth=2.5,t.beginPath(),t.arc(0,2,9+8*i,Math.PI*1.08,Math.PI*1.92),t.stroke();t.fillStyle="#fff",t.strokeStyle="#0a2540",t.lineWidth=2.6,t.lineJoin="round",t.beginPath(),t.moveTo(-6,6),t.arc(0,6,6,Math.PI,0),t.lineTo(6,26),t.lineTo(19,29),t.quadraticCurveTo(25,31,24,38),t.lineTo(21,56),t.lineTo(-6,56),t.lineTo(-18,38),t.quadraticCurveTo(-20,31,-13,32),t.lineTo(-6,38),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.moveTo(12.5,29),t.lineTo(12.5,37),t.stroke(),t.restore()}function E0(t,e,n,i,s,r,a){if(t.save(),t.translate(e,n),t.scale(i,Math.abs(i)),t.fillStyle=s,t.beginPath(),t.moveTo(-26,2),t.quadraticCurveTo(-34,-12,-42,-12),t.quadraticCurveTo(-37,-3,-43,7),t.quadraticCurveTo(-34,8,-26,6),t.closePath(),t.fill(),t.beginPath(),t.moveTo(-30,3),t.bezierCurveTo(-18,-18,26,-22,30,-4),t.bezierCurveTo(33,13,10,16,-6,14),t.bezierCurveTo(-18,13,-26,8,-30,3),t.fill(),t.fillStyle=r,t.beginPath(),t.moveTo(29,4),t.bezierCurveTo(26,15,4,16,-6,13),t.bezierCurveTo(6,11,20,9,29,4),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(13,-3,4.6,0,7),t.fill(),t.fillStyle="#06121f",t.beginPath(),t.arc(14.4,-2.6,2.6,0,7),t.fill(),a)t.strokeStyle="#06121f",t.lineWidth=2.8,t.lineCap="round",t.beginPath(),t.moveTo(7,-11),t.lineTo(18,-6.5),t.stroke();t.restore()}var uc=(t,e,n)=>n+3*Math.sin(t*0.035+e*1.3)*(1-Math.exp(-(((t-Vn)/60)**2)));function ZS(t,e,n){t.clearRect(0,0,wi,R0);let i=e==="boss",s=i?92:74,r=i?18:22,a=n%$S-1,o=e==="mirror"?-1:1,l=(m)=>Zi(Math.min(m,wi-m)/34),c=i?9:10.5;t.beginPath();for(let m=0;m<=wi;m+=8)t.lineTo(m,uc(m,n,s));let h=t.createLinearGradient(0,0,wi,0);h.addColorStop(0,"rgba(210,250,255,0)"),h.addColorStop(0.2,"rgba(210,250,255,.75)"),h.addColorStop(0.8,"rgba(210,250,255,.75)"),h.addColorStop(1,"rgba(210,250,255,0)"),t.strokeStyle=h,t.lineWidth=2.5,t.stroke();let d=(m)=>Vn+o*(m-a)*A0,u=rr.reduce((m,S)=>Math.min(m,Math.abs(S-a)),9),p=rr.filter((m)=>m<=a).at(-1),_=p===void 0?9:a-p,v=a<-0.1||u>0.5?0:Zi(1-Math.abs(u)/0.13);if(_<0.5){let m=_/0.5;t.strokeStyle=`rgba(210,250,255,${0.9*(1-m)})`,t.lineWidth=3*(1-m)+0.5,t.beginPath(),t.ellipse(Vn,s,r+26*m,(r+26*m)*0.34,0,0,7),t.stroke(),t.fillStyle="#c9f7ff";for(let S=-2;S<=2;S++)t.globalAlpha=1-m,t.beginPath(),t.arc(Vn+S*(6+18*m),s-8-(44-9*Math.abs(S))*Math.sin(m*2.6)*0.8,2.6*(1-m*0.5),0,7),t.fill();t.globalAlpha=1}for(let m of rr){let S=d(m),b=m-a,M=Math.abs(S-Vn);if(b<0||S<-12||S>wi+12)continue;let T=l(S);if(e==="dusk"){let w=Zi((M-34)/34);if(w<0.9)t.save(),t.globalAlpha=0.75*(1-w)*l(S),t.setLineDash([3.5,3.5]),t.strokeStyle="#e6fbff",t.lineWidth=1.8,t.beginPath(),t.arc(S,uc(S,n,s),c,0,7),t.stroke(),t.restore();T*=w}if(e==="ice"&&M>r+20)T*=0.34;if(t.globalAlpha=T,T>0.02)fd(t,S,uc(S,n,s),-o*260,0,c);t.globalAlpha=1}if(e==="echo")for(let m=0;m<2;m++){let S=(rr[m]+rr[m+1])/2,b=d(S);if(b<-12||b>wi+12)continue;t.globalAlpha=0.55*l(b),t.fillStyle="#cbb8ff",t.strokeStyle="#efe8ff",t.lineWidth=1.8,t.beginPath(),t.arc(b,uc(b,n,s),c*0.86,0,7),t.fill(),t.stroke(),t.globalAlpha=1;let M=Math.abs(S-a);co(t,"эхо, пропусти",Vn,30,"#dccfff",Zi(1.6-M/0.16))}if(e==="ice"){let m=Vn+r+14,b=t.createLinearGradient(0,s-21,0,s+21);b.addColorStop(0,"rgba(255,255,255,.96)"),b.addColorStop(0.5,"rgba(206,240,250,.74)"),b.addColorStop(1,"rgba(120,196,226,.5)"),t.fillStyle=b,t.beginPath(),t.moveTo(m,s-6.3),t.quadraticCurveTo(m+4,s-21,m+16,s-21);for(let M=m+34;M<wi+20;M+=26)t.lineTo(M,s-21-3*Math.sin(M*0.13));t.lineTo(wi+20,s+16.8);for(let M=wi;M>m+14;M-=24)t.lineTo(M,s+21*(0.62+0.24*Math.sin(M*0.2)));t.closePath(),t.fill(),co(t,"капли подо льдом",248,118,"#e9fbff",1,14)}if(e==="mirror"){for(let m=0;m<3;m++){let S=0.35+0.65*Zi(Math.sin(n*4-m*0.9));t.globalAlpha=S,t.strokeStyle="#ffd23f",t.lineWidth=4.5,t.lineCap=t.lineJoin="round";let b=38+m*17;t.beginPath(),t.moveTo(b,40),t.lineTo(b+8,48),t.lineTo(b,56),t.stroke()}t.globalAlpha=1,co(t,"теперь слева",62,22)}t.fillStyle=`rgba(4,40,80,${0.22+0.1*v})`,t.beginPath(),t.arc(Vn,s,r,0,7),t.fill(),t.shadowColor="#ffd23f",t.shadowBlur=8+18*v,t.strokeStyle=v>0.3?"#fff3bd":"#ffd23f",t.lineWidth=4.5+2*v,t.beginPath(),t.arc(Vn,s,r*(1-0.08*v),0,7),t.stroke(),t.shadowBlur=0;{let m=i?0:Math.exp(-((u/0.09)**2));if(m>0.05)t.fillStyle=`rgba(141,255,176,${0.5*m})`,t.beginPath(),t.arc(Vn,s,c*1.22+2,0,7),t.fill();t.setLineDash([3.5,4]),t.strokeStyle=m>0.5?"#b9ffd0":"rgba(255,255,255,.8)",t.lineWidth=1.8,t.beginPath(),t.arc(Vn,s,c*1.22+2,0,7),t.stroke(),t.setLineDash([])}if(i){E0(t,52,34,1,"#3f9be8","#dff3ff"),E0(t,266,34,-1.12,"#33415c","#e8eef5",1);let m=92,S=224,b=(M,T,w,f)=>{t.save(),t.globalAlpha=f,t.strokeStyle=T,t.lineCap="round";for(let x=0;x<3;x++)t.lineWidth=4.5-x,t.beginPath(),t.arc(M+w*x*6-w*12,34,14-2*x,w>0?Math.PI-0.9:-0.9,w>0?Math.PI+0.9:0.9),t.stroke();t.restore()};for(let M of rr){let T=M-a;if(T>=0&&T<0.9)b(m+(S-m)*(T/0.9),"#ff6a3d",1,Zi((0.9-T)*8));else if(T<0&&T>-0.42)b(m+(S-m)*(-T/0.42),"#5ff2c8",-1,Zi((T+0.42)*5))}}let g=Zi(1-(_-0.1)/0.34);if(co(t,"Стучи!",i?232:Vn,i?118:30,"#8dffb0",_<0.5?g:0,19),e==="dusk"){let m=rr.find((b)=>b>a),S=m===void 0?9:(m-a)*A0;co(t,"погасла",236,40,"#e6fbff",Zi(1.4-Math.abs(S-40)/22),14)}YS(t,Vn+3,s+r+6,v)}function C0(t,e){let n=Math.min(3,devicePixelRatio||1)*1.2,i=t.getContext("2d");t.width=wi*n,t.height=R0*n;let s=matchMedia("(prefers-reduced-motion:reduce)").matches,r=performance.now(),a=()=>{if(!t.isConnected)return;i.setTransform(n,0,0,n,0,0),ZS(i,e,window.DEMO_T??(performance.now()-r)/1000*(s?0.6:1)),requestAnimationFrame(a)};a()}var pd=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),dc=95,P0=(t)=>Math.round(82+13*pd(t.sk??0.4));function I0(t,{pct:e,fails:n=0,goal:i}){let s=e-i;t.sk=pd((t.sk??0.4)+(s>=4?0.12:s>=0?0.06:s<-14?-0.12:s<-6?-0.06:0)-(n>1?0.05:0))}var L0=(t)=>{t.sk=pd((t.sk??0.4)+0.1)},ea=[["Планктон",0],["Рачок",120],["Рыбка",330],["Медуза",600],["Скат",920],["Дельфин",1300],["Косатка",1750],["Кашалот",2300],["Легенда океана",3100]],fc=(t)=>Ge.reduce((e,n)=>e+(t.pc?.[n]||0)+((t.pc?.[n]||0)>=dc?40:0),0);function md(t){let e=0;while(e<ea.length-1&&t>=ea[e+1][1])e++;let n=ea[e][1],i=ea[e+1]?.[1]??n;return{i:e,name:ea[e][0],next:ea[e+1]?.[0],part:i>n?(t-n)/(i-n):1,left:i-t}}var na=function(t,e){let s=t,r=ho[e],a=null,o=0,l=null,c=[],h={},d=function(f,x){if(o=s*4+17,a=function(y){let R=Array(y);for(let C=0;C<y;C+=1){R[C]=Array(y);for(let I=0;I<y;I+=1)R[C][I]=null}return R}(o),u(0,0),u(o-7,0),u(0,o-7),v(),_(),m(f,x),s>=7)g(f);if(l==null)l=M(s,r,c);S(l,x)},u=function(f,x){for(let y=-1;y<=7;y+=1){if(f+y<=-1||o<=f+y)continue;for(let R=-1;R<=7;R+=1){if(x+R<=-1||o<=x+R)continue;if(0<=y&&y<=6&&(R==0||R==6)||0<=R&&R<=6&&(y==0||y==6)||2<=y&&y<=4&&2<=R&&R<=4)a[f+y][x+R]=!0;else a[f+y][x+R]=!1}}},p=function(){let f=0,x=0;for(let y=0;y<8;y+=1){d(!0,y);let R=Ms.getLostPoint(h);if(y==0||f>R)f=R,x=y}return x},_=function(){for(let f=8;f<o-8;f+=1){if(a[f][6]!=null)continue;a[f][6]=f%2==0}for(let f=8;f<o-8;f+=1){if(a[6][f]!=null)continue;a[6][f]=f%2==0}},v=function(){let f=Ms.getPatternPosition(s);for(let x=0;x<f.length;x+=1)for(let y=0;y<f.length;y+=1){let R=f[x],C=f[y];if(a[R][C]!=null)continue;for(let I=-2;I<=2;I+=1)for(let L=-2;L<=2;L+=1)if(I==-2||I==2||L==-2||L==2||I==0&&L==0)a[R+I][C+L]=!0;else a[R+I][C+L]=!1}},g=function(f){let x=Ms.getBCHTypeNumber(s);for(let y=0;y<18;y+=1){let R=!f&&(x>>y&1)==1;a[Math.floor(y/3)][y%3+o-8-3]=R}for(let y=0;y<18;y+=1){let R=!f&&(x>>y&1)==1;a[y%3+o-8-3][Math.floor(y/3)]=R}},m=function(f,x){let y=r<<3|x,R=Ms.getBCHTypeInfo(y);for(let C=0;C<15;C+=1){let I=!f&&(R>>C&1)==1;if(C<6)a[C][8]=I;else if(C<8)a[C+1][8]=I;else a[o-15+C][8]=I}for(let C=0;C<15;C+=1){let I=!f&&(R>>C&1)==1;if(C<8)a[8][o-C-1]=I;else if(C<9)a[8][15-C-1+1]=I;else a[8][15-C-1]=I}a[o-8][8]=!f},S=function(f,x){let y=-1,R=o-1,C=7,I=0,L=Ms.getMaskFunction(x);for(let D=o-1;D>0;D-=2){if(D==6)D-=1;while(!0){for(let k=0;k<2;k+=1)if(a[R][D-k]==null){let H=!1;if(I<f.length)H=(f[I]>>>C&1)==1;if(L(R,D-k))H=!H;if(a[R][D-k]=H,C-=1,C==-1)I+=1,C=7}if(R+=y,R<0||o<=R){R-=y,y=-y;break}}}},b=function(f,x){let y=0,R=0,C=0,I=Array(x.length),L=Array(x.length);for(let U=0;U<x.length;U+=1){let Y=x[U].dataCount,V=x[U].totalCount-Y;R=Math.max(R,Y),C=Math.max(C,V),I[U]=Array(Y);for(let Z=0;Z<I[U].length;Z+=1)I[U][Z]=255&f.getBuffer()[Z+y];y+=Y;let Q=Ms.getErrorCorrectPolynomial(V),K=uo(I[U],Q.getLength()-1).mod(Q);L[U]=Array(Q.getLength()-1);for(let Z=0;Z<L[U].length;Z+=1){let lt=Z+K.getLength()-L[U].length;L[U][Z]=lt>=0?K.getAt(lt):0}}let D=0;for(let U=0;U<x.length;U+=1)D+=x[U].totalCount;let k=Array(D),H=0;for(let U=0;U<R;U+=1)for(let Y=0;Y<x.length;Y+=1)if(U<I[Y].length)k[H]=I[Y][U],H+=1;for(let U=0;U<C;U+=1)for(let Y=0;Y<x.length;Y+=1)if(U<L[Y].length)k[H]=L[Y][U],H+=1;return k},M=function(f,x,y){let R=D0.getRSBlocks(f,x),C=N0();for(let L=0;L<y.length;L+=1){let D=y[L];C.put(D.getMode(),4),C.put(D.getLength(),Ms.getLengthInBits(D.getMode(),f)),D.write(C)}let I=0;for(let L=0;L<R.length;L+=1)I+=R[L].dataCount;if(C.getLengthInBits()>I*8)throw"code length overflow. ("+C.getLengthInBits()+">"+I*8+")";if(C.getLengthInBits()+4<=I*8)C.put(0,4);while(C.getLengthInBits()%8!=0)C.putBit(!1);while(!0){if(C.getLengthInBits()>=I*8)break;if(C.put(236,8),C.getLengthInBits()>=I*8)break;C.put(17,8)}return b(C,R)};h.addData=function(f,x){x=x||"Byte";let y=null;switch(x){case"Numeric":y=JS(f);break;case"Alphanumeric":y=KS(f);break;case"Byte":y=jS(f);break;case"Kanji":y=QS(f);break;default:throw"mode:"+x}c.push(y),l=null},h.isDark=function(f,x){if(f<0||o<=f||x<0||o<=x)throw f+","+x;return a[f][x]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let f=1;for(;f<40;f++){let x=D0.getRSBlocks(f,r),y=N0();for(let C=0;C<c.length;C++){let I=c[C];y.put(I.getMode(),4),y.put(I.getLength(),Ms.getLengthInBits(I.getMode(),f)),I.write(y)}let R=0;for(let C=0;C<x.length;C++)R+=x[C].dataCount;if(y.getLengthInBits()<=R*8)break}s=f}d(!1,p())},h.createTableTag=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let y="";y+='<table style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: "+x+"px;",y+='">',y+="<tbody>";for(let R=0;R<h.getModuleCount();R+=1){y+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)y+='<td style="',y+=" border-width: 0px; border-style: none;",y+=" border-collapse: collapse;",y+=" padding: 0px; margin: 0px;",y+=" width: "+f+"px;",y+=" height: "+f+"px;",y+=" background-color: ",y+=h.isDark(R,C)?"#000000":"#ffffff",y+=";",y+='"/>';y+="</tr>"}return y+="</tbody>",y+="</table>",y},h.createSvgTag=function(f,x,y,R){let C={};if(typeof arguments[0]=="object")C=arguments[0],f=C.cellSize,x=C.margin,y=C.alt,R=C.title;f=f||2,x=typeof x>"u"?f*4:x,y=typeof y==="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-description":null,R=typeof R==="string"?{text:R}:R||{},R.text=R.text||null,R.id=R.text?R.id||"qrcode-title":null;let I=h.getModuleCount()*f+x*2,L,D,k,H,U="",Y;Y="l"+f+",0 0,"+f+" -"+f+",0 0,-"+f+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=!C.scalable?' width="'+I+'px" height="'+I+'px"':"",U+=' viewBox="0 0 '+I+" "+I+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=R.text||y.text?' role="img" aria-labelledby="'+T([R.id,y.id].join(" ").trim())+'"':"",U+=">",U+=R.text?'<title id="'+T(R.id)+'">'+T(R.text)+"</title>":"",U+=y.text?'<description id="'+T(y.id)+'">'+T(y.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="';for(k=0;k<h.getModuleCount();k+=1){H=k*f+x;for(L=0;L<h.getModuleCount();L+=1)if(h.isDark(k,L))D=L*f+x,U+="M"+D+","+H+Y}return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},h.createDataURL=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let y=h.getModuleCount()*f+x*2,R=x,C=y-x;return ib(y,y,function(I,L){if(R<=I&&I<C&&R<=L&&L<C){let D=Math.floor((I-R)/f),k=Math.floor((L-R)/f);return h.isDark(k,D)?0:1}else return 1})},h.createImgTag=function(f,x,y){f=f||2,x=typeof x>"u"?f*4:x;let R=h.getModuleCount()*f+x*2,C="";if(C+="<img",C+=' src="',C+=h.createDataURL(f,x),C+='"',C+=' width="',C+=R,C+='"',C+=' height="',C+=R,C+='"',y)C+=' alt="',C+=T(y),C+='"';return C+="/>",C};let T=function(f){let x="";for(let y=0;y<f.length;y+=1){let R=f.charAt(y);switch(R){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=R;break}}return x},w=function(f){f=typeof f>"u"?2:f;let y=h.getModuleCount()*1+f*2,R=f,C=y-f,I,L,D,k,H,U={"██":"█","█ ":"▀"," █":"▄","  ":" "},Y={"██":"▀","█ ":"▀"," █":" ","  ":" "},V="";for(I=0;I<y;I+=2){D=Math.floor((I-R)/1),k=Math.floor((I+1-R)/1);for(L=0;L<y;L+=1){if(H="█",R<=L&&L<C&&R<=I&&I<C&&h.isDark(D,Math.floor((L-R)/1)))H=" ";if(R<=L&&L<C&&R<=I+1&&I+1<C&&h.isDark(k,Math.floor((L-R)/1)))H+=" ";else H+="█";V+=f<1&&I+1>=C?Y[H]:U[H]}V+=`
`}if(y%2&&f>0)return V.substring(0,V.length-y-1)+Array(y+1).join("▀");return V.substring(0,V.length-1)};return h.createASCII=function(f,x){if(f=f||1,f<2)return w(x);f-=1,x=typeof x>"u"?f*2:x;let y=h.getModuleCount()*f+x*2,R=x,C=y-x,I,L,D,k,H=Array(f+1).join("██"),U=Array(f+1).join("  "),Y="",V="";for(I=0;I<y;I+=1){D=Math.floor((I-R)/f),V="";for(L=0;L<y;L+=1){if(k=1,R<=L&&L<C&&R<=I&&I<C&&h.isDark(D,Math.floor((L-R)/f)))k=0;V+=k?H:U}for(D=0;D<f;D+=1)Y+=V+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(f,x){x=x||2;let y=h.getModuleCount();for(let R=0;R<y;R++)for(let C=0;C<y;C++)f.fillStyle=h.isDark(R,C)?"black":"white",f.fillRect(C*x,R*x,x,x)},h};na.stringToBytes=function(t){let e=[];for(let n=0;n<t.length;n+=1){let i=t.charCodeAt(n);e.push(i&255)}return e};na.createStringToBytes=function(t,e){let n=function(){let s=eb(t),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};while(!0){let l=s.read();if(l==-1)break;let c=r(),h=r(),d=r(),u=String.fromCharCode(l<<8|c),p=h<<8|d;o[u]=p,a+=1}if(a!=e)throw a+" != "+e;return o}(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=n[s.charAt(a)];if(typeof l=="number")if((l&255)==l)r.push(l);else r.push(l>>>8),r.push(l&255);else r.push(63)}}return r}};var Rn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ho={L:1,M:0,Q:3,H:2},ys={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ms=function(){let t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=21522,s={},r=function(a){let o=0;while(a!=0)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;while(r(o)-r(1335)>=0)o^=1335<<r(o)-r(1335);return(a<<10|o)^21522},s.getBCHTypeNumber=function(a){let o=a<<12;while(r(o)-r(7973)>=0)o^=7973<<r(o)-r(7973);return a<<12|o},s.getPatternPosition=function(a){return t[a-1]},s.getMaskFunction=function(a){switch(a){case ys.PATTERN000:return function(o,l){return(o+l)%2==0};case ys.PATTERN001:return function(o,l){return o%2==0};case ys.PATTERN010:return function(o,l){return l%3==0};case ys.PATTERN011:return function(o,l){return(o+l)%3==0};case ys.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case ys.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case ys.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case ys.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=uo([1],0);for(let l=0;l<a;l+=1)o=o.multiply(uo([1,Ss.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Rn.MODE_NUMBER:return 10;case Rn.MODE_ALPHA_NUM:return 9;case Rn.MODE_8BIT_BYTE:return 8;case Rn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Rn.MODE_NUMBER:return 12;case Rn.MODE_ALPHA_NUM:return 11;case Rn.MODE_8BIT_BYTE:return 16;case Rn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Rn.MODE_NUMBER:return 14;case Rn.MODE_ALPHA_NUM:return 13;case Rn.MODE_8BIT_BYTE:return 16;case Rn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1){let p=0,_=a.isDark(d,u);for(let v=-1;v<=1;v+=1){if(d+v<0||o<=d+v)continue;for(let g=-1;g<=1;g+=1){if(u+g<0||o<=u+g)continue;if(v==0&&g==0)continue;if(_==a.isDark(d+v,u+g))p+=1}}if(p>5)l+=3+p-5}for(let d=0;d<o-1;d+=1)for(let u=0;u<o-1;u+=1){let p=0;if(a.isDark(d,u))p+=1;if(a.isDark(d+1,u))p+=1;if(a.isDark(d,u+1))p+=1;if(a.isDark(d+1,u+1))p+=1;if(p==0||p==4)l+=3}for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)if(a.isDark(d,u)&&!a.isDark(d,u+1)&&a.isDark(d,u+2)&&a.isDark(d,u+3)&&a.isDark(d,u+4)&&!a.isDark(d,u+5)&&a.isDark(d,u+6))l+=40;for(let d=0;d<o;d+=1)for(let u=0;u<o-6;u+=1)if(a.isDark(u,d)&&!a.isDark(u+1,d)&&a.isDark(u+2,d)&&a.isDark(u+3,d)&&a.isDark(u+4,d)&&!a.isDark(u+5,d)&&a.isDark(u+6,d))l+=40;let c=0;for(let d=0;d<o;d+=1)for(let u=0;u<o;u+=1)if(a.isDark(u,d))c+=1;let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s}(),Ss=function(){let t=Array(256),e=Array(256);for(let i=0;i<8;i+=1)t[i]=1<<i;for(let i=8;i<256;i+=1)t[i]=t[i-4]^t[i-5]^t[i-6]^t[i-8];for(let i=0;i<255;i+=1)e[t[i]]=i;let n={};return n.glog=function(i){if(i<1)throw"glog("+i+")";return e[i]},n.gexp=function(i){while(i<0)i+=255;while(i>=256)i-=255;return t[i]},n}(),uo=function(t,e){if(typeof t.length>"u")throw t.length+"/"+e;let n=function(){let s=0;while(s<t.length&&t[s]==0)s+=1;let r=Array(t.length-s+e);for(let a=0;a<t.length-s;a+=1)r[a]=t[a+s];return r}(),i={};return i.getAt=function(s){return n[s]},i.getLength=function(){return n.length},i.multiply=function(s){let r=Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Ss.gexp(Ss.glog(i.getAt(a))+Ss.glog(s.getAt(o)));return uo(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Ss.glog(i.getAt(0))-Ss.glog(s.getAt(0)),a=Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Ss.gexp(Ss.glog(s.getAt(o))+r);return uo(a,0).mod(s)},i},D0=function(){let t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},n={},i=function(s,r){switch(r){case ho.L:return t[(s-1)*4+0];case ho.M:return t[(s-1)*4+1];case ho.Q:return t[(s-1)*4+2];case ho.H:return t[(s-1)*4+3];default:return}};return n.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],d=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(e(d,u))}return l},n}(),N0=function(){let t=[],e=0,n={};return n.getBuffer=function(){return t},n.getAt=function(i){let s=Math.floor(i/8);return(t[s]>>>7-i%8&1)==1},n.put=function(i,s){for(let r=0;r<s;r+=1)n.putBit((i>>>s-r-1&1)==1)},n.getLengthInBits=function(){return e},n.putBit=function(i){let s=Math.floor(e/8);if(t.length<=s)t.push(0);if(i)t[s]|=128>>>e%8;e+=1},n},JS=function(t){let e=Rn.MODE_NUMBER,n=t,i={};i.getMode=function(){return e},i.getLength=function(a){return n.length},i.write=function(a){let o=n,l=0;while(l+2<o.length)a.put(s(o.substring(l,l+3)),10),l+=3;if(l<o.length){if(o.length-l==1)a.put(s(o.substring(l,l+1)),4);else if(o.length-l==2)a.put(s(o.substring(l,l+2)),7)}};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},KS=function(t){let e=Rn.MODE_ALPHA_NUM,n=t,i={};i.getMode=function(){return e},i.getLength=function(r){return n.length},i.write=function(r){let a=n,o=0;while(o+1<a.length)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;if(o<a.length)r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;else if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;else switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},jS=function(t){let e=Rn.MODE_8BIT_BYTE,n=t,i=na.stringToBytes(t),s={};return s.getMode=function(){return e},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},QS=function(t){let e=Rn.MODE_KANJI,n=t,i=na.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("友",38726);let s=i(t),r={};return r.getMode=function(){return e},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;while(l+1<o.length){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},U0=function(){let t=[],e={};return e.writeByte=function(n){t.push(n&255)},e.writeShort=function(n){e.writeByte(n),e.writeByte(n>>>8)},e.writeBytes=function(n,i,s){i=i||0,s=s||n.length;for(let r=0;r<s;r+=1)e.writeByte(n[r+i])},e.writeString=function(n){for(let i=0;i<n.length;i+=1)e.writeByte(n.charCodeAt(i))},e.toByteArray=function(){return t},e.toString=function(){let n="";n+="[";for(let i=0;i<t.length;i+=1){if(i>0)n+=",";n+=t[i]}return n+="]",n},e},tb=function(){let t=0,e=0,n=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;else if(o<26)return 65+o;else if(o<52)return 97+(o-26);else if(o<62)return 48+(o-52);else if(o==62)return 43;else if(o==63)return 47;else throw"n:"+o};return s.writeByte=function(o){t=t<<8|o&255,e+=8,n+=1;while(e>=6)r(t>>>e-6),e-=6},s.flush=function(){if(e>0)r(t<<6-e),t=0,e=0;if(n%3!=0){let o=3-n%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},eb=function(t){let e=t,n=0,i=0,s=0,r={};r.read=function(){while(s<8){if(n>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(n);if(n+=1,l=="=")return s=0,-1;else if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;else if(97<=o&&o<=122)return o-97+26;else if(48<=o&&o<=57)return o-48+52;else if(o==43)return 62;else if(o==47)return 63;else throw"c:"+o};return r},nb=function(t,e){let n=t,i=e,s=Array(t*e),r={};r.setPixel=function(c,h,d){s[h*n+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(n),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(n),c.writeShort(i),c.writeByte(0);let h=2,d=o(h);c.writeByte(h);let u=0;while(d.length-u>255)c.writeByte(255),c.writeBytes(d,u,255),u+=255;c.writeByte(d.length-u),c.writeBytes(d,u,d.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,d=0,u=0,p={};return p.write=function(_,v){if(_>>>v!=0)throw"length over";while(d+v>=8)h.writeByte(255&(_<<d|u)),v-=8-d,_>>>=8-d,u=0,d=0;u=_<<d|u,d=d+v},p.flush=function(){if(d>0)h.writeByte(u)},p},o=function(c){let h=1<<c,d=(1<<c)+1,u=c+1,p=l();for(let S=0;S<h;S+=1)p.add(String.fromCharCode(S));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(d));let _=U0(),v=a(_);v.write(h,u);let g=0,m=String.fromCharCode(s[g]);g+=1;while(g<s.length){let S=String.fromCharCode(s[g]);if(g+=1,p.contains(m+S))m=m+S;else{if(v.write(p.indexOf(m),u),p.size()<4095){if(p.size()==1<<u)u+=1;p.add(m+S)}m=S}}return v.write(p.indexOf(m),u),v.write(d,u),v.flush(),_.toByteArray()},l=function(){let c={},h=0,d={};return d.add=function(u){if(d.contains(u))throw"dup key:"+u;c[u]=h,h+=1},d.size=function(){return h},d.indexOf=function(u){return c[u]},d.contains=function(u){return typeof c[u]<"u"},d};return r},ib=function(t,e,n){let i=nb(t,e);for(let o=0;o<e;o+=1)for(let l=0;l<t;l+=1)i.setPixel(l,o,n(l,o));let s=U0();i.write(s);let r=tb(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},F0=na,w2=na.stringToBytes;var As=/[?&]final\b/.test(location.search),st=(t)=>document.querySelector(t),Ut=()=>performance.now()/1000,cn=(t)=>new Promise((e)=>setTimeout(e,t*1000)),Ie=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),sb=(t)=>1+2.7*(t-1)**3+1.7*(t-1)**2,rb=(t,e,n,i)=>t%10===1&&t%100!==11?e:t%10>1&&t%10<5&&(t%100<12||t%100>14)?n:i,xn=window.Telegram?.WebApp&&Telegram.WebApp.platform!=="unknown"?Telegram.WebApp:null;if(xn){xn.ready(),xn.expand();for(let t of[()=>xn.setHeaderColor("#1487b8"),()=>xn.setBackgroundColor("#0a4d82"),()=>xn.disableVerticalSwipes()])try{t()}catch(e){}}var ia=!xn&&/iPhone/.test(navigator.userAgent)?Object.assign(document.createElement("label"),{innerHTML:'<input type="checkbox" switch>',ariaHidden:"true"}):null;if(ia)ia.style.cssText="position:fixed;left:-99px;opacity:0;pointer-events:none",document.body.append(ia);var Ze=_0(xn,ia&&(()=>ia.click()),st("#edge"),()=>ot.v.vib!==0),es=(t)=>t==="ok"?Ze.win():t==="heavy"?Ze.ouch():Ze.touch(),gd=0,On=()=>ot.v.ease||0,O0=(t)=>{if(t=Math.max(0,Math.min(3,t)),t!==On())ot.v.ease=t,ot.put()},vc=()=>1+0.14*On(),_d=0,mo=(t,e)=>{if(t){if(e&&!gd)O0(On()-1);gd=0}else if(++gd%2===0)O0(On()+1);if(_d=t?_d+1:0,t&&_d===3)Ze.flow=1,pi("Ты в потоке!");else if(!t&&Ze.flow)Ze.flow=0},ot=p0(xn);ot.load();if(ln)ye.load();var gn,Wt=$m(st("#gl"),innerWidth,innerHeight,Math.min(2,devicePixelRatio||1)),de=new Qa(Wt.scene),Qi=new hd(Wt.scene,Wt.cam),oa=new nd(Wt),cr=new Jt(new hi(2,2),new $e({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uA:{value:0}},vertexShader:"varying float y;void main(){y=uv.y;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying float y;uniform float uA;void main(){gl_FragColor=vec4(vec3(3.,34.,72.)/255.,uA*mix(.38,.56,smoothstep(0.,1.,y)));}"})),hr=st("#hud"),ut=hr.getContext("2d"),mr={},je=on.find((t)=>t.id===ot.v.hero&&En(ot.v,t.id))||on[0],et;function gr(t){if(je=t,et)Wt.scene.remove(et.g),et.root.rotation.set(0,0,0);et=mr[t.s]||=new Wi({species:t.s}),et.u.uSil.value=0,et.gT=Cc(),et.setMood("calm"),Wt.scene.add(et.g)}var Cc=()=>En(ot.v,"sivyi")?1:(ot.v.zone||0)/5;gr(je);cr.frustumCulled=!1;cr.renderOrder=999;Wt.scene.add(cr);var re=1,$t=1,Ln=1,ii=[],Gt="home",q={};function ua(){re=innerWidth,$t=xn?.viewportStableHeight?Math.min(innerHeight,xn.viewportStableHeight):innerHeight,Ln=Math.min(2,devicePixelRatio||1),Wt.size(re,$t,Ln),oa.size(re,$t,Ln),hr.width=re*Ln,hr.height=$t*Ln,hr.style.width=re+"px",hr.style.height=$t+"px",de.u.uAsp.value=re/$t,de.set(de.d),de.pu.uPx.value=Ln;let t=re>$t*1.1,e=t&&$t<540,n=!t&&$t<600,i=e||n,s=e?30:Ie(Math.min(re,$t)*0.082,34,54);q={r:s,R:s,wide:t,low:e,short:n,cx:re/2,dx:re/2,lane:$t*(e?0.635:t?0.6:0.61),lw:Math.min(e?re*0.46:re-76,560)},q.top=q.lane-(i?64:84),q.bot=q.lane+(i?46:70),q.dy=q.ry=Gt==="talk"?q.bot+s+(i?14:34):q.lane,q.cap=Gt==="talk"?q.top-34:q.lane+(i?68:94);let r=st("#glass").style;if(r.left=q.cx-q.lw/2-30+"px",r.width=q.lw+60+"px",r.top=q.top+"px",r.height=q.bot-q.top+"px",st("#cap").style.top=(Gt==="guess"?$t*(t?0.6:n?0.43:se?0.515:0.4):q.cap-16)+"px",document.body.classList.toggle("wide",t),document.body.classList.toggle("low",e),document.body.classList.toggle("short",n),document.documentElement.style.setProperty("--cut",innerHeight-$t+"px"),se&&(Gt==="boss"||Gt==="guess"))return ab(t);if(Ye&&Gt==="card")return et.g.scale.setScalar(1),Ye.g.scale.setScalar(1),Pb(t);et.g.scale.setScalar(1);let a=e&&(Gt==="crew"||Gt==="card"),o=e?Gt==="home"?40:46:t?58:n?58:Gt==="home"?92:66,l=a?$t*0.97:Gt==="home"?$t*(e?0.68:n?0.68:t?0.7:0.76):Gt==="guess"?$t*(t?0.58:0.4):Gt==="card"?$t*(n?0.42:0.55):Gt==="crew"?$t*(Sc?0.46:n?0.5:0.62):Gt==="talk"?q.top+30:q.lane+(e?14:t?26:40),c=1-(o+(l-o)*(Gt==="home"?t?0.6:0.62:0.52))/$t;if(Wt.place(et.g,{cy:c,fit:(a?0.43:t?0.8:1)*(et.sp.tusk?0.84:1),maxH:Math.max(0.16,(l-o)/$t*(et.sp.ring?0.8:0.92))}),et.sp.ring)et.g.scale.multiplyScalar(0.86),et.g.position.y-=Math.tan(Wt.cam.fov*Math.PI/360)*Wt.D*2*(l-o)/$t*(Gt==="home"?-0.07:0.055);q.sx=a?-Math.tan(Wt.cam.fov*Math.PI/360)*Wt.D*Wt.cam.aspect*0.5:0,et.g.position.x+=q.sx,Pc()}function ab(t){let e=Gt==="guess",n=q.low?40:78,i=e?$t*(t?0.56:0.37):t?q.top+(q.low?40:14):q.top-Ie($t*0.085,50,80),s=1-(n+(i-n)*0.5)/$t;Wt.place(se.w.g,{yaw:Math.PI+0.86,cy:s,fit:(t?0.72:1)*(se.B.fit||1),maxH:Math.max(0.16,(i-n)/$t*0.94)}),se.w.g.scale.setScalar(se.w.sp.scale),q.sx=0,se.x=se.w.g.position.x;let r=Math.tan(Wt.cam.fov*Math.PI/360)*(Wt.D-1.5),a=t?q.low?0.13:0.15:0.2,o=t?e?0.5:(q.top+(q.low?10:-6))/$t:e?0.425:(q.top-Ie($t*0.035,18,34))/$t;et.g.scale.setScalar(Ie(r*Wt.cam.aspect/3.2*(t?0.22:0.4),0.2,t?0.5:0.6)),et.g.rotation.set(0.1,-0.62,0),et.g.position.set(r*Wt.cam.aspect*(2*a-1),Wt.cam.position.y+r*(1-2*o),1.5),Pc()}function Pc(){let t=Math.tan(Wt.cam.fov*Math.PI/360)*Wt.D,e=Math.min(Wt.cam.aspect,1.1),n=q.wide?Math.min(Wt.cam.aspect*0.8,1.55):e,i=et.g.position.y,s=Gt==="crew"||Gt==="map"||q.low&&Gt==="card"||!!se&&(Gt==="boss"||Gt==="guess");ii.forEach((r)=>{r.g.visible=!s;let a=Kl[r.i];r.home=new O(q.sx+a.at[0]*t*n*(q.wide?1.12:1),Math.min(i+a.at[1]*t*(q.wide?0.62:e*1.12),Wt.cam.position.y+t*(1-2*(q.low?70:128)/$t)),a.at[2]-(q.wide?2.2:0)),r.sc=a.s*t*e/(q.wide?4:3.3),r.g.scale.setScalar(r.sc)})}function $0(t,e){if(ii.some((s)=>s.i===t))return;let n=Kl[t].mk();Wt.scene.add(n);let i={i:t,g:n,j:0,t0:e?Ut():-9};return ii.push(i),Pc(),n.position.copy(i.home),i}var ob=!!(xn||navigator.vibrate||ia),Mc=Ym(()=>["play","guess","boss"].includes(Gt)),Sc=!1,Y0=-9,ur=null,mn=(t)=>{if(Gt=t,document.body.dataset.v=t,document.body.classList.toggle("duo",!!Ye),st("#home").hidden=t!=="home",st("#bar").hidden=t==="home",st("#map").hidden=t!=="map",st("#crew").hidden=t!=="crew",t!=="crew"&&ur)ur=null,gr(je);st("#move").hidden=t!=="move";let e=st("#card");t==="card"?e.dataset.glass="regular":delete e.dataset.glass;for(let i in mr)mr[i].g.visible=t!=="map";if(t!=="map")de.rush=0,st("#map").onscroll=null;let n=["play","guess","boss"].includes(t);if(st("#hint").hidden=t!=="play",st("#ear").hidden=!n,st("#music").hidden=n,st("#vib").hidden=t!=="home"||!ob,st("#tomove").hidden=t!=="home"||ln,t!==mn.v)Mc.close();if(mn.v=t,Mc.fit(),!["play"].includes(t))st("#skip").hidden=st("#snail").hidden=!0;if(!["card","guess"].includes(t))st("#card").hidden=!0;if(Rb(),t!=="card")st("#card").classList.remove("rule");ua()},bc=(t)=>`<svg class="i" viewBox="0 0 28 28" aria-hidden="true"><use href="#i-${t}"/></svg>`,la=(t,e)=>st(t+" b").innerHTML=e;addEventListener("click",(t)=>{let e=t.target.closest?.("button")?.getBoundingClientRect();if(e)document.body.style.setProperty("--ox",e.left+e.width/2+"px"),document.body.style.setProperty("--oy",e.bottom+"px")},!0);var Z0=(t)=>t.replace(/-/g,"⁠-⁠"),ve=(t,e)=>{let n=st("#cap");if(n.textContent=t?Z0(t):n.textContent,n.classList.toggle("on",!!t),clearTimeout(ve.t),t&&!e)ve.t=setTimeout(()=>n.classList.remove("on"),2600)},yd={},J0={talk:[5,3,15],yay:[4,3,12],shrug:[4,3,12],sad:[4,3,12]};for(let t in J0)yd[t]=new Image,yd[t].src=`assets/crab_${t}.webp`;var z={on:!1,m:null,t:[],fill:[],hid:!1,lit:-1,mine:null,run:null,marks:[],own:[],V:200},Ti=[],sa=[],ar={m:"talk",t:0},Ic=-9,Le=!1,or=0,Ai=(t)=>{ar.m=t,ar.t=Ut()},K0=()=>Gt!=="talk"&&!z.mine,j0=()=>ne.wait||Me&&!Me.free&&!Me.taps.length&&!Wn&&Le,Q0=(t)=>z.run?t-z.run:j0()?0:null,Ji=(t,e)=>{let n=t-q.cx,i=1-Math.exp(-((n/130)**2));return q.lane+i*((q.low?6:9)*Math.sin(n*0.0105+e*1.1)+4*Math.sin(n*0.023-e*1.7))},Lc=(t)=>{if(K0())return q.lane;if(!z.m||z.hid)return q.lane;let e=z.m.notes,n=Math.min(...e),i=Math.max(...e);return q.lane-(e[Math.min(t,e.length-1)]-(n+i)/2)/Math.max(4,i-n)*Ie($t*0.045,18,38)},ra=[],lb=["#ffffff","#c9f7ff","#7fe6ff","#58f0e0"];function tg(t,e,n=1,i=9,s=!1){ra.push({X:t,Y:e,t:Ut(),k:n});for(let r=0;r<i;r++){let a=i>1?r/(i-1)*2-1:0,o=(120+70*Math.random())*n;sa.push({X:t+a*7*n,Y:e-2,vx:a*105*n+(Math.random()-0.5)*24,vy:-o*(1.15-0.55*a*a),t:Ut()-0.18,r:(2.2+Math.random()*3.4)*Math.sqrt(n),c:s&&r%3===0?"#ffe27a":lb[r%4],g:640})}}function eg(t,e){for(let n=ra.length;n--;){let i=ra[n],s=(e-i.t)/0.75;if(s>=1){ra.splice(n,1);continue}for(let r=0;r<2;r++){let a=s-r*0.16;if(a<=0)continue;let o=(8+40*(1-(1-a)**2))*i.k;t.strokeStyle=`rgba(200,248,255,${0.85*(1-a)})`,t.lineWidth=3.4*(1-a)+0.6,t.beginPath(),t.ellipse(i.X,i.Y,o,o*0.3,0,0,7),t.stroke()}}}var xd=-1,dr=[],pc=(t,e,n="")=>{dr.length=0,dr.push({s:t,c:e,sub:n,t:Ut()})},wc=0.1,ng=(t,e)=>{let n=9,i=0;z.t.forEach((r,a)=>{if(Math.abs(t-r)<Math.abs(n))n=t-r,i=a});let s=t-z.t[e];return Math.abs(n)>wc&&Math.abs(s)<0.45?[s,e]:[n,i]},Ki=null,ig=()=>ni[ca].tw,cb=()=>On()>1||ne.train?1:0,sg=()=>ig()==="mirror"?-1:1;function hb(t,e){let n=ig(),i=sg(),s=cb(),r=window.SEE&&{tw:n,u:null,talking:!!Wn,train:!!ne.train,ease:On(),k:Ge[ha],drops:[],ghosts:0,cx:q.cx,R:q.R},a=Q0(e),o=Math.max(or,z.on?0.55:0),l=z.t.length,c=(w)=>Ie(Math.min(w,re-w)/90),h=t.createLinearGradient(0,0,re,0);h.addColorStop(0,"rgba(210,250,255,0)"),h.addColorStop(0.16,"rgba(210,250,255,.75)"),h.addColorStop(0.84,"rgba(210,250,255,.75)"),h.addColorStop(1,"rgba(210,250,255,0)"),t.beginPath(),t.moveTo(-5,Ji(-5,e));for(let w=10;w<=re+10;w+=15)t.lineTo(w,Ji(w,e));t.strokeStyle=h,t.lineWidth=3,t.stroke();let d=t.createLinearGradient(0,q.lane-8,0,q.lane+64);d.addColorStop(0,"rgba(120,225,255,.26)"),d.addColorStop(1,"rgba(120,225,255,0)"),t.lineTo(re+10,q.lane+70),t.lineTo(-5,q.lane+70),t.closePath(),t.fillStyle=d,t.fill(),eg(t,e);let u=l>1?Ze.accents(z.t.slice(1).map((w,f)=>w-z.t[f])):[2],p=l>1?Math.min(...z.t.slice(1).map((w,f)=>w-z.t[f]))*z.V:80,_=Ie(p*0.22,8,q.low?13:Math.max(17,q.R*0.38));for(let[w,f]of z.own.entries()){let x=q.cx-i*(e-f)*z.V;if(x<-20||x>re+20)continue;t.globalAlpha=0.85*c(x);let y=1;if(z.run&&!z.hid){let[R,C]=ng(f-z.run,w);if(y=Math.abs(R)<wc,!y&&Math.abs(R)<0.5){let I=q.cx+i*(z.t[C]-(e-z.run))*z.V;t.strokeStyle="#ffb45e",t.lineWidth=3,t.lineCap="round",t.beginPath(),t.moveTo(x,Ji(x,e)+q.R+(q.low?6:14)),t.lineTo(I,Ji(I,e)+_*0.8),t.stroke()}}t.fillStyle=y?"#ffd23f":"#ff9a4d",t.beginPath(),t.arc(x,Ji(x,e)+q.R+(q.low?6:14),4.5,0,7),t.fill()}if(t.globalAlpha=1,a!==null&&!z.hid)for(let w=l;w--;){let f=q.cx+i*(z.t[w]-a)*z.V,x=z.fill[w],y=a-z.t[w];if(f<-40||f>re+40)continue;let R=Ji(f,e),C=_*(u[w]>1?1.22:0.92),I=c(f)*(y>0.12&&!x&&!Wn?Math.max(0,0.75-(y-0.12)*1.6):1)*(n==="dusk"&&y<0&&a>0?Ie((-y*z.V-q.R*1.1)/90,s*0.38):n==="ice"&&y<0?Ie(1-(-y*z.V-q.R*2.3)/26,0.1+s*0.28):1);if(r?.drops.push([f-q.cx,I/(c(f)||1),y,x?1:0]),I<=0)continue;if(t.globalAlpha=I,x||Wn&&y>0)Tc(f,R,C*0.9,!0,0,Wn?"#58f0e0":null);else if(a===0)Tc(f,R+2.5*Math.sin(e*3+w),C,!0,w?0:0.16*(1+Math.sin(e*6)),"#58f0e0");else fd(t,f,R,-i*Math.min(420,z.V*1.4),0,C);t.globalAlpha=1}if(a!==null&&!z.hid&&n==="echo")for(let w=0;w<l-1;w++){let f=z.t[w+1]-z.t[w];if(f<0.34)continue;let x=z.t[w]+f*0.52,y=q.cx+(x-a)*z.V;if(y<-20||y>re+20)continue;if(r)r.ghosts++;t.globalAlpha=0.3*c(y),t.fillStyle="#cbb8ff",t.strokeStyle="rgba(235,225,255,.9)",t.lineWidth=1.6,t.beginPath(),t.arc(y,Ji(y,e)-3,_*0.8,0,7),t.fill(),t.stroke(),t.globalAlpha=1}if(r)r.u=a,SEE(r);if(n==="ice"&&a!==null){let w=q.cx+q.R*2.1,f=q.low?26:38,x=(R)=>Ji(R,e)-f*0.62,y=t.createLinearGradient(0,q.lane-f,0,q.lane+f);y.addColorStop(0,"rgba(255,255,255,.95)"),y.addColorStop(0.45,"rgba(206,240,250,.90)"),y.addColorStop(1,"rgba(120,196,226,.55)"),t.globalAlpha=1-s*0.45,t.fillStyle=y,t.beginPath(),t.moveTo(w,x(w)+8),t.quadraticCurveTo(w+6,x(w),w+22,x(w));for(let R=w+40;R<re+60;R+=46)t.lineTo(R,x(R)-5*Math.sin(R*0.07));t.lineTo(re+60,q.lane+f);for(let R=re+40;R>w+20;R-=38)t.lineTo(R,Ji(R,e)+f*(0.62+0.22*Math.sin(R*0.11)));t.quadraticCurveTo(w+2,q.lane+f*0.5,w,x(w)+8),t.fill(),t.strokeStyle="rgba(255,255,255,.95)",t.lineWidth=2.5,t.beginPath(),t.moveTo(w+10,x(w)+2);for(let R=w+40;R<re+60;R+=46)t.lineTo(R,x(R)-5*Math.sin(R*0.07));t.stroke(),t.globalAlpha=1}if(a!==null&&z.run&&!z.hid){let w=-1;while(w<l-1&&z.t[w+1]<=a)w++;if(w>xd&&a<(z.t.at(-1)||0)+0.4){if(Wn)tg(q.cx,q.lane,u[w]>1?1.35:1,10);else if(!z.fill[w])ra.push({X:q.cx,Y:q.lane,t:e,k:0.8})}xd=w}else xd=-1;let v=Ie(1-(e-Ic)*6),g=j0(),m=a!==null&&z.run&&!z.hid?Math.min(...z.t.map((w,f)=>z.fill[f]?9:Math.abs(w-a))):9,S=Math.exp(-((m/0.09)**2)),b=q.R*(1-0.1*v+0.05*S+(g?0.04*Math.sin(e*6):0));t.globalAlpha=o,t.fillStyle=`rgba(4,40,80,${0.2+0.1*v})`,t.beginPath(),t.arc(q.cx,q.lane,b,0,7),t.fill(),t.shadowColor="#ffd23f",t.shadowBlur=g?26+10*Math.sin(e*6):10+26*Math.max(v,S),t.strokeStyle=v>0.05?"#fff3bd":"#ffd23f",t.lineWidth=5.5+2.5*v,t.beginPath(),t.arc(q.cx,q.lane,b,0,7),t.stroke(),t.shadowBlur=0,t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=2.6,t.beginPath(),t.arc(q.cx,q.lane,b-7,3.7,5.2),t.stroke(),t.beginPath(),t.arc(q.cx,q.lane,b-7,0.75,1.35),t.stroke();let M=_*1.22+3,T=g?0.5+0.5*Math.sin(e*6):Math.exp(-((m/0.07)**2));if(T>0.05)t.fillStyle=`rgba(141,255,176,${0.45*T})`,t.beginPath(),t.arc(q.cx,q.lane,M,0,7),t.fill();if(t.setLineDash([4,5]),t.strokeStyle=T>0.5?"#b9ffd0":"rgba(255,255,255,.8)",t.lineWidth=2.2,t.beginPath(),t.arc(q.cx,q.lane,M,0,7),t.stroke(),t.setLineDash([]),Ki&&e-Ki.t<1.1){let w=(e-Ki.t)/1.1,f=q.cx-i*Ie(Ki.d*z.V,-re/2+24,re/2-24),x=Math.sign(f-q.cx),y=Math.abs(f-q.cx);t.globalAlpha=1-w**3,t.fillStyle="rgba(255,150,60,.35)",t.strokeStyle="#ffb45e",t.lineWidth=3,t.beginPath(),t.arc(f,q.lane,_,0,7),t.fill(),t.stroke();let R=Ki.d<0?f-x*(_+3):q.cx+x*(M+2),C=Ki.d<0?q.cx+x*(M+2):f-x*(_+3),I=Math.sign(C-R);if(y>M+_+14)t.lineCap=t.lineJoin="round",t.lineWidth=3.5,t.beginPath(),t.moveTo(R,q.lane),t.lineTo(C,q.lane),t.moveTo(C-I*8,q.lane-7),t.lineTo(C,q.lane),t.lineTo(C-I*8,q.lane+7),t.stroke()}t.globalAlpha=1;for(let w of dr){let f=(e-w.t)/(w.sub?1.1:0.75);if(f>1)continue;let x=q.lane-q.R-20-(w.sub?20:0)-(w.sub?6:22)*f;if(t.globalAlpha=1-f**3,t.fillStyle=w.c,t.font=`400 ${q.low?19:25}px "Dela Gothic One",Rubik`,t.textAlign="center",t.textBaseline="middle",t.shadowColor="rgba(0,24,50,.7)",t.shadowBlur=8,t.fillText(w.s,q.cx,x),w.sub)t.fillStyle="#fff",t.font="700 15px Rubik,system-ui",t.fillText(w.sub,q.cx,x+(q.low?18:23));t.shadowBlur=0,t.globalAlpha=1}}var rg=(t,e)=>{if(z.own.push(t),z.hid||!z.run)return;let[n]=ng(t-z.run,z.own.length-1),i=Math.abs(n);Ki=i>wc&&i<0.5?{d:n,t:Ut()}:null,i<0.055?pc("Точно!","#8dffb0"):i<=wc?pc("Хорошо!","#c9ffe0"):n<0?pc("Рано","#ffcf7a","подожди каплю"):pc("Поздно","#ffcf7a","капля уже уплыла")};function ji(t,e=!1,n=null){z.m=n,z.on=!0,z.t=tr(t),z.fill=z.t.map(()=>0),z.lit=-1,z.hid=e,z.mine=null,z.bad=-1,z.run=null,z.marks=[],z.own=[],Ki=null,z.V=Ie(Math.max(78/Math.min(...t),re/3),150,460)}var ag=(t)=>{let e=z.mine?40:0;return q.cx-q.lw/2+e+(q.lw-e)*t},Dc=(t)=>{if(K0())return q.cx+sg()*((z.t[t]||0)-(Q0(Ut())??0))*z.V;let e=z.t.length,n=z.t.at(-1)||1;return ag(z.hid?e>1?t/(e-1):0.5:z.t[t]/n)};function Tc(t,e,n,i,s=0,r){ut.save(),ut.translate(t,e);let a=1+0.5*s;if(ut.scale(a,a),i){ut.shadowColor=r||"#ffd23f",ut.shadowBlur=16;let o=ut.createRadialGradient(-n*0.35,-n*0.4,n*0.1,0,0,n);o.addColorStop(0,"#fff"),o.addColorStop(0.45,r==="#58f0e0"?"#a8fff4":"#ffe58a"),o.addColorStop(1,r||"#ffb91f"),ut.fillStyle=o}else ut.fillStyle="rgba(4,24,44,.45)",ut.strokeStyle="rgba(242,253,255,.9)",ut.lineWidth=3;if(ut.beginPath(),ut.arc(0,0,n,0,7),ut.fill(),!i)ut.stroke();ut.restore()}function qn(t,e,n=14,i=["#ffd23f","#fff","#58f0e0","#ff8fb0"]){for(let s=0;s<n;s++){let r=Math.random()*6.28,a=80+Math.random()*260;sa.push({X:t,Y:e,vx:Math.cos(r)*a,vy:Math.sin(r)*a-90,t:Ut(),r:3+Math.random()*5,c:i[s%i.length]})}}var ub=["#crew","#card","#depth","#cap","#drop","#mute","#ear","#snail","#hint"].map((t)=>st(t));function Md(t,e){ut.setTransform(Ln,0,0,Ln,0,0),ut.clearRect(0,0,re,$t);let n=["play","boss"].includes(Gt),i=z.on&&(Gt==="talk"||n&&!!z.mine);if(n&&!z.mine&&(z.on||or>0.02))hb(ut,t);else eg(ut,t);if(i!==Md.g)Md.g=i,st("#glass").classList.toggle("on",i);if(or+=((Le?1:0)-or)*Math.min(1,e*10),i){let r=z.t.length,a=q.lane,o=z.t.map((p,_)=>Dc(_)),l=r>1?Ze.accents(z.t.slice(1).map((p,_)=>p-z.t[_])):[2],c=o.slice(1).reduce((p,_,v)=>Math.min(p,_-o[v]),60),h=Ie(c*0.44,6,15),d=z.mine?q.low||q.short?15:16:0,u=z.t.map((p,_)=>Lc(_)-d);ut.strokeStyle="rgba(242,253,255,.38)",ut.lineWidth=6,ut.lineCap="round",ut.beginPath(),ut.moveTo(o[0],u[0]);for(let p=1;p<r;p++){let _=(o[p-1]+o[p])/2;ut.bezierCurveTo(_,u[p-1],_,u[p],o[p],u[p])}if(r<2)ut.lineTo(q.cx+q.lw/2,a);if(ut.stroke(),z.mine){let p=z.mine,_=z.t.at(-1)||1,v=a-d+Ie($t*0.045,18,38)*0.5+(q.low||q.short?23:34),g=p.map((M)=>Ie(ag(M/_),q.cx-q.lw/2+30,q.cx+q.lw/2+20)),m=p.length===r,S=m?z.bad+1:0,b=q.cx-q.lw/2-16;if(ut.lineCap="round",ut.fillStyle="#e9fbff",ut.font="700 13px Rubik,system-ui",ut.textAlign="left",ut.textBaseline="middle",ut.fillText("кит",b,u[0]),ut.fillText("ты",b,v),m)g.forEach((M,T)=>{let w=S&&T===S;ut.strokeStyle=w?"#ff7a6b":"rgba(233,251,255,.45)",ut.lineWidth=w?4.5:2.5,ut.beginPath(),ut.moveTo(o[T],u[T]+h+2),ut.lineTo(M,v-h),ut.stroke()});if(g.forEach((M,T)=>Tc(M,v,h*0.8,!0,S&&T===S?0.25+0.25*Math.sin(t*7):0,S&&T===S?"#ff7a6b":null)),S){let M=g[S],T=o[S],w=Math.sign(T-M),f=M+w*Math.max(26,Math.abs(T-M)),x=v+h+8;ut.strokeStyle="#ff7a6b",ut.lineWidth=4,ut.lineJoin="round",ut.beginPath(),ut.moveTo(M,x),ut.lineTo(f,x),ut.moveTo(f-w*7,x-6),ut.lineTo(f,x),ut.lineTo(f-w*7,x+6),ut.stroke()}}if(!z.hid||z.fill.some(Boolean))o.forEach((p,_)=>{let v=z.fill[_];if(z.hid&&!v)return;let g=_<=z.lit;Tc(p,u[_],z.hid?h:Math.min(h*(l[_]>1?1.22:0.86),c*0.47),!!v||g,v?Math.max(0,1-(t-v)*5):_===z.lit?Math.max(0,1-(t-z.litT)*5):0,v?null:"#58f0e0")})}for(let r of ne.beats||[])if(r.foe){let a=1-(ne.wait?r.off:r.at-t)/r.ap;if(a<0)continue;let[o,l]=Id(se?.w),[c,h]=lg(),d=r.hit?(r.q0??=Ie(1-(r.at-r.hitT)/r.ap))*Math.max(0,1-(t-r.hitT)*2.6):Math.min(1,a)-(ne.wait?0.03+0.03*Math.sin(t*5+r.i):0),u=Math.atan2(h-l,c-o),p=Math.max(0,1-38/Math.hypot(c-o,h-l));if(!r.hit&&a>=1&&!ne.wait){if(!r.gone&&t>r.at+r.tol+0.06)if(r.gone=1,se?.shield>0)se.shield--,r.hit=2,r.hitT=t,ce.parry(3),Ti.push({t,X:c,Y:h,r:30,R:60,c:"255,230,200"}),ve(se.shield?`Щит! Осталось ${se.shield}`:"Щит распустился");else kd(),et.setMood("sad"),qn(c,h,12,["#ff7a5c","#ffd0a8","#fff"]);if(r.gone)continue}if(r.hit&&d<=0)continue;let _=o+(c-o)*d*p,v=l+(h-l)*d*p,g=16+22*d;ut.save(),ut.translate(_,v),ut.rotate(r.hit?u+Math.PI:u),ut.shadowBlur=18,ut.shadowColor=ut.strokeStyle=r.hit?"#5ff2c8":"#ff6a3d",ut.globalAlpha=Math.min(1,a*5),ut.lineCap="round";for(let m=0;m<3;m++)ut.lineWidth=7-2*m,ut.beginPath(),ut.arc(-10*m,0,g-5*m,-0.95,0.95),ut.stroke();ut.restore()}if(or>0.02){if(ut.globalAlpha=or,Gt==="talk"){let a=Ie(1-(t-Ic)*6),o=q.R*(1-0.1*a);ut.shadowColor="#ffd23f",ut.shadowBlur=14+20*a,ut.fillStyle="rgba(4,40,80,.25)",ut.strokeStyle="#ffd23f",ut.lineWidth=5.5,ut.beginPath(),ut.arc(q.cx,q.ry,o,0,7),ut.fill(),ut.stroke(),ut.shadowBlur=0}let r=yd[ar.m];if(r.complete&&r.naturalWidth){let[a,o,l]=J0[ar.m],c=t-ar.t,h=ar.m==="shrug"?Math.min(6,Math.floor(c*9)):ar.m==="talk"&&c>1.6?0:Math.floor(t*12)%l,d=r.naturalWidth/a,u=r.naturalHeight/o,p=q.low?96:q.short?84:Ie(Math.min(re,$t)*0.34,110,170);ut.drawImage(r,h%a*d,Math.floor(h/a)*u,d,u,q.low?st("#skip").hidden?18:st("#skip").offsetLeft+st("#skip").offsetWidth+8:Gt==="talk"||q.short?10:st("#skip").hidden?q.cx-p/2:Math.min(q.cx-p/2,st("#skip").offsetLeft-p*0.92),$t-p*(q.low?0.92:1)-4+3*Math.sin(t*2),p,p)}ut.globalAlpha=1}let s=Ti.length>0;if(s){ut.save(),ut.beginPath(),ut.rect(0,0,re,$t);for(let r of ub){if(r.hidden||r.id==="card"&&Gt!=="card"||!Mc.on&&r.className==="tool"||r.id==="cap"&&!r.classList.contains("on"))continue;let a=r.getBoundingClientRect();if(a.width&&a.bottom>0)ut.roundRect?.(a.left,a.top,a.width,a.height,Math.min(28,a.height/2))}ut.clip("evenodd")}for(let r=Ti.length;r--;){let a=Ti[r],o=(t-a.t)/1;if(o>1){Ti.splice(r,1);continue}if(o<0)continue;for(let l=0;l<3;l++){let c=o-l*0.08;if(c<=0)continue;ut.strokeStyle=`rgba(${a.c},${(1-c)*0.65/(l+1)})`,ut.lineWidth=8*(1-c)+1.5,ut.beginPath(),ut.arc(a.X,a.Y,a.r+a.R*(1-(1-c)**3),0,7),ut.stroke()}}if(s)ut.restore();for(let r=sa.length;r--;){let a=sa[r],o=t-a.t;if(o>1){sa.splice(r,1);continue}a.vy+=(a.g||260)*e,a.X+=a.vx*e,a.Y+=a.vy*e,ut.globalAlpha=1-o,ut.fillStyle=a.c,ut.beginPath(),ut.arc(a.X,a.Y,a.r*(1-o*0.5),0,7),ut.fill()}ut.globalAlpha=1}var aa=new O,og=(t,e,n)=>(aa.set(e,n,0).applyMatrix4(t.root.matrixWorld).project(Wt.cam),[(aa.x*0.5+0.5)*re,(-aa.y*0.5+0.5)*$t]),Id=(t=et)=>og(t,2.3,-0.55),lg=()=>og(et,2,0.95),Re=0,Wn=0,Sd=0,db=-9,go=null,Ld=()=>{if(Sd++,Wn=0,!ne.beats)z.run=null;Qr(),et.sing(0),se?.w.sing(0)},fi=()=>{if(Re++,Kt)vg(!1);if(Ye)Wt.scene.remove(Ye.g),Ye=null;Ld(),ne.beats=null,ne.wait=0,ne.start=null,Me=null,go=null,z.run=null},$n=(t,e,n)=>Qm(t,e,n),fb={mouth:0.09,fins:0.11,tail:0.14,spout:0.14,ring:0.09},B0=0.08,pb=()=>Math.max(0,r0()-0.015);async function cg(t,e,n,i,s,r=0){for(let a=r;a<n.length;a++){let o=e?.fx[Math.min(a,e.fx.length-1)],l=e?e.notes[Math.min(a,e.notes.length-1)]/14:0.5;for(let[c,h]of[[fb[o]||B0,(d)=>o&&t.accent(o,i,l,d)],[B0,(d)=>t.click(d,i)]]){let d=n[a]-c,u=d-Ut();if(u>0)await cn(u);if(!s())return;h(d)}}}function hg(t,e,n,i=1){t.click(Ut(),i);let s=e?.fx[Math.min(n,e.fx.length-1)],r=e?e.notes[Math.min(n,e.notes.length-1)]/14:0.5;if(s)t.accent(s,i,r)}async function Ri(t,{m:e=null,show:n=!0,vol:i=0.95,w:s=et,rate:r=s===et?(ur||je).rate:1}={}){let a=Re,o=++Sd,l=()=>a===Re&&o===Sd,c=tr(t),h=Ut()+0.18,d=pb(),u=Ze.accents(t);if(e||=z.m||$n("x"+t.length,c.length),Wn=1,n){if(z.lit=-1,z.fill=z.t.map(()=>0),z.marks=[],z.t.length===c.length)z.run=h+d}let p=h-Ut();c.forEach((_,v)=>rc(v,p+_,{who:"whale",vol:i*0.8,rate:r})),od(e,c,{at:p,rate:r,vol:i}),cg(s,e,c.map((_)=>h+_+d),1,l);for(let _=0;_<c.length;_++){let v=h+c[_]+d-Ut();if(v>0)await cn(v);if(!l())return a===Re;Ze.whale(u[_],s!==et),s.sing(_<c.length-1?1:0);let[g,m]=Id(s);if(Ti.push({t:Ut(),X:g,Y:m,r:14,R:re*0.7,c:s===et?"160,255,245":"255,150,110"}),n)z.lit=_,z.litT=Ut()}if(await cn(0.42),l()){if(Wn=0,n)z.run=null}return a===Re}var Nc=(t="Твоя очередь!")=>{if(db=Ut(),ce.ready(),Ze.go(),Ai("yay"),t)ve(t,1)},Ts=(t)=>new Promise((e)=>{let n=Re,i=setTimeout(()=>{go=null,e(0)},t*1000);go=(s)=>{if(n!==Re)return;clearTimeout(i),go=null,e(s)}});async function ne(t,{m:e=z.m,w:n=et,rate:i=n===et?je.rate:1,pre:s=0}={}){let r=Re,a=tr(t),o=n!==et;z.fill=a.map(()=>0),z.lit=-1,z.run=null,z.marks=[],ne.times=[],ne.beats=a.map((v,g)=>({off:v,at:1/0,ap:Math.max(0.3,t[g-1]??0.5),tol:Ie(0.42*Math.min(t[g-1]??9,t[g]??9),0.1,0.21+0.03*On()),i:g,hit:0,foe:o}));let l=s;if(!l){if(ne.wait=1,l=await new Promise((v)=>{ne.start=v;let g=async()=>{if(r!==Re)return v(0);if(!ne.wait)return;if(await Ri(t,{m:e,w:n,rate:i}),r===Re&&ne.wait)z.lit=-1,Nc("Капля в середине? Стучи!"),setTimeout(g,9000)};setTimeout(g,9000)}),ne.wait=0,ne.start=null,r!==Re||!l)return-1}let c=ne.beats,h=ne.ac=Ze.accents(t);Ze.stop(),ve("");for(let v of c)v.at=l+v.off;z.run=l,c[0].hit=1,c[0].hitT=Ut(),ne.times.push(l),z.own=[l],z.fill[0]=Ut(),qn(Dc(0),Lc(0),6);let d=()=>r===Re&&ne.beats===c,u=()=>{let[v,g]=Id(n);Ti.push({t:Ut(),X:v,Y:g,r:10,R:54,c:"255,150,110"})};if(o)ug(0),hg(n,e,0,0.8),u();cg(n,e,c.map((v)=>v.at),0.8,d,1),od(e||$n("x",a.length),a,{at:l-Ut(),rate:i,vol:0.7}),a.forEach((v,g)=>g&&rc(g,l+v-Ut(),{who:"whale",vol:0.55,rate:i}));for(let v=1;v<a.length;v++){let g=c[v].at-Ut();if(g>0)await cn(g);if(r!==Re)return-1;if(o&&v<a.length-1)u();if(!c[v].hit)o?Ze.whale(h[v],1):Ze.guide(h[v])}if(await cn(0.45),r!==Re)return-1;let p=ne.times.slice(1).map((v,g)=>v-ne.times[g]),_=!o&&p.length===t.length&&_s(p,t).ok?a.length:c.filter((v)=>v.hit===1).length+c.filter((v)=>v.hit===2).length;return ne.beats=null,z.run=null,_}var ug=(t)=>{ce.parry(t);let[e,n]=lg();Ti.push({t:Ut(),X:e,Y:n,r:14,R:80,c:"95,242,200"})};function mb(t){if(ne.wait)return ne.start?.(t),0;ne.times.push(t),rg(t);let e=null;for(let n of ne.beats)if(!n.hit&&!n.gone&&Math.abs(t-n.at)<=n.tol&&(!e||Math.abs(t-n.at)<Math.abs(t-e.at)))e=n;if(!e)return-1;if(e.hit=1,e.hitT=Ut(),z.fill[e.i]=Ut(),e.foe)ug(e.i);return qn(Dc(e.i),Lc(e.i),6),e.i}var Me=null,dg=0,fg=(t,e,n,i,s)=>new Promise((r)=>{let a=Me={want:t,gap:e,free:n,iv:s,taps:[],tm:0,end(o){if(Me!==a)return;clearTimeout(a.tm),clearTimeout(a.idle),Me=null,z.run=null,r(o)}};if(a.arm=()=>{clearTimeout(a.idle),a.idle=setTimeout(()=>Me===a&&!a.taps.length&&a.end({replay:1,idle:1}),9000)},i)pg(i)});function pg(t){let e=Me;if(Wn)Ld(),z.lit=-1;e.taps.push(t);let n=e.taps.length-1;if(e.free){let r=e.taps.slice(1).map((a,o)=>a-e.taps[o]);ji(r.length?r:[0.001],!1,e.m),z.fill=z.t.map((a,o)=>o===n?Ut():1)}else if(n<z.fill.length)z.fill[n]=Ut(),qn(Dc(n),Lc(n),4);if(n===0){if(ve(""),!e.free){if(z.own=[t],!z.hid)z.run=t}}else if(!e.free)rg(t);clearTimeout(e.tm);let i=()=>e.end({iv:e.taps.slice(1).map((r,a)=>r-e.taps[a]),n:e.taps.length}),s=!e.free&&e.taps.length>=e.want;if(s&&!z.hid)return dg=Ut()+0.32,i();e.tm=setTimeout(i,1000*Math.max(0,t-Ut()+0.06+(s?0.42:e.iv?Math.max(0.9,e.iv[n]*Math.exp(0.52+jl*Math.sqrt(e.iv.length))):e.gap)))}async function bd(t,{pre:e=0,cue:n="Твоя очередь!",quiet:i=!1,...s}={}){let r=fg(t.length+1,bb(t),!1,e,t),a=Me;if(!e)(i?Promise.resolve(!0):Ri(t,s)).then((o)=>{if(o&&Me===a&&a&&!a.taps.length)z.lit=-1,Nc(n),a.arm()});return r}function mg(t){let e=performance.now(),n=t.timeStamp,i=n>1000000000000?n-(performance.timeOrigin??Date.now()-e):n;return(Number.isFinite(i)&&i>0&&i<=e+8?Math.min(i,e):e)/1000}var gb=0,_b=(t)=>{let e=(n)=>{let i=(n+t/30)%12;return Math.round(255*(0.62-0.38*Math.max(-1,Math.min(i-3,9-i,1))))};return`${e(0)},${e(8)},${e(4)}`};function Dd(t){if(!Le)return;if(Ic=Ut(),dn(),Ut()<dg&&!Me&&!ne.beats)return;let e=ne.beats?mb(t):null,n=ne.beats?Math.max(0,e):Me?Me.taps.length:0,i=Me?.free?Me.m||=$n("f"+Math.random(),14):z.m,s=z.t.length>1?Ze.accents(z.t.slice(1).map((a,o)=>a-z.t[o])):[2];if(Ze.stop(),Ze.tap(Me?.free?1:s[n]??1,ne.beats&&e===-1?!1:!0),rc(n,0,{vol:0.85}),i&&!ne.beats)a0(i,n,je.rate);if(!ne.beats||(ne.beats[0].foe?e>=0:e===0))hg(et,i,n,0.75);let r=dr[0]&&Ut()-dr[0].t<0.05&&dr[0].s==="Точно!";if(tg(q.cx,q.ry,r?2.5:1.8,r?26:16,r),Me?.free||!Me&&!ne.beats)z.own.push(t);if(Ti.push({t:Ut(),X:q.cx,Y:q.ry,r:q.R,R:re*0.45,c:En(ot.v,"gul")?_b(gb++*41):"255,214,80"}),e!==null)return;if(Me)pg(t);else go?.(t)}var Nd=(t)=>ot.v.st[t]||0,vd=(t,e)=>{if(Nd(t)<e)return ot.v.st[t]=e,ot.put(),!0},k0=(t)=>{if(ot.v.pos<t+1)ot.v.pos=t+1,ot.put()},Bn=()=>Math.min(Ge.length,ot.v.pos||0),_o=()=>ot.v.zone<Math.floor(Bn()/5),Ei=null,gg=()=>ot.v.gift?da():To(4,["1+31","4R2"],["wave","echo"]),wd=()=>Ei===null?null:Ei+1<Bn()?Ei+1:null,bo=()=>{let t=wd();return Ei=t,t!==null?Es(t):xb()},xb=()=>As?gg():ln?Mo():_o()?To(ot.v.zone):Bn()<Ge.length?Es(Bn()):Rs(),ca=0,wo=(t,e=0)=>{ca=t;let n=ni[t];de.place(n,re<$t),Qi.set(n),de.to=n.d[0]+(n.d[1]-n.d[0])*e,h0(Math.min(1,(t+e)/5))},xo=(t)=>(Ie(t,0,24)+1)*40;function _r(t,e=t){let n=Yi(Math.min(24,t)),i=t>=25?1:t%5/5,s=ni[n];st("#depth").classList.remove("boss"),st("#depth").setAttribute("aria-label","Выбрать глубину"),st("#depth u").style.background="",st("#depth b").textContent=s.n,st("#depth span").textContent=`${xo(t)} м`,st("#depth u").style.width=e/Ge.length*100+"%",wo(n,i),ir(t>=10?"deep":"calm")}var Kt=null,vo=0,yo=st("#meter"),_g=matchMedia("(prefers-reduced-motion:reduce)"),xg=()=>{let t=document.createRange();t.selectNodeContents(st("#depth span"));let e=t.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2]};function Ud(t){let e=xo(t),n=vo,i=Yi(t),s=ni[i];if(e===n||window.NODIVE)return vo=e,_r(t),Promise.resolve(!0);Le=!1,z.on=!1,ve(""),fr(null);let r=de.d,a=s.d[0]+(s.d[1]-s.d[0])*(t%5)/5,o=_g.matches,l=Math.abs(e-n);de.load(s,re<$t).catch?.(()=>{}),st("#depth").classList.remove("boss"),st("#depth u").style.background="",st("#depth b").textContent=ni[ca].n,st("#depth span").textContent=`${n} м`,mn("dive"),et.setMood("calm");let c=xg();yo.hidden=!1,st("#depth span").style.visibility="hidden";let h=o?1.3:((ca!==i?3.7:2.6)+Math.min(0.8,l/900))*(hc(je.s).slow||1);if(Kt={i:t,m0:n,m1:e,m:n,d0:r,d1:a,t:0,k:1,T:h,dir:e>n?1:-1,calm:o,x0:c[0],y0:c[1],fs:parseFloat(getComputedStyle(yo).fontSize),step:Math.max(4,l/9),tick:0,tickT:-9,bub:0},yg(0),ce.dive(),ce.rush(h-0.3),!o){if(de.bubbles(et.g.position,20,3),hc(je.s).blow)et.accent("spout",1)}return new Promise((d)=>Kt.res=d)}function vg(t){let e=Kt;Kt=null,de.rush=0,de.u.uShift.value=0,de.u.uSee.value=1,Qi.dy=0,Qi.see=1,et.rush=0,et.root.rotation.order="XYZ";for(let n of ii)n.g.rotation.set(0,0,0);if(yo.hidden=!0,st("#depth span").style.visibility="",!t)ce.calmRush();vo=t?e.m1:Math.round(e.m),e.res?.(t)}function yg(t){let e=Kt;if(e.t+=t*e.k,e.t>=e.T)return vg(!0);let n=e.T-cc-0.12,i=e.u=Ie((e.t-0.12)/n),s=v0(i),r=e.v=dd(i);if(e.m=e.m0+(e.m1-e.m0)*s,s>=0.5&&!e.mid)e.mid=1,_r(e.i),de.swap(),[e.x0,e.y0]=xg();let a=b0(s);if(de.to=e.d0+(e.d1-e.d0)*s,de.set(de.to),e.calm)de.u.uSee.value=Qi.see=a.see;else{de.u.uShift.value=Qi.dy=a.shift*e.dir,de.u.uSee.value=Qi.see=a.see,de.rush=r*e.dir,et.rush=r,e.bub+=t*e.k*r*26;for(;e.bub>1;e.bub--)de.bubbles(et.g.position,1,2.2)}let o=Math.floor(Math.abs(e.m-e.m0)/e.step);if(o>e.tick&&Ut()-e.tickT>0.075)e.tick=o,e.tickT=Ut(),ce.tick(s),Ze.touch();if(i>=1&&!e.land)e.land=Ut(),ce.land(),Ze.touch(),et.setMood("joy");let l=w0(e.t,e.T),c=14/e.fs,h=e.land?Ut()-e.land:9,d=$t*(q.low?0.3:0.235);yo.firstChild.data=Math.round(e.m),yo.style.transform=`translate(-50%,-50%) translate(${e.x0+(q.cx-e.x0)*l}px,${e.y0+(d-e.y0)*l}px) scale(${(c+(1-c)*l)*(1+0.16*Math.exp(-h*9)*Math.cos(h*16))})`}var Un={};function vb(t){let e=et.g,n=Wt.cam.position.y,i=Wt.D-e.position.z,s=[e.position.x/i,(e.position.y-n)/i,e.scale.x/i,e.position.z,e.rotation.x,e.rotation.y],r=et.sp&&`${re}x${$t}`,a=Un.w!==et||Un.key!==r||Gt==="crew"&&Ut()-Y0>0.9||!!Ye;Un.w=et,Un.key=r,Un.n=a?s:Un.n.map((c,h)=>c+(s[h]-c)*(1-Math.exp(-t*8))),Un.back=[e.position.clone(),e.scale.x,e.rotation.x,e.rotation.y];let o=Un.n,l=Wt.D-o[3];if(e.position.set(o[0]*l,n+o[1]*l,o[3]),e.scale.setScalar(o[2]*l),e.rotation.x=o[4],e.rotation.y=o[5],Kt&&!Kt.calm){let c=Un.pose=M0(je.s,Kt.u,Kt.t/Kt.T),h=Math.tan(Wt.cam.fov*Math.PI/360)*l;e.position.y+=c.y*h*Kt.dir;let d=6.4*e.scale.x*(et.sp.mag||1),u=Ie((q.low?1.1:0.98)*h/d,0.42,0.88);e.scale.multiplyScalar(1-(1-u)*c.k)}}var yb=()=>{let[t,e,n,i]=Un.back;et.g.position.copy(t),et.g.scale.setScalar(e),et.g.rotation.x=n,et.g.rotation.y=i},Mo=()=>{if(ye.over())return Od();let t=oo[ye.i];t.p?Es(Ge.indexOf(t.p)):To(t.b,t.own)},Fd=(t)=>{if(!ln||Ei!==null)return;ye.i++,ye.note(t)};function Od(){fi(),ts(),Le=!1,z.on=!1,ve(""),mn("move"),et.setMood("joy"),st("#depth b").textContent="Плейтест",st("#depth span").textContent=Bd(),st("#move").innerHTML='<div class="in fb"></div>',g0(st("#move .fb"),{stars:vs(ot.v.st),tg:xn,toast:pi,onDone:()=>{if(ye.i>=oo.length)ye.reset();else ye.sec=0;Mo()}})}var Bd=()=>`★ ${vs(ot.v.st)} из 75`,Mg=async(t,e,n="talk")=>{let i=Re;return ve(e),Ai(n),await Promise.race([Nn(t),cn(2.6)]),i===Re},Td=(t,e)=>{let n=e.length?tr(e):[0],i=z.t,s=(i.at(-1)||1)/(n.at(-1)||1),r=t.why==="shape"?t.tap-1:-1;z.hid=!1,z.lit=99,z.fill=i.map(()=>0),z.marks=[],Ki=null,z.bad=r,z.mine=r<0?n.map((a)=>a*s):n.map((a)=>i[r]+(a-n[r])/t.tempo)},Ad=(t,e)=>t.why==="count"?`Нужно ${e}, у тебя ${e+t.diff}`:t.why==="slow"?"Верно, но быстрее!":t.why==="fast"?"Верно, но медленнее!":t.early?`Удар ${t.tap+1} рано: подожди дольше`:`Удар ${t.tap+1} поздно: стукни раньше`,bs=!1,Uc=(t,e,n,{top:i="",kind:s=""}={})=>new Promise((r)=>{if(ot.v["r"+t]||window.NORULES)return r(1);let a=Re,o=st("#card");if(z.on=!1,Le=!1,fr(null),mn("card"),o.classList.add("rule"),o.hidden=!1,o.innerHTML=`${i?bc("globe")+i:'<canvas class="demo" aria-hidden="true"></canvas>'}<h2>${e}</h2><p>${n}</p>`,!i)C0(o.querySelector(".demo"),s);o.append(vn("Понятно",()=>{ot.v["r"+t]=1,ot.put(),o.classList.remove("rule"),r(a===Re)},0,0.5))}),Mb=()=>Uc("ball3","Смотри в кольцо","Капли плывут к нему справа. Когда капля встанет точно в середину, стучи по экрану, где удобно.",{kind:"ball"}),Sb=(t)=>{let e=ni[t];return e.tw?Uc("u"+e.tw,...e.rule,{kind:e.tw}):Promise.resolve(1)},mc=()=>(bs&&En(ot.v,"petlya")?1.4:1)*vc(),bb=(t)=>Math.max(1.5,1.9*Math.max(...t)),z0=()=>{z.marks=[],z.own=[],z.lit=-1,z.fill=z.t.map(()=>0),z.mine=null,z.bad=-1},ha=-1,wb=0;async function Ed(t,e){ne.train=1;try{return await Tb(t,e)}finally{ne.train=0}}async function Tb(t,e){Le=!0;let n=0,i="Капля в середине? Стучи!";for(let s=0;;s++){if(!n)Nc(i);let r=await ne(t,{m:e,pre:n}),a=t.length+1;if(r<0)return!1;if(r>=Math.ceil(a*0.8)||s>=4)return!0;i=`Поймал ${r} из ${a}. Ещё раз!`,ve(i,1),n=await Ts(0.7)}}async function Es(t){if(fi(),!await Ud(t))return;if(!ln||t>4){let f=ni[Yi(t)];if(!await Uc("p"+Yi(t),f.n,`${f.fact}`,{top:`<small>${f.sub}<br>${f.geo}</small>`}))return}if(!await Mb())return;if(!await Sb(Yi(t)))return;let e=Re,n=Ge[t],i=gn.types[n].i,s=()=>e===Re,r=i.length+1,a=$n(n,r),o=P0(ot.v),l=1,c=di(i,n,mc()),h=0,d=0,u=0,p=null,_=[0,0,0],v=0,g=0,m=Ut(),S={};ha=t,st("#snail").hidden=!En(ot.v,"petlya"),mn("play"),_r(t),et.setMood("calm"),ji(c,!1,a),Le=!1,fr(null);let b=(f)=>Fd({k:Kr[n],sec:Ut()-m,fails:h,stars:f,pct:u,ease:On(),why:Object.entries(S).map(([x,y])=>`${{count:"число ударов",slow:"медленно",fast:"быстро",shape:"ритм"}[x]} ${y}`).join(", ")});if(await cn(0.5),!s())return;if(!Nd(n)){if(await Mg("listen","Слушай!"),!s()||!await Ri(c,{m:a}))return;if(Nn("together"),!await Ed(c,a))return;if(et.setMood("joy"),qn(q.cx,q.lane,14),ve("Теперь сам!",1),v=await Ts(0.9),!s())return;et.setMood("calm")}Le=!0;while(s()){if(z0(),!v)ve("Слушай!",1);let f=await bd(c,{m:g++?$n(n,r,g):a,pre:v});if(v=0,!s())return;if(f.replay){if(f.idle&&ot.v.hint<3)ot.v.hint++,ot.put(),ve("Кит повторит. Это умеет и капля вверху",1),await cn(1.4);if(!s())return;c=di(i,n,l*mc()),ji(c,!1,a);continue}let x=_s(f.iv,c,On());if(x.pct>=u)u=x.pct,p=x;if(mo(x.ok,!h),x.ok){_[0]=1,d=1,k0(t),vd(n,d);break}if(h++,S[x.why]=(S[x.why]||0)+1,et.setMood(h%2?"curious":"sad"),Td(x,f.iv),Ai("sad"),ve(Ad(x,r),1),Nn("almost"),h>=(ln?3:4))fr(()=>{k0(t),b(0),bo()});if(v=await Ts(2.6),!s())return;if(et.setMood("calm"),l=x.why==="slow"?l:Math.min(1.45,l*1.1),c=di(i,n,Math.min(1.75,l*mc())),ji(c,!1,a),h%3===0&&!v){if(!await Ed(c,a))return;if(ve("Теперь сам!",1),v=await Ts(0.7),!s())return}}if(!s())return;if(fr(null),ce.star(1),et.setMood("joy"),qn(q.cx,q.lane,26),es("ok"),Nn(["good1","good2","good3"][wb++%3]),ve(u>=o?"Точь-в-точь!":"Кит понял!",1),Ai("yay"),await cn(1.2),!s())return;if(et.setMood("calm"),c=di(i,n,mc()),ji(c,!0,a),Nn("memory"),ve("А теперь без подсказки!",1),v=await Ts(1.5),!s())return;let M=En(ot.v,"zanoza")?3:2;for(let f=0;f<M&&s();){z.fill=z.t.map(()=>0);let x=await bd(c,{m:a,show:!1,pre:v});if(v=0,!s())return;if(x.replay)continue;let y=_s(x.iv,c,On());if(y.pct>=u)u=y.pct,p=y;if(mo(y.ok),y.ok){_[1]=1,d=2,vd(n,d),ce.star(2),qn(q.cx,q.lane,30);break}if(f++,Ai("sad"),Td(y,x.iv),ve(Ad(y,r),1),v=await Ts(2.4),!s())return;z0(),z.hid=!0}if(!s())return;if(Le=!1,await cn(0.45),!s())return;if(u>=o)_[2]=1,d++,vd(n,d);b(d);let T=ot.v.pc?.[n]||0,w=fc(ot.v);if(u>T)(ot.v.pc||={})[n]=u;I0(ot.v,{pct:u,fails:h,goal:o}),ot.put(),Ag(t,d,u,{got:_,G3:o,q:p,was:T,x0:w})}var fr=(t)=>{let e=st("#skip");e.hidden=!t,e.onclick=t&&(()=>{ce.pop(),fr(null),t()})},Ab='<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9z" stroke-linejoin="round"/>',Sg=(t,e,n)=>`<div class="more${n?" on":""}"><button class="mo" aria-expanded="${!!n}"><b>${t}</b>${bc("next")}</button><div class="mb"><div>${e}</div></div></div>`,bg=(t)=>{let e=t.querySelector(".more"),n=e?.firstElementChild;if(n)n.onclick=()=>{if(ce.pop(e.classList.contains("on")?500:700),n.setAttribute("aria-expanded",e.classList.toggle("on")),Gt==="crew"){if(Sc=e.classList.contains("on"),Y0=Ut(),ua(),Sc)setTimeout(()=>e.scrollIntoView({block:"start",behavior:"smooth"}),360)}}},wg=(t,e="#0a2540",n=300,i=8,s=null)=>{let r=tr(t),a=r.at(-1),o=Math.min(...t)/a*n,l=Math.min(i,o*0.44),c=s?Math.min(...s.notes):0,h=s?Math.max(...s.notes):0,d=r.map((_,v)=>s?12-(s.notes[v]-(c+h)/2)/Math.max(4,h-c)*26:12),u=r.map((_)=>_/a*n),p=u.slice(1).reduce((_,v,g)=>{let m=(u[g]+v)/2;return`${_}C${m} ${d[g]} ${m} ${d[g+1]} ${v} ${d[g+1]}`},`M0 ${d[0]}`);return`<svg class="p" viewBox="0 0 ${n} 24" preserveAspectRatio="xMidYMid meet"><path d="${p}" fill="none" stroke="${e}" stroke-opacity=".28" stroke-width="3"/>${u.map((_,v)=>`<circle cx="${_}" cy="${d[v]}" r="${l}" fill="${e}"/>`).join("")}</svg>`},vn=(t,e,n,i=Gt==="crew"?0:0.35)=>{let s=document.createElement("button");s.className="go"+(n?" s":""),s.textContent=t;let r=Ut();return s.onclick=()=>{if(Ut()-r<i)return;dn(),ce.pop(),e()},s},Rd=new Set(on.filter((t)=>En(ot.v,t.id)).map((t)=>t.id)),Tg=()=>{let t=on.find((e)=>En(ot.v,e.id)&&!Rd.has(e.id));if(t)Rd.add(t.id);return t},Ac=()=>vs(ot.v.st)>=75&&ot.v.zone>=5,G0=(t,e)=>!t||t.pct>=98||t.tap===void 0?"":`Удар ${t.tap+1} из ${e} чуть ${t.early?"рано":"поздно"}`;function Ag(t,e,n,i={}){let s=Ge[t],r=st("#card"),{got:a=[1,1,1],G3:o=90,q:l,was:c=0,x0:h=0}=i,d=n>=dc,u=fc(ot.v),p=md(h),_=md(u),v=gn.types[s].i.length+1;if(z.on=Le=!1,ve(""),mn("card"),_r(t,t+1),et.setMood("joy"),e>1)et.spin();ce.win(),de.bubbles(et.g.position,14,2.5),ii.forEach((M)=>M.j=1.6);let g=d?"Жемчужина! Точнее некуда":e===3?"Как настоящий кит!":a[2]?"Точно! Осталось запомнить наизусть":a[1]?`Третья звезда за точность от ${o}%`:"Кит понял, но с акцентом",m=["поймал","запомнил",`точно, ${o}%`];if(r.hidden=!1,r.innerHTML=`<div class="stars">${[0,1,2].map((M)=>`<div><svg viewBox="0 0 24 24" class="${a[M]?"on":""}" style="animation-delay:${(M+1)*0.18}s">${Ab}</svg><small>${m[M]}</small></div>`).join("")}</div><h2>«${Z0(Kr[s])}»</h2><div class="acc" role="img" aria-label="Точность ${n}%"><b class="t" style="left:${o}%"></b><b class="p" style="left:${dc}%"></b><i style="--w:${n}%"></i><em>${n}%</em></div>${Sg(g,`${G0(l,v)&&!d?`<p>${G0(l,v)}</p>`:""}${c&&n>c?`<p>Лучше на ${n-c}%!</p>`:""}<div class="xp"><span>${_.i>p.i?`Новый слух: ${_.name}!`:`Слух: ${_.name}`}</span><i><u style="--a:${_.i>p.i?0:p.part*100}%;--b:${_.part*100}%"></u></i></div>`)}`,bg(r),d)qn(q.cx,$t*0.4,30,["#fff","#ffe9f4","#d8f4ff"]);if(_.i>p.i)setTimeout(()=>Gt==="card"&&ce.star(2),900);let S=()=>{if(e>=3)L0(ot.v);if(ot.put(),ln&&Ei===null)ye.i=Math.max(0,ye.i-1),ye.log.pop(),ye.put();Es(t)},b=Tg();if(b){let M=vn("Познакомиться",()=>pr(on.indexOf(b),!0));M.insertAdjacentHTML("afterbegin",`<small>Новый кит: ${b.n}!</small>`),r.append(M)}if(n<100)r.append(vn(e<3?"Ещё раз":d?"Ещё точнее":"За жемчужиной",S,1));r.append(vn(Ac()&&!ot.v.won?"Все 75 звёзд!":wd()!==null?`На ${xo(wd())} м`:"Дальше",Ac()&&!ot.v.won?da:bo,!!b)),setTimeout(()=>Gt==="card"&&et.setMood("calm"),2600)}var Xn=null;function Eb(t,e,n,i){let s=Re,r=()=>s===Re,a=st("#card"),o=(_)=>gn.types[_].i,l=[t];for(let _ of[...e].sort(()=>Math.random()-0.5)){if(l.length>2)break;if(l.every((v)=>o(v).length!==o(_).length||Math.abs(o(v)[0]/ui(o(v))-o(_)[0]/ui(o(_)))>0.1))l.push(_)}l.sort(()=>Math.random()-0.5),a.hidden=!1,a.innerHTML='<div class="opts"></div>';let c=di(o(t),t),h=!0,d,u=new Promise((_)=>d=_),p=$n(t,c.length+1);return Xn={iv:c,k:t,w:n,rate:i,m:p},l.forEach((_)=>{let v=document.createElement("button");v.className="opt",v.dataset.k=_,v.setAttribute("aria-label",`${o(_).length+1} щелчков`),v.innerHTML=wg(o(_),void 0,300,8,$n(_,o(_).length+1)),v.onclick=()=>{if(v.classList.contains("no")||!Xn)return;if(_===t)v.classList.add("yes"),Xn=null,d(h);else h=!1,v.classList.add("no"),kd(),Qr(),setTimeout(()=>r()&&Xn&&Ri(c,{m:p,show:!1,w:n,rate:i}),800)},a.firstChild.append(v)}),[c,u]}var Ec=[{s:"humpback",n:"Горбач",l:"Тише! Я вообще-то пою!",y:"А давайте петь вместе",rate:0.78,turns:["wave","echo","guess","echo"]},{s:"orca",n:"Косатка",l:"Кто стучит у меня над головой?",y:"Ладно, стучите. Красиво же",rate:1.05,turns:["wave","guess","wave","echo"]},{s:"narwhal",n:"Нарвал",l:"Спорим, собьёшься?",y:"Проспорил! Уважаю",rate:1.3,fit:0.8,turns:["echo","wave","guess","wave","echo"]},{s:"blue",n:"Синий кит",l:"Кто меня разбудил?",y:"Хорошо, что разбудили",rate:0.56,turns:["wave","echo","wave","guess","echo"]},{s:"white",n:"Белый кашалот",l:"Я тут самый старый. Удиви меня",y:"Удивил. Сто лет такого не слышал",rate:0.66,turns:["echo","wave","guess","wave","echo","wave","echo"]}],se=null,lr=0,kd=()=>{if(lr=1,ce.splash(),es("heavy"),se)se.w.click(Ut(),1)},ts=()=>{if(!se)return;Wt.scene.remove(se.w.g),se.w.g.traverse((t)=>t.geometry?.dispose()),se=null,et.g.rotation.order="XYZ"},H0=(t,e)=>{let n=st("#depth"),i=t/e;n.classList.add("boss"),st("#depth u").style.width=6+94*i+"%",st("#depth u").style.background=i<0.34?"#ff5a4d":i<0.75?"#ffb02e":"#4be38a",st("#depth span").textContent=i>=1?"дружит":i>=0.5?"почти не сердится":"сердится",n.setAttribute("aria-label",`${st("#depth b").textContent}: ${st("#depth span").textContent}`)};async function To(t,e,n){if(fi(),ts(),!await Ud(t*5+4))return;if(!await Uc("boss2","Сердитый кит","Он шлёт волны. Стукни, когда капля в середине кольца, и волна улетит обратно. Проиграть нельзя.",{kind:"boss"}))return;let i=Re,s=()=>i===Re,r=n?{...Ec[t],turns:n}:Ec[t],a=Ge.slice(0,(t+1)*5),o=e||[...eo[t]].sort(()=>Math.random()-0.5),l=st("#card"),c=r.turns.length,h=Ut(),d=0,u=En(ot.v,"groza")&&!n?1:0;se={w:new Wi({species:r.s}),t0:Ut()+0.5,B:r,off:1,shield:En(ot.v,"uzel")?3:0},Wt.scene.add(se.w.g),se.w.setMood("angry"),se.w.ang=1,z.on=!1,Le=!1,et.setMood("sad"),fr(null),l.innerHTML="",mn("boss"),wo(t,0.9),st("#depth b").textContent=r.n,H0(u,c),ir("boss");let p=()=>o[u%o.length],_={w:se.w,rate:r.rate};if(await cn(0.7),!s())return;if(ce.growl(r.rate),lr=0.8,ve(`«${r.l}»`,1),Ai("sad"),await Nn("bossin"),await cn(1.3),!s())return;while(u<c&&s()){let m=r.turns[u],S=p(),b=gn.types[S].i;if(m==="wave"){let M=1,T=0;for(let w=0;s();w++){let f=o[(u+1+w)%o.length],x=b.length+gn.types[f].i.length<12,y=di(b,S,M*vc()),R=di(gn.types[f].i,f,M*vc()),C=x?[...y,0.9,...R]:y,I=$n(S,y.length+1),L=$n(f,R.length+1),D=x?{...I,notes:[...I.notes,...L.notes],fx:[...I.fx,...L.fx]}:I;if(mn("boss"),ji(C,!1,D),Le=!0,et.setMood("curious"),!w)Nn("waves");if(!T)Nc(w?"Отбивай! Начни первым ударом":"Стукни, и волны пойдут");let k=await ne(C,{..._,m:D,pre:T});if(k<0)return;if(k>C.length)mo(!0);else if(k<Math.ceil((C.length+1)*(t>2?0.75:0.7)))mo(!1);if(k>=Math.ceil((C.length+1)*((t>2?0.75:0.7)-0.06*On()))||w>(On()>1?2:4))break;if(d++,et.setMood("sad"),ve(`Отбил ${k} из ${C.length+1}`,1),Nn("ouch"),T=await Ts(1.3),!s())return;M=Math.min(1.4,M*1.12)}}else if(m==="echo"){let M=1,T=0,w=$n(S,b.length+1);for(let f=0;s();f++){let x=di(b,S,M*vc());if(mn("boss"),ji(x,f===0&&t>0&&On()<2,w),Le=!0,!T)ve("Слушай и повтори!",1);let y=await bd(x,{..._,m:w,show:!z.hid,pre:T});if(T=0,!s())return;if(y.replay){f--;continue}let R=_s(y.iv,x,On());if(mo(R.ok),R.ok)break;if(d++,kd(),ce.growl(r.rate),et.setMood("sad"),Td(R,y.iv),ve(Ad(R,x.length+1),1),T=await Ts(2.5),!s())return;if(M=R.why==="slow"?M:Math.min(1.45,M*1.12),f>1&&!T){if(ji(di(b,S,M),!1,w),!await Ed(di(b,S,M),w))return}}}else{Le=!1,z.on=!1,mn("guess"),et.setMood("curious"),ve("Что он сказал?",1);let[M,T]=Eb(S,a,se.w,r.rate);if(await Nn("guess"),!s())return;if(Xn)await Ri(M,{..._,m:Xn?.m,show:!1});if(await T,!s())return;await cn(0.5),l.hidden=!0,l.innerHTML=""}if(!s())return;if(u++,Le=!1,H0(u,c),ce.star(u%3),qn(re/2,$t*0.3,26),es("ok"),et.setMood("joy"),se.w.setMood(u<c?"curious":"joy"),se.w.pokeAt(se.w.g.position,0.2),ve(u<c?["Он слушает!","Работает!","Ещё немного!"][u%3]:`«${r.y}»`,1),await cn(1.3),!s())return;if(et.setMood("calm"),u<c){if(z.on=!1,se.w.setMood("angry"),u/c>=0.5)se.w.angMax=0.55}}if(!s())return;if(z.on=!1,se.w.angMax=1,se.w.spin(),et.setMood("joy"),ce.win(),qn(re/2,$t*0.35,40),await Nn("deal"),!s())return;if(ir(t>=1?"deep":"calm"),await cn(0.9),!s())return;if(As)return ts(),da();Fd({boss:r.n,sec:Ut()-h,fails:d});let v=ot.v.zone<=t;ot.v.zone=Math.max(ot.v.zone,t+1),ot.put(),ts(),mn("card"),l.hidden=!0,_r(t*5+4,Bn()),et.gT=Cc(),et.setMood("joy");let g="";if(v){let m=$0(t,!0);if(ve(g=`Новый друг: ${Kl[t].n.toLowerCase()}!`,1),m)m.j=3,de.bubbles(m.home,12,1.2);await Nn("friend")}else ve(g=`${r.n} больше не сердится`,1),await cn(0.8);if(!s())return;if(await cn(0.4),!ln&&Bn()>=Ge.length&&ot.v.zone>=5)g="Ты говоришь по-китовому!";if(ve(""),l.innerHTML=`<h2>${g}</h2>`,l.hidden=!1,!ln&&Bn()>=Ge.length&&ot.v.zone>=5){Nn("final"),ii.forEach((m)=>m.j=9);for(let m=0;m<5;m++)setTimeout(()=>s()&&qn(re*(0.2+0.15*m),$t*(0.2+0.1*(m%3)),26),m*350);l.append(vn("Болтать",Fc),vn("Карта",So,1))}else if(!v&&!ln)l.append(vn("Карта",So));else{let m=Tg();if(m)l.append(vn(`Новый кит: ${m.n}`,()=>pr(on.indexOf(m),!0),1))}if((v||ln)&&(ln||!(Bn()>=Ge.length&&ot.v.zone>=5)))l.append(vn("Глубже!",()=>{fi(),st("#card").hidden=!0,Nn("deeper"),bo()}))}var gc=!1;function pr(t=Math.max(0,on.indexOf(je)),e){if(e!==void 0)gc=e;else if(Gt!=="crew")gc=!1;fi(),ts(),Le=!1,z.on=!1,ve(""),t=(t+on.length)%on.length;let n=on[t],i=En(ot.v,n.id),s=vs(ot.v.st);if(Gt!=="crew")ur=je,mn("crew");Wt.scene.remove(et.g),et=mr[n.s]||=new Wi({species:n.s}),ur=n,Wt.scene.add(et.g),et.u.uSil.value=i?0:1,et.gT=Cc(),et.setMood("calm"),ua(),st("#depth").classList.remove("boss"),st("#depth u").style.background="",st("#depth b").textContent="Киты",st("#depth span").textContent=Bd(),st("#depth u").style.width=s/75*100+"%",sc(En(ot.v,"basok"));let r=st("#crew"),a=n.zone&&ot.v.zone<n.zone,o=n.need-s,l=ot.v.zone?"Друзья: "+lc.slice(0,ot.v.zone).map(([u,p])=>`${u} (${p})`).join(", ")+". Нажми на них в море.":"";r.innerHTML=`<div class="nav"><button aria-label="Предыдущий">${bc("back")}</button><div><h2>${i?n.n:"???"}</h2><p class="who">${n.who}${i?"":`, ${o>0?`ещё ${o} ${rb(o,"звезда","звезды","звёзд")}`:""}${a?`${o>0?" и ":""}договорись с ним${n.id==="groza"?"и":""} в глубине`:""}`}</p></div><button aria-label="Следующий">${bc("next")}</button></div><div class="dots">${on.map((u,p)=>`<i class="${p===t?"on":En(ot.v,u.id)?"ok":""}"></i>`).join("")}</div><div class="bio">${n.up?`<p class="up">${i?"":"Принесёт: "}<b>${n.up}</b>, ${n.upd}</p>`:""}${Sg(i?"История":"Друзья",`${i?`<p>${n.bio}</p><p><b>Зачем учит язык.</b> ${n.why}</p>`:""}${n.prize&&i?'<p class="real">Есть и настоящий, вязаный. Первый, кто соберёт все 75 звёзд, выбирает: светлый или синий.</p>':""}${l?`<p class="pals">${l}</p>`:""}`,Sc)}</div><div class="acts"></div>`;let c=r.querySelector(".acts"),[h,d]=r.querySelectorAll(".nav button");if(h.onclick=()=>{ce.pop(500),pr(t-1)},d.onclick=()=>{ce.pop(),pr(t+1)},i)c.append(vn(je===n?"Плывёт с тобой":"Плыть вместе",()=>{je=n,ot.v.hero=n.id,ot.put(),et.setMood("joy"),et.spin(),ce.win(),pr(t),et.setMood("joy"),setTimeout(()=>Gt==="crew"&&et.setMood("calm"),1800)},je===n));if(gc){let u=vn("Дальше",()=>{gc=!1,bo()},je!==n);c.append(u)}if(bg(r),!i&&!l)r.querySelector(".more").remove();if(i)setTimeout(()=>Gt==="crew"&&ur===n&&s0()&&Ri(gn.types["1+1+3"].i,{m:$n("1+1+3",5),show:!1,rate:n.rate}),450)}var ws=[];function Rb(){if(!q.wide||ws.busy||ws.length>=1)return;let t=on.find((e)=>e!==je&&En(ot.v,e.id)&&!ws.some((n)=>n.c===e));if(!t)return;ws.busy=1,setTimeout(()=>{let e=new Wi({species:t.s}),n=ws.length;e.u.uSil.value=0.5,Wt.scene.add(e.g),ws.push({w:e,c:t,i:n,x:n?3:-6,v:n?-0.1:0.13}),ws.busy=0},900)}function Cb(t,e){for(let n of ws){let i=q.wide&&n.c!==je&&["home","play","card","dive"].includes(Gt)&&!Ye&&!se;if(n.w.g.visible=i,!i)continue;n.x+=n.v*e*4;let s=13;if(Math.abs(n.x)>s)n.x=-s*Math.sign(n.v);n.w.g.rotation.set(0.05,n.v>0?-0.15:Math.PI+0.15,0),n.w.g.scale.setScalar(0.42),n.w.g.position.set(n.x,Wt.cam.position.y+Qi.dy*13+(n.i?3.5:2.3)*(q.low?0.8:1)+0.15*Math.sin(t*0.4+n.i*2),-11-n.i*2),n.w.update(t+3*n.i,e)}}var Ye=null,Eg=()=>{if(Ye)Wt.scene.remove(Ye.g),Ye=null,ua()},V0={petlya:"светлый кит, Петля",uzel:"синий кит, Узел"},Cd=(t)=>{if(ot.v.gift)return;ot.v.gift=t,ot.v.won=new Date().toISOString(),ot.put(),ce.pop(),Ze.win(),Eg(),gr(on.find((e)=>e.id===t)),da()};function da(){if(fi(),ts(),Eg(),Le=!1,z.on=!1,ve(""),!ot.v.won)ot.v.won=new Date().toISOString(),ot.put();let t=st("#card"),e=new Date(ot.v.won),n=on.find((s)=>s.id==="petlya"),i=on.find((s)=>s.id==="uzel");if(ot.v.gift){let s=on.find((r)=>r.id===ot.v.gift);if(et!==mr[s.s])gr(s)}else gr(n),Ye=mr[i.s]||=new Wi({species:i.s}),Ye.u.uSil.value=0,Ye.setMood("joy"),Wt.scene.add(Ye.g);if(mn("card"),st("#depth").classList.remove("boss"),_r(25),et.setMood("joy"),!Ye)et.spin();ce.win();for(let s=0;s<6;s++)setTimeout(()=>Gt==="card"&&qn(re*(0.15+0.14*s),$t*(0.15+0.1*(s%3)),26),s*300);if(t.hidden=!1,t.innerHTML=ot.v.gift?`<h2>Твой кит!</h2><p class="new">${V0[ot.v.gift][0].toUpperCase()+V0[ot.v.gift].slice(1)}</p><p>${As?"Короткий финал пройден.":"Все 75 звёзд! Ты говоришь по-китовому без акцента."} Покажи этот экран тому, кто дал тебе игру: настоящий вязаный кит у него.</p>${As?"":`<p class="code">${sr(ot.v)}</p>`}<p>${e.toLocaleDateString("ru-RU")} ${e.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})}</p>`:`<h2>${As?"Финал пройден!":"Все 75 звёзд!"}</h2><p>Кого возьмёшь с собой? Нажми на кита.</p>`,ot.v.gift)t.append(vn("Готово",Rs));else{let s=document.createElement("div");s.className="pick";let r=vn("Светлый",()=>Cd("petlya")),a=vn("Синий",()=>Cd("uzel"));r.classList.add("light"),a.classList.add("blue"),s.append(r,a),t.append(s)}}function Pb(t){let e=Math.tan(Wt.cam.fov*Math.PI/360)*Wt.D;for(let[n,i]of[[et,-1],[Ye,1]])if(Wt.place(n.g,{cy:1-(q.low?0.42:t?0.36:0.385),fit:t?0.34:0.78,maxH:q.low?0.36:t?0.42:0.21}),t)n.g.position.x+=e*Wt.cam.aspect*0.5*i;else n.g.position.y-=e*2*0.15*i;q.sx=0,Pc(),ii.forEach((n)=>n.g.visible=!1)}var W0=["Перевод: понятия не имею","Наука молчит, и я тоже","Звучит дружелюбно!","Он явно что-то имел в виду","Похоже на ответ. На какой вопрос?","Я бы на твоём месте кивнула"],Ib=0;async function Fc(){fi();let t=Re,e=()=>t===Re;mn("talk"),z.on=!1,et.setMood("calm"),Le=!0,st("#depth").classList.remove("boss"),ir("calm"),st("#depth b").textContent="Болтаем",st("#depth span").textContent="от трёх щелчков",Mg("talk","Стучи что хочешь!");while(e()){let n=fg(0,1.15,!0);if(Me)Me.m=null;let i=await n;if(!e())return;if(i.replay){await X0(gn.all);continue}if(i.n<3||i.n>10){et.setMood("curious"),ve(i.n<3?"Маловато. Кит ждёт ещё":"Ого, как длинно! Покороче"),Ai("shrug"),setTimeout(()=>t===Re&&et.mood==="curious"&&et.setMood("calm"),1200);continue}Le=!1;let s=Zm(i.iv,gn.types),r=s&&s.s>=58;if(r)Ai("yay"),ve(`Похоже на «${Kr[s.k]}»`,1),et.setMood("joy"),es("ok");else Ai("shrug"),ve("Такого слова кит не знает",1),et.setMood("curious");if(await cn(1.5),!e())return;et.setMood("calm"),await X0(r&&gn.replies[s.k]||gn.all)}}async function X0(t){let e=Re,n=Jm(t),i=$n(n,gn.types[n].i.length+1,1+Math.floor(Math.random()*99));if(Le=!1,ji(gn.types[n].i,!1,i),!await Ri(gn.types[n].i.map((s)=>s*1.15),{m:i}))return;if(ve(`Кит: «${Kr[n]}». ${W0[Ib++%W0.length]}`,1),Ai("shrug"),await cn(0.4),e===Re)Le=!0}function So(){let t=Gt==="home"?null:ha;fi(),ts(),Le=!1,or=0,z.on=!1,ve(""),Ti.length=ra.length=dr.length=sa.length=0,mn("map"),st("#depth").classList.remove("boss"),st("#depth u").style.background="",st("#depth b").textContent="Глубина",st("#depth span").textContent=Bd(),st("#depth u").style.width=Bn()/Ge.length*100+"%";let e=st("#map");e.innerHTML='<div class="in"><p class="tip">Выбери глубину, куда нырнуть. Пройденное можно повторять сколько хочешь.</p></div>';let n=st("#map .in"),i=Bn(),s=0;eo.forEach((l,c)=>{n.insertAdjacentHTML("beforeend",`<h3>${ni[c].n}</h3><small>${ni[c].sub}</small>`),l.forEach((p,_)=>{let v=s++,g=Nd(p),m=document.createElement("div"),S=document.createElement("button"),b=v<=i;m.className="lv"+(v===i?" at":b?"":" lk"),m.innerHTML=`<i>${xo(v)} м</i>`,S.className="node "+(v===i?"now":b?"ok":"lock"),S.style.translate=`${Math.sin((c*5+_)*0.9)*50+30}px 0`,S.innerHTML=wg(gn.types[p].i,v===i?"#0a2540":"#f2fdff",72,5)+`<em>${b&&v!==i?"★".repeat(g)+"<s>"+"★".repeat(3-g)+"</s>":""}</em>`,S.setAttribute("aria-label",`${xo(v)} метров, ${Kr[p]}`+(b?`, звёзд ${g}`:", закрыто")),S.disabled=!b,S.onclick=()=>{if(dn(),ce.pop(),v<i)Ei=v,Es(v);else Ei=null,ln?Mo():Es(v)},m.append(S),n.append(m)});let h=ot.v.zone>c,d=!h&&i>=(c+1)*5,u=document.createElement(h||d?"button":"div");if(u.className="fr"+(h?" on":d?" rage":""),u.textContent=h?`${Ec[c].n} больше не сердится`:d?`${Ec[c].n} сердится. Договориться`:"Тут кто-то сердится",h||d)u.onclick=()=>{dn(),ce.pop(),Ei=h?c*5+4:null,ln&&!h?Mo():To(c)};n.append(u)}),n.insertAdjacentHTML("beforeend",`<p class="src">Ритмы настоящие: медианы по ${gn.total} фразам кашалотов у острова Доминика. В «Болтать» кит отвечает так, как киты отвечали друг другу в записях (1513 пар). В уроках фразы замедлены, чтобы успеть пальцем. Данные: Dominica Sperm Whale Project и Project CETI, Sharma и соавторы, Nature Communications, 2024. Названия придуманы, щелчки синтезированы. Места настоящие: кашалоты бывают во всех пяти, животные вокруг местные. Косатки, нарвалы и другие киты так на самом деле не щёлкают, и сердиться на нас им незачем: это игра. Музыка написана для неё. Голос краба: ElevenLabs. Что эти фразы значат, пока не знает никто.</p>`);let r=document.createElement("button"),a=()=>{ot.v={st:{},zone:0,pos:0,hint:0,ver:2},ot.put(),Rd=new Set(["koda"]),gr(on[0]),sc(!1),ii.forEach((l)=>Wt.scene.remove(l.g)),ii=[],et.gT=0,Rs()};r.className="rs",r.textContent="Начать сначала",r.onclick=()=>{let l=document.createElement("div"),c=Ut(),h=(d,u,p)=>{let _=document.createElement("button");_.className=u,_.textContent=d,_.onclick=()=>Ut()-c>0.7&&p(),l.append(_)};l.className="sure",l.innerHTML="<p>Стереть звёзды и друзей? Вернуть их будет нельзя.</p>",h("Оставить всё","rs",()=>{ce.pop(),l.replaceWith(r)}),h("Стереть","rs wipe",()=>{ce.pop(),a()}),r.replaceWith(l),l.scrollIntoView({block:"nearest"})},n.insertBefore(Object.assign(document.createElement("button"),{className:"rs",textContent:"Перенести прогресс",onclick:()=>{ce.pop(),Vd()}}),n.querySelector(".src")),n.append(r),(t!==null&&n.querySelectorAll(".node")[t]||n.querySelector(".now"))?.scrollIntoView({block:"center"});let o=[...n.querySelectorAll(".lv")];Fn.y=e.scrollTop,Fn.at=9,e.onscroll=()=>{let l=e.scrollTop+e.clientHeight/2-60,c=0;while(c<24&&o[c+1].offsetTop<=l)c++;let h=Ie((l-o[c].offsetTop)/(c<24?o[c+1].offsetTop-o[c].offsetTop:200)),d=Math.min(24,c+h),u=Yi(Math.floor(d));if(Fn.u=(d-u*5)/5,u!==ca||Math.abs(Fn.u-Fn.at)>0.04)wo(u,Fn.at=Fn.u);st("#depth span").textContent=`${Math.round(40+40*(Math.abs(d-Math.round(d))<0.13?Math.round(d):d))} м, ★ ${vs(ot.v.st)}`},e.onscroll()}var Fn={y:0,v:0,u:0,at:9};function Lb(t){let e=st("#map").scrollTop,n=_g.matches;Fn.v+=(Ie((e-Fn.y)/Math.max(t,0.008)/$t*0.22,-0.7,0.7)-Fn.v)*Math.min(1,t*9),Fn.y=e,de.rush=n||Math.abs(Fn.v)<0.012?0:Fn.v,de.u.uShift.value+=((n?0:0.07*(Fn.u-0.5))-de.u.uShift.value)*Math.min(1,t*4)}var pi=(t)=>{let e=st("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(pi.t),pi.t=setTimeout(()=>e.classList.remove("on"),3200)},zd=()=>{let t=Bn();return t?`${t*40} м`:"самое начало"},Gd=()=>{for(let t=0;t<ot.v.zone;t++)$0(t);et.gT=Cc(),sc(En(ot.v,"basok"))};function Hd(t){let e=/[#&?]k=([^&#]+)/.exec(t),n=oc(e?e[1]:t);if(!n)return!1;let i=ot.merge(n);if(ot.put(),Gd(),Rs(),i)ce.win(),et.setMood("joy"),et.spin(),setTimeout(()=>Gt==="home"&&et.setMood("calm"),1800);return pi(i?`Прогресс перенесён: ${zd()}`:"Здесь уже есть всё это"),!0}function Vd(){fi(),ts(),Le=!1,z.on=!1,ve(""),mn("move"),st("#depth b").textContent="Прогресс",st("#depth span").textContent=zd();let t=st("#move"),e=ot.link(),n=F0(0,"M");n.addData(e),n.make();let i=n.getModuleCount(),s="";for(let o=0;o<i;o++)for(let l=0;l<i;l++)if(n.isDark(o,l))s+=`M${l} ${o}h1v1h-1z`;t.innerHTML=`<div class="in"><p>${ot.cloud?"В Telegram прогресс сохраняется сам: на телефоне и на компьютере он один. ":""}Чтобы продолжить на другом устройстве, наведи его камеру на квадрат или открой ссылку.</p><svg class="qr" viewBox="-3 -3 ${i+6} ${i+6}" role="img" aria-label="QR-код со ссылкой"><rect x="-3" y="-3" width="${i+6}" height="${i+6}" rx="3" fill="#fff"/><path d="${s}" fill="#0a2540"/></svg><b class="code">${sr(ot.v)}</b><div class="row"></div><label for="kin">Есть код с другого устройства?</label><form><input id="kin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXXX" maxlength="200"><button class="go s">Перенести</button></form><small>Звёзды складываются: на каждой фразе остаётся лучший результат. В коде только звёзды и друзья, без имени и почты.</small></div>`;let r=t.querySelector(".row"),a=async()=>{try{await navigator.clipboard.writeText(e)}catch(o){let l=document.createElement("textarea");l.value=e,document.body.append(l),l.select(),document.execCommand("copy"),l.remove()}pi("Ссылка скопирована")};if(xn?.openLink)r.append(vn("В браузере",()=>xn.openLink(e),1));if(r.append(vn("Копировать",a,1)),!xn&&navigator.share)r.append(vn("Поделиться",()=>navigator.share({url:e}).catch(()=>{}),1));t.querySelector("form").onsubmit=(o)=>{o.preventDefault();let l=t.querySelector("input");if(!Hd(l.value))pi("Код не подошёл, проверь буквы"),l.focus();else l.blur()}}var Rg=()=>{la("#music",cd()?"Музыка: вкл":"Музыка: выкл"),st("#music").classList.toggle("off",!cd())};function Rs(){if(fi(),ts(),vo=0,Ei=null,As)document.body.classList.add("test"),st("#tl").textContent="Короткий финал и выбор кита",setTimeout(()=>{st("#dive").textContent=ot.v.gift?"Мой кит":"Финал"});if(ot.v.gift&&ur===null&&et!==mr[je.s])gr(je);ir(Bn()>=10?"deep":"calm"),Le=!1,z.on=!1,ve(""),mn("home"),et.setMood("calm");let t=Bn(),e=t>=Ge.length&&!_o();if(wo(Yi(Math.min(24,t-(_o()?1:0))),t%5/6),st("#dive").textContent=e?"Болтать":_o()?"К боссу":t?"Дальше":"Нырять",st("#totalk").hidden=e,la("#tocrew",`Киты <s>★ ${vs(ot.v.st)}</s>`),Ac())st("#dive").textContent="Приз";if(ln)document.body.classList.add("test"),st("#dive").textContent=ye.over()?"Отзыв":ye.i?"Дальше":"Начать",st("#totalk").hidden=!1,la("#totalk","Оставить отзыв");Rg()}st("#dive").onclick=()=>{if(dn(),ce.pop(),As)return gg();if(ln)return Mo();Ac()?da():Bn()>=Ge.length&&!_o()?Fc():bo()};st("#tocrew").onclick=()=>{dn(),ce.pop(),pr()};st("#snail").onclick=()=>{if(bs=!bs,st("#snail").classList.toggle("on",bs),st("#drop").classList.toggle("slow",bs),la("#snail",bs?"Медленнее: вкл":"Медленнее"),ce.pop(bs?400:800),ve(bs?"Кит говорит медленнее":"Обычная скорость"),Gt==="play"&&Me&&!Me.taps.length)Me.end({replay:1})};st("#music").onclick=()=>{dn(),o0(),Rg()};var Cg=()=>{st("#vib").classList.toggle("off",ot.v.vib===0),la("#vib",ot.v.vib===0?"Вибрация: выкл":"Вибрация: вкл")};Cg();st("#vib").onclick=()=>{ot.v.vib=ot.v.vib===0?1:0,ot.put(),Cg(),Ze.win()};st("#tomap").onclick=()=>{dn(),ce.pop(),So()};st("#tomove").onclick=()=>{dn(),ce.pop(),Vd()};st("#totalk").onclick=()=>{dn(),ce.pop(),ln?Od():Fc()};st("#back").onclick=()=>{ce.pop(500),Rs()};var Pd=async()=>{if(Xn)Qr(),Re===Re&&Ri(Xn.iv,{m:Xn.m,show:!1,w:Xn.w,rate:Xn.rate});else if((Gt==="play"||Gt==="boss")&&Me&&!Me.taps.length)Ld(),Me.end({replay:1});else if(ne.wait&&!Wn)Ri(z.t.slice(1).map((t,e)=>t-z.t[e]),{m:z.m,w:ne.beats[0].foe?se.w:et,rate:ne.beats[0].foe?se.B.rate:je.rate})};st("#hint").onclick=()=>{dn(),ce.pop();let t=ni[ca].tw;delete ot.v["r"+(t?"u"+t:"ball3")],Es(ha)};var Pg=-9,Ig=()=>{if(["play","card"].includes(Gt)&&!Ye&&!As&&Ut()-Pg>0.7)dn(),ce.pop(),So()};st("#depth").onclick=Ig;st("#depth").addEventListener("pointerdown",(t)=>{if(Le&&["play","boss"].includes(Gt)&&(Gt==="boss"||Me?.taps.length||ne.beats&&!ne.wait||Ut()-Ic<1.2))Pg=Ut(),Dd(mg(t))});st("#depth").onkeydown=(t)=>{if(t.key==="Enter")Ig()};st("#ear").onclick=()=>{dn(),Pd()};var Lg=()=>{for(let t of["#mute","#drop"])st(t).classList.toggle("off",ao());la("#mute",ao()?"Звук: выкл":"Звук: вкл"),st("#mute").setAttribute("aria-label",ao()?"Включить звук":"Выключить звук")};st("#mute").onclick=()=>{dn(),i0(!ao()),Lg(),es("light")};Lg();var fo=new zl,Rc={},yc=0,po=[],q0=0,Dg=(t,e)=>{fo.setFromCamera(new ht(t/re*2-1,1-e/$t*2),Wt.cam);for(let i of ii){let s=fo.intersectObject(i.g,!0)[0];if(s&&!(fo.intersectObject(et.root,!0)[0]?.distance<s.distance))return{f:i,p:s.point}}if(se){let i=fo.intersectObject(se.w.root,!0).find((s)=>s.object.visible);if(i)return{part:i.object.name||"body",p:i.point,foe:1}}let n=fo.intersectObject(et.root,!0).find((i)=>i.object.visible);return n&&{part:n.object.name||"body",p:n.point}};function Db(t){if(t.foe&&se){se.w.pokeAt(t.p,0.28),se.w.blink(),ce.growl(se.B.rate*1.3),es("light"),de.bubbles(t.p,4,0.3),setTimeout(Pd,250);return}let e=t.part,n=Ut();if(po=po.filter((i)=>n-i<2.2),po.push(n),et.pokeAt(t.p,e==="body"||e==="jaw"?0.3:0.14),ce.boop(),es("light"),de.bubbles(t.p,4,0.3),po.length>=5){po=[],et.spin(),et.setMood("joy"),setTimeout(()=>et.mood==="joy"&&et.setMood("calm"),1500),de.bubbles(et.g.position,14,2.5);return}if(e==="eye")et.blink();if(e==="tail"||e==="fin")et.happy=Math.max(et.happy,0.9),de.bubbles(t.p,8,0.8);if(Gt==="home"){let i=Re;clearTimeout(q0),q0=setTimeout(()=>i===Re&&Gt==="home"&&(Qr(),Ri(gn.types["1+1+3"].i,{m:$n("1+1+3",5),show:!1})),260)}else if(Gt==="talk"&&Me&&!Me.taps.length)Me.end({replay:1});else setTimeout(Pd,200)}st("#gl").addEventListener("pointerdown",(t)=>{t.preventDefault(),dn();let{clientX:e,clientY:n}=t,i=mg(t);if(Kt){Kt.k=3.5;return}if(Ye&&Gt==="card"){if(n<$t*0.66&&n>70)Cd(q.wide?e<re/2?"petlya":"uzel":n<$t*0.385?"petlya":"uzel");return}if(Le&&(Gt!=="talk"||n>q.top))return Dd(i);let s=Dg(e,n);if(Rc[t.pointerId]={X:e,Y:n,h:s,t:Ut(),d:0},Ug(e,n),s?.f)s.f.j=1.4,pi(`${lc[s.f.i][0]}: ${lc[s.f.i][2].toLowerCase()}`),ce.pop(500+120*s.f.i),de.bubbles(s.p,6,0.4),es("light")});st("#gl").addEventListener("pointermove",(t)=>{let{clientX:e,clientY:n}=t;Ug(e,n);let i=Rc[t.pointerId];if(!i)return;let s=Math.hypot(e-i.X,n-i.Y);i.X=e,i.Y=n;let r=Dg(e,n);if(r?.part&&!r.foe){if(i.d+=s,i.d>70){if(Ut()>yc)ce.purr(),es("light"),qn(e,n,6,["#ff8fb0","#ffc1d4","#fff"]);yc=Math.max(yc,Ut()+0.9)}}});var Nb=(t)=>{dn();let e=Rc[t.pointerId];if(delete Rc[t.pointerId],t.type==="pointerup"&&e?.h?.part&&e.d<22&&Ut()-e.t<0.6)Db(e.h)};for(let t of["pointerup","pointercancel"])addEventListener(t,Nb);addEventListener("touchend",()=>dn(),{passive:!0});for(let[t,e]of[["pointerdown",!0],["pointermove"],["pointerup",!1],["pointercancel",!1]])addEventListener(t,(n)=>oa.touch(n.clientX,n.clientY,e),{capture:!0,passive:!0});var Ng=-9,Ug=(t,e)=>{aa.set(0.6,0,1).applyMatrix4(et.root.matrixWorld).project(Wt.cam);let n=(aa.x*0.5+0.5)*re,i=(-aa.y*0.5+0.5)*$t;et.lookTo.set(Ie((t-n)/170,-1,1),Ie((i-e)/170,-1,1)),Ng=Ut()};addEventListener("keydown",(t)=>{if(t.code==="Space"&&!t.repeat&&Le)t.preventDefault(),Dd(Ut())});addEventListener("contextmenu",(t)=>t.preventDefault());document.addEventListener("touchmove",(t)=>{if(!["map","move","crew"].includes(Gt))t.preventDefault()},{passive:!1});document.addEventListener("gesturestart",(t)=>t.preventDefault());addEventListener("resize",ua);xn?.onEvent("viewportChanged",ua);document.addEventListener("visibilitychange",()=>{if(document.hidden)Qr();else Fg()});var Fg=async()=>{if(await ot.pull()){if(Gd(),Gt==="home")Rs(),pi(`Прогресс из Telegram: ${zd()}`)}};if(/[?&]noglass\b/.test(location.search))oa.fail("asked");if(/[?&]fps\b/.test(location.search)){let t=Object.assign(document.createElement("div"),{id:"fps"});document.body.append(t);let e=0,n=0,i=Ut(),s=i,r=()=>{let a=Ut();if(e++,n=Math.max(n,a-s),s=a,a-i>=1)t.textContent=`${Math.round(e/(a-i))} к/с, худший ${Math.round(n*1000)} мс, стекло ${oa.on?"да":"нет"}, ×${Ln.toFixed(2)}, ${re}×${$t}`,e=n=0,i=a;requestAnimationFrame(r)};r()}var _c=Ut(),xc=0;function Og(){let t=Ut(),e=Math.min(0.05,t-_c),n=Math.min(0.15,t-_c);if(t-_c>0.034&&Ln>1.25){if(++xc>90)xc=0,Ln=1.25,Wt.r.setPixelRatio(Ln),Wt.r.setSize(re,$t,!1),oa.size(re,$t,Ln),hr.width=re*Ln,hr.height=$t*Ln}else xc=Math.max(0,xc-1);if(_c=t,ln)ye.tick(e,!document.hidden&&["play","boss","guess","card","dive"].includes(Gt));if(Kt)yg(n);if(cr.material.uniforms.uA.value+=((Gt==="map"?1:0)-cr.material.uniforms.uA.value)*Math.min(1,e*10),cr.visible=cr.material.uniforms.uA.value>0.01,Gt==="map")Lb(e);else if(!Kt)de.u.uShift.value*=Math.exp(-e*6);{if(vb(e),Kt)et.lookTo.set(0.5,Kt.u<0.8?-0.7*Kt.dir:0);else if(t-Ng>2.5)et.lookTo.set(0.45*Math.sin(t*0.5),0.25*Math.sin(t*0.37)-(Le?0.35:0));if(et.pet=t<yc,et.u.uGlow.value+=((et.gT||0)*(0.25+0.75*de.d)-et.u.uGlow.value)*Math.min(1,e*1.5),et.u.uCaus.value=Ie(1-de.d*1.5),Wt.light(de.d),de.update(t,e),et.update(t,e),Kt&&!Kt.calm){let s=et.root.rotation;s.order="ZYX",s.z-=Un.pose.pitch*Kt.dir,s.x+=Un.pose.roll}if(Ye)Ye.update(t+1.3,e);if(Cb(t,e),Qi.lit=Math.min(1.1,de.u.uExp.value**0.7),Qi.update(t,e,["home","play","card","boss","guess","talk","dive","map"].includes(Gt)&&!Ye,!q.wide),se){let s=se.w,r=Ie((t-se.t0)/1.5),a=1-(1-(1-r)**3);s.g.position.x=se.x+a*9,s.u.uGlow.value=0.25+0.5*de.d,s.u.uCaus.value=et.u.uCaus.value,s.lookTo.set(0.7,-0.35),s.update(t,e)}lr*=Math.exp(-e*5),Wt.cam.position.x=lr>0.01?0.16*lr*Math.sin(t*71):0;let i=lr>0.01?0.1*lr*Math.sin(t*57):0;Wt.cam.position.y+=i,l0(!!(Me||ne.beats||Wn||Xn));for(let s of ii){s.j=Math.max(0,s.j-e);let r=Ie((t-s.t0)/1.4),a=1-sb(r),o=Wt.cam.position.y-i,l=Wt.D-s.home.z,c=[s.home.x/l,(s.home.y-o)/l,s.sc/l,s.home.z];s.q=!s.q||!s.g.visible||s.qk!==Un.key?c:s.q.map((p,_)=>p+(c[_]-p)*(1-Math.exp(-e*6))),s.qk=Un.key;let h=Wt.D-s.q[3],d=Math.tan(Wt.cam.fov*Math.PI/360)*h,u=Kt&&!Kt.calm?S0[s.i](Kt.u,Kt.t/Kt.T):null;if(s.g.position.set(s.q[0]*h+a*6*Math.sign(s.home.x||1)+0.1*Math.sin(t*0.8+s.i*2)+(u?u.x*d:0),o+s.q[1]*h+0.1*Math.sin(t*1.1+s.i)+(u?u.y*d*Kt.dir:0),s.q[3]),s.g.scale.setScalar(s.q[2]*h),u){if(s.g.rotation.z=u.z*Kt.dir,s.g.rotation.y=u.spin||0,Kt.u>0.34&&Kt.spun!==1&&s.i===2)Kt.spun=1,s.g.userData.whale.spin()}s.g.userData.up(t,Math.min(1,s.j),e,u?Kt.v:0)}oa.frame(t,e),Wt.cam.position.y-=i,yb()}if(Md(t,e),Kt)T0(ut,re,$t,Kt.m,Math.max(70,Math.abs(Kt.m1-Kt.m0)*0.45),Kt.calm?0:Ie(Math.min((Kt.t-0.1)/0.35,(Kt.T-0.15-Kt.t)/0.4)));requestAnimationFrame(Og)}fetch("data/phrases.json").then((t)=>t.json()).then((t)=>{if(gn=t,Gd(),Rs(),de.set(de.to),Og(),/[#&?]k=/.test(location.hash)){let e=location.hash;if(history.replaceState(null,"",location.pathname+location.search),!Hd(e))pi("Ссылка с прогрессом не подошла")}else if(ot.old)pi("Звёзды теперь честные: по одной за пройденное, остальные можно заработать");Fg(),window.READY=1});addEventListener("hashchange",()=>{if(/#k=/.test(location.hash)){let t=location.hash;history.replaceState(null,"",location.pathname+location.search),Hd(t)}});window.T={T10:ye,dive:Ud,hold(t){if(Kt)Kt.k=0,Kt.t=t*Kt.T},run(){if(Kt)Kt.k=1},go(t){_r(t)},sink(t,e){wo(Yi(t),e)},finish(){let t=ha;fi(),Fd({k:"test",sec:1,fails:0,stars:2,pct:85}),Ag(t,2,85,{got:[1,1,0],G3:90,was:0,x0:fc(ot.v)})},get dv(){return Kt&&{u:Kt.u,m:Kt.m,v:Kt.v,T:Kt.T,t:Kt.t}},get atM(){return vo},kit:Mc,feedback:Od,encode:sr,decode:oc,move:Vd,boss:To,judge:_s,foe:()=>se,music:()=>c0(),crew:pr,prize:da,get whale(){return et},get hero(){return je.id},get s(){return{view:Gt,cur:ha,drumOn:Le,along:ne.beats?.map((t)=>[t.at,t.hit]),wait:!!ne.wait,talking:Wn,col:Me&&{n:Me.taps.length,want:Me.want,free:!!Me.free},lane:z.t,hid:z.hid,st:ot.v.st,zone:ot.v.zone,pos:ot.v.pos,guess:Xn?.k,cap:st("#cap").textContent,mood:et.mood,friends:ii.length}},save:ot,level:Es,talk:Fc,map:So,home:Rs,sea:de,PATH:Ge,now:Ut,L:()=>q,bench(t=60){let e=Wt.r.getContext(),n=new Uint8Array(4),i=performance.now();for(let s=0;s<t;s++)et.update(Ut(),0.016),Wt.draw();return e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,n),(performance.now()-i)/t}};
