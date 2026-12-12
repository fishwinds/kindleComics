import{U as Ht,c as as,N as Vt,S as hn,C as Ze,M as Yt,R as os,e as $e,w as Be,V as Et,l as Sr,F as er,W as br,a as zt,b as je,L as xn,H as an,D as Ut,B as Ct,d as Wn,f as Ae,p as ss,g as Xn,h as vi,i as Er,j as ls,k as ct,O as $a,m as Ke,E as cs,P as Bn,A as ds,n as Ai,o as st,q as Wt,r as Sn,s as Mn,t as qn,u as un,v as fs,x as us,y as Tn,z as wt,G as Wi,I as ps,J as vn,K as Mr,Q as hs,T as ms,X as yn,Y as gs,Z as _s,_ as vs,$ as xs,a0 as Ss,a1 as bs,a2 as Es,a3 as Ms,a4 as Ts,a5 as ws,a6 as As,a7 as Rs,a8 as Cs,a9 as Ps,aa as Ls,ab as ys,ac as Za,ad as Ri,ae as Jn,af as Us,ag as cn,ah as Ds,ai as Is,aj as tr,ak as Ns,al as nr,am as Fs,an as Os,ao as Bs,ap as Ie,aq as Gs,ar as ks,as as Hs,at as Kt,au as ii,av as Gn,aw as Vs,ax as qt,ay as Fn,az as Jt,aA as zs,aB as ja,aC as Qa,aD as Ja,aE as di,aF as eo,aG as to,aH as no,aI as It,aJ as Ws,aK as Xs,aL as qs,aM as Ys,aN as io,aO as Ks,aP as $s,aQ as Zs,aR as Ci,aS as Pi,aT as Li,aU as yi,aV as Tr,aW as wr,aX as Ar,aY as Rr,aZ as Cr,a_ as Pr,a$ as Lr,b0 as yr,b1 as Ur,b2 as Xi,b3 as Dr,b4 as Ir,b5 as Nr,b6 as Fr,b7 as Or,b8 as Br,b9 as Gr,ba as kr,bb as Hr,bc as Vr,bd as zr,be as Wr,bf as Xr,bg as qr,bh as Yr,bi as Kr,bj as $r,bk as Zr,bl as jr,bm as Qr,bn as qi,bo as Jr,bp as js,bq as Qs,br as Js,bs as el,bt as tl,bu as nl,bv as il,bw as rl,bx as ea,by as al,bz as ri,bA as ol,bB as ta,bC as na,bD as ia,bE as ro,bF as sl,bG as xi,bH as ra,bI as ll,bJ as ao,bK as rn,bL as Yi,bM as oo,bN as cl,bO as so,bP as lo,bQ as co,bR as fo,bS as uo,bT as po,bU as ho,bV as aa,bW as mo,bX as ai,bY as Ui,bZ as dl,b_ as fl,b$ as oa,c0 as St,c1 as ul,c2 as go,c3 as Yn,c4 as wn,c5 as Cn,c6 as pl,c7 as hl,c8 as ml,c9 as gl,ca as _l,cb as vl,cc as xl,cd as Sl,ce as bl,cf as El,cg as Ml,ch as vt,ci as Lt,cj as Pn,ck as Tl,cl as pn,cm as oi,cn as Xt,co as bn,cp as An,cq as _o,cr as vo,cs as xo,ct as wl,cu as So,cv as bo,cw as Eo,cx as Al,cy as Rl,cz as Cl,cA as kn}from"./three-core-Ccu537CW.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();const Pl=""+new URL("advanced-ThdX-yq9.webp",import.meta.url).href,Ll=""+new URL("preview-Ds0PSETz.webp",import.meta.url).href;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mo(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function yl(e){const n=new WeakMap;function t(c,u){const f=c.array,v=c.usage,g=f.byteLength,h=e.createBuffer();e.bindBuffer(u,h),e.bufferData(u,f,v),c.onUploadCallback();let _;if(f instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=e.HALF_FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=e.SHORT;else if(f instanceof Uint32Array)_=e.UNSIGNED_INT;else if(f instanceof Int32Array)_=e.INT;else if(f instanceof Int8Array)_=e.BYTE;else if(f instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:g}}function i(c,u,f){const v=u.array,g=u.updateRanges;if(e.bindBuffer(f,c),g.length===0)e.bufferSubData(f,0,v);else{g.sort((_,b)=>_.start-b.start);let h=0;for(let _=1;_<g.length;_++){const b=g[h],T=g[_];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++h,g[h]=T)}g.length=h+1;for(let _=0,b=g.length;_<b;_++){const T=g[_];e.bufferSubData(f,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(e.deleteBuffer(u.buffer),n.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const v=n.get(c);(!v||v.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const f=n.get(c);if(f===void 0)n.set(c,t(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,u),f.version=c.version}}return{get:a,remove:r,update:o}}var Ul=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dl=`#ifdef USE_ALPHAHASH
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
#endif`,Il=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ol=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bl=`#ifdef USE_AOMAP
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
#endif`,Gl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kl=`#ifdef USE_BATCHING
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
#endif`,Hl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xl=`#ifdef USE_IRIDESCENCE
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
#endif`,ql=`#ifdef USE_BUMPMAP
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
#endif`,Yl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$l=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ql=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ec=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tc=`#define PI 3.141592653589793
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
} // validated`,nc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ic=`vec3 transformedNormal = objectNormal;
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
#endif`,rc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ac=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lc="gl_FragColor = linearToOutputTexel( gl_FragColor );",cc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dc=`#ifdef USE_ENVMAP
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
#endif`,fc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,uc=`#ifdef USE_ENVMAP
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
#endif`,pc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hc=`#ifdef USE_ENVMAP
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
#endif`,mc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_c=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xc=`#ifdef USE_GRADIENTMAP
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
}`,Sc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ec=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,wc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ac=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Lc=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,yc=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Uc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Dc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ic=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Nc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vc=`#if defined( USE_POINTS_UV )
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
#endif`,zc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kc=`#ifdef USE_MORPHTARGETS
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
#endif`,$c=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ed=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,td=`#ifdef USE_NORMALMAP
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
#endif`,nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,id=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ld=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,_d=`float getShadowMask() {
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
}`,vd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xd=`#ifdef USE_SKINNING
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
#endif`,Sd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bd=`#ifdef USE_SKINNING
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
#endif`,Ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Md=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Td=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ad=`#ifdef USE_TRANSMISSION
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
#endif`,Rd=`#ifdef USE_TRANSMISSION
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dd=`uniform sampler2D t2D;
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
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`#include <common>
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
}`,Gd=`#if DEPTH_PACKING == 3200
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
}`,kd=`#define DISTANCE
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
}`,Hd=`#define DISTANCE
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`uniform float scale;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,qd=`#include <common>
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
}`,Yd=`uniform vec3 diffuse;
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
}`,Kd=`#define LAMBERT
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
}`,$d=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Zd=`#define MATCAP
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
}`,jd=`#define MATCAP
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
}`,Qd=`#define NORMAL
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
}`,Jd=`#define NORMAL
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
}`,ef=`#define PHONG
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
}`,tf=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,nf=`#define STANDARD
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
}`,rf=`#define STANDARD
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
}`,af=`#define TOON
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
}`,of=`#define TOON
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
}`,sf=`uniform float size;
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
}`,lf=`uniform vec3 diffuse;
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
}`,cf=`#include <common>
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
}`,df=`uniform vec3 color;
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
}`,ff=`uniform float rotation;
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
}`,uf=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Ul,alphahash_pars_fragment:Dl,alphamap_fragment:Il,alphamap_pars_fragment:Nl,alphatest_fragment:Fl,alphatest_pars_fragment:Ol,aomap_fragment:Bl,aomap_pars_fragment:Gl,batching_pars_vertex:kl,batching_vertex:Hl,begin_vertex:Vl,beginnormal_vertex:zl,bsdfs:Wl,iridescence_fragment:Xl,bumpmap_pars_fragment:ql,clipping_planes_fragment:Yl,clipping_planes_pars_fragment:Kl,clipping_planes_pars_vertex:$l,clipping_planes_vertex:Zl,color_fragment:jl,color_pars_fragment:Ql,color_pars_vertex:Jl,color_vertex:ec,common:tc,cube_uv_reflection_fragment:nc,defaultnormal_vertex:ic,displacementmap_pars_vertex:rc,displacementmap_vertex:ac,emissivemap_fragment:oc,emissivemap_pars_fragment:sc,colorspace_fragment:lc,colorspace_pars_fragment:cc,envmap_fragment:dc,envmap_common_pars_fragment:fc,envmap_pars_fragment:uc,envmap_pars_vertex:pc,envmap_physical_pars_fragment:Tc,envmap_vertex:hc,fog_vertex:mc,fog_pars_vertex:gc,fog_fragment:_c,fog_pars_fragment:vc,gradientmap_pars_fragment:xc,lightmap_pars_fragment:Sc,lights_lambert_fragment:bc,lights_lambert_pars_fragment:Ec,lights_pars_begin:Mc,lights_toon_fragment:wc,lights_toon_pars_fragment:Ac,lights_phong_fragment:Rc,lights_phong_pars_fragment:Cc,lights_physical_fragment:Pc,lights_physical_pars_fragment:Lc,lights_fragment_begin:yc,lights_fragment_maps:Uc,lights_fragment_end:Dc,lightprobes_pars_fragment:Ic,logdepthbuf_fragment:Nc,logdepthbuf_pars_fragment:Fc,logdepthbuf_pars_vertex:Oc,logdepthbuf_vertex:Bc,map_fragment:Gc,map_pars_fragment:kc,map_particle_fragment:Hc,map_particle_pars_fragment:Vc,metalnessmap_fragment:zc,metalnessmap_pars_fragment:Wc,morphinstance_vertex:Xc,morphcolor_vertex:qc,morphnormal_vertex:Yc,morphtarget_pars_vertex:Kc,morphtarget_vertex:$c,normal_fragment_begin:Zc,normal_fragment_maps:jc,normal_pars_fragment:Qc,normal_pars_vertex:Jc,normal_vertex:ed,normalmap_pars_fragment:td,clearcoat_normal_fragment_begin:nd,clearcoat_normal_fragment_maps:id,clearcoat_pars_fragment:rd,iridescence_pars_fragment:ad,opaque_fragment:od,packing:sd,premultiplied_alpha_fragment:ld,project_vertex:cd,dithering_fragment:dd,dithering_pars_fragment:fd,roughnessmap_fragment:ud,roughnessmap_pars_fragment:pd,shadowmap_pars_fragment:hd,shadowmap_pars_vertex:md,shadowmap_vertex:gd,shadowmask_pars_fragment:_d,skinbase_vertex:vd,skinning_pars_vertex:xd,skinning_vertex:Sd,skinnormal_vertex:bd,specularmap_fragment:Ed,specularmap_pars_fragment:Md,tonemapping_fragment:Td,tonemapping_pars_fragment:wd,transmission_fragment:Ad,transmission_pars_fragment:Rd,uv_pars_fragment:Cd,uv_pars_vertex:Pd,uv_vertex:Ld,worldpos_vertex:yd,background_vert:Ud,background_frag:Dd,backgroundCube_vert:Id,backgroundCube_frag:Nd,cube_vert:Fd,cube_frag:Od,depth_vert:Bd,depth_frag:Gd,distance_vert:kd,distance_frag:Hd,equirect_vert:Vd,equirect_frag:zd,linedashed_vert:Wd,linedashed_frag:Xd,meshbasic_vert:qd,meshbasic_frag:Yd,meshlambert_vert:Kd,meshlambert_frag:$d,meshmatcap_vert:Zd,meshmatcap_frag:jd,meshnormal_vert:Qd,meshnormal_frag:Jd,meshphong_vert:ef,meshphong_frag:tf,meshphysical_vert:nf,meshphysical_frag:rf,meshtoon_vert:af,meshtoon_frag:of,points_vert:sf,points_frag:lf,shadow_vert:cf,shadow_frag:df,sprite_vert:ff,sprite_frag:uf},le={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Ae},probesMax:{value:new Ae},probesResolution:{value:new Ae}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},kt={basic:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:St([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:St([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:St([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:St([le.points,le.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:St([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:St([le.common,le.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:St([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:St([le.sprite,le.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:St([le.common,le.displacementmap,{referencePosition:{value:new Ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:St([le.lights,le.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};kt.physical={uniforms:St([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const ei={r:0,b:0,g:0},pf=new Yt,To=new Ie;To.set(-1,0,0,0,1,0,0,0,1);function hf(e,n,t,i,a,r){const o=new Ze(0);let c=a===!0?0:1,u,f,v=null,g=0,h=null;function _(R){let U=R.isScene===!0?R.background:null;if(U&&U.isTexture){const S=R.backgroundBlurriness>0;U=n.get(U,S)}return U}function b(R){let U=!1;const S=_(R);S===null?d(o,c):S&&S.isColor&&(d(S,1),U=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||U)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(R,U){const S=_(U);S&&(S.isCubeTexture||S.mapping===xi)?(f===void 0&&(f=new ct(new rn(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Yi(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(pf.makeRotationFromEuler(U.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(To),f.material.toneMapped=je.getTransfer(S.colorSpace)!==Ke,(v!==S||g!==S.version||h!==e.toneMapping)&&(f.material.needsUpdate=!0,v=S,g=S.version,h=e.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new ct(new It(2,2),new Kt({name:"BackgroundMaterial",uniforms:Yi(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,u.material.toneMapped=je.getTransfer(S.colorSpace)!==Ke,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(v!==S||g!==S.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,v=S,g=S.version,h=e.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null))}function d(R,U){R.getRGB(ei,ao(e)),t.buffers.color.setClear(ei.r,ei.g,ei.b,U,r)}function s(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(R,U=1){o.set(R),c=U,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,d(o,c)},render:b,addToRenderList:T,dispose:s}}function mf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=h(null);let r=a,o=!1;function c(P,N,q,V,k){let W=!1;const H=g(P,V,q,N);r!==H&&(r=H,f(r.object)),W=_(P,V,q,k),W&&b(P,V,q,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(P,N,q,V),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function u(){return e.createVertexArray()}function f(P){return e.bindVertexArray(P)}function v(P){return e.deleteVertexArray(P)}function g(P,N,q,V){const k=V.wireframe===!0;let W=i[N.id];W===void 0&&(W={},i[N.id]=W);const H=P.isInstancedMesh===!0?P.id:0;let Z=W[H];Z===void 0&&(Z={},W[H]=Z);let Q=Z[q.id];Q===void 0&&(Q={},Z[q.id]=Q);let de=Q[k];return de===void 0&&(de=h(u()),Q[k]=de),de}function h(P){const N=[],q=[],V=[];for(let k=0;k<t;k++)N[k]=0,q[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:V,object:P,attributes:{},index:null}}function _(P,N,q,V){const k=r.attributes,W=N.attributes;let H=0;const Z=q.getAttributes();for(const Q in Z)if(Z[Q].location>=0){const ve=k[Q];let be=W[Q];if(be===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),ve===void 0||ve.attribute!==be||be&&ve.data!==be.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function b(P,N,q,V){const k={},W=N.attributes;let H=0;const Z=q.getAttributes();for(const Q in Z)if(Z[Q].location>=0){let ve=W[Q];ve===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor));const be={};be.attribute=ve,ve&&ve.data&&(be.data=ve.data),k[Q]=be,H++}r.attributes=k,r.attributesNum=H,r.index=V}function T(){const P=r.newAttributes;for(let N=0,q=P.length;N<q;N++)P[N]=0}function d(P){s(P,0)}function s(P,N){const q=r.newAttributes,V=r.enabledAttributes,k=r.attributeDivisors;q[P]=1,V[P]===0&&(e.enableVertexAttribArray(P),V[P]=1),k[P]!==N&&(e.vertexAttribDivisor(P,N),k[P]=N)}function R(){const P=r.newAttributes,N=r.enabledAttributes;for(let q=0,V=N.length;q<V;q++)N[q]!==P[q]&&(e.disableVertexAttribArray(q),N[q]=0)}function U(P,N,q,V,k,W,H){H===!0?e.vertexAttribIPointer(P,N,q,k,W):e.vertexAttribPointer(P,N,q,V,k,W)}function S(P,N,q,V){T();const k=V.attributes,W=q.getAttributes(),H=N.defaultAttributeValues;for(const Z in W){const Q=W[Z];if(Q.location>=0){let de=k[Z];if(de===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),de!==void 0){const ve=de.normalized,be=de.itemSize,Xe=n.get(de);if(Xe===void 0)continue;const rt=Xe.buffer,ke=Xe.type,$=Xe.bytesPerElement,ne=ke===e.INT||ke===e.UNSIGNED_INT||de.gpuType===io;if(de.isInterleavedBufferAttribute){const J=de.data,Re=J.stride,Ce=de.offset;if(J.isInstancedInterleavedBuffer){for(let Te=0;Te<Q.locationSize;Te++)s(Q.location+Te,J.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Te=0;Te<Q.locationSize;Te++)d(Q.location+Te);e.bindBuffer(e.ARRAY_BUFFER,rt);for(let Te=0;Te<Q.locationSize;Te++)U(Q.location+Te,be/Q.locationSize,ke,ve,Re*$,(Ce+be/Q.locationSize*Te)*$,ne)}else{if(de.isInstancedBufferAttribute){for(let J=0;J<Q.locationSize;J++)s(Q.location+J,de.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let J=0;J<Q.locationSize;J++)d(Q.location+J);e.bindBuffer(e.ARRAY_BUFFER,rt);for(let J=0;J<Q.locationSize;J++)U(Q.location+J,be/Q.locationSize,ke,ve,be*$,be/Q.locationSize*J*$,ne)}}else if(H!==void 0){const ve=H[Z];if(ve!==void 0)switch(ve.length){case 2:e.vertexAttrib2fv(Q.location,ve);break;case 3:e.vertexAttrib3fv(Q.location,ve);break;case 4:e.vertexAttrib4fv(Q.location,ve);break;default:e.vertexAttrib1fv(Q.location,ve)}}}}R()}function w(){M();for(const P in i){const N=i[P];for(const q in N){const V=N[q];for(const k in V){const W=V[k];for(const H in W)v(W[H].object),delete W[H];delete V[k]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;const N=i[P.id];for(const q in N){const V=N[q];for(const k in V){const W=V[k];for(const H in W)v(W[H].object),delete W[H];delete V[k]}}delete i[P.id]}function D(P){for(const N in i){const q=i[N];for(const V in q){const k=q[V];if(k[P.id]===void 0)continue;const W=k[P.id];for(const H in W)v(W[H].object),delete W[H];delete k[P.id]}}}function m(P){for(const N in i){const q=i[N],V=P.isInstancedMesh===!0?P.id:0,k=q[V];if(k!==void 0){for(const W in k){const H=k[W];for(const Z in H)v(H[Z].object),delete H[Z];delete k[W]}delete q[V],Object.keys(q).length===0&&delete i[N]}}}function M(){y(),o=!0,r!==a&&(r=a,f(r.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:M,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:m,releaseStatesOfProgram:D,initAttributes:T,enableAttribute:d,disableUnusedAttributes:R}}function gf(e,n,t){let i;function a(u){i=u}function r(u,f){e.drawArrays(i,u,f),t.update(f,i,1)}function o(u,f,v){v!==0&&(e.drawArraysInstanced(i,u,f,v),t.update(f,i,v))}function c(u,f,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,v);let h=0;for(let _=0;_<v;_++)h+=f[_];t.update(h,i,1)}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function _f(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const D=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(D){return!(D!==Wt&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(D){const m=D===an&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(D!==Ht&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Jt&&!m)}function u(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const v=u(f);v!==f&&(Be("WebGLRenderer:",f,"not supported, using",v,"instead."),f=v);const g=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),s=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),U=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:h,maxTextures:_,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:d,maxAttributes:s,maxVertexUniforms:R,maxVaryings:U,maxFragmentUniforms:S,maxSamples:w,samples:E}}function vf(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new Gs,c=new Ie,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){const _=g.length!==0||h||i!==0||a;return a=h,i=g.length,_},this.beginShadows=function(){r=!0,v(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){t=v(g,h,0)},this.setState=function(g,h,_){const b=g.clippingPlanes,T=g.clipIntersection,d=g.clipShadows,s=e.get(g);if(!a||b===null||b.length===0||r&&!d)r?v(null):f();else{const R=r?0:i,U=R*4;let S=s.clippingState||null;u.value=S,S=v(b,h,U,_);for(let w=0;w!==U;++w)S[w]=t[w];s.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function f(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(g,h,_,b){const T=g!==null?g.length:0;let d=null;if(T!==0){if(d=u.value,b!==!0||d===null){const s=_+T*4,R=h.matrixWorldInverse;c.getNormalMatrix(R),(d===null||d.length<s)&&(d=new Float32Array(s));for(let U=0,S=_;U!==T;++U,S+=4)o.copy(g[U]).applyMatrix4(R,c),o.normal.toArray(d,S),d[S+3]=o.constant}u.value=d,u.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,d}}const en=4,sa=[.125,.215,.35,.446,.526,.582],ln=20,xf=256,Un=new $a,la=new Ze;let Di=null,Ii=0,Ni=0,Fi=!1;const Sf=new Ae;class ca{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:c=Sf}=r;Di=this._renderer.getRenderTarget(),Ii=this._renderer.getActiveCubeFace(),Ni=this._renderer.getActiveMipmapLevel(),Fi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(n,i,a,u,c),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ua(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Di,Ii,Ni),this._renderer.xr.enabled=Fi,n.scissorTest=!1,_n(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Yn||n.mapping===wn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Di=this._renderer.getRenderTarget(),Ii=this._renderer.getActiveCubeFace(),Ni=this._renderer.getActiveMipmapLevel(),Fi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:an,format:Wt,colorSpace:go,depthBuffer:!1},a=da(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=da(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=bf(r)),this._blurMaterial=Mf(r,n,t),this._ggxMaterial=Ef(r,n,t)}return a}_compileMaterial(n){const t=new ct(new vi,n);this._renderer.compile(t,Un)}_sceneToCubeUV(n,t,i,a,r){const u=new Bn(90,1,t,i),f=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,h=g.autoClear,_=g.toneMapping;g.getClearColor(la),g.toneMapping=Vt,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(a),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ct(new rn,new Cn({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,d=T.material;let s=!1;const R=n.background;R?R.isColor&&(d.color.copy(R),n.background=null,s=!0):(d.color.copy(la),s=!0);for(let U=0;U<6;U++){const S=U%3;S===0?(u.up.set(0,f[U],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+v[U],r.y,r.z)):S===1?(u.up.set(0,0,f[U]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+v[U],r.z)):(u.up.set(0,f[U],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+v[U]));const w=this._cubeSize;_n(a,S*w,U>2?w:0,w,w),g.setRenderTarget(a),s&&g.render(T,u),g.render(n,u)}g.toneMapping=_,g.autoClear=h,n.background=R}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===Yn||n.mapping===wn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=ua()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fa());const r=a?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const c=r.uniforms;c.envMap.value=n;const u=this._cubeSize;_n(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(o,Un)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const a=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,c=this._lodMeshes[i];c.material=o;const u=o.uniforms,f=i/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),g=Math.sqrt(f*f-v*v),h=0+f*1.25,_=g*h,{_lodMax:b}=this,T=this._sizeLods[i],d=3*T*(i>b-en?i-b+en:0),s=4*(this._cubeSize-T);u.envMap.value=n.texture,u.roughness.value=_,u.mipInt.value=b-t,_n(r,d,s,3*T,2*T),a.setRenderTarget(r),a.render(c,Un),u.envMap.value=r.texture,u.roughness.value=0,u.mipInt.value=b-i,_n(n,d,s,3*T,2*T),a.setRenderTarget(n),a.render(c,Un)}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,c){const u=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");const v=3,g=this._lodMeshes[a];g.material=f;const h=f.uniforms,_=this._sizeLods[i]-1,b=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*ln-1),T=r/b,d=isFinite(r)?1+Math.floor(v*T):ln;d>ln&&Be(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ln}`);const s=[];let R=0;for(let D=0;D<ln;++D){const m=D/T,M=Math.exp(-m*m/2);s.push(M),D===0?R+=M:D<d&&(R+=2*M)}for(let D=0;D<s.length;D++)s[D]=s[D]/R;h.envMap.value=n.texture,h.samples.value=d,h.weights.value=s,h.latitudinal.value=o==="latitudinal",c&&(h.poleAxis.value=c);const{_lodMax:U}=this;h.dTheta.value=b,h.mipInt.value=U-i;const S=this._sizeLods[a],w=3*S*(a>U-en?a-U+en:0),E=4*(this._cubeSize-S);_n(t,w,E,3*S,2*S),u.setRenderTarget(t),u.render(g,Un)}}function bf(e){const n=[],t=[],i=[];let a=e;const r=e-en+1+sa.length;for(let o=0;o<r;o++){const c=Math.pow(2,a);n.push(c);let u=1/c;o>e-en?u=sa[o-e+en-1]:o===0&&(u=0),t.push(u);const f=1/(c-2),v=-f,g=1+f,h=[v,v,g,v,g,g,v,v,g,g,v,g],_=6,b=6,T=3,d=2,s=1,R=new Float32Array(T*b*_),U=new Float32Array(d*b*_),S=new Float32Array(s*b*_);for(let E=0;E<_;E++){const D=E%3*2/3-1,m=E>2?0:-1,M=[D,m,0,D+2/3,m,0,D+2/3,m+1,0,D,m,0,D+2/3,m+1,0,D,m+1,0];R.set(M,T*b*E),U.set(h,d*b*E);const y=[E,E,E,E,E,E];S.set(y,s*b*E)}const w=new vi;w.setAttribute("position",new ii(R,T)),w.setAttribute("uv",new ii(U,d)),w.setAttribute("faceIndex",new ii(S,s)),i.push(new ct(w,null)),a>en&&a--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function da(e,n,t){const i=new zt(e,n,t);return i.texture.mapping=xi,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _n(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function Ef(e,n,t){return new Kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xf,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Si(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:qt,depthTest:!1,depthWrite:!1})}function Mf(e,n,t){const i=new Float32Array(ln),a=new Ae(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:ln,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Si(),fragmentShader:`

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
		`,blending:qt,depthTest:!1,depthWrite:!1})}function fa(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Si(),fragmentShader:`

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
		`,blending:qt,depthTest:!1,depthWrite:!1})}function ua(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Si(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qt,depthTest:!1,depthWrite:!1})}function Si(){return`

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
	`}class wo extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new oo(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new rn(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ct,blending:qt});r.uniforms.tEquirect.value=t;const o=new ct(a,r),c=t.minFilter;return t.minFilter===xn&&(t.minFilter=wt),new cl(1,10,this).update(n,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,a);n.setRenderTarget(r)}}function Tf(e){let n=new WeakMap,t=new WeakMap,i=null;function a(h,_=!1){return h==null?null:_?o(h):r(h)}function r(h){if(h&&h.isTexture){const _=h.mapping;if(_===ai||_===Ui)if(n.has(h)){const b=n.get(h).texture;return c(b,h.mapping)}else{const b=h.image;if(b&&b.height>0){const T=new wo(b.height);return T.fromEquirectangularTexture(e,h),n.set(h,T),h.addEventListener("dispose",f),c(T.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){const _=h.mapping,b=_===ai||_===Ui,T=_===Yn||_===wn;if(b||T){let d=t.get(h);const s=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==s)return i===null&&(i=new ca(e)),d=b?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{const R=h.image;return b&&R&&R.height>0||T&&R&&u(R)?(i===null&&(i=new ca(e)),d=b?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",v),d.texture):null}}}return h}function c(h,_){return _===ai?h.mapping=Yn:_===Ui&&(h.mapping=wn),h}function u(h){let _=0;const b=6;for(let T=0;T<b;T++)h[T]!==void 0&&_++;return _===b}function f(h){const _=h.target;_.removeEventListener("dispose",f);const b=n.get(_);b!==void 0&&(n.delete(_),b.dispose())}function v(h){const _=h.target;_.removeEventListener("dispose",v);const b=t.get(_);b!==void 0&&(t.delete(_),b.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:g}}function wf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&ps("WebGLRenderer: "+i+" extension not supported."),a}}}function Af(e,n,t,i){const a={},r=new WeakMap;function o(g){const h=g.target;h.index!==null&&n.remove(h.index);for(const b in h.attributes)n.remove(h.attributes[b]);h.removeEventListener("dispose",o),delete a[h.id];const _=r.get(h);_&&(n.remove(_),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(g,h){return a[h.id]===!0||(h.addEventListener("dispose",o),a[h.id]=!0,t.memory.geometries++),h}function u(g){const h=g.attributes;for(const _ in h)n.update(h[_],e.ARRAY_BUFFER)}function f(g){const h=[],_=g.index,b=g.attributes.position;let T=0;if(b===void 0)return;if(_!==null){const R=_.array;T=_.version;for(let U=0,S=R.length;U<S;U+=3){const w=R[U+0],E=R[U+1],D=R[U+2];h.push(w,E,E,D,D,w)}}else{const R=b.array;T=b.version;for(let U=0,S=R.length/3-1;U<S;U+=3){const w=U+0,E=U+1,D=U+2;h.push(w,E,E,D,D,w)}}const d=new(b.count>=65535?dl:fl)(h,1);d.version=T;const s=r.get(g);s&&n.remove(s),r.set(g,d)}function v(g){const h=r.get(g);if(h){const _=g.index;_!==null&&h.version<_.version&&f(g)}else f(g);return r.get(g)}return{get:c,update:u,getWireframeAttribute:v}}function Rf(e,n,t){let i;function a(g){i=g}let r,o;function c(g){r=g.type,o=g.bytesPerElement}function u(g,h){e.drawElements(i,h,r,g*o),t.update(h,i,1)}function f(g,h,_){_!==0&&(e.drawElementsInstanced(i,h,r,g*o,_),t.update(h,i,_))}function v(g,h,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,g,0,_);let T=0;for(let d=0;d<_;d++)T+=h[d];t.update(T,i,1)}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=v}function Cf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Pf(e,n,t){const i=new WeakMap,a=new Et;function r(o,c,u){const f=o.morphTargetInfluences,v=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=v!==void 0?v.length:0;let h=i.get(c);if(h===void 0||h.count!==g){let M=function(){D.dispose(),i.delete(c),c.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const _=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,d=c.morphAttributes.position||[],s=c.morphAttributes.normal||[],R=c.morphAttributes.color||[];let U=0;_===!0&&(U=1),b===!0&&(U=2),T===!0&&(U=3);let S=c.attributes.position.count*U,w=1;S>n.maxTextureSize&&(w=Math.ceil(S/n.maxTextureSize),S=n.maxTextureSize);const E=new Float32Array(S*w*4*g),D=new ro(E,S,w,g);D.type=Jt,D.needsUpdate=!0;const m=U*4;for(let y=0;y<g;y++){const P=d[y],N=s[y],q=R[y],V=S*w*4*y;for(let k=0;k<P.count;k++){const W=k*m;_===!0&&(a.fromBufferAttribute(P,k),E[V+W+0]=a.x,E[V+W+1]=a.y,E[V+W+2]=a.z,E[V+W+3]=0),b===!0&&(a.fromBufferAttribute(N,k),E[V+W+4]=a.x,E[V+W+5]=a.y,E[V+W+6]=a.z,E[V+W+7]=0),T===!0&&(a.fromBufferAttribute(q,k),E[V+W+8]=a.x,E[V+W+9]=a.y,E[V+W+10]=a.z,E[V+W+11]=q.itemSize===4?a.w:1)}}h={count:g,texture:D,size:new st(S,w)},i.set(c,h),c.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let _=0;for(let T=0;T<f.length;T++)_+=f[T];const b=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(e,"morphTargetBaseInfluence",b),u.getUniforms().setValue(e,"morphTargetInfluences",f)}u.getUniforms().setValue(e,"morphTargetsTexture",h.texture,t),u.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function Lf(e,n,t,i,a){let r=new WeakMap;function o(f){const v=a.render.frame,g=f.geometry,h=n.get(f,g);if(r.get(h)!==v&&(n.update(h),r.set(h,v)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),r.get(f)!==v&&(t.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,e.ARRAY_BUFFER),r.set(f,v))),f.isSkinnedMesh){const _=f.skeleton;r.get(_)!==v&&(_.update(),r.set(_,v))}return h}function c(){r=new WeakMap}function u(f){const v=f.target;v.removeEventListener("dispose",u),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:o,dispose:c}}const yf={[ho]:"LINEAR_TONE_MAPPING",[po]:"REINHARD_TONE_MAPPING",[uo]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[co]:"AGX_TONE_MAPPING",[lo]:"NEUTRAL_TONE_MAPPING",[so]:"CUSTOM_TONE_MAPPING"};function Uf(e,n,t,i,a,r){const o=new zt(n,t,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,depthTexture:a?new Xn(n,t):void 0}),c=new zt(n,t,{type:an,depthBuffer:!1,stencilBuffer:!1}),u=new vi;u.setAttribute("position",new Er([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Er([0,2,0,0,2,0],2));const f=new ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new ct(u,f),g=new $a(-1,1,1,-1,0,1);let h=null,_=null,b=!1,T,d=null,s=[],R=!1;this.setSize=function(U,S){o.setSize(U,S),c.setSize(U,S);for(let w=0;w<s.length;w++){const E=s[w];E.setSize&&E.setSize(U,S)}},this.setEffects=function(U){s=U,R=s.length>0&&s[0].isRenderPass===!0;const S=o.width,w=o.height;for(let E=0;E<s.length;E++){const D=s[E];D.setSize&&D.setSize(S,w)}},this.begin=function(U,S){if(b||U.toneMapping===Vt&&s.length===0)return!1;if(d=S,S!==null){const w=S.width,E=S.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return R===!1&&U.setRenderTarget(o),T=U.toneMapping,U.toneMapping=Vt,!0},this.hasRenderPass=function(){return R},this.end=function(U,S){U.toneMapping=T,b=!0;let w=o,E=c;for(let D=0;D<s.length;D++){const m=s[D];if(m.enabled!==!1&&(m.render(U,E,w,S),m.needsSwap!==!1)){const M=w;w=E,E=M}}if(h!==U.outputColorSpace||_!==U.toneMapping){h=U.outputColorSpace,_=U.toneMapping,f.defines={},je.getTransfer(h)===Ke&&(f.defines.SRGB_TRANSFER="");const D=yf[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,U.setRenderTarget(d),U.render(v,g),d=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),c.dispose(),u.dispose(),f.dispose()}}const Ao=new vl,Ki=new Xn(1,1),Ro=new ro,Co=new pl,Po=new oo,pa=[],ha=[],ma=new Float32Array(16),ga=new Float32Array(9),_a=new Float32Array(4);function Ln(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=pa[a];if(r===void 0&&(r=new Float32Array(a),pa[a]=r),n!==0){i.toArray(r,0);for(let o=1,c=0;o!==n;++o)c+=t,e[o].toArray(r,c)}return r}function dt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ft(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function bi(e,n){let t=ha[n];t===void 0&&(t=new Int32Array(n),ha[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Df(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function If(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(dt(t,n))return;e.uniform2fv(this.addr,n),ft(t,n)}}function Nf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(dt(t,n))return;e.uniform3fv(this.addr,n),ft(t,n)}}function Ff(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(dt(t,n))return;e.uniform4fv(this.addr,n),ft(t,n)}}function Of(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(dt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ft(t,n)}else{if(dt(t,i))return;_a.set(i),e.uniformMatrix2fv(this.addr,!1,_a),ft(t,i)}}function Bf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(dt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ft(t,n)}else{if(dt(t,i))return;ga.set(i),e.uniformMatrix3fv(this.addr,!1,ga),ft(t,i)}}function Gf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(dt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ft(t,n)}else{if(dt(t,i))return;ma.set(i),e.uniformMatrix4fv(this.addr,!1,ma),ft(t,i)}}function kf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Hf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(dt(t,n))return;e.uniform2iv(this.addr,n),ft(t,n)}}function Vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(dt(t,n))return;e.uniform3iv(this.addr,n),ft(t,n)}}function zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(dt(t,n))return;e.uniform4iv(this.addr,n),ft(t,n)}}function Wf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Xf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(dt(t,n))return;e.uniform2uiv(this.addr,n),ft(t,n)}}function qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(dt(t,n))return;e.uniform3uiv(this.addr,n),ft(t,n)}}function Yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(dt(t,n))return;e.uniform4uiv(this.addr,n),ft(t,n)}}function Kf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(Ki.compareFunction=t.isReversedDepthBuffer()?tr:nr,r=Ki):r=Ao,t.setTexture2D(n||r,a)}function $f(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Co,a)}function Zf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||Po,a)}function jf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Ro,a)}function Qf(e){switch(e){case 5126:return Df;case 35664:return If;case 35665:return Nf;case 35666:return Ff;case 35674:return Of;case 35675:return Bf;case 35676:return Gf;case 5124:case 35670:return kf;case 35667:case 35671:return Hf;case 35668:case 35672:return Vf;case 35669:case 35673:return zf;case 5125:return Wf;case 36294:return Xf;case 36295:return qf;case 36296:return Yf;case 35678:case 36198:case 36298:case 36306:case 35682:return Kf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Zf;case 36289:case 36303:case 36311:case 36292:return jf}}function Jf(e,n){e.uniform1fv(this.addr,n)}function eu(e,n){const t=Ln(n,this.size,2);e.uniform2fv(this.addr,t)}function tu(e,n){const t=Ln(n,this.size,3);e.uniform3fv(this.addr,t)}function nu(e,n){const t=Ln(n,this.size,4);e.uniform4fv(this.addr,t)}function iu(e,n){const t=Ln(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function ru(e,n){const t=Ln(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function au(e,n){const t=Ln(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function ou(e,n){e.uniform1iv(this.addr,n)}function su(e,n){e.uniform2iv(this.addr,n)}function lu(e,n){e.uniform3iv(this.addr,n)}function cu(e,n){e.uniform4iv(this.addr,n)}function du(e,n){e.uniform1uiv(this.addr,n)}function fu(e,n){e.uniform2uiv(this.addr,n)}function uu(e,n){e.uniform3uiv(this.addr,n)}function pu(e,n){e.uniform4uiv(this.addr,n)}function hu(e,n,t){const i=this.cache,a=n.length,r=bi(t,a);dt(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Ki:o=Ao;for(let c=0;c!==a;++c)t.setTexture2D(n[c]||o,r[c])}function mu(e,n,t){const i=this.cache,a=n.length,r=bi(t,a);dt(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||Co,r[o])}function gu(e,n,t){const i=this.cache,a=n.length,r=bi(t,a);dt(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||Po,r[o])}function _u(e,n,t){const i=this.cache,a=n.length,r=bi(t,a);dt(i,r)||(e.uniform1iv(this.addr,r),ft(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||Ro,r[o])}function vu(e){switch(e){case 5126:return Jf;case 35664:return eu;case 35665:return tu;case 35666:return nu;case 35674:return iu;case 35675:return ru;case 35676:return au;case 5124:case 35670:return ou;case 35667:case 35671:return su;case 35668:case 35672:return lu;case 35669:case 35673:return cu;case 5125:return du;case 36294:return fu;case 36295:return uu;case 36296:return pu;case 35678:case 36198:case 36298:case 36306:case 35682:return hu;case 35679:case 36299:case 36307:return mu;case 35680:case 36300:case 36308:case 36293:return gu;case 36289:case 36303:case 36311:case 36292:return _u}}class xu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qf(t.type)}}class Su{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vu(t.type)}}class bu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const c=a[r];c.setValue(n,t[c.id],i)}}}const Oi=/(\w+)(\])?(\[|\.)?/g;function va(e,n){e.seq.push(n),e.map[n.id]=n}function Eu(e,n,t){const i=e.name,a=i.length;for(Oi.lastIndex=0;;){const r=Oi.exec(i),o=Oi.lastIndex;let c=r[1];const u=r[2]==="]",f=r[3];if(u&&(c=c|0),f===void 0||f==="["&&o+2===a){va(t,f===void 0?new xu(c,e,n):new Su(c,e,n));break}else{let g=t.map[c];g===void 0&&(g=new bu(c),va(t,g)),t=g}}}class si{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const c=n.getActiveUniform(t,o),u=n.getUniformLocation(t,c.name);Eu(c,u,this)}const a=[],r=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(o):r.push(o);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const c=t[r],u=i[c.id];u.needsUpdate!==!1&&c.setValue(n,u.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function xa(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Mu=37297;let Tu=0;function wu(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const c=o+1;i.push(`${c===n?">":" "} ${c}: ${t[o]}`)}return i.join(`
`)}const Sa=new Ie;function Au(e){je._getMatrix(Sa,je.workingColorSpace,e);const n=`mat3( ${Sa.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(e)){case mo:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function ba(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+wu(e.getShaderSource(n),c)}else return r}function Ru(e,n){const t=Au(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Cu={[ho]:"Linear",[po]:"Reinhard",[uo]:"Cineon",[fo]:"ACESFilmic",[co]:"AgX",[lo]:"Neutral",[so]:"Custom"};function Pu(e,n){const t=Cu[n];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ti=new Ae;function Lu(){je.getLuminanceCoefficients(ti);const e=ti.x.toFixed(4),n=ti.y.toFixed(4),t=ti.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(On).join(`
`)}function Uu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Du(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:c}}return t}function On(e){return e!==""}function Ea(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ma(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Iu=/^[ \t]*#include +<([\w\d./]+)>/gm;function $i(e){return e.replace(Iu,Fu)}const Nu=new Map;function Fu(e,n){let t=ye[n];if(t===void 0){const i=Nu.get(n);if(i!==void 0)t=ye[i],Be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return $i(t)}const Ou=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ta(e){return e.replace(Ou,Bu)}function Bu(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function wa(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Gu={[Gn]:"SHADOWMAP_TYPE_PCF",[Fn]:"SHADOWMAP_TYPE_VSM"};function ku(e){return Gu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hu={[Yn]:"ENVMAP_TYPE_CUBE",[wn]:"ENVMAP_TYPE_CUBE",[xi]:"ENVMAP_TYPE_CUBE_UV"};function Vu(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Hu[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const zu={[wn]:"ENVMAP_MODE_REFRACTION"};function Wu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":zu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xu={[_l]:"ENVMAP_BLENDING_MULTIPLY",[gl]:"ENVMAP_BLENDING_MIX",[ml]:"ENVMAP_BLENDING_ADD"};function qu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Xu[e.combine]||"ENVMAP_BLENDING_NONE"}function Yu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ku(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,c=t.fragmentShader;const u=ku(t),f=Vu(t),v=Wu(t),g=qu(t),h=Yu(t),_=yu(t),b=Uu(r),T=a.createProgram();let d,s,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(On).join(`
`),d.length>0&&(d+=`
`),s=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(On).join(`
`),s.length>0&&(s+=`
`)):(d=[wa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(On).join(`
`),s=[wa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+v:"",t.envMap?"#define "+g:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vt?"#define TONE_MAPPING":"",t.toneMapping!==Vt?ye.tonemapping_pars_fragment:"",t.toneMapping!==Vt?Pu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Ru("linearToOutputTexel",t.outputColorSpace),Lu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(On).join(`
`)),o=$i(o),o=Ea(o,t),o=Ma(o,t),c=$i(c),c=Ea(c,t),c=Ma(c,t),o=Ta(o),c=Ta(c),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,d=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,s=["#define varying in",t.glslVersion===oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+s);const U=R+d+o,S=R+s+c,w=xa(a,a.VERTEX_SHADER,U),E=xa(a,a.FRAGMENT_SHADER,S);a.attachShader(T,w),a.attachShader(T,E),t.index0AttributeName!==void 0?a.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(T,0,"position"),a.linkProgram(T);function D(P){if(e.debug.checkShaderErrors){const N=a.getProgramInfoLog(T)||"",q=a.getShaderInfoLog(w)||"",V=a.getShaderInfoLog(E)||"",k=N.trim(),W=q.trim(),H=V.trim();let Z=!0,Q=!0;if(a.getProgramParameter(T,a.LINK_STATUS)===!1)if(Z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,T,w,E);else{const de=ba(a,w,"vertex"),ve=ba(a,E,"fragment");$e("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(T,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+de+`
`+ve)}else k!==""?Be("WebGLProgram: Program Info Log:",k):(W===""||H==="")&&(Q=!1);Q&&(P.diagnostics={runnable:Z,programLog:k,vertexShader:{log:W,prefix:d},fragmentShader:{log:H,prefix:s}})}a.deleteShader(w),a.deleteShader(E),m=new si(a,T),M=Du(a,T)}let m;this.getUniforms=function(){return m===void 0&&D(this),m};let M;this.getAttributes=function(){return M===void 0&&D(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(T,Mu)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tu++,this.cacheKey=n,this.usedTimes=1,this.program=T,this.vertexShader=w,this.fragmentShader=E,this}let $u=0;class Zu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new ju(n),t.set(n,i)),i}}class ju{constructor(n){this.id=$u++,this.code=n,this.usedTimes=0}}function Qu(e){return e===Tn||e===Xi||e===qi}function Ju(e,n,t,i,a,r){const o=new ul,c=new Zu,u=new Set,f=[],v=new Map,g=i.logarithmicDepthBuffer;let h=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(m){return u.add(m),m===0?"uv":`uv${m}`}function T(m,M,y,P,N,q){const V=P.fog,k=N.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Z=n.get(m.envMap||W,H),Q=Z&&Z.mapping===xi?Z.image.height:null,de=_[m.type];m.precision!==null&&(h=i.getMaxPrecision(m.precision),h!==m.precision&&Be("WebGLProgram.getParameters:",m.precision,"not supported, using",h,"instead."));const ve=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,be=ve!==void 0?ve.length:0;let Xe=0;k.morphAttributes.position!==void 0&&(Xe=1),k.morphAttributes.normal!==void 0&&(Xe=2),k.morphAttributes.color!==void 0&&(Xe=3);let rt,ke,$,ne;if(de){const me=kt[de];rt=me.vertexShader,ke=me.fragmentShader}else{rt=m.vertexShader,ke=m.fragmentShader;const me=c.getVertexShaderStage(m),Je=c.getFragmentShaderStage(m);c.update(m,me,Je),$=me.id,ne=Je.id}const J=e.getRenderTarget(),Re=e.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,tt=!!m.map,De=!!m.matcap,Ve=!!Z,Oe=!!m.aoMap,Ne=!!m.lightMap,at=!!m.bumpMap&&m.wireframe===!1,lt=!!m.normalMap,ut=!!m.displacementMap,gt=!!m.emissiveMap,Qe=!!m.metalnessMap,ot=!!m.roughnessMap,C=m.anisotropy>0,xt=m.clearcoat>0,Ge=m.dispersion>0,x=m.iridescence>0,l=m.sheen>0,I=m.transmission>0,B=C&&!!m.anisotropyMap,z=xt&&!!m.clearcoatMap,ee=xt&&!!m.clearcoatNormalMap,ie=xt&&!!m.clearcoatRoughnessMap,X=x&&!!m.iridescenceMap,K=x&&!!m.iridescenceThicknessMap,re=l&&!!m.sheenColorMap,xe=l&&!!m.sheenRoughnessMap,se=!!m.specularMap,ae=!!m.specularColorMap,Me=!!m.specularIntensityMap,we=I&&!!m.transmissionMap,Pe=I&&!!m.thicknessMap,A=!!m.gradientMap,te=!!m.alphaMap,Y=m.alphaTest>0,oe=!!m.alphaHash,ue=!!m.extensions;let j=Vt;m.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(j=e.toneMapping);const _e={shaderID:de,shaderType:m.type,shaderName:m.name,vertexShader:rt,fragmentShader:ke,defines:m.defines,customVertexShaderID:$,customFragmentShaderID:ne,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:h,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:J===null?e.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:tt,matcap:De,envMap:Ve,envMapMode:Ve&&Z.mapping,envMapCubeUVHeight:Q,aoMap:Oe,lightMap:Ne,bumpMap:at,normalMap:lt,displacementMap:ut,emissiveMap:gt,normalMapObjectSpace:lt&&m.normalMapType===ll,normalMapTangentSpace:lt&&m.normalMapType===ra,packedNormalMap:lt&&m.normalMapType===ra&&Qu(m.normalMap.format),metalnessMap:Qe,roughnessMap:ot,anisotropy:C,anisotropyMap:B,clearcoat:xt,clearcoatMap:z,clearcoatNormalMap:ee,clearcoatRoughnessMap:ie,dispersion:Ge,iridescence:x,iridescenceMap:X,iridescenceThicknessMap:K,sheen:l,sheenColorMap:re,sheenRoughnessMap:xe,specularMap:se,specularColorMap:ae,specularIntensityMap:Me,transmission:I,transmissionMap:we,thicknessMap:Pe,gradientMap:A,opaque:m.transparent===!1&&m.blending===ri&&m.alphaToCoverage===!1,alphaMap:te,alphaTest:Y,alphaHash:oe,combine:m.combine,mapUv:tt&&b(m.map.channel),aoMapUv:Oe&&b(m.aoMap.channel),lightMapUv:Ne&&b(m.lightMap.channel),bumpMapUv:at&&b(m.bumpMap.channel),normalMapUv:lt&&b(m.normalMap.channel),displacementMapUv:ut&&b(m.displacementMap.channel),emissiveMapUv:gt&&b(m.emissiveMap.channel),metalnessMapUv:Qe&&b(m.metalnessMap.channel),roughnessMapUv:ot&&b(m.roughnessMap.channel),anisotropyMapUv:B&&b(m.anisotropyMap.channel),clearcoatMapUv:z&&b(m.clearcoatMap.channel),clearcoatNormalMapUv:ee&&b(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&b(m.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&b(m.iridescenceMap.channel),iridescenceThicknessMapUv:K&&b(m.iridescenceThicknessMap.channel),sheenColorMapUv:re&&b(m.sheenColorMap.channel),sheenRoughnessMapUv:xe&&b(m.sheenRoughnessMap.channel),specularMapUv:se&&b(m.specularMap.channel),specularColorMapUv:ae&&b(m.specularColorMap.channel),specularIntensityMapUv:Me&&b(m.specularIntensityMap.channel),transmissionMapUv:we&&b(m.transmissionMap.channel),thicknessMapUv:Pe&&b(m.thicknessMap.channel),alphaMapUv:te&&b(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(lt||C),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(tt||te),fog:!!V,useFog:m.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&lt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:j,decodeVideoTexture:tt&&m.map.isVideoTexture===!0&&je.getTransfer(m.map.colorSpace)===Ke,decodeVideoTextureEmissive:gt&&m.emissiveMap.isVideoTexture===!0&&je.getTransfer(m.emissiveMap.colorSpace)===Ke,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ut,flipSided:m.side===Ct,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ue&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&m.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return _e.vertexUv1s=u.has(1),_e.vertexUv2s=u.has(2),_e.vertexUv3s=u.has(3),u.clear(),_e}function d(m){const M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(const y in m.defines)M.push(y),M.push(m.defines[y]);return m.isRawShaderMaterial===!1&&(s(M,m),R(M,m),M.push(e.outputColorSpace)),M.push(m.customProgramCacheKey),M.join()}function s(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapCubeUVHeight),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.morphAttributeCount),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbes),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function R(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function U(m){const M=_[m.type];let y;if(M){const P=kt[M];y=sl.clone(P.uniforms)}else y=m.uniforms;return y}function S(m,M){let y=v.get(M);return y!==void 0?++y.usedTimes:(y=new Ku(e,M,m,a),f.push(y),v.set(M,y)),y}function w(m){if(--m.usedTimes===0){const M=f.indexOf(m);f[M]=f[f.length-1],f.pop(),v.delete(m.cacheKey),m.destroy()}}function E(m){c.remove(m)}function D(){c.dispose()}return{getParameters:T,getProgramCacheKey:d,getUniforms:U,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:f,dispose:D}}function ep(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function a(o,c,u){e.get(o)[c]=u}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function tp(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Aa(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Ra(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function c(h,_,b,T,d,s){let R=e[n];return R===void 0?(R={id:h.id,object:h,geometry:_,material:b,materialVariant:o(h),groupOrder:T,renderOrder:h.renderOrder,z:d,group:s},e[n]=R):(R.id=h.id,R.object=h,R.geometry=_,R.material=b,R.materialVariant=o(h),R.groupOrder=T,R.renderOrder=h.renderOrder,R.z=d,R.group=s),n++,R}function u(h,_,b,T,d,s){const R=c(h,_,b,T,d,s);b.transmission>0?i.push(R):b.transparent===!0?a.push(R):t.push(R)}function f(h,_,b,T,d,s){const R=c(h,_,b,T,d,s);b.transmission>0?i.unshift(R):b.transparent===!0?a.unshift(R):t.unshift(R)}function v(h,_,b){t.length>1&&t.sort(h||tp),i.length>1&&i.sort(_||Aa),a.length>1&&a.sort(_||Aa),b&&(t.reverse(),i.reverse(),a.reverse())}function g(){for(let h=n,_=e.length;h<_;h++){const b=e[h];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:u,unshift:f,finish:g,sort:v}}function np(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Ra,e.set(i,[o])):a>=r.length?(o=new Ra,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function ip(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ae,color:new Ze};break;case"SpotLight":t={position:new Ae,direction:new Ae,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ae,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ae,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new Ae,halfWidth:new Ae,halfHeight:new Ae};break}return e[n.id]=t,t}}}function rp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ap=0;function op(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function sp(e){const n=new ip,t=rp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new Ae);const a=new Ae,r=new Yt,o=new Yt;function c(f){let v=0,g=0,h=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let _=0,b=0,T=0,d=0,s=0,R=0,U=0,S=0,w=0,E=0,D=0;f.sort(op);for(let M=0,y=f.length;M<y;M++){const P=f[M],N=P.color,q=P.intensity,V=P.distance;let k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Tn?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)v+=N.r*q,g+=N.g*q,h+=N.b*q;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],q);D++}else if(P.isDirectionalLight){const W=n.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const H=P.shadow,Z=t.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.directionalShadow[_]=Z,i.directionalShadowMap[_]=k,i.directionalShadowMatrix[_]=P.shadow.matrix,R++}i.directional[_]=W,_++}else if(P.isSpotLight){const W=n.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(q),W.distance=V,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[T]=W;const H=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,H.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[T]=H.matrix,P.castShadow){const Z=t.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,i.spotShadow[T]=Z,i.spotShadowMap[T]=k,S++}T++}else if(P.isRectAreaLight){const W=n.get(P);W.color.copy(N).multiplyScalar(q),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[d]=W,d++}else if(P.isPointLight){const W=n.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const H=P.shadow,Z=t.get(P);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,i.pointShadow[b]=Z,i.pointShadowMap[b]=k,i.pointShadowMatrix[b]=P.shadow.matrix,U++}i.point[b]=W,b++}else if(P.isHemisphereLight){const W=n.get(P);W.skyColor.copy(P.color).multiplyScalar(q),W.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[s]=W,s++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=g,i.ambient[2]=h;const m=i.hash;(m.directionalLength!==_||m.pointLength!==b||m.spotLength!==T||m.rectAreaLength!==d||m.hemiLength!==s||m.numDirectionalShadows!==R||m.numPointShadows!==U||m.numSpotShadows!==S||m.numSpotMaps!==w||m.numLightProbes!==D)&&(i.directional.length=_,i.spot.length=T,i.rectArea.length=d,i.point.length=b,i.hemi.length=s,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=U,i.pointShadowMap.length=U,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=U,i.spotLightMatrix.length=S+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=D,m.directionalLength=_,m.pointLength=b,m.spotLength=T,m.rectAreaLength=d,m.hemiLength=s,m.numDirectionalShadows=R,m.numPointShadows=U,m.numSpotShadows=S,m.numSpotMaps=w,m.numLightProbes=D,i.version=ap++)}function u(f,v){let g=0,h=0,_=0,b=0,T=0;const d=v.matrixWorldInverse;for(let s=0,R=f.length;s<R;s++){const U=f[s];if(U.isDirectionalLight){const S=i.directional[g];S.direction.setFromMatrixPosition(U.matrixWorld),a.setFromMatrixPosition(U.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(d),g++}else if(U.isSpotLight){const S=i.spot[_];S.position.setFromMatrixPosition(U.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(U.matrixWorld),a.setFromMatrixPosition(U.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(d),_++}else if(U.isRectAreaLight){const S=i.rectArea[b];S.position.setFromMatrixPosition(U.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(U.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(U.width*.5,0,0),S.halfHeight.set(0,U.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),b++}else if(U.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(U.matrixWorld),S.position.applyMatrix4(d),h++}else if(U.isHemisphereLight){const S=i.hemi[T];S.direction.setFromMatrixPosition(U.matrixWorld),S.direction.transformDirection(d),T++}}}return{setup:c,setupView:u,state:i}}function Ca(e){const n=new sp(e),t=[],i=[],a=[];function r(h){g.camera=h,t.length=0,i.length=0,a.length=0}function o(h){t.push(h)}function c(h){i.push(h)}function u(h){a.push(h)}function f(){n.setup(t)}function v(h){n.setupView(t,h)}const g={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:f,setupLightsView:v,pushLight:o,pushShadow:c,pushLightProbeGrid:u}}function lp(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let c;return o===void 0?(c=new Ca(e),n.set(a,[c])):r>=o.length?(c=new Ca(e),o.push(c)):c=o[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const cp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dp=`uniform sampler2D shadow_pass;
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
}`,fp=[new Ae(1,0,0),new Ae(-1,0,0),new Ae(0,1,0),new Ae(0,-1,0),new Ae(0,0,1),new Ae(0,0,-1)],up=[new Ae(0,-1,0),new Ae(0,-1,0),new Ae(0,0,1),new Ae(0,0,-1),new Ae(0,-1,0),new Ae(0,-1,0)],Pa=new Yt,Dn=new Ae,Bi=new Ae;function pp(e,n,t){let i=new er;const a=new st,r=new st,o=new Et,c=new ks,u=new Hs,f={},v=t.maxTextureSize,g={[Wn]:Ct,[Ct]:Wn,[Ut]:Ut},h=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:cp,fragmentShader:dp}),_=h.clone();_.defines.HORIZONTAL_PASS=1;const b=new vi;b.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ct(b,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gn;let s=this.type;this.render=function(E,D,m){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===Vs&&(Be("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Gn);const M=e.getRenderTarget(),y=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),N=e.state;N.setBlending(qt),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const q=s!==this.type;q&&D.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(k=>k.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,k=E.length;V<k;V++){const W=E[V],H=W.shadow;if(H===void 0){Be("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const Z=H.getFrameExtents();a.multiply(Z),r.copy(H.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(r.x=Math.floor(v/Z.x),a.x=r.x*Z.x,H.mapSize.x=r.x),a.y>v&&(r.y=Math.floor(v/Z.y),a.y=r.y*Z.y,H.mapSize.y=r.y));const Q=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Q,H.map===null||q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Fn){if(W.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zt(a.x,a.y,{format:Tn,type:an,minFilter:wt,magFilter:wt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Xn(a.x,a.y,Jt),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Mn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else W.isPointLight?(H.map=new wo(a.x),H.map.depthTexture=new zs(a.x,un)):(H.map=new zt(a.x,a.y),H.map.depthTexture=new Xn(a.x,a.y,un)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Mn,this.type===Gn?(H.map.depthTexture.compareFunction=Q?tr:nr,H.map.depthTexture.minFilter=wt,H.map.depthTexture.magFilter=wt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}const de=H.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<de;ve++){if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,ve),e.clear();else{ve===0&&(e.setRenderTarget(H.map),e.clear());const be=H.getViewport(ve);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),N.viewport(o)}if(W.isPointLight){const be=H.camera,Xe=H.matrix,rt=W.distance||be.far;rt!==be.far&&(be.far=rt,be.updateProjectionMatrix()),Dn.setFromMatrixPosition(W.matrixWorld),be.position.copy(Dn),Bi.copy(be.position),Bi.add(fp[ve]),be.up.copy(up[ve]),be.lookAt(Bi),be.updateMatrixWorld(),Xe.makeTranslation(-Dn.x,-Dn.y,-Dn.z),Pa.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Pa,be.coordinateSystem,be.reversedDepth)}else H.updateMatrices(W);i=H.getFrustum(),S(D,m,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Fn&&R(H,m),H.needsUpdate=!1}s=this.type,d.needsUpdate=!1,e.setRenderTarget(M,y,P)};function R(E,D){const m=n.update(T);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,_.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zt(a.x,a.y,{format:Tn,type:an})),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(D,null,m,h,T,null),_.uniforms.shadow_pass.value=E.mapPass.texture,_.uniforms.resolution.value=E.mapSize,_.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(D,null,m,_,T,null)}function U(E,D,m,M){let y=null;const P=m.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=m.isPointLight===!0?u:c,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const N=y.uuid,q=D.uuid;let V=f[N];V===void 0&&(V={},f[N]=V);let k=V[q];k===void 0&&(k=y.clone(),V[q]=k,D.addEventListener("dispose",w)),y=k}if(y.visible=D.visible,y.wireframe=D.wireframe,M===Fn?y.side=D.shadowSide!==null?D.shadowSide:D.side:y.side=D.shadowSide!==null?D.shadowSide:g[D.side],y.alphaMap=D.alphaMap,y.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,m.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=e.properties.get(y);N.light=m}return y}function S(E,D,m,M,y){if(E.visible===!1)return;if(E.layers.test(D.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Fn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,E.matrixWorld);const q=n.update(E),V=E.material;if(Array.isArray(V)){const k=q.groups;for(let W=0,H=k.length;W<H;W++){const Z=k[W],Q=V[Z.materialIndex];if(Q&&Q.visible){const de=U(E,Q,M,y);E.onBeforeShadow(e,E,D,m,q,de,Z),e.renderBufferDirect(m,null,q,de,E,Z),E.onAfterShadow(e,E,D,m,q,de,Z)}}}else if(V.visible){const k=U(E,V,M,y);E.onBeforeShadow(e,E,D,m,q,k,null),e.renderBufferDirect(m,null,q,k,E,null),E.onAfterShadow(e,E,D,m,q,k,null)}}const N=E.children;for(let q=0,V=N.length;q<V;q++)S(N[q],D,m,M,y)}function w(E){E.target.removeEventListener("dispose",w);for(const m in f){const M=f[m],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}function hp(e,n){function t(){let A=!1;const te=new Et;let Y=null;const oe=new Et(0,0,0,0);return{setMask:function(ue){Y!==ue&&!A&&(e.colorMask(ue,ue,ue,ue),Y=ue)},setLocked:function(ue){A=ue},setClear:function(ue,j,_e,me,Je){Je===!0&&(ue*=me,j*=me,_e*=me),te.set(ue,j,_e,me),oe.equals(te)===!1&&(e.clearColor(ue,j,_e,me),oe.copy(te))},reset:function(){A=!1,Y=null,oe.set(-1,0,0,0)}}}function i(){let A=!1,te=!1,Y=null,oe=null,ue=null;return{setReversed:function(j){if(te!==j){const _e=n.get("EXT_clip_control");j?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),te=j;const me=ue;ue=null,this.setClear(me)}},getReversed:function(){return te},setTest:function(j){j?J(e.DEPTH_TEST):Re(e.DEPTH_TEST)},setMask:function(j){Y!==j&&!A&&(e.depthMask(j),Y=j)},setFunc:function(j){if(te&&(j=xl[j]),oe!==j){switch(j){case il:e.depthFunc(e.NEVER);break;case nl:e.depthFunc(e.ALWAYS);break;case tl:e.depthFunc(e.LESS);break;case Mr:e.depthFunc(e.LEQUAL);break;case el:e.depthFunc(e.EQUAL);break;case Js:e.depthFunc(e.GEQUAL);break;case Qs:e.depthFunc(e.GREATER);break;case js:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=j}},setLocked:function(j){A=j},setClear:function(j){ue!==j&&(ue=j,te&&(j=1-j),e.clearDepth(j))},reset:function(){A=!1,Y=null,oe=null,ue=null,te=!1}}}function a(){let A=!1,te=null,Y=null,oe=null,ue=null,j=null,_e=null,me=null,Je=null;return{setTest:function(qe){A||(qe?J(e.STENCIL_TEST):Re(e.STENCIL_TEST))},setMask:function(qe){te!==qe&&!A&&(e.stencilMask(qe),te=qe)},setFunc:function(qe,Nt,Ft){(Y!==qe||oe!==Nt||ue!==Ft)&&(e.stencilFunc(qe,Nt,Ft),Y=qe,oe=Nt,ue=Ft)},setOp:function(qe,Nt,Ft){(j!==qe||_e!==Nt||me!==Ft)&&(e.stencilOp(qe,Nt,Ft),j=qe,_e=Nt,me=Ft)},setLocked:function(qe){A=qe},setClear:function(qe){Je!==qe&&(e.clearStencil(qe),Je=qe)},reset:function(){A=!1,te=null,Y=null,oe=null,ue=null,j=null,_e=null,me=null,Je=null}}}const r=new t,o=new i,c=new a,u=new WeakMap,f=new WeakMap;let v={},g={},h={},_=new WeakMap,b=[],T=null,d=!1,s=null,R=null,U=null,S=null,w=null,E=null,D=null,m=new Ze(0,0,0),M=0,y=!1,P=null,N=null,q=null,V=null,k=null;const W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Z=0;const Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Q)[1]),H=Z>=1):Q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),H=Z>=2);let de=null,ve={};const be=e.getParameter(e.SCISSOR_BOX),Xe=e.getParameter(e.VIEWPORT),rt=new Et().fromArray(be),ke=new Et().fromArray(Xe);function $(A,te,Y,oe){const ue=new Uint8Array(4),j=e.createTexture();e.bindTexture(A,j),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let _e=0;_e<Y;_e++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ue):e.texImage2D(te+_e,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ue);return j}const ne={};ne[e.TEXTURE_2D]=$(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=$(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=$(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=$(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),J(e.DEPTH_TEST),o.setFunc(Mr),at(!1),lt(ea),J(e.CULL_FACE),Oe(qt);function J(A){v[A]!==!0&&(e.enable(A),v[A]=!0)}function Re(A){v[A]!==!1&&(e.disable(A),v[A]=!1)}function Ce(A,te){return h[A]!==te?(e.bindFramebuffer(A,te),h[A]=te,A===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=te),A===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=te),!0):!1}function Te(A,te){let Y=b,oe=!1;if(A){Y=_.get(te),Y===void 0&&(Y=[],_.set(te,Y));const ue=A.textures;if(Y.length!==ue.length||Y[0]!==e.COLOR_ATTACHMENT0){for(let j=0,_e=ue.length;j<_e;j++)Y[j]=e.COLOR_ATTACHMENT0+j;Y.length=ue.length,oe=!0}}else Y[0]!==e.BACK&&(Y[0]=e.BACK,oe=!0);oe&&e.drawBuffers(Y)}function tt(A){return T!==A?(e.useProgram(A),T=A,!0):!1}const De={[yn]:e.FUNC_ADD,[ms]:e.FUNC_SUBTRACT,[hs]:e.FUNC_REVERSE_SUBTRACT};De[Sl]=e.MIN,De[bl]=e.MAX;const Ve={[Ls]:e.ZERO,[Ps]:e.ONE,[Cs]:e.SRC_COLOR,[Rs]:e.SRC_ALPHA,[As]:e.SRC_ALPHA_SATURATE,[ws]:e.DST_COLOR,[Ts]:e.DST_ALPHA,[Ms]:e.ONE_MINUS_SRC_COLOR,[Es]:e.ONE_MINUS_SRC_ALPHA,[bs]:e.ONE_MINUS_DST_COLOR,[Ss]:e.ONE_MINUS_DST_ALPHA,[xs]:e.CONSTANT_COLOR,[vs]:e.ONE_MINUS_CONSTANT_COLOR,[_s]:e.CONSTANT_ALPHA,[gs]:e.ONE_MINUS_CONSTANT_ALPHA};function Oe(A,te,Y,oe,ue,j,_e,me,Je,qe){if(A===qt){d===!0&&(Re(e.BLEND),d=!1);return}if(d===!1&&(J(e.BLEND),d=!0),A!==ol){if(A!==s||qe!==y){if((R!==yn||w!==yn)&&(e.blendEquation(e.FUNC_ADD),R=yn,w=yn),qe)switch(A){case ri:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ia:e.blendFunc(e.ONE,e.ONE);break;case na:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ta:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e("WebGLState: Invalid blending: ",A);break}else switch(A){case ri:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ia:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case na:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ta:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",A);break}U=null,S=null,E=null,D=null,m.set(0,0,0),M=0,s=A,y=qe}return}ue=ue||te,j=j||Y,_e=_e||oe,(te!==R||ue!==w)&&(e.blendEquationSeparate(De[te],De[ue]),R=te,w=ue),(Y!==U||oe!==S||j!==E||_e!==D)&&(e.blendFuncSeparate(Ve[Y],Ve[oe],Ve[j],Ve[_e]),U=Y,S=oe,E=j,D=_e),(me.equals(m)===!1||Je!==M)&&(e.blendColor(me.r,me.g,me.b,Je),m.copy(me),M=Je),s=A,y=!1}function Ne(A,te){A.side===Ut?Re(e.CULL_FACE):J(e.CULL_FACE);let Y=A.side===Ct;te&&(Y=!Y),at(Y),A.blending===ri&&A.transparent===!1?Oe(qt):Oe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);const oe=A.stencilWrite;c.setTest(oe),oe&&(c.setMask(A.stencilWriteMask),c.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),c.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),gt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?J(e.SAMPLE_ALPHA_TO_COVERAGE):Re(e.SAMPLE_ALPHA_TO_COVERAGE)}function at(A){P!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),P=A)}function lt(A){A!==rl?(J(e.CULL_FACE),A!==N&&(A===ea?e.cullFace(e.BACK):A===al?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Re(e.CULL_FACE),N=A}function ut(A){A!==q&&(H&&e.lineWidth(A),q=A)}function gt(A,te,Y){A?(J(e.POLYGON_OFFSET_FILL),(V!==te||k!==Y)&&(V=te,k=Y,o.getReversed()&&(te=-te),e.polygonOffset(te,Y))):Re(e.POLYGON_OFFSET_FILL)}function Qe(A){A?J(e.SCISSOR_TEST):Re(e.SCISSOR_TEST)}function ot(A){A===void 0&&(A=e.TEXTURE0+W-1),de!==A&&(e.activeTexture(A),de=A)}function C(A,te,Y){Y===void 0&&(de===null?Y=e.TEXTURE0+W-1:Y=de);let oe=ve[Y];oe===void 0&&(oe={type:void 0,texture:void 0},ve[Y]=oe),(oe.type!==A||oe.texture!==te)&&(de!==Y&&(e.activeTexture(Y),de=Y),e.bindTexture(A,te||ne[A]),oe.type=A,oe.texture=te)}function xt(){const A=ve[de];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ge(){try{e.compressedTexImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function x(){try{e.compressedTexImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function l(){try{e.texSubImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function I(){try{e.texSubImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function z(){try{e.compressedTexSubImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function ee(){try{e.texStorage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function ie(){try{e.texStorage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function X(){try{e.texImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function K(){try{e.texImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function re(A){return g[A]!==void 0?g[A]:e.getParameter(A)}function xe(A,te){g[A]!==te&&(e.pixelStorei(A,te),g[A]=te)}function se(A){rt.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),rt.copy(A))}function ae(A){ke.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),ke.copy(A))}function Me(A,te){let Y=f.get(te);Y===void 0&&(Y=new WeakMap,f.set(te,Y));let oe=Y.get(A);oe===void 0&&(oe=e.getUniformBlockIndex(te,A.name),Y.set(A,oe))}function we(A,te){const oe=f.get(te).get(A);u.get(te)!==oe&&(e.uniformBlockBinding(te,oe,A.__bindingPointIndex),u.set(te,oe))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},g={},de=null,ve={},h={},_=new WeakMap,b=[],T=null,d=!1,s=null,R=null,U=null,S=null,w=null,E=null,D=null,m=new Ze(0,0,0),M=0,y=!1,P=null,N=null,q=null,V=null,k=null,rt.set(0,0,e.canvas.width,e.canvas.height),ke.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:J,disable:Re,bindFramebuffer:Ce,drawBuffers:Te,useProgram:tt,setBlending:Oe,setMaterial:Ne,setFlipSided:at,setCullFace:lt,setLineWidth:ut,setPolygonOffset:gt,setScissorTest:Qe,activeTexture:ot,bindTexture:C,unbindTexture:xt,compressedTexImage2D:Ge,compressedTexImage3D:x,texImage2D:X,texImage3D:K,pixelStorei:xe,getParameter:re,updateUBOMapping:Me,uniformBlockBinding:we,texStorage2D:ee,texStorage3D:ie,texSubImage2D:l,texSubImage3D:I,compressedTexSubImage2D:B,compressedTexSubImage3D:z,scissor:se,viewport:ae,reset:Pe}}function mp(e,n,t,i,a,r,o){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new st,v=new WeakMap,g=new Set;let h;const _=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(x,l){return b?new OffscreenCanvas(x,l):hl("canvas")}function d(x,l,I){let B=1;const z=Ge(x);if((z.width>I||z.height>I)&&(B=I/Math.max(z.width,z.height)),B<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const ee=Math.floor(B*z.width),ie=Math.floor(B*z.height);h===void 0&&(h=T(ee,ie));const X=l?T(ee,ie):h;return X.width=ee,X.height=ie,X.getContext("2d").drawImage(x,0,0,ee,ie),Be("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ee+"x"+ie+")."),X}else return"data"in x&&Be("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),x;return x}function s(x){return x.generateMipmaps}function R(x){e.generateMipmap(x)}function U(x){return x.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?e.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(x,l,I,B,z,ee=!1){if(x!==null){if(e[x]!==void 0)return e[x];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let ie;B&&(ie=n.get("EXT_texture_norm16"),ie||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=l;if(l===e.RED&&(I===e.FLOAT&&(X=e.R32F),I===e.HALF_FLOAT&&(X=e.R16F),I===e.UNSIGNED_BYTE&&(X=e.R8),I===e.UNSIGNED_SHORT&&ie&&(X=ie.R16_EXT),I===e.SHORT&&ie&&(X=ie.R16_SNORM_EXT)),l===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.R8UI),I===e.UNSIGNED_SHORT&&(X=e.R16UI),I===e.UNSIGNED_INT&&(X=e.R32UI),I===e.BYTE&&(X=e.R8I),I===e.SHORT&&(X=e.R16I),I===e.INT&&(X=e.R32I)),l===e.RG&&(I===e.FLOAT&&(X=e.RG32F),I===e.HALF_FLOAT&&(X=e.RG16F),I===e.UNSIGNED_BYTE&&(X=e.RG8),I===e.UNSIGNED_SHORT&&ie&&(X=ie.RG16_EXT),I===e.SHORT&&ie&&(X=ie.RG16_SNORM_EXT)),l===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RG8UI),I===e.UNSIGNED_SHORT&&(X=e.RG16UI),I===e.UNSIGNED_INT&&(X=e.RG32UI),I===e.BYTE&&(X=e.RG8I),I===e.SHORT&&(X=e.RG16I),I===e.INT&&(X=e.RG32I)),l===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGB8UI),I===e.UNSIGNED_SHORT&&(X=e.RGB16UI),I===e.UNSIGNED_INT&&(X=e.RGB32UI),I===e.BYTE&&(X=e.RGB8I),I===e.SHORT&&(X=e.RGB16I),I===e.INT&&(X=e.RGB32I)),l===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),I===e.UNSIGNED_INT&&(X=e.RGBA32UI),I===e.BYTE&&(X=e.RGBA8I),I===e.SHORT&&(X=e.RGBA16I),I===e.INT&&(X=e.RGBA32I)),l===e.RGB&&(I===e.UNSIGNED_SHORT&&ie&&(X=ie.RGB16_EXT),I===e.SHORT&&ie&&(X=ie.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),l===e.RGBA){const K=ee?mo:je.getTransfer(z);I===e.FLOAT&&(X=e.RGBA32F),I===e.HALF_FLOAT&&(X=e.RGBA16F),I===e.UNSIGNED_BYTE&&(X=K===Ke?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&ie&&(X=ie.RGBA16_EXT),I===e.SHORT&&ie&&(X=ie.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function w(x,l){let I;return x?l===null||l===un||l===qn?I=e.DEPTH24_STENCIL8:l===Jt?I=e.DEPTH32F_STENCIL8:l===di&&(I=e.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===un||l===qn?I=e.DEPTH_COMPONENT24:l===Jt?I=e.DEPTH_COMPONENT32F:l===di&&(I=e.DEPTH_COMPONENT16),I}function E(x,l){return s(x)===!0||x.isFramebufferTexture&&x.minFilter!==cn&&x.minFilter!==wt?Math.log2(Math.max(l.width,l.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?l.mipmaps.length:1}function D(x){const l=x.target;l.removeEventListener("dispose",D),M(l),l.isVideoTexture&&v.delete(l),l.isHTMLTexture&&g.delete(l)}function m(x){const l=x.target;l.removeEventListener("dispose",m),P(l)}function M(x){const l=i.get(x);if(l.__webglInit===void 0)return;const I=x.source,B=_.get(I);if(B){const z=B[l.__cacheKey];z.usedTimes--,z.usedTimes===0&&y(x),Object.keys(B).length===0&&_.delete(I)}i.remove(x)}function y(x){const l=i.get(x);e.deleteTexture(l.__webglTexture);const I=x.source,B=_.get(I);delete B[l.__cacheKey],o.memory.textures--}function P(x){const l=i.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),i.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(l.__webglFramebuffer[B]))for(let z=0;z<l.__webglFramebuffer[B].length;z++)e.deleteFramebuffer(l.__webglFramebuffer[B][z]);else e.deleteFramebuffer(l.__webglFramebuffer[B]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[B])}else{if(Array.isArray(l.__webglFramebuffer))for(let B=0;B<l.__webglFramebuffer.length;B++)e.deleteFramebuffer(l.__webglFramebuffer[B]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let B=0;B<l.__webglColorRenderbuffer.length;B++)l.__webglColorRenderbuffer[B]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[B]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const I=x.textures;for(let B=0,z=I.length;B<z;B++){const ee=i.get(I[B]);ee.__webglTexture&&(e.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(I[B])}i.remove(x)}let N=0;function q(){N=0}function V(){return N}function k(x){N=x}function W(){const x=N;return x>=a.maxTextures&&Be("WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+a.maxTextures),N+=1,x}function H(x){const l=[];return l.push(x.wrapS),l.push(x.wrapT),l.push(x.wrapR||0),l.push(x.magFilter),l.push(x.minFilter),l.push(x.anisotropy),l.push(x.internalFormat),l.push(x.format),l.push(x.type),l.push(x.generateMipmaps),l.push(x.premultiplyAlpha),l.push(x.flipY),l.push(x.unpackAlignment),l.push(x.colorSpace),l.join()}function Z(x,l){const I=i.get(x);if(x.isVideoTexture&&C(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&I.__version!==x.version){const B=x.image;if(B===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(I,x,l);return}}else x.isExternalTexture&&(I.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+l)}function Q(x,l){const I=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){Re(I,x,l);return}else x.isExternalTexture&&(I.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+l)}function de(x,l){const I=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){Re(I,x,l);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+l)}function ve(x,l){const I=i.get(x);if(x.isCubeDepthTexture!==!0&&x.version>0&&I.__version!==x.version){Ce(I,x,l);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+l)}const be={[Za]:e.REPEAT,[Wi]:e.CLAMP_TO_EDGE,[ys]:e.MIRRORED_REPEAT},Xe={[cn]:e.NEAREST,[Us]:e.NEAREST_MIPMAP_NEAREST,[Jn]:e.NEAREST_MIPMAP_LINEAR,[wt]:e.LINEAR,[Ri]:e.LINEAR_MIPMAP_NEAREST,[xn]:e.LINEAR_MIPMAP_LINEAR},rt={[Bs]:e.NEVER,[Os]:e.ALWAYS,[Fs]:e.LESS,[nr]:e.LEQUAL,[Ns]:e.EQUAL,[tr]:e.GEQUAL,[Is]:e.GREATER,[Ds]:e.NOTEQUAL};function ke(x,l){if(l.type===Jt&&n.has("OES_texture_float_linear")===!1&&(l.magFilter===wt||l.magFilter===Ri||l.magFilter===Jn||l.magFilter===xn||l.minFilter===wt||l.minFilter===Ri||l.minFilter===Jn||l.minFilter===xn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(x,e.TEXTURE_WRAP_S,be[l.wrapS]),e.texParameteri(x,e.TEXTURE_WRAP_T,be[l.wrapT]),(x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY)&&e.texParameteri(x,e.TEXTURE_WRAP_R,be[l.wrapR]),e.texParameteri(x,e.TEXTURE_MAG_FILTER,Xe[l.magFilter]),e.texParameteri(x,e.TEXTURE_MIN_FILTER,Xe[l.minFilter]),l.compareFunction&&(e.texParameteri(x,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(x,e.TEXTURE_COMPARE_FUNC,rt[l.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===cn||l.minFilter!==Jn&&l.minFilter!==xn||l.type===Jt&&n.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(x,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,a.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function $(x,l){let I=!1;x.__webglInit===void 0&&(x.__webglInit=!0,l.addEventListener("dispose",D));const B=l.source;let z=_.get(B);z===void 0&&(z={},_.set(B,z));const ee=H(l);if(ee!==x.__cacheKey){z[ee]===void 0&&(z[ee]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),z[ee].usedTimes++;const ie=z[x.__cacheKey];ie!==void 0&&(z[x.__cacheKey].usedTimes--,ie.usedTimes===0&&y(l)),x.__cacheKey=ee,x.__webglTexture=z[ee].texture}return I}function ne(x,l,I){return Math.floor(Math.floor(x/I)/l)}function J(x,l,I,B){const ee=x.updateRanges;if(ee.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,I,B,l.data);else{ee.sort((xe,se)=>xe.start-se.start);let ie=0;for(let xe=1;xe<ee.length;xe++){const se=ee[ie],ae=ee[xe],Me=se.start+se.count,we=ne(ae.start,l.width,4),Pe=ne(se.start,l.width,4);ae.start<=Me+1&&we===Pe&&ne(ae.start+ae.count-1,l.width,4)===we?se.count=Math.max(se.count,ae.start+ae.count-se.start):(++ie,ee[ie]=ae)}ee.length=ie+1;const X=t.getParameter(e.UNPACK_ROW_LENGTH),K=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let xe=0,se=ee.length;xe<se;xe++){const ae=ee[xe],Me=Math.floor(ae.start/4),we=Math.ceil(ae.count/4),Pe=Me%l.width,A=Math.floor(Me/l.width),te=we,Y=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(e.UNPACK_SKIP_ROWS,A),t.texSubImage2D(e.TEXTURE_2D,0,Pe,A,te,Y,I,B,l.data)}x.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,X),t.pixelStorei(e.UNPACK_SKIP_PIXELS,K),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function Re(x,l,I){let B=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(B=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(B=e.TEXTURE_3D);const z=$(x,l),ee=l.source;t.bindTexture(B,x.__webglTexture,e.TEXTURE0+I);const ie=i.get(ee);if(ee.version!==ie.__version||z===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&l.image instanceof ImageBitmap)===!1){const Y=je.getPrimaries(je.workingColorSpace),oe=l.colorSpace===vn?null:je.getPrimaries(l.colorSpace),ue=l.colorSpace===vn||Y===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment);let K=d(l.image,!1,a.maxTextureSize);K=xt(l,K);const re=r.convert(l.format,l.colorSpace),xe=r.convert(l.type);let se=S(l.internalFormat,re,xe,l.normalized,l.colorSpace,l.isVideoTexture);ke(B,l);let ae;const Me=l.mipmaps,we=l.isVideoTexture!==!0,Pe=ie.__version===void 0||z===!0,A=ee.dataReady,te=E(l,K);if(l.isDepthTexture)se=w(l.format===Sn,l.type),Pe&&(we?t.texStorage2D(e.TEXTURE_2D,1,se,K.width,K.height):t.texImage2D(e.TEXTURE_2D,0,se,K.width,K.height,0,re,xe,null));else if(l.isDataTexture)if(Me.length>0){we&&Pe&&t.texStorage2D(e.TEXTURE_2D,te,se,Me[0].width,Me[0].height);for(let Y=0,oe=Me.length;Y<oe;Y++)ae=Me[Y],we?A&&t.texSubImage2D(e.TEXTURE_2D,Y,0,0,ae.width,ae.height,re,xe,ae.data):t.texImage2D(e.TEXTURE_2D,Y,se,ae.width,ae.height,0,re,xe,ae.data);l.generateMipmaps=!1}else we?(Pe&&t.texStorage2D(e.TEXTURE_2D,te,se,K.width,K.height),A&&J(l,K,re,xe)):t.texImage2D(e.TEXTURE_2D,0,se,K.width,K.height,0,re,xe,K.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){we&&Pe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,te,se,Me[0].width,Me[0].height,K.depth);for(let Y=0,oe=Me.length;Y<oe;Y++)if(ae=Me[Y],l.format!==Wt)if(re!==null)if(we){if(A)if(l.layerUpdates.size>0){const ue=aa(ae.width,ae.height,l.format,l.type);for(const j of l.layerUpdates){const _e=ae.data.subarray(j*ue/ae.data.BYTES_PER_ELEMENT,(j+1)*ue/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Y,0,0,j,ae.width,ae.height,1,re,_e)}l.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Y,0,0,0,ae.width,ae.height,K.depth,re,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Y,se,ae.width,ae.height,K.depth,0,ae.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?A&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Y,0,0,0,ae.width,ae.height,K.depth,re,xe,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Y,se,ae.width,ae.height,K.depth,0,re,xe,ae.data)}else{we&&Pe&&t.texStorage2D(e.TEXTURE_2D,te,se,Me[0].width,Me[0].height);for(let Y=0,oe=Me.length;Y<oe;Y++)ae=Me[Y],l.format!==Wt?re!==null?we?A&&t.compressedTexSubImage2D(e.TEXTURE_2D,Y,0,0,ae.width,ae.height,re,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Y,se,ae.width,ae.height,0,ae.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?A&&t.texSubImage2D(e.TEXTURE_2D,Y,0,0,ae.width,ae.height,re,xe,ae.data):t.texImage2D(e.TEXTURE_2D,Y,se,ae.width,ae.height,0,re,xe,ae.data)}else if(l.isDataArrayTexture)if(we){if(Pe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,te,se,K.width,K.height,K.depth),A)if(l.layerUpdates.size>0){const Y=aa(K.width,K.height,l.format,l.type);for(const oe of l.layerUpdates){const ue=K.data.subarray(oe*Y/K.data.BYTES_PER_ELEMENT,(oe+1)*Y/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,oe,K.width,K.height,1,re,xe,ue)}l.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,xe,K.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,se,K.width,K.height,K.depth,0,re,xe,K.data);else if(l.isData3DTexture)we?(Pe&&t.texStorage3D(e.TEXTURE_3D,te,se,K.width,K.height,K.depth),A&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,xe,K.data)):t.texImage3D(e.TEXTURE_3D,0,se,K.width,K.height,K.depth,0,re,xe,K.data);else if(l.isFramebufferTexture){if(Pe)if(we)t.texStorage2D(e.TEXTURE_2D,te,se,K.width,K.height);else{let Y=K.width,oe=K.height;for(let ue=0;ue<te;ue++)t.texImage2D(e.TEXTURE_2D,ue,se,Y,oe,0,re,xe,null),Y>>=1,oe>>=1}}else if(l.isHTMLTexture){if("texElementImage2D"in e){const Y=e.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),K.parentNode!==Y){Y.appendChild(K),g.add(l),Y.onpaint=oe=>{const ue=oe.changedElements;for(const j of g)ue.includes(j.image)&&(j.needsUpdate=!0)},Y.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,K);else{const ue=e.RGBA,j=e.RGBA,_e=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ue,j,_e,K)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Me.length>0){if(we&&Pe){const Y=Ge(Me[0]);t.texStorage2D(e.TEXTURE_2D,te,se,Y.width,Y.height)}for(let Y=0,oe=Me.length;Y<oe;Y++)ae=Me[Y],we?A&&t.texSubImage2D(e.TEXTURE_2D,Y,0,0,re,xe,ae):t.texImage2D(e.TEXTURE_2D,Y,se,re,xe,ae);l.generateMipmaps=!1}else if(we){if(Pe){const Y=Ge(K);t.texStorage2D(e.TEXTURE_2D,te,se,Y.width,Y.height)}A&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,xe,K)}else t.texImage2D(e.TEXTURE_2D,0,se,re,xe,K);s(l)&&R(B),ie.__version=ee.version,l.onUpdate&&l.onUpdate(l)}x.__version=l.version}function Ce(x,l,I){if(l.image.length!==6)return;const B=$(x,l),z=l.source;t.bindTexture(e.TEXTURE_CUBE_MAP,x.__webglTexture,e.TEXTURE0+I);const ee=i.get(z);if(z.version!==ee.__version||B===!0){t.activeTexture(e.TEXTURE0+I);const ie=je.getPrimaries(je.workingColorSpace),X=l.colorSpace===vn?null:je.getPrimaries(l.colorSpace),K=l.colorSpace===vn||ie===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const re=l.isCompressedTexture||l.image[0].isCompressedTexture,xe=l.image[0]&&l.image[0].isDataTexture,se=[];for(let j=0;j<6;j++)!re&&!xe?se[j]=d(l.image[j],!0,a.maxCubemapSize):se[j]=xe?l.image[j].image:l.image[j],se[j]=xt(l,se[j]);const ae=se[0],Me=r.convert(l.format,l.colorSpace),we=r.convert(l.type),Pe=S(l.internalFormat,Me,we,l.normalized,l.colorSpace),A=l.isVideoTexture!==!0,te=ee.__version===void 0||B===!0,Y=z.dataReady;let oe=E(l,ae);ke(e.TEXTURE_CUBE_MAP,l);let ue;if(re){A&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,oe,Pe,ae.width,ae.height);for(let j=0;j<6;j++){ue=se[j].mipmaps;for(let _e=0;_e<ue.length;_e++){const me=ue[_e];l.format!==Wt?Me!==null?A?Y&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,0,0,me.width,me.height,Me,me.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,Pe,me.width,me.height,0,me.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?Y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,0,0,me.width,me.height,Me,we,me.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e,Pe,me.width,me.height,0,Me,we,me.data)}}}else{if(ue=l.mipmaps,A&&te){ue.length>0&&oe++;const j=Ge(se[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,oe,Pe,j.width,j.height)}for(let j=0;j<6;j++)if(xe){A?Y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,se[j].width,se[j].height,Me,we,se[j].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Pe,se[j].width,se[j].height,0,Me,we,se[j].data);for(let _e=0;_e<ue.length;_e++){const Je=ue[_e].image[j].image;A?Y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,0,0,Je.width,Je.height,Me,we,Je.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,Pe,Je.width,Je.height,0,Me,we,Je.data)}}else{A?Y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me,we,se[j]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Pe,Me,we,se[j]);for(let _e=0;_e<ue.length;_e++){const me=ue[_e];A?Y&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,0,0,Me,we,me.image[j]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e+1,Pe,Me,we,me.image[j])}}}s(l)&&R(e.TEXTURE_CUBE_MAP),ee.__version=z.version,l.onUpdate&&l.onUpdate(l)}x.__version=l.version}function Te(x,l,I,B,z,ee){const ie=r.convert(I.format,I.colorSpace),X=r.convert(I.type),K=S(I.internalFormat,ie,X,I.normalized,I.colorSpace),re=i.get(l),xe=i.get(I);if(xe.__renderTarget=l,!re.__hasExternalTextures){const se=Math.max(1,l.width>>ee),ae=Math.max(1,l.height>>ee);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,ee,K,se,ae,l.depth,0,ie,X,null):t.texImage2D(z,ee,K,se,ae,0,ie,X,null)}t.bindFramebuffer(e.FRAMEBUFFER,x),ot(l)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,B,z,xe.__webglTexture,0,Qe(l)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,B,z,xe.__webglTexture,ee),t.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(x,l,I){if(e.bindRenderbuffer(e.RENDERBUFFER,x),l.depthBuffer){const B=l.depthTexture,z=B&&B.isDepthTexture?B.type:null,ee=w(l.stencilBuffer,z),ie=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(l)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(l),ee,l.width,l.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(l),ee,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,ee,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,x)}else{const B=l.textures;for(let z=0;z<B.length;z++){const ee=B[z],ie=r.convert(ee.format,ee.colorSpace),X=r.convert(ee.type),K=S(ee.internalFormat,ie,X,ee.normalized,ee.colorSpace);ot(l)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(l),K,l.width,l.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(l),K,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,K,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(x,l,I){const B=l.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,x),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(l.depthTexture);if(z.__renderTarget=l,(!z.__webglTexture||l.depthTexture.image.width!==l.width||l.depthTexture.image.height!==l.height)&&(l.depthTexture.image.width=l.width,l.depthTexture.image.height=l.height,l.depthTexture.needsUpdate=!0),B){if(z.__webglInit===void 0&&(z.__webglInit=!0,l.depthTexture.addEventListener("dispose",D)),z.__webglTexture===void 0){z.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),ke(e.TEXTURE_CUBE_MAP,l.depthTexture);const re=r.convert(l.depthTexture.format),xe=r.convert(l.depthTexture.type);let se;l.depthTexture.format===Mn?se=e.DEPTH_COMPONENT24:l.depthTexture.format===Sn&&(se=e.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,se,l.width,l.height,0,re,xe,null)}}else Z(l.depthTexture,0);const ee=z.__webglTexture,ie=Qe(l),X=B?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,K=l.depthTexture.format===Sn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(l.depthTexture.format===Mn)ot(l)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,X,ee,0,ie):e.framebufferTexture2D(e.FRAMEBUFFER,K,X,ee,0);else if(l.depthTexture.format===Sn)ot(l)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,X,ee,0,ie):e.framebufferTexture2D(e.FRAMEBUFFER,K,X,ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(x){const l=i.get(x),I=x.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==x.depthTexture){const B=x.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),B){const z=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,B.removeEventListener("dispose",z)};B.addEventListener("dispose",z),l.__depthDisposeCallback=z}l.__boundDepthTexture=B}if(x.depthTexture&&!l.__autoAllocateDepthBuffer)if(I)for(let B=0;B<6;B++)De(l.__webglFramebuffer[B],x,B);else{const B=x.texture.mipmaps;B&&B.length>0?De(l.__webglFramebuffer[0],x,0):De(l.__webglFramebuffer,x,0)}else if(I){l.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[B]),l.__webglDepthbuffer[B]===void 0)l.__webglDepthbuffer[B]=e.createRenderbuffer(),tt(l.__webglDepthbuffer[B],x,!1);else{const z=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=l.__webglDepthbuffer[B];e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ee)}}else{const B=x.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),tt(l.__webglDepthbuffer,x,!1);else{const z=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ee)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(x,l,I){const B=i.get(x);l!==void 0&&Te(B.__webglFramebuffer,x,x.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Ve(x)}function Ne(x){const l=x.texture,I=i.get(x),B=i.get(l);x.addEventListener("dispose",m);const z=x.textures,ee=x.isWebGLCubeRenderTarget===!0,ie=z.length>1;if(ie||(B.__webglTexture===void 0&&(B.__webglTexture=e.createTexture()),B.__version=l.version,o.memory.textures++),ee){I.__webglFramebuffer=[];for(let X=0;X<6;X++)if(l.mipmaps&&l.mipmaps.length>0){I.__webglFramebuffer[X]=[];for(let K=0;K<l.mipmaps.length;K++)I.__webglFramebuffer[X][K]=e.createFramebuffer()}else I.__webglFramebuffer[X]=e.createFramebuffer()}else{if(l.mipmaps&&l.mipmaps.length>0){I.__webglFramebuffer=[];for(let X=0;X<l.mipmaps.length;X++)I.__webglFramebuffer[X]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(ie)for(let X=0,K=z.length;X<K;X++){const re=i.get(z[X]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),o.memory.textures++)}if(x.samples>0&&ot(x)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let X=0;X<z.length;X++){const K=z[X];I.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[X]);const re=r.convert(K.format,K.colorSpace),xe=r.convert(K.type),se=S(K.internalFormat,re,xe,K.normalized,K.colorSpace,x.isXRRenderTarget===!0),ae=Qe(x);e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,se,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,I.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),x.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(I.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ee){t.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture),ke(e.TEXTURE_CUBE_MAP,l);for(let X=0;X<6;X++)if(l.mipmaps&&l.mipmaps.length>0)for(let K=0;K<l.mipmaps.length;K++)Te(I.__webglFramebuffer[X][K],x,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else Te(I.__webglFramebuffer[X],x,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);s(l)&&R(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let X=0,K=z.length;X<K;X++){const re=z[X],xe=i.get(re);let se=e.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(se=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(se,xe.__webglTexture),ke(se,re),Te(I.__webglFramebuffer,x,re,e.COLOR_ATTACHMENT0+X,se,0),s(re)&&R(se)}t.unbindTexture()}else{let X=e.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(X=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(X,B.__webglTexture),ke(X,l),l.mipmaps&&l.mipmaps.length>0)for(let K=0;K<l.mipmaps.length;K++)Te(I.__webglFramebuffer[K],x,l,e.COLOR_ATTACHMENT0,X,K);else Te(I.__webglFramebuffer,x,l,e.COLOR_ATTACHMENT0,X,0);s(l)&&R(X),t.unbindTexture()}x.depthBuffer&&Ve(x)}function at(x){const l=x.textures;for(let I=0,B=l.length;I<B;I++){const z=l[I];if(s(z)){const ee=U(x),ie=i.get(z).__webglTexture;t.bindTexture(ee,ie),R(ee),t.unbindTexture()}}}const lt=[],ut=[];function gt(x){if(x.samples>0){if(ot(x)===!1){const l=x.textures,I=x.width,B=x.height;let z=e.COLOR_BUFFER_BIT;const ee=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=i.get(x),X=l.length>1;if(X)for(let re=0;re<l.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);const K=x.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let re=0;re<l.length;re++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ie.__webglColorRenderbuffer[re]);const xe=i.get(l[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0)}e.blitFramebuffer(0,0,I,B,0,0,I,B,z,e.NEAREST),u===!0&&(lt.length=0,ut.length=0,lt.push(e.COLOR_ATTACHMENT0+re),x.depthBuffer&&x.resolveDepthBuffer===!1&&(lt.push(ee),ut.push(ee),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ut)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let re=0;re<l.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,ie.__webglColorRenderbuffer[re]);const xe=i.get(l[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,xe,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&u){const l=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function Qe(x){return Math.min(a.maxSamples,x.samples)}function ot(x){const l=i.get(x);return x.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function C(x){const l=o.render.frame;v.get(x)!==l&&(v.set(x,l),x.update())}function xt(x,l){const I=x.colorSpace,B=x.format,z=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||I!==go&&I!==vn&&(je.getTransfer(I)===Ke?(B!==Wt||z!==Ht)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",I)),l}function Ge(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(f.width=x.naturalWidth||x.width,f.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(f.width=x.displayWidth,f.height=x.displayHeight):(f.width=x.width,f.height=x.height),f}this.allocateTextureUnit=W,this.resetTextureUnits=q,this.getTextureUnits=V,this.setTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=Q,this.setTexture3D=de,this.setTextureCube=ve,this.rebindTextures=Oe,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ot,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function gp(e,n){function t(i,a=vn){let r;const o=je.getTransfer(a);if(i===Ht)return e.UNSIGNED_BYTE;if(i===eo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===to)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ws)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Xs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===qs)return e.BYTE;if(i===Ys)return e.SHORT;if(i===di)return e.UNSIGNED_SHORT;if(i===io)return e.INT;if(i===un)return e.UNSIGNED_INT;if(i===Jt)return e.FLOAT;if(i===an)return e.HALF_FLOAT;if(i===Ks)return e.ALPHA;if(i===$s)return e.RGB;if(i===Wt)return e.RGBA;if(i===Mn)return e.DEPTH_COMPONENT;if(i===Sn)return e.DEPTH_STENCIL;if(i===Zs)return e.RED;if(i===Ja)return e.RED_INTEGER;if(i===Tn)return e.RG;if(i===Qa)return e.RG_INTEGER;if(i===ja)return e.RGBA_INTEGER;if(i===Ci||i===Pi||i===Li||i===yi)if(o===Ke)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ci)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Li)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ci)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Li)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tr||i===wr||i===Ar||i===Rr)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ar)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cr||i===Pr||i===Lr||i===yr||i===Ur||i===Xi||i===Dr)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cr||i===Pr)return o===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yr)return r.COMPRESSED_R11_EAC;if(i===Ur)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xi)return r.COMPRESSED_RG11_EAC;if(i===Dr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ir||i===Nr||i===Fr||i===Or||i===Br||i===Gr||i===kr||i===Hr||i===Vr||i===zr||i===Wr||i===Xr||i===qr||i===Yr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ir)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Or)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Br)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yr)return o===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kr||i===$r||i===Zr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Kr)return o===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$r)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jr||i===Qr||i===qi||i===Jr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qi)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const _p=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vp=`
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

}`;class xp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new no(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Kt({vertexShader:_p,fragmentShader:vp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new It(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sp extends cs{constructor(n,t){super();const i=this;let a=null,r=1,o=null,c="local-floor",u=1,f=null,v=null,g=null,h=null,_=null,b=null;const T=typeof XRWebGLBinding<"u",d=new xp,s={},R=t.getContextAttributes();let U=null,S=null;const w=[],E=[],D=new st;let m=null;const M=new Bn;M.viewport=new Et;const y=new Bn;y.viewport=new Et;const P=[M,y],N=new ds;let q=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=w[$];return ne===void 0&&(ne=new Ai,w[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=w[$];return ne===void 0&&(ne=new Ai,w[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=w[$];return ne===void 0&&(ne=new Ai,w[$]=ne),ne.getHandSpace()};function k($){const ne=E.indexOf($.inputSource);if(ne===-1)return;const J=w[ne];J!==void 0&&(J.update($.inputSource,$.frame,f||o),J.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){a.removeEventListener("select",k),a.removeEventListener("selectstart",k),a.removeEventListener("selectend",k),a.removeEventListener("squeeze",k),a.removeEventListener("squeezestart",k),a.removeEventListener("squeezeend",k),a.removeEventListener("end",W),a.removeEventListener("inputsourceschange",H);for(let $=0;$<w.length;$++){const ne=E[$];ne!==null&&(E[$]=null,w[$].disconnect(ne))}q=null,V=null,d.reset();for(const $ in s)delete s[$];n.setRenderTarget(U),_=null,h=null,g=null,a=null,S=null,ke.stop(),i.isPresenting=!1,n.setPixelRatio(m),n.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){c=$,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function($){f=$},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(a,t)),g},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function($){if(a=$,a!==null){if(U=n.getRenderTarget(),a.addEventListener("select",k),a.addEventListener("selectstart",k),a.addEventListener("selectend",k),a.addEventListener("squeeze",k),a.addEventListener("squeezestart",k),a.addEventListener("squeezeend",k),a.addEventListener("end",W),a.addEventListener("inputsourceschange",H),R.xrCompatible!==!0&&await t.makeXRCompatible(),m=n.getPixelRatio(),n.getSize(D),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Re=null,Ce=null;R.depth&&(Ce=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=R.stencil?Sn:Mn,Re=R.stencil?qn:un);const Te={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};g=this.getBinding(),h=g.createProjectionLayer(Te),a.updateRenderState({layers:[h]}),n.setPixelRatio(1),n.setSize(h.textureWidth,h.textureHeight,!1),S=new zt(h.textureWidth,h.textureHeight,{format:Wt,type:Ht,depthTexture:new Xn(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const J={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(a,t,J),a.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),S=new zt(_.framebufferWidth,_.framebufferHeight,{format:Wt,type:Ht,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(u),f=null,o=await a.requestReferenceSpace(c),ke.setContext(a),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function H($){for(let ne=0;ne<$.removed.length;ne++){const J=$.removed[ne],Re=E.indexOf(J);Re>=0&&(E[Re]=null,w[Re].disconnect(J))}for(let ne=0;ne<$.added.length;ne++){const J=$.added[ne];let Re=E.indexOf(J);if(Re===-1){for(let Te=0;Te<w.length;Te++)if(Te>=E.length){E.push(J),Re=Te;break}else if(E[Te]===null){E[Te]=J,Re=Te;break}if(Re===-1)break}const Ce=w[Re];Ce&&Ce.connect(J)}}const Z=new Ae,Q=new Ae;function de($,ne,J){Z.setFromMatrixPosition(ne.matrixWorld),Q.setFromMatrixPosition(J.matrixWorld);const Re=Z.distanceTo(Q),Ce=ne.projectionMatrix.elements,Te=J.projectionMatrix.elements,tt=Ce[14]/(Ce[10]-1),De=Ce[14]/(Ce[10]+1),Ve=(Ce[9]+1)/Ce[5],Oe=(Ce[9]-1)/Ce[5],Ne=(Ce[8]-1)/Ce[0],at=(Te[8]+1)/Te[0],lt=tt*Ne,ut=tt*at,gt=Re/(-Ne+at),Qe=gt*-Ne;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Qe),$.translateZ(gt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ce[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ot=tt+gt,C=De+gt,xt=lt-Qe,Ge=ut+(Re-Qe),x=Ve*De/C*ot,l=Oe*De/C*ot;$.projectionMatrix.makePerspective(xt,Ge,x,l,ot,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ve($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(a===null)return;let ne=$.near,J=$.far;d.texture!==null&&(d.depthNear>0&&(ne=d.depthNear),d.depthFar>0&&(J=d.depthFar)),N.near=y.near=M.near=ne,N.far=y.far=M.far=J,(q!==N.near||V!==N.far)&&(a.updateRenderState({depthNear:N.near,depthFar:N.far}),q=N.near,V=N.far),N.layers.mask=$.layers.mask|6,M.layers.mask=N.layers.mask&-5,y.layers.mask=N.layers.mask&-3;const Re=$.parent,Ce=N.cameras;ve(N,Re);for(let Te=0;Te<Ce.length;Te++)ve(Ce[Te],Re);Ce.length===2?de(N,M,y):N.projectionMatrix.copy(M.projectionMatrix),be($,N,Re)};function be($,ne,J){J===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(J.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&_===null))return u},this.setFoveation=function($){u=$,h!==null&&(h.fixedFoveation=$),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function($){return s[$]};let Xe=null;function rt($,ne){if(v=ne.getViewerPose(f||o),b=ne,v!==null){const J=v.views;_!==null&&(n.setRenderTargetFramebuffer(S,_.framebuffer),n.setRenderTarget(S));let Re=!1;J.length!==N.cameras.length&&(N.cameras.length=0,Re=!0);for(let De=0;De<J.length;De++){const Ve=J[De];let Oe=null;if(_!==null)Oe=_.getViewport(Ve);else{const at=g.getViewSubImage(h,Ve);Oe=at.viewport,De===0&&(n.setRenderTargetTextures(S,at.colorTexture,at.depthStencilTexture),n.setRenderTarget(S))}let Ne=P[De];Ne===void 0&&(Ne=new Bn,Ne.layers.enable(De),Ne.viewport=new Et,P[De]=Ne),Ne.matrix.fromArray(Ve.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ve.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),De===0&&(N.matrix.copy(Ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Re===!0&&N.cameras.push(Ne)}const Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&T){g=i.getBinding();const De=g.getDepthInformation(J[0]);De&&De.isValid&&De.texture&&d.init(De,a.renderState)}if(Ce&&Ce.includes("camera-access")&&T){n.state.unbindTexture(),g=i.getBinding();for(let De=0;De<J.length;De++){const Ve=J[De].camera;if(Ve){let Oe=s[Ve];Oe||(Oe=new no,s[Ve]=Oe);const Ne=g.getCameraImage(Ve);Oe.sourceTexture=Ne}}}}for(let J=0;J<w.length;J++){const Re=E[J],Ce=w[J];Re!==null&&Ce!==void 0&&Ce.update(Re,ne,f||o)}Xe&&Xe($,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),b=null}const ke=new Mo;ke.setAnimationLoop(rt),this.setAnimationLoop=function($){Xe=$},this.dispose=function(){}}}const bp=new Yt,Lo=new Ie;Lo.set(-1,0,0,0,1,0,0,0,1);function Ep(e,n){function t(d,s){d.matrixAutoUpdate===!0&&d.updateMatrix(),s.value.copy(d.matrix)}function i(d,s){s.color.getRGB(d.fogColor.value,ao(e)),s.isFog?(d.fogNear.value=s.near,d.fogFar.value=s.far):s.isFogExp2&&(d.fogDensity.value=s.density)}function a(d,s,R,U,S){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?r(d,s):s.isMeshLambertMaterial?(r(d,s),s.envMap&&(d.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(r(d,s),g(d,s)):s.isMeshPhongMaterial?(r(d,s),v(d,s),s.envMap&&(d.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(r(d,s),h(d,s),s.isMeshPhysicalMaterial&&_(d,s,S)):s.isMeshMatcapMaterial?(r(d,s),b(d,s)):s.isMeshDepthMaterial?r(d,s):s.isMeshDistanceMaterial?(r(d,s),T(d,s)):s.isMeshNormalMaterial?r(d,s):s.isLineBasicMaterial?(o(d,s),s.isLineDashedMaterial&&c(d,s)):s.isPointsMaterial?u(d,s,R,U):s.isSpriteMaterial?f(d,s):s.isShadowMaterial?(d.color.value.copy(s.color),d.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}function r(d,s){d.opacity.value=s.opacity,s.color&&d.diffuse.value.copy(s.color),s.emissive&&d.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(d.map.value=s.map,t(s.map,d.mapTransform)),s.alphaMap&&(d.alphaMap.value=s.alphaMap,t(s.alphaMap,d.alphaMapTransform)),s.bumpMap&&(d.bumpMap.value=s.bumpMap,t(s.bumpMap,d.bumpMapTransform),d.bumpScale.value=s.bumpScale,s.side===Ct&&(d.bumpScale.value*=-1)),s.normalMap&&(d.normalMap.value=s.normalMap,t(s.normalMap,d.normalMapTransform),d.normalScale.value.copy(s.normalScale),s.side===Ct&&d.normalScale.value.negate()),s.displacementMap&&(d.displacementMap.value=s.displacementMap,t(s.displacementMap,d.displacementMapTransform),d.displacementScale.value=s.displacementScale,d.displacementBias.value=s.displacementBias),s.emissiveMap&&(d.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,d.emissiveMapTransform)),s.specularMap&&(d.specularMap.value=s.specularMap,t(s.specularMap,d.specularMapTransform)),s.alphaTest>0&&(d.alphaTest.value=s.alphaTest);const R=n.get(s),U=R.envMap,S=R.envMapRotation;U&&(d.envMap.value=U,d.envMapRotation.value.setFromMatrix4(bp.makeRotationFromEuler(S)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Lo),d.reflectivity.value=s.reflectivity,d.ior.value=s.ior,d.refractionRatio.value=s.refractionRatio),s.lightMap&&(d.lightMap.value=s.lightMap,d.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,d.lightMapTransform)),s.aoMap&&(d.aoMap.value=s.aoMap,d.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,d.aoMapTransform))}function o(d,s){d.diffuse.value.copy(s.color),d.opacity.value=s.opacity,s.map&&(d.map.value=s.map,t(s.map,d.mapTransform))}function c(d,s){d.dashSize.value=s.dashSize,d.totalSize.value=s.dashSize+s.gapSize,d.scale.value=s.scale}function u(d,s,R,U){d.diffuse.value.copy(s.color),d.opacity.value=s.opacity,d.size.value=s.size*R,d.scale.value=U*.5,s.map&&(d.map.value=s.map,t(s.map,d.uvTransform)),s.alphaMap&&(d.alphaMap.value=s.alphaMap,t(s.alphaMap,d.alphaMapTransform)),s.alphaTest>0&&(d.alphaTest.value=s.alphaTest)}function f(d,s){d.diffuse.value.copy(s.color),d.opacity.value=s.opacity,d.rotation.value=s.rotation,s.map&&(d.map.value=s.map,t(s.map,d.mapTransform)),s.alphaMap&&(d.alphaMap.value=s.alphaMap,t(s.alphaMap,d.alphaMapTransform)),s.alphaTest>0&&(d.alphaTest.value=s.alphaTest)}function v(d,s){d.specular.value.copy(s.specular),d.shininess.value=Math.max(s.shininess,1e-4)}function g(d,s){s.gradientMap&&(d.gradientMap.value=s.gradientMap)}function h(d,s){d.metalness.value=s.metalness,s.metalnessMap&&(d.metalnessMap.value=s.metalnessMap,t(s.metalnessMap,d.metalnessMapTransform)),d.roughness.value=s.roughness,s.roughnessMap&&(d.roughnessMap.value=s.roughnessMap,t(s.roughnessMap,d.roughnessMapTransform)),s.envMap&&(d.envMapIntensity.value=s.envMapIntensity)}function _(d,s,R){d.ior.value=s.ior,s.sheen>0&&(d.sheenColor.value.copy(s.sheenColor).multiplyScalar(s.sheen),d.sheenRoughness.value=s.sheenRoughness,s.sheenColorMap&&(d.sheenColorMap.value=s.sheenColorMap,t(s.sheenColorMap,d.sheenColorMapTransform)),s.sheenRoughnessMap&&(d.sheenRoughnessMap.value=s.sheenRoughnessMap,t(s.sheenRoughnessMap,d.sheenRoughnessMapTransform))),s.clearcoat>0&&(d.clearcoat.value=s.clearcoat,d.clearcoatRoughness.value=s.clearcoatRoughness,s.clearcoatMap&&(d.clearcoatMap.value=s.clearcoatMap,t(s.clearcoatMap,d.clearcoatMapTransform)),s.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=s.clearcoatRoughnessMap,t(s.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),s.clearcoatNormalMap&&(d.clearcoatNormalMap.value=s.clearcoatNormalMap,t(s.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(s.clearcoatNormalScale),s.side===Ct&&d.clearcoatNormalScale.value.negate())),s.dispersion>0&&(d.dispersion.value=s.dispersion),s.iridescence>0&&(d.iridescence.value=s.iridescence,d.iridescenceIOR.value=s.iridescenceIOR,d.iridescenceThicknessMinimum.value=s.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=s.iridescenceThicknessRange[1],s.iridescenceMap&&(d.iridescenceMap.value=s.iridescenceMap,t(s.iridescenceMap,d.iridescenceMapTransform)),s.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=s.iridescenceThicknessMap,t(s.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),s.transmission>0&&(d.transmission.value=s.transmission,d.transmissionSamplerMap.value=R.texture,d.transmissionSamplerSize.value.set(R.width,R.height),s.transmissionMap&&(d.transmissionMap.value=s.transmissionMap,t(s.transmissionMap,d.transmissionMapTransform)),d.thickness.value=s.thickness,s.thicknessMap&&(d.thicknessMap.value=s.thicknessMap,t(s.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=s.attenuationDistance,d.attenuationColor.value.copy(s.attenuationColor)),s.anisotropy>0&&(d.anisotropyVector.value.set(s.anisotropy*Math.cos(s.anisotropyRotation),s.anisotropy*Math.sin(s.anisotropyRotation)),s.anisotropyMap&&(d.anisotropyMap.value=s.anisotropyMap,t(s.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=s.specularIntensity,d.specularColor.value.copy(s.specularColor),s.specularColorMap&&(d.specularColorMap.value=s.specularColorMap,t(s.specularColorMap,d.specularColorMapTransform)),s.specularIntensityMap&&(d.specularIntensityMap.value=s.specularIntensityMap,t(s.specularIntensityMap,d.specularIntensityMapTransform))}function b(d,s){s.matcap&&(d.matcap.value=s.matcap)}function T(d,s){const R=n.get(s).light;d.referencePosition.value.setFromMatrixPosition(R.matrixWorld),d.nearDistance.value=R.shadow.camera.near,d.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Mp(e,n,t,i){let a={},r={},o=[];const c=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,w){const E=w.program;i.uniformBlockBinding(S,E)}function f(S,w){let E=a[S.id];E===void 0&&(d(S),E=v(S),a[S.id]=E,S.addEventListener("dispose",R));const D=w.program;i.updateUBOMapping(S,D);const m=n.render.frame;r[S.id]!==m&&(h(S),r[S.id]=m)}function v(S){const w=g();S.__bindingPointIndex=w;const E=e.createBuffer(),D=S.__size,m=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,D,m),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,E),E}function g(){for(let S=0;S<c;S++)if(o.indexOf(S)===-1)return o.push(S),S;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const w=a[S.id],E=S.uniforms,D=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let m=0,M=E.length;m<M;m++){const y=E[m];if(Array.isArray(y))for(let P=0,N=y.length;P<N;P++)_(y[P],m,P,D);else _(y,m,0,D)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(S,w,E,D){if(T(S,w,E,D)===!0){const m=S.__offset,M=S.value;if(Array.isArray(M)){let y=0;for(let P=0;P<M.length;P++){const N=M[P],q=s(N);b(N,S.__data,y),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(y+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(M,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,S.__data)}}function b(S,w,E){typeof S=="number"||typeof S=="boolean"?w[0]=S:S.isMatrix3?(w[0]=S.elements[0],w[1]=S.elements[1],w[2]=S.elements[2],w[3]=0,w[4]=S.elements[3],w[5]=S.elements[4],w[6]=S.elements[5],w[7]=0,w[8]=S.elements[6],w[9]=S.elements[7],w[10]=S.elements[8],w[11]=0):ArrayBuffer.isView(S)?w.set(new S.constructor(S.buffer,S.byteOffset,w.length)):S.toArray(w,E)}function T(S,w,E,D){const m=S.value,M=w+"_"+E;if(D[M]===void 0)return typeof m=="number"||typeof m=="boolean"?D[M]=m:ArrayBuffer.isView(m)?D[M]=m.slice():D[M]=m.clone(),!0;{const y=D[M];if(typeof m=="number"||typeof m=="boolean"){if(y!==m)return D[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(y.equals(m)===!1)return y.copy(m),!0}}return!1}function d(S){const w=S.uniforms;let E=0;const D=16;for(let M=0,y=w.length;M<y;M++){const P=Array.isArray(w[M])?w[M]:[w[M]];for(let N=0,q=P.length;N<q;N++){const V=P[N],k=Array.isArray(V.value)?V.value:[V.value];for(let W=0,H=k.length;W<H;W++){const Z=k[W],Q=s(Z),de=E%D,ve=de%Q.boundary,be=de+ve;E+=ve,be!==0&&D-be<Q.storage&&(E+=D-be),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=Q.storage}}}const m=E%D;return m>0&&(E+=D-m),S.__size=E,S.__cache={},this}function s(S){const w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",S),w}function R(S){const w=S.target;w.removeEventListener("dispose",R);const E=o.indexOf(w.__bindingPointIndex);o.splice(E,1),e.deleteBuffer(a[w.id]),delete a[w.id],delete r[w.id]}function U(){for(const S in a)e.deleteBuffer(a[S]);o=[],a={},r={}}return{bind:u,update:f,dispose:U}}const Tp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bt=null;function wp(){return Bt===null&&(Bt=new us(Tp,16,16,Tn,an),Bt.name="DFG_LUT",Bt.minFilter=wt,Bt.magFilter=wt,Bt.wrapS=Wi,Bt.wrapT=Wi,Bt.generateMipmaps=!1,Bt.needsUpdate=!0),Bt}class Ap{constructor(n={}){const{canvas:t=as(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:_=Ht}=n;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=o;const T=_,d=new Set([ja,Qa,Ja]),s=new Set([Ht,un,di,qn,eo,to]),R=new Uint32Array(4),U=new Int32Array(4),S=new Ae;let w=null,E=null;const D=[],m=[];let M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let P=!1,N=null,q=null,V=null,k=null;this._outputColorSpace=hn;let W=0,H=0,Z=null,Q=-1,de=null;const ve=new Et,be=new Et;let Xe=null;const rt=new Ze(0);let ke=0,$=t.width,ne=t.height,J=1,Re=null,Ce=null;const Te=new Et(0,0,$,ne),tt=new Et(0,0,$,ne);let De=!1;const Ve=new er;let Oe=!1,Ne=!1;const at=new Yt,lt=new Ae,ut=new Et,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function ot(){return Z===null?J:1}let C=i;function xt(p,L){return t.getContext(p,L)}try{const p={alpha:!0,depth:a,stencil:r,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${os}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Nt,!1),C===null){const L="webgl2";if(C=xt(L,p),C===null)throw xt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(p){throw $e("WebGLRenderer: "+p.message),p}let Ge,x,l,I,B,z,ee,ie,X,K,re,xe,se,ae,Me,we,Pe,A,te,Y,oe,ue,j;function _e(){Ge=new wf(C),Ge.init(),oe=new gp(C,Ge),x=new _f(C,Ge,n,oe),l=new hp(C,Ge),x.reversedDepthBuffer&&h&&l.buffers.depth.setReversed(!0),q=C.createFramebuffer(),V=C.createFramebuffer(),k=C.createFramebuffer(),I=new Cf(C),B=new ep,z=new mp(C,Ge,l,B,x,oe,I),ee=new Tf(y),ie=new yl(C),ue=new mf(C,ie),X=new Af(C,ie,I,ue),K=new Lf(C,X,ie,ue,I),A=new Pf(C,x,z),Me=new vf(B),re=new Ju(y,ee,Ge,x,ue,Me),xe=new Ep(y,B),se=new np,ae=new lp(Ge),Pe=new hf(y,ee,l,K,b,u),we=new pp(y,K,x),j=new Mp(C,I,x,l),te=new gf(C,Ge,I),Y=new Rf(C,Ge,I),I.programs=re.programs,y.capabilities=x,y.extensions=Ge,y.properties=B,y.renderLists=se,y.shadowMap=we,y.state=l,y.info=I}_e(),T!==Ht&&(M=new Uf(T,t.width,t.height,c,a,r));const me=new Sp(y,C);this.xr=me,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const p=Ge.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){const p=Ge.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(p){p!==void 0&&(J=p,this.setSize($,ne,!1))},this.getSize=function(p){return p.set($,ne)},this.setSize=function(p,L,G=!0){if(me.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}$=p,ne=L,t.width=Math.floor(p*J),t.height=Math.floor(L*J),G===!0&&(t.style.width=p+"px",t.style.height=L+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,p,L)},this.getDrawingBufferSize=function(p){return p.set($*J,ne*J).floor()},this.setDrawingBufferSize=function(p,L,G){$=p,ne=L,J=G,t.width=Math.floor(p*G),t.height=Math.floor(L*G),this.setViewport(0,0,p,L)},this.setEffects=function(p){if(T===Ht){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let L=0;L<p.length;L++)if(p[L].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(ve)},this.getViewport=function(p){return p.copy(Te)},this.setViewport=function(p,L,G,F){p.isVector4?Te.set(p.x,p.y,p.z,p.w):Te.set(p,L,G,F),l.viewport(ve.copy(Te).multiplyScalar(J).round())},this.getScissor=function(p){return p.copy(tt)},this.setScissor=function(p,L,G,F){p.isVector4?tt.set(p.x,p.y,p.z,p.w):tt.set(p,L,G,F),l.scissor(be.copy(tt).multiplyScalar(J).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(p){l.setScissorTest(De=p)},this.setOpaqueSort=function(p){Re=p},this.setTransparentSort=function(p){Ce=p},this.getClearColor=function(p){return p.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(p=!0,L=!0,G=!0){let F=0;if(p){let O=!1;if(Z!==null){const fe=Z.texture.format;O=d.has(fe)}if(O){const fe=Z.texture.type,he=s.has(fe),ce=Pe.getClearColor(),ge=Pe.getClearAlpha(),Se=ce.r,Le=ce.g,Ue=ce.b;he?(R[0]=Se,R[1]=Le,R[2]=Ue,R[3]=ge,C.clearBufferuiv(C.COLOR,0,R)):(U[0]=Se,U[1]=Le,U[2]=Ue,U[3]=ge,C.clearBufferiv(C.COLOR,0,U))}else F|=C.COLOR_BUFFER_BIT}L&&(F|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&C.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),N=p},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Nt,!1),Pe.dispose(),se.dispose(),ae.dispose(),B.dispose(),ee.dispose(),K.dispose(),ue.dispose(),j.dispose(),re.dispose(),me.dispose(),me.removeEventListener("sessionstart",ur),me.removeEventListener("sessionend",pr),sn.stop()};function Je(p){p.preventDefault(),Sr("WebGLRenderer: Context Lost."),P=!0}function qe(){Sr("WebGLRenderer: Context Restored."),P=!1;const p=I.autoReset,L=we.enabled,G=we.autoUpdate,F=we.needsUpdate,O=we.type;_e(),I.autoReset=p,we.enabled=L,we.autoUpdate=G,we.needsUpdate=F,we.type=O}function Nt(p){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function Ft(p){const L=p.target;L.removeEventListener("dispose",Ft),Qo(L)}function Qo(p){Jo(p),B.remove(p)}function Jo(p){const L=B.get(p).programs;L!==void 0&&(L.forEach(function(G){re.releaseProgram(G)}),p.isShaderMaterial&&re.releaseShaderCache(p))}this.renderBufferDirect=function(p,L,G,F,O,fe){L===null&&(L=gt);const he=O.isMesh&&O.matrixWorld.determinantAffine()<0,ce=ns(p,L,G,F,O);l.setMaterial(F,he);let ge=G.index,Se=1;if(F.wireframe===!0){if(ge=X.getWireframeAttribute(G),ge===void 0)return;Se=2}const Le=G.drawRange,Ue=G.attributes.position;let Ee=Le.start*Se,He=(Le.start+Le.count)*Se;fe!==null&&(Ee=Math.max(Ee,fe.start*Se),He=Math.min(He,(fe.start+fe.count)*Se)),ge!==null?(Ee=Math.max(Ee,0),He=Math.min(He,ge.count)):Ue!=null&&(Ee=Math.max(Ee,0),He=Math.min(He,Ue.count));const nt=He-Ee;if(nt<0||nt===1/0)return;ue.setup(O,F,ce,G,ge);let et,ze=te;if(ge!==null&&(et=ie.get(ge),ze=Y,ze.setIndex(et)),O.isMesh)F.wireframe===!0?(l.setLineWidth(F.wireframeLinewidth*ot()),ze.setMode(C.LINES)):ze.setMode(C.TRIANGLES);else if(O.isLine){let _t=F.linewidth;_t===void 0&&(_t=1),l.setLineWidth(_t*ot()),O.isLineSegments?ze.setMode(C.LINES):O.isLineLoop?ze.setMode(C.LINE_LOOP):ze.setMode(C.LINE_STRIP)}else O.isPoints?ze.setMode(C.POINTS):O.isSprite&&ze.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))ze.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const _t=O._multiDrawStarts,pe=O._multiDrawCounts,Tt=O._multiDrawCount,Fe=ge?ie.get(ge).bytesPerElement:1,Pt=B.get(F).currentProgram.getUniforms();for(let Ot=0;Ot<Tt;Ot++)Pt.setValue(C,"_gl_DrawID",Ot),ze.render(_t[Ot]/Fe,pe[Ot])}else if(O.isInstancedMesh)ze.renderInstances(Ee,nt,O.count);else if(G.isInstancedBufferGeometry){const _t=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,pe=Math.min(G.instanceCount,_t);ze.renderInstances(Ee,nt,pe)}else ze.render(Ee,nt)};function fr(p,L,G){p.transparent===!0&&p.side===Ut&&p.forceSinglePass===!1?(p.side=Ct,p.needsUpdate=!0,Qn(p,L,G),p.side=Wn,p.needsUpdate=!0,Qn(p,L,G),p.side=Ut):Qn(p,L,G)}this.compile=function(p,L,G=null){G===null&&(G=p),E=ae.get(G),E.init(L),m.push(E),G.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),p!==G&&p.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),E.setupLights();const F=new Set;return p.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const fe=O.material;if(fe)if(Array.isArray(fe))for(let he=0;he<fe.length;he++){const ce=fe[he];fr(ce,G,O),F.add(ce)}else fr(fe,G,O),F.add(fe)}),E=m.pop(),F},this.compileAsync=function(p,L,G=null){const F=this.compile(p,L,G);return new Promise(O=>{function fe(){if(F.forEach(function(he){B.get(he).currentProgram.isReady()&&F.delete(he)}),F.size===0){O(p);return}setTimeout(fe,10)}Ge.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ti=null;function es(p){Ti&&Ti(p)}function ur(){sn.stop()}function pr(){sn.start()}const sn=new Mo;sn.setAnimationLoop(es),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(p){Ti=p,me.setAnimationLoop(p),p===null?sn.stop():sn.start()},me.addEventListener("sessionstart",ur),me.addEventListener("sessionend",pr),this.render=function(p,L){if(L!==void 0&&L.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(p,L);const G=me.enabled===!0&&me.isPresenting===!0,F=M!==null&&(Z===null||G)&&M.begin(y,Z);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(L),L=me.getCamera()),p.isScene===!0&&p.onBeforeRender(y,p,L,Z),E=ae.get(p,m.length),E.init(L),E.state.textureUnits=z.getTextureUnits(),m.push(E),at.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ve.setFromProjectionMatrix(at,br,L.reversedDepth),Ne=this.localClippingEnabled,Oe=Me.init(this.clippingPlanes,Ne),w=se.get(p,D.length),w.init(),D.push(w),me.enabled===!0&&me.isPresenting===!0){const he=y.xr.getDepthSensingMesh();he!==null&&wi(he,L,-1/0,y.sortObjects)}wi(p,L,0,y.sortObjects),w.finish(),y.sortObjects===!0&&w.sort(Re,Ce,L.reversedDepth),Qe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Qe&&Pe.addToRenderList(w,p),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Me.beginShadows();const O=E.state.shadowsArray;if(we.render(O,p,L),Oe===!0&&Me.endShadows(),(F&&M.hasRenderPass())===!1){const he=w.opaque,ce=w.transmissive;if(E.setupLights(),L.isArrayCamera){const ge=L.cameras;if(ce.length>0)for(let Se=0,Le=ge.length;Se<Le;Se++){const Ue=ge[Se];mr(he,ce,p,Ue)}Qe&&Pe.render(p);for(let Se=0,Le=ge.length;Se<Le;Se++){const Ue=ge[Se];hr(w,p,Ue,Ue.viewport)}}else ce.length>0&&mr(he,ce,p,L),Qe&&Pe.render(p),hr(w,p,L)}Z!==null&&H===0&&(z.updateMultisampleRenderTarget(Z),z.updateRenderTargetMipmap(Z)),F&&M.end(y),p.isScene===!0&&p.onAfterRender(y,p,L),ue.resetDefaultState(),Q=-1,de=null,m.pop(),m.length>0?(E=m[m.length-1],z.setTextureUnits(E.state.textureUnits),Oe===!0&&Me.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,D.pop(),D.length>0?w=D[D.length-1]:w=null,N!==null&&N.renderEnd()};function wi(p,L,G,F){if(p.visible===!1)return;if(p.layers.test(L.layers)){if(p.isGroup)G=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(L);else if(p.isLightProbeGrid)E.pushLightProbeGrid(p);else if(p.isLight)E.pushLight(p),p.castShadow&&E.pushShadow(p);else if(p.isSprite){if(!p.frustumCulled||Ve.intersectsSprite(p)){F&&ut.setFromMatrixPosition(p.matrixWorld).applyMatrix4(at);const he=K.update(p),ce=p.material;ce.visible&&w.push(p,he,ce,G,ut.z,null)}}else if((p.isMesh||p.isLine||p.isPoints)&&(!p.frustumCulled||Ve.intersectsObject(p))){const he=K.update(p),ce=p.material;if(F&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),ut.copy(p.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ut.copy(he.boundingSphere.center)),ut.applyMatrix4(p.matrixWorld).applyMatrix4(at)),Array.isArray(ce)){const ge=he.groups;for(let Se=0,Le=ge.length;Se<Le;Se++){const Ue=ge[Se],Ee=ce[Ue.materialIndex];Ee&&Ee.visible&&w.push(p,he,Ee,G,ut.z,Ue)}}else ce.visible&&w.push(p,he,ce,G,ut.z,null)}}const fe=p.children;for(let he=0,ce=fe.length;he<ce;he++)wi(fe[he],L,G,F)}function hr(p,L,G,F){const{opaque:O,transmissive:fe,transparent:he}=p;E.setupLightsView(G),Oe===!0&&Me.setGlobalState(y.clippingPlanes,G),F&&l.viewport(ve.copy(F)),O.length>0&&jn(O,L,G),fe.length>0&&jn(fe,L,G),he.length>0&&jn(he,L,G),l.buffers.depth.setTest(!0),l.buffers.depth.setMask(!0),l.buffers.color.setMask(!0),l.setPolygonOffset(!1)}function mr(p,L,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){const Ee=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new zt(1,1,{generateMipmaps:!0,type:Ee?an:Ht,minFilter:xn,samples:Math.max(4,x.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace})}const fe=E.state.transmissionRenderTarget[F.id],he=F.viewport||ve;fe.setSize(he.z*y.transmissionResolutionScale,he.w*y.transmissionResolutionScale);const ce=y.getRenderTarget(),ge=y.getActiveCubeFace(),Se=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(rt),ke=y.getClearAlpha(),ke<1&&y.setClearColor(16777215,.5),y.clear(),Qe&&Pe.render(G);const Le=y.toneMapping;y.toneMapping=Vt;const Ue=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),Oe===!0&&Me.setGlobalState(y.clippingPlanes,F),jn(p,G,F),z.updateMultisampleRenderTarget(fe),z.updateRenderTargetMipmap(fe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let He=0,nt=L.length;He<nt;He++){const et=L[He],{object:ze,geometry:_t,material:pe,group:Tt}=et;if(pe.side===Ut&&ze.layers.test(F.layers)){const Fe=pe.side;pe.side=Ct,pe.needsUpdate=!0,gr(ze,G,F,_t,pe,Tt),pe.side=Fe,pe.needsUpdate=!0,Ee=!0}}Ee===!0&&(z.updateMultisampleRenderTarget(fe),z.updateRenderTargetMipmap(fe))}y.setRenderTarget(ce,ge,Se),y.setClearColor(rt,ke),Ue!==void 0&&(F.viewport=Ue),y.toneMapping=Le}function jn(p,L,G){const F=L.isScene===!0?L.overrideMaterial:null;for(let O=0,fe=p.length;O<fe;O++){const he=p[O],{object:ce,geometry:ge,group:Se}=he;let Le=he.material;Le.allowOverride===!0&&F!==null&&(Le=F),ce.layers.test(G.layers)&&gr(ce,L,G,ge,Le,Se)}}function gr(p,L,G,F,O,fe){p.onBeforeRender(y,L,G,F,O,fe),p.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),O.onBeforeRender(y,L,G,F,p,fe),O.transparent===!0&&O.side===Ut&&O.forceSinglePass===!1?(O.side=Ct,O.needsUpdate=!0,y.renderBufferDirect(G,L,F,O,p,fe),O.side=Wn,O.needsUpdate=!0,y.renderBufferDirect(G,L,F,O,p,fe),O.side=Ut):y.renderBufferDirect(G,L,F,O,p,fe),p.onAfterRender(y,L,G,F,O,fe)}function Qn(p,L,G){L.isScene!==!0&&(L=gt);const F=B.get(p),O=E.state.lights,fe=E.state.shadowsArray,he=O.state.version,ce=re.getParameters(p,O.state,fe,L,G,E.state.lightProbeGridArray),ge=re.getProgramCacheKey(ce);let Se=F.programs;F.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;const Le=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;F.envMap=ee.get(p.envMap||F.environment,Le),F.envMapRotation=F.environment!==null&&p.envMap===null?L.environmentRotation:p.envMapRotation,Se===void 0&&(p.addEventListener("dispose",Ft),Se=new Map,F.programs=Se);let Ue=Se.get(ge);if(Ue!==void 0){if(F.currentProgram===Ue&&F.lightsStateVersion===he)return vr(p,ce),Ue}else ce.uniforms=re.getUniforms(p),N!==null&&p.isNodeMaterial&&N.build(p,G,ce),p.onBeforeCompile(ce,y),Ue=re.acquireProgram(ce,ge),Se.set(ge,Ue),F.uniforms=ce.uniforms;const Ee=F.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(Ee.clippingPlanes=Me.uniform),vr(p,ce),F.needsLights=rs(p),F.lightsStateVersion=he,F.needsLights&&(Ee.ambientLightColor.value=O.state.ambient,Ee.lightProbe.value=O.state.probe,Ee.directionalLights.value=O.state.directional,Ee.directionalLightShadows.value=O.state.directionalShadow,Ee.spotLights.value=O.state.spot,Ee.spotLightShadows.value=O.state.spotShadow,Ee.rectAreaLights.value=O.state.rectArea,Ee.ltc_1.value=O.state.rectAreaLTC1,Ee.ltc_2.value=O.state.rectAreaLTC2,Ee.pointLights.value=O.state.point,Ee.pointLightShadows.value=O.state.pointShadow,Ee.hemisphereLights.value=O.state.hemi,Ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ee.spotLightMatrix.value=O.state.spotLightMatrix,Ee.spotLightMap.value=O.state.spotLightMap,Ee.pointShadowMatrix.value=O.state.pointShadowMatrix),F.lightProbeGrid=E.state.lightProbeGridArray.length>0,F.currentProgram=Ue,F.uniformsList=null,Ue}function _r(p){if(p.uniformsList===null){const L=p.currentProgram.getUniforms();p.uniformsList=si.seqWithValue(L.seq,p.uniforms)}return p.uniformsList}function vr(p,L){const G=B.get(p);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function ts(p,L){if(p.length===0)return null;if(p.length===1)return p[0].texture!==null?p[0]:null;S.setFromMatrixPosition(L.matrixWorld);for(let G=0,F=p.length;G<F;G++){const O=p[G];if(O.texture!==null&&O.boundingBox.containsPoint(S))return O}return null}function ns(p,L,G,F,O){L.isScene!==!0&&(L=gt),z.resetTextureUnits();const fe=L.fog,he=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ce=Z===null?y.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:je.workingColorSpace,ge=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Se=ee.get(F.envMap||he,ge),Le=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!G.morphAttributes.position,He=!!G.morphAttributes.normal,nt=!!G.morphAttributes.color;let et=Vt;F.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(et=y.toneMapping);const ze=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=ze!==void 0?ze.length:0,pe=B.get(F),Tt=E.state.lights;if(Oe===!0&&(Ne===!0||p!==de)){const Ye=p===de&&F.id===Q;Me.setState(F,p,Ye)}let Fe=!1;F.version===pe.__version?(pe.needsLights&&pe.lightsStateVersion!==Tt.state.version||pe.outputColorSpace!==ce||O.isBatchedMesh&&pe.batching===!1||!O.isBatchedMesh&&pe.batching===!0||O.isBatchedMesh&&pe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&pe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&pe.instancing===!1||!O.isInstancedMesh&&pe.instancing===!0||O.isSkinnedMesh&&pe.skinning===!1||!O.isSkinnedMesh&&pe.skinning===!0||O.isInstancedMesh&&pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&pe.instancingMorph===!1&&O.morphTexture!==null||pe.envMap!==Se||F.fog===!0&&pe.fog!==fe||pe.numClippingPlanes!==void 0&&(pe.numClippingPlanes!==Me.numPlanes||pe.numIntersection!==Me.numIntersection)||pe.vertexAlphas!==Le||pe.vertexTangents!==Ue||pe.morphTargets!==Ee||pe.morphNormals!==He||pe.morphColors!==nt||pe.toneMapping!==et||pe.morphTargetsCount!==_t||!!pe.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Fe=!0):(Fe=!0,pe.__version=F.version);let Pt=pe.currentProgram;Fe===!0&&(Pt=Qn(F,L,O),N&&F.isNodeMaterial&&N.onUpdateProgram(F,Pt,pe));let Ot=!1,$t=!1,mn=!1;const We=Pt.getUniforms(),it=pe.uniforms;if(l.useProgram(Pt.program)&&(Ot=!0,$t=!0,mn=!0),F.id!==Q&&(Q=F.id,$t=!0),pe.needsLights){const Ye=ts(E.state.lightProbeGridArray,O);pe.lightProbeGrid!==Ye&&(pe.lightProbeGrid=Ye,$t=!0)}if(Ot||de!==p){l.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),We.setValue(C,"projectionMatrix",p.projectionMatrix),We.setValue(C,"viewMatrix",p.matrixWorldInverse);const jt=We.map.cameraPosition;jt!==void 0&&jt.setValue(C,lt.setFromMatrixPosition(p.matrixWorld)),x.logarithmicDepthBuffer&&We.setValue(C,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&We.setValue(C,"isOrthographic",p.isOrthographicCamera===!0),de!==p&&(de=p,$t=!0,mn=!0)}if(pe.needsLights&&(Tt.state.directionalShadowMap.length>0&&We.setValue(C,"directionalShadowMap",Tt.state.directionalShadowMap,z),Tt.state.spotShadowMap.length>0&&We.setValue(C,"spotShadowMap",Tt.state.spotShadowMap,z),Tt.state.pointShadowMap.length>0&&We.setValue(C,"pointShadowMap",Tt.state.pointShadowMap,z)),O.isSkinnedMesh){We.setOptional(C,O,"bindMatrix"),We.setOptional(C,O,"bindMatrixInverse");const Ye=O.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),We.setValue(C,"boneTexture",Ye.boneTexture,z))}O.isBatchedMesh&&(We.setOptional(C,O,"batchingTexture"),We.setValue(C,"batchingTexture",O._matricesTexture,z),We.setOptional(C,O,"batchingIdTexture"),We.setValue(C,"batchingIdTexture",O._indirectTexture,z),We.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&We.setValue(C,"batchingColorTexture",O._colorsTexture,z));const Zt=G.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&A.update(O,G,Pt),($t||pe.receiveShadow!==O.receiveShadow)&&(pe.receiveShadow=O.receiveShadow,We.setValue(C,"receiveShadow",O.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(it.envMapIntensity.value=L.environmentIntensity),it.dfgLUT!==void 0&&(it.dfgLUT.value=wp()),$t){if(We.setValue(C,"toneMappingExposure",y.toneMappingExposure),pe.needsLights&&is(it,mn),fe&&F.fog===!0&&xe.refreshFogUniforms(it,fe),xe.refreshMaterialUniforms(it,F,J,ne,E.state.transmissionRenderTarget[p.id]),pe.needsLights&&pe.lightProbeGrid){const Ye=pe.lightProbeGrid;it.probesSH.value=Ye.texture,it.probesMin.value.copy(Ye.boundingBox.min),it.probesMax.value.copy(Ye.boundingBox.max),it.probesResolution.value.copy(Ye.resolution)}si.upload(C,_r(pe),it,z)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(si.upload(C,_r(pe),it,z),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&We.setValue(C,"center",O.center),We.setValue(C,"modelViewMatrix",O.modelViewMatrix),We.setValue(C,"normalMatrix",O.normalMatrix),We.setValue(C,"modelMatrix",O.matrixWorld),F.uniformsGroups!==void 0){const Ye=F.uniformsGroups;for(let jt=0,gn=Ye.length;jt<gn;jt++){const xr=Ye[jt];j.update(xr,Pt),j.bind(xr,Pt)}}return Pt}function is(p,L){p.ambientLightColor.needsUpdate=L,p.lightProbe.needsUpdate=L,p.directionalLights.needsUpdate=L,p.directionalLightShadows.needsUpdate=L,p.pointLights.needsUpdate=L,p.pointLightShadows.needsUpdate=L,p.spotLights.needsUpdate=L,p.spotLightShadows.needsUpdate=L,p.rectAreaLights.needsUpdate=L,p.hemisphereLights.needsUpdate=L}function rs(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(p,L,G){const F=B.get(p);F.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),B.get(p.texture).__webglTexture=L,B.get(p.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,L){const G=B.get(p);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(p,L=0,G=0){Z=p,W=L,H=G;let F=null,O=!1,fe=!1;if(p){const ce=B.get(p);if(ce.__useDefaultFramebuffer!==void 0){l.bindFramebuffer(C.FRAMEBUFFER,ce.__webglFramebuffer),ve.copy(p.viewport),be.copy(p.scissor),Xe=p.scissorTest,l.viewport(ve),l.scissor(be),l.setScissorTest(Xe),Q=-1;return}else if(ce.__webglFramebuffer===void 0)z.setupRenderTarget(p);else if(ce.__hasExternalTextures)z.rebindTextures(p,B.get(p.texture).__webglTexture,B.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){const Le=p.depthTexture;if(ce.__boundDepthTexture!==Le){if(Le!==null&&B.has(Le)&&(p.width!==Le.image.width||p.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(p)}}const ge=p.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(fe=!0);const Se=B.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(Se[L])?F=Se[L][G]:F=Se[L],O=!0):p.samples>0&&z.useMultisampledRTT(p)===!1?F=B.get(p).__webglMultisampledFramebuffer:Array.isArray(Se)?F=Se[G]:F=Se,ve.copy(p.viewport),be.copy(p.scissor),Xe=p.scissorTest}else ve.copy(Te).multiplyScalar(J).floor(),be.copy(tt).multiplyScalar(J).floor(),Xe=De;if(G!==0&&(F=q),l.bindFramebuffer(C.FRAMEBUFFER,F)&&l.drawBuffers(p,F),l.viewport(ve),l.scissor(be),l.setScissorTest(Xe),O){const ce=B.get(p.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce.__webglTexture,G)}else if(fe){const ce=L;for(let ge=0;ge<p.textures.length;ge++){const Se=B.get(p.textures[ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ge,Se.__webglTexture,G,ce)}}else if(p!==null&&G!==0){const ce=B.get(p.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ce.__webglTexture,G)}Q=-1},this.readRenderTargetPixels=function(p,L,G,F,O,fe,he,ce=0){if(!(p&&p.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=B.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){l.bindFramebuffer(C.FRAMEBUFFER,ge);try{const Se=p.textures[ce],Le=Se.format,Ue=Se.type;if(p.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ce),!x.textureFormatReadable(Le)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!x.textureTypeReadable(Ue)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=p.width-F&&G>=0&&G<=p.height-O&&C.readPixels(L,G,F,O,oe.convert(Le),oe.convert(Ue),fe)}finally{const Se=Z!==null?B.get(Z).__webglFramebuffer:null;l.bindFramebuffer(C.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(p,L,G,F,O,fe,he,ce=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=B.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge)if(L>=0&&L<=p.width-F&&G>=0&&G<=p.height-O){l.bindFramebuffer(C.FRAMEBUFFER,ge);const Se=p.textures[ce],Le=Se.format,Ue=Se.type;if(p.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ce),!x.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!x.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ee),C.bufferData(C.PIXEL_PACK_BUFFER,fe.byteLength,C.STREAM_READ),C.readPixels(L,G,F,O,oe.convert(Le),oe.convert(Ue),0);const He=Z!==null?B.get(Z).__webglFramebuffer:null;l.bindFramebuffer(C.FRAMEBUFFER,He);const nt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ss(C,nt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ee),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,fe),C.deleteBuffer(Ee),C.deleteSync(nt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,L=null,G=0){const F=Math.pow(2,-G),O=Math.floor(p.image.width*F),fe=Math.floor(p.image.height*F),he=L!==null?L.x:0,ce=L!==null?L.y:0;z.setTexture2D(p,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,he,ce,O,fe),l.unbindTexture()},this.copyTextureToTexture=function(p,L,G=null,F=null,O=0,fe=0){let he,ce,ge,Se,Le,Ue,Ee,He,nt;const et=p.isCompressedTexture?p.mipmaps[fe]:p.image;if(G!==null)he=G.max.x-G.min.x,ce=G.max.y-G.min.y,ge=G.isBox3?G.max.z-G.min.z:1,Se=G.min.x,Le=G.min.y,Ue=G.isBox3?G.min.z:0;else{const it=Math.pow(2,-O);he=Math.floor(et.width*it),ce=Math.floor(et.height*it),p.isDataArrayTexture?ge=et.depth:p.isData3DTexture?ge=Math.floor(et.depth*it):ge=1,Se=0,Le=0,Ue=0}F!==null?(Ee=F.x,He=F.y,nt=F.z):(Ee=0,He=0,nt=0);const ze=oe.convert(L.format),_t=oe.convert(L.type);let pe;L.isData3DTexture?(z.setTexture3D(L,0),pe=C.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(z.setTexture2DArray(L,0),pe=C.TEXTURE_2D_ARRAY):(z.setTexture2D(L,0),pe=C.TEXTURE_2D),l.activeTexture(C.TEXTURE0),l.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,L.flipY),l.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),l.pixelStorei(C.UNPACK_ALIGNMENT,L.unpackAlignment);const Tt=l.getParameter(C.UNPACK_ROW_LENGTH),Fe=l.getParameter(C.UNPACK_IMAGE_HEIGHT),Pt=l.getParameter(C.UNPACK_SKIP_PIXELS),Ot=l.getParameter(C.UNPACK_SKIP_ROWS),$t=l.getParameter(C.UNPACK_SKIP_IMAGES);l.pixelStorei(C.UNPACK_ROW_LENGTH,et.width),l.pixelStorei(C.UNPACK_IMAGE_HEIGHT,et.height),l.pixelStorei(C.UNPACK_SKIP_PIXELS,Se),l.pixelStorei(C.UNPACK_SKIP_ROWS,Le),l.pixelStorei(C.UNPACK_SKIP_IMAGES,Ue);const mn=p.isDataArrayTexture||p.isData3DTexture,We=L.isDataArrayTexture||L.isData3DTexture;if(p.isDepthTexture){const it=B.get(p),Zt=B.get(L),Ye=B.get(it.__renderTarget),jt=B.get(Zt.__renderTarget);l.bindFramebuffer(C.READ_FRAMEBUFFER,Ye.__webglFramebuffer),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let gn=0;gn<ge;gn++)mn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B.get(p).__webglTexture,O,Ue+gn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B.get(L).__webglTexture,fe,nt+gn)),C.blitFramebuffer(Se,Le,he,ce,Ee,He,he,ce,C.DEPTH_BUFFER_BIT,C.NEAREST);l.bindFramebuffer(C.READ_FRAMEBUFFER,null),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||p.isRenderTargetTexture||B.has(p)){const it=B.get(p),Zt=B.get(L);l.bindFramebuffer(C.READ_FRAMEBUFFER,V),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,k);for(let Ye=0;Ye<ge;Ye++)mn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,it.__webglTexture,O,Ue+Ye):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,it.__webglTexture,O),We?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Zt.__webglTexture,fe,nt+Ye):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Zt.__webglTexture,fe),O!==0?C.blitFramebuffer(Se,Le,he,ce,Ee,He,he,ce,C.COLOR_BUFFER_BIT,C.NEAREST):We?C.copyTexSubImage3D(pe,fe,Ee,He,nt+Ye,Se,Le,he,ce):C.copyTexSubImage2D(pe,fe,Ee,He,Se,Le,he,ce);l.bindFramebuffer(C.READ_FRAMEBUFFER,null),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else We?p.isDataTexture||p.isData3DTexture?C.texSubImage3D(pe,fe,Ee,He,nt,he,ce,ge,ze,_t,et.data):L.isCompressedArrayTexture?C.compressedTexSubImage3D(pe,fe,Ee,He,nt,he,ce,ge,ze,et.data):C.texSubImage3D(pe,fe,Ee,He,nt,he,ce,ge,ze,_t,et):p.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,fe,Ee,He,he,ce,ze,_t,et.data):p.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,fe,Ee,He,et.width,et.height,ze,et.data):C.texSubImage2D(C.TEXTURE_2D,fe,Ee,He,he,ce,ze,_t,et);l.pixelStorei(C.UNPACK_ROW_LENGTH,Tt),l.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Fe),l.pixelStorei(C.UNPACK_SKIP_PIXELS,Pt),l.pixelStorei(C.UNPACK_SKIP_ROWS,Ot),l.pixelStorei(C.UNPACK_SKIP_IMAGES,$t),fe===0&&L.generateMipmaps&&C.generateMipmap(pe),l.unbindTexture()},this.initRenderTarget=function(p){B.get(p).__webglFramebuffer===void 0&&z.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?z.setTextureCube(p,0):p.isData3DTexture?z.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?z.setTexture2DArray(p,0):z.setTexture2D(p,0),l.unbindTexture()},this.resetState=function(){W=0,H=0,Z=null,l.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(n),t.unpackColorSpace=je._getUnpackColorSpace()}}const La=new Ae,Rp=new El,ya=new Ae;class Cp extends Ml{constructor(n=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=n,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(n,t){return super.copy(n,t),this.element=n.element.cloneNode(!0),this}}const Gt=new Yt,Pp=new Yt;class Lp{constructor(n={}){const t=this;let i,a,r,o;const c={camera:{style:""},objects:new WeakMap},u=n.element!==void 0?n.element:document.createElement("div");u.style.overflow="hidden",this.domElement=u;const f=document.createElement("div");f.style.transformOrigin="0 0",f.style.pointerEvents="none",u.appendChild(f);const v=document.createElement("div");v.style.transformStyle="preserve-3d",f.appendChild(v),this.getSize=function(){return{width:i,height:a}},this.render=function(d,s){const R=s.projectionMatrix.elements[5]*o;s.view&&s.view.enabled?(f.style.transform=`translate( ${-s.view.offsetX*(i/s.view.width)}px, ${-s.view.offsetY*(a/s.view.height)}px )`,f.style.transform+=`scale( ${s.view.fullWidth/s.view.width}, ${s.view.fullHeight/s.view.height} )`):f.style.transform="",d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),s.parent===null&&s.matrixWorldAutoUpdate===!0&&s.updateMatrixWorld();let U,S;s.isOrthographicCamera&&(U=-(s.right+s.left)/2,S=(s.top+s.bottom)/2);const w=s.view&&s.view.enabled?s.view.height/s.view.fullHeight:1,E=s.isOrthographicCamera?`scale( ${w} )scale(`+R+")translate("+g(U)+"px,"+g(S)+"px)"+h(s.matrixWorldInverse):`scale( ${w} )translateZ(`+R+"px)"+h(s.matrixWorldInverse),m=(s.isPerspectiveCamera?"perspective("+R+"px) ":"")+E+"translate("+r+"px,"+o+"px)";c.camera.style!==m&&(v.style.transform=m,c.camera.style=m),T(d,d,s)},this.setSize=function(d,s){i=d,a=s,r=i/2,o=a/2,u.style.width=d+"px",u.style.height=s+"px",f.style.width=d+"px",f.style.height=s+"px",v.style.width=d+"px",v.style.height=s+"px"};function g(d){return Math.abs(d)<1e-10?0:d}function h(d){const s=d.elements;return"matrix3d("+g(s[0])+","+g(-s[1])+","+g(s[2])+","+g(s[3])+","+g(s[4])+","+g(-s[5])+","+g(s[6])+","+g(s[7])+","+g(s[8])+","+g(-s[9])+","+g(s[10])+","+g(s[11])+","+g(s[12])+","+g(-s[13])+","+g(s[14])+","+g(s[15])+")"}function _(d){const s=d.elements;return"translate(-50%,-50%)"+("matrix3d("+g(s[0])+","+g(s[1])+","+g(s[2])+","+g(s[3])+","+g(-s[4])+","+g(-s[5])+","+g(-s[6])+","+g(-s[7])+","+g(s[8])+","+g(s[9])+","+g(s[10])+","+g(s[11])+","+g(s[12])+","+g(s[13])+","+g(s[14])+","+g(s[15])+")")}function b(d){d.isCSS3DObject&&(d.element.style.display="none");for(let s=0,R=d.children.length;s<R;s++)b(d.children[s])}function T(d,s,R,U){if(d.visible===!1){b(d);return}if(d.isCSS3DObject){const S=d.layers.test(R.layers)===!0,w=d.element;if(w.style.display=S===!0?"":"none",S===!0){d.onBeforeRender(t,s,R);let E;d.isCSS3DSprite?(Gt.copy(R.matrixWorldInverse),Gt.transpose(),d.rotation2D!==0&&Gt.multiply(Pp.makeRotationZ(d.rotation2D)),d.matrixWorld.decompose(La,Rp,ya),Gt.setPosition(La),Gt.scale(ya),Gt.elements[3]=0,Gt.elements[7]=0,Gt.elements[11]=0,Gt.elements[15]=1,E=_(Gt)):E=_(d.matrixWorld);const D=c.objects.get(d);if(D===void 0||D.style!==E){w.style.transform=E;const m={style:E};c.objects.set(d,m)}w.parentNode!==v&&v.appendChild(w),d.onAfterRender(t,s,R)}}for(let S=0,w=d.children.length;S<w;S++)T(d.children[S],s,R)}}}const yp=""+new URL("batch-export-Cub670j5.webp",import.meta.url).href,Up=`<article class="support-letter">
  <header class="support-author">
    <img width="64" height="64" alt="飞雪一文字的头像">
    <div><h2 tabindex="-1">支持作者</h2><span>飞雪一文字 · KindleComics 开发者</span></div>
  </header>
  <div class="support-note">
    <p>大家好，我是 飞雪一文字，小马鹿kindle漫画库（kindleComics） 的开发者。</p>
    <p>kindleComics 是一款免费开源的漫画应用，主要致力于让用户能够更方便的获取漫画并保存到自己的电子书上来阅读。<br>我负责在 Windows、macOS、Docker平台 上开发与维护这款应用，以及它的宣传网站、发布新版本和相关配套工具。</p>
    <p>捐赠将用于支付 AI 订阅、网站托管、应用分发，以及 作者的零食。 您的鼓励会是我继续推动项目的重要动力。kindleComics 将始终保持免费开源。如果它对您有所帮助，欢迎支持请我喝可乐哈。</p>
  </div>
</article>
<section class="support-menu" aria-label="捐赠选项">
  <button type="button" data-amount="5" aria-haspopup="dialog"><span class="support-food" aria-hidden="true">🥤</span><span>请作者喝可乐</span><strong>¥5</strong></button>
  <button type="button" data-amount="15" aria-haspopup="dialog"><span class="support-food" aria-hidden="true">🍨</span><span>请作者喝奶昔</span><strong>¥15</strong></button>
  <button type="button" data-amount="30" aria-haspopup="dialog"><span class="support-food" aria-hidden="true">🍗</span><span>请作者吃肯德基</span><strong>¥30</strong></button>
</section>
<dialog class="support-payment" aria-labelledby="support-payment-title">
  <form method="dialog"><button class="support-close" aria-label="关闭收款码" autofocus>×</button></form>
  <h2 id="support-payment-title"></h2>
  <p class="support-recipient">小马鹿</p>
  <div class="support-methods" role="group" aria-label="支付方式">
    <button type="button" data-method="alipay" aria-pressed="true">支付宝</button>
    <button type="button" data-method="wechat" aria-pressed="false">微信支付</button>
  </div>
  <img class="support-qr" width="464" height="464" alt="">
  <p class="support-scan" aria-live="polite"></p>
  <p class="support-payment-note">请在支付 App 中核对收款人和金额。</p>
  <a class="support-save" download>保存收款码</a>
</dialog>
`,Dp=""+new URL("author-avatar-Dmuig_va.webp",import.meta.url).href,Ip=""+new URL("alipay-5-CwgQgaBT.png",import.meta.url).href,Np=""+new URL("alipay-15-CNhOLLJd.png",import.meta.url).href,Fp=""+new URL("alipay-30-LkcYQN-5.png",import.meta.url).href,Op=""+new URL("wechat-5-_P_19GmW.png",import.meta.url).href,Bp=""+new URL("wechat-15-DzgH8Mpz.png",import.meta.url).href,Gp=""+new URL("wechat-30-OWMYcXFg.png",import.meta.url).href,kp={alipay:{label:"支付宝",codes:{5:Ip,15:Np,30:Fp}},wechat:{label:"微信支付",codes:{5:Op,15:Bp,30:Gp}}};function Hp(){const e=document.createElement("template");e.innerHTML=Up;const[n,t,i]=e.content.children;n.querySelector("img").src=Dp;const a=i.querySelector("h2"),r=i.querySelector(".support-qr"),o=i.querySelector(".support-scan"),c=i.querySelector(".support-save"),u=i.querySelectorAll("[data-method]");let f=r,v,g;function h(_){const{label:b,codes:T}=kp[_];for(const R of u)R.setAttribute("aria-pressed",String(R.dataset.method===_));const d=T[v],s=r.cloneNode();s.alt=`小马鹿的 ${b} ¥${v} 收款码`,s.src=d,f.replaceWith(s),f=s,c.href=d,c.download=`小马鹿-${b}-${v}元.png`,o.textContent=`使用${b}扫码，或保存图片后在 App 中识别。`}for(const _ of u)_.addEventListener("click",()=>h(_.dataset.method));for(const _ of t.querySelectorAll("[data-amount]"))_.addEventListener("click",()=>{g=_,v=_.dataset.amount,a.textContent=`${_.children[1].textContent} · ¥${v}`,h("alipay"),i.showModal()});return i.addEventListener("close",()=>g==null?void 0:g.focus({preventScroll:!0})),{letter:n,menu:t,payment:i}}const Vp=".support-author{display:flex;align-items:center;gap:14px;margin-bottom:15px}.support-author img{flex:none;object-fit:cover;border:1px solid #845d4e;border-radius:10px}.support-author h2{margin:0 0 4px;line-height:1.1}.support-author span{font-size:13px;font-weight:700}.support-note p{margin:0 0 .78em;line-height:1.62}.support-note p:last-child{margin-bottom:0}.support-menu{display:grid;gap:10px;align-content:start}.support-menu button{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;padding:10px 12px;color:#34252c;background:var(--snack);border:1px solid #885a53;border-radius:7px;box-shadow:0 2px #885a53;cursor:pointer;text-align:left;font:inherit;font-weight:750}.support-menu button:nth-child(1){--snack: #f9d1be}.support-menu button:nth-child(2){--snack: #f7dfad}.support-menu button:nth-child(3){--snack: #f1c8d6}.support-menu button:hover{filter:brightness(1.04)}.support-menu strong{font-size:1.1em}.support-food{font-size:1.2em;line-height:1}.support-payment{box-sizing:border-box;position:fixed;top:0;right:0;bottom:0;left:0;width:min(380px,calc(100vw - 24px));max-height:94vh;max-height:94dvh;padding:22px 17px 18px;color:#332430;background:#fffaed;border:2px solid #654438;border-radius:13px;box-shadow:0 5px #654438,0 14px 40px #26192045;overflow:auto;text-align:center}.support-payment::backdrop{background:#211825a6}.support-payment form{position:absolute;top:7px;right:7px;margin:0}.support-close{display:grid;place-items:center;width:33px;height:33px;padding:0;font:inherit;font-size:23px;line-height:1;color:inherit;background:#fff4dc;border:1px solid #8f6958;border-radius:50%;cursor:pointer}.support-payment h2{margin:8px 24px 4px;font-size:19px;line-height:1.25}.support-recipient{margin:0 0 10px;font-weight:700}.support-methods{display:flex;justify-content:center;gap:7px;margin-bottom:10px}.support-methods button,.support-save{color:#332430;background:#fff2d7;border:1px solid #a8846e;border-radius:5px;padding:5px 10px;font:inherit;font-weight:700;cursor:pointer}.support-methods [aria-pressed=true]{background:#275da8;border-color:#275da8;color:#fff}.support-methods [data-method=wechat][aria-pressed=true]{background:#17663f;border-color:#17663f}.support-qr{display:block;width:min(248px,100%);height:auto;aspect-ratio:1;margin:0 auto;background:#fff}.support-scan,.support-payment-note{margin:7px 0;font-size:13px}.support-save{display:inline-block;margin-top:4px;text-decoration:none}",zp="#332430";function Wp(e){const n=e.getContext("2d"),{width:t,height:i}=e;n.fillStyle="#f6c56c",n.fillRect(0,0,t,i);function a(c,u,f=6){const v=new Path2D(c);u&&(n.fillStyle=u,n.fill(v)),f&&(n.lineJoin="round",n.lineCap="round",n.lineWidth=f,n.strokeStyle=zp,n.stroke(v))}function r(c,u,f,v,g,h=0){n.beginPath(),n.ellipse(c,u,f,v,h,0,Math.PI*2),n.fillStyle=g,n.fill()}const o=["#fce3a0","#f6a65a","#ffcf77","#e47e49"];for(let c=0;c<48;c++){const u=c*Math.PI*2/48,f=u+(c%3===0?.035:.087),v=[u,f].map(g=>[493+850*Math.cos(g),405+850*Math.sin(g)]);a(`M493 405 L${v[0].join(" ")} L${v[1].join(" ")} Z`,o[c%4],0)}for(let c=4;c<i;c+=8)for(let u=4;u<t;u+=8){const f=.35+1.6*Math.min(1,Math.hypot(u-405,c-337)/445);r(u,c,f,f,"#7d40233f")}a("M0 562 Q147 512 276 552 Q364 562 418 541 Q570 507 700 536 L700 625 H0Z","#d46845",0),a("M0 585 Q212 543 394 582 Q550 539 700 568 V625 H0Z","#a94a42",0),a("M212 322 Q227 355 255 357 Q227 362 212 390 Q207 367 175 357 Q207 352 212 322Z","#fff5d8",4),a("M193 508 Q201 528 218 530 Q202 532 193 552 Q186 535 169 530 Q186 526 193 508Z","#ffe1a2",3),a("M147 396 L170 402 M144 410 L159 412",null,3)}function Xp(){const e=document.createElement("canvas");e.width=128,e.height=64;const n=e.getContext("2d"),t=n.createImageData(e.width,e.height);for(let a=0;a<e.height;a++){const r=(.5-(a+.5)/e.height)*Math.PI;for(let o=0;o<e.width;o++){const c=((o+.5)/e.width-.5)*2*Math.PI,u=Math.cos(r)*Math.cos(c),f=Math.sin(r),v=Math.cos(r)*Math.sin(c),g=Math.max(0,-.34*u+.73*f+.59*v)**10,_=62+98*(Math.max(0,v)*.45+Math.max(0,-.68*f+.72*v)**3*.32)+144*g,b=(a*e.width+o)*4;t.data.set([_+5*g,_,_-9*g,255],b)}}n.putImageData(t,0,0);const i=new Pn(e);return i.colorSpace=hn,i.mapping=ai,i}function qp(e,n,t){const i=document.createElement("canvas");i.width=e*2,i.height=n*2;const a=i.getContext("2d");a.scale(2,2),a.fillStyle="#fff6e4",a.fillRect(0,0,e,n),a.fillStyle="#d3dce2";for(let o=n-25;o>0;o-=25)a.fillRect(0,o,e,.85);a.fillStyle="#efc3b4",a.fillRect(t,0,1.3,n);const r=new Pn(i);return r.colorSpace=hn,r}function Yp(e){const n=new vt,t=new Lt({color:12763072,metalness:.67,roughness:.33,envMap:Xp(),envMapIntensity:1.05}),i=new Lt({color:6119523,metalness:.39,roughness:.4}),a=t.clone();a.color.set(14736603);const r=new Lt({color:14933720,roughness:.91,emissive:16777215,emissiveIntensity:.5});function o(u,f,v,g,h){const _=new ct(u,f);return _.position.set(v,g,h),_.castShadow=!0,_.receiveShadow=!0,n.add(_),_}function c(u,f,v){var y;for(const P of n.children)P.geometry.dispose();n.clear(),(y=r.map)==null||y.dispose();const g=u<400,h=g?12:23,_=g?38:46,b=u-2*h,T=f-_,d=new Tl(e(b,T,4)),s=d.attributes.uv;for(let P=0;P<s.count;P++)s.setXY(P,s.getX(P)/b+.5,s.getY(P)/T+.5);r.map=qp(b,T,g?9:24),r.emissiveMap=r.map,r.needsUpdate=!0;const R=o(d,r,0,g?-5:-4,v+.35);R.castShadow=!1;const U=Math.round(u*.215),S=g?28:33,w=f/2-S/2-(g?2:5),E=new pn(e(U,S,6),{depth:2.3,bevelSize:1.5,bevelThickness:1.1,bevelSegments:3}),D=o(E,t,0,w-2,v+4.8);D.rotation.x=.19;const m=o(new oi(3.9,3.9,U*.94,24),i,0,w+S/2-2,v+4.4);m.rotation.z=Math.PI/2;const M=o(new oi(1.45,1.45,U*.91,16),t,0,w-S/2-1.5,v+3.6);M.rotation.z=Math.PI/2;for(const P of[-1,1]){const N=o(new oi(2.8,3.25,1.45,24),a,P*U*.36,w+3.2,v+9);N.rotation.x=Math.PI/2+.19}}return{group:n,resize:c}}function Kp(){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),t=n.createImageData(e.width,e.height);let i=82;for(let r=0;r<t.data.length;r+=4){i=Math.imul(i,1664525)+1013904223>>>0;const o=107+(i>>>26);t.data.set([o,o,o,255],r)}n.putImageData(t,0,0);const a=new Pn(e);return a.wrapS=a.wrapT=Za,a}function Ua(e,n,t){const i=-e/2,a=e/2,r=-n/2,o=n/2,c=new An;return c.moveTo(i+t,r),c.lineTo(a-t,r),c.quadraticCurveTo(a,r,a,r+t),c.lineTo(a,o-t),c.quadraticCurveTo(a,o,a-t,o),c.lineTo(i+t,o),c.quadraticCurveTo(i,o,i,o-t),c.lineTo(i,r+t),c.quadraticCurveTo(i,r,i+t,r),c}function $p(e,n){const t=new vt,i=e.classList.contains("cover"),a=e.classList.contains("clipboard")?Yp(Ua):null,r=i?16:e.classList.contains("detail-frame")?13:11,o=new Xt({emissiveIntensity:.18,shininess:23,specular:3683893,bumpMap:n,bumpScale:.22}),c=new bn,u=new bn,f=new bn;let v,g,h;function _(){const b=e.offsetWidth,T=e.offsetHeight;if(!b||!T||b===v&&T===g)return;const d=getComputedStyle(e),s=d.getPropertyValue("--surface").trim(),R=d.getPropertyValue("--edge").trim();o.color.set(s),o.emissive.set(s),c.color.set(i?15122571:R),u.color.set(i?16771259:s),f.color.set(i?16178610:s),v=b,g=T;for(const w of[...t.children])w!==(a==null?void 0:a.group)&&(w.geometry.dispose(),t.remove(w));const U=parseFloat(d.borderTopRightRadius);function S(w,E,D,m,M){const y=Ua(b-2*w,T-2*w,U-w),P=new pn(y,{depth:D,bevelEnabled:!0,bevelThickness:E,bevelSize:E,bevelSegments:3,curveSegments:9}),N=P.getAttribute("uv");for(let V=0;V<N.count;V++)N.setXY(V,N.getX(V)/123,N.getY(V)/123);const q=new ct(P,M);return q.position.z=m,q.castShadow=!0,q.receiveShadow=!0,t.add(q),q}S(2.65,1.45,r-7,1.5,[c,c]),S(2,.5,2.5,r-5.1,[f,f]),h=S(1.6,1.6,1.5,r-3.1,[o,u]),a&&(a.resize(b,T,r),t.add(a.group))}return{group:t,height:r,resize:_,get surface(){return h}}}function Zp(){const e=Kp();return n=>$p(n,e)}const In=3400,jp=68,fi=1650;function Qp(e,n){const t=(e-n*jp)/1e3,i=790+n*13,a=Math.sqrt(2*i/In),r=n%2?-1:1;if(t<a){const u=Math.max(0,t),f=u/a;return{height:i-In*u**2/2,tilt:r*(.23-.17*f),twist:r*.14*(1-f),drift:r*35*(1-f)}}let o=t-a,c=In*a*.23;for(let u=0;u<2;u++){const f=2*c/In;if(o<f){const v=o/f;return{height:c*o-In*o**2/2,tilt:r*(u===0?.06*Math.cos(Math.PI*v):-.06+.033*v),twist:0,drift:0}}o-=f,c*=.28}return{height:0,tilt:r*-.027*Math.max(0,1-o/.085),twist:0,drift:0}}const Jp=""+new URL("mascot-talk-left-MdvkJM_m.webp",import.meta.url).href,eh=""+new URL("mascot-talk-center-DXHni-Ut.webp",import.meta.url).href,th=""+new URL("mascot-talk-right-BJF4MwVo.webp",import.meta.url).href,nh=""+new URL("mascot-joy-right-PqUzeeMV.webp",import.meta.url).href,ih=""+new URL("mascot-explain-left-BBFntz1n.webp",import.meta.url).href,rh=""+new URL("mascot-explain-center-qzpxVpg3.webp",import.meta.url).href,ah=""+new URL("mascot-explain-right-BmKZO3VL.webp",import.meta.url).href,Gi=[Jp,ah,eh,nh,th,ih,rh];function oh(e){const n=new Map;let t=e,i=0,a=null;function r(f){if(n.has(f))return n.get(f);const v=new Image(406,368);v.alt="",v.className=e.className,v.fetchPriority="low",v.src=Gi[f];const g=v.decode().then(()=>v,()=>(n.delete(f),null)),h={image:v,decoded:g};return n.set(f,h),h}async function o(){for(let f=0;f<Gi.length;f++)await r(f).decoded}function c(){a=r(i),a.image.fetchPriority="high"}async function u(f){if(!a)return;const v=await a.decoded;f()&&(v&&(t.replaceWith(v),t=v),i=(i+1)%Gi.length,a=null)}return{preload:o,stage:c,reveal:u}}const sh=""+new URL("02-esrgan-DUtgcXOq.webp",import.meta.url).href,lh=""+new URL("02-manga-Dc93yJIv.webp",import.meta.url).href,ch=""+new URL("02-original-D38MxfPw.webp",import.meta.url).href,dh=""+new URL("03-esrgan-DjHfSGoW.webp",import.meta.url).href,fh=""+new URL("03-manga-i7pFKKWV.webp",import.meta.url).href,uh=""+new URL("03-original-C74u28zL.webp",import.meta.url).href,ph=""+new URL("47-manga-oOmHbsN6.webp",import.meta.url).href,hh=""+new URL("47-original-BIkwJOC4.webp",import.meta.url).href,mh=""+new URL("48-manga-CVYnHJM9.webp",import.meta.url).href,gh=""+new URL("48-original-BEer4abH.webp",import.meta.url).href,_h=""+new URL("upscale-before-DD8fRLZU.webp",import.meta.url).href,vh=""+new URL("upscale-after-BVwlOr22.webp",import.meta.url).href,ki=Object.assign({".local-art/upscale/02-esrgan.webp":sh,".local-art/upscale/02-manga.webp":lh,".local-art/upscale/02-original.webp":ch,".local-art/upscale/03-esrgan.webp":dh,".local-art/upscale/03-manga.webp":fh,".local-art/upscale/03-original.webp":uh,".local-art/upscale/47-manga.webp":ph,".local-art/upscale/47-original.webp":hh,".local-art/upscale/48-manga.webp":mh,".local-art/upscale/48-original.webp":gh}),xh={manga:"MangaJaNai 2×",esrgan:"Real-ESRGAN 4×"};function ni(e,n){const t=`.local-art/upscale/${String(e).padStart(2,"0")}`;return{page:e,ratio:n,original:ki[`${t}-original.webp`],manga:ki[`${t}-manga.webp`],esrgan:ki[`${t}-esrgan.webp`]}}const Zi=[[ni(2,913/1500),ni(3,938/1477)],[ni(47,738/1200),ni(48,789/1200)]].map(e=>e.filter(n=>n.original&&n.manga)).filter(e=>e.length);Zi.length||Zi.push([{ratio:410/230,original:_h,manga:vh}]);function Sh(){return yo({spreads:Zi,labels:xh,fallbackTitle:"神奈川冲浪里"})}function yo({spreads:e,labels:n,fallbackTitle:t,sourceLabel:i="原图",reverseSpread:a=!1}){const r=document.querySelector("#comparison-template").content.firstElementChild.cloneNode(!0),o=r.querySelector(".comparison-zoom"),c=r.querySelector(".comparison-spread"),u=r.querySelector(".comparison-split"),f=r.querySelector('[data-layer="original"]'),v=r.querySelector('[data-layer="enhanced"]'),g=r.querySelector("[data-model-label]"),h=r.querySelector(".comparison-models"),_=Object.keys(n),b=_.length>1?_.map(q=>{const V=document.createElement("button");return V.type="button",V.dataset.model=q,V.textContent=n[q],h.append(V),V}):[];h.hidden=!b.length,r.querySelector("[data-source-label]").textContent=i;const T=r.querySelector(".comparison-pager"),d=T.querySelector("span"),s=T.querySelectorAll("button"),R=matchMedia("(min-width: 1024px) and (min-aspect-ratio: 4/3)"),U=e.flatMap(q=>q.map(V=>[V]));let S=e[0][0],w=_[0],E,D,m=!1;function M(){c.style.setProperty("--split",`${u.value}%`),u.setAttribute("aria-valuetext",`${i}占 ${u.value}%`)}function y(q,V,k){const W=n[k]??i,H=V.reduce((Q,de)=>Q+de.ratio,0),Z=a?[...V].reverse():V;q.replaceChildren(...Z.map(Q=>{const de=new Image;return de.alt=`${Q.page?`第 ${Q.page} 页`:t} · ${W}`,de.decoding="async",de.draggable=!1,de.style.width=`${Q.ratio/H*100}%`,de.src=Q[k],de}))}function P(){return R.matches?e:U}function N(){const q=P(),V=q.findIndex(Q=>Q.includes(S)),k=q[V],W=_.filter(Q=>k.every(de=>de[Q])),H=W.includes(w)?w:W[0],Z=k.reduce((Q,de)=>Q+de.ratio,0);c.style.setProperty("--spread-ratio",Z),r.dataset.pageCount=k.length,g.textContent=n[H],T.hidden=q.length===1,d.textContent=k.length===2?`第 ${k[0].page}–${k[1].page} 页`:`第 ${k[0].page} 页`;for(const Q of s)Q.setAttribute("aria-disabled",String(!q[V+Number(Q.dataset.page)]));for(const Q of b){const de=!W.includes(Q.dataset.model);Q.disabled=de,Q.title=de?"这组样页未提供该模型的结果":"",Q.setAttribute("aria-pressed",String(Q.dataset.model===H))}if(E!==k){const Q=a?k.at(-1):k[0];u.value=Math.round(50*Q.ratio/Z),M(),m&&y(f,k,"original")}m&&(E!==k||D!==H)&&y(v,k,H),m&&(E=k,D=H)}u.addEventListener("input",M),R.addEventListener("change",N);for(const q of b)q.addEventListener("click",()=>{w=q.dataset.model,N()});for(const q of s)q.addEventListener("click",()=>{const V=P(),k=V.findIndex(H=>H.includes(S)),W=V[k+Number(q.dataset.page)];W&&([S]=W,N())});return N(),{frame:r,zoom:o,prepare(){m||(m=!0,N())}}}const bh=""+new URL("14-original-CFo98BGs.webp",import.meta.url).href,Eh=""+new URL("14-translated-BJBueG3v.webp",import.meta.url).href,Mh=""+new URL("15-original-C5dkGBKm.webp",import.meta.url).href,Th=""+new URL("15-translated-CieMayaQ.webp",import.meta.url).href,wh=""+new URL("16-original-Dry7oF-j.webp",import.meta.url).href,Ah=""+new URL("16-translated-C2rPpQ8t.webp",import.meta.url).href,Rh=""+new URL("17-original-CRS52Ya9.webp",import.meta.url).href,Ch=""+new URL("17-translated-DT9fd0DQ.webp",import.meta.url).href,Ph=""+new URL("18-original-Cg5fa_6Q.webp",import.meta.url).href,Lh=""+new URL("18-translated-Vq5a8c-q.webp",import.meta.url).href,yh=""+new URL("19-original-DV1aXktS.webp",import.meta.url).href,Uh=""+new URL("19-translated-DmyXJlfS.webp",import.meta.url).href,Dh=""+new URL("20-original-DCuBxRt8.webp",import.meta.url).href,Ih=""+new URL("20-translated-9ZDA6MHE.webp",import.meta.url).href,Nh=""+new URL("21-original-Ceo_kA-7.webp",import.meta.url).href,Fh=""+new URL("21-translated-C_PuWvc5.webp",import.meta.url).href,Oh=""+new URL("analysis-layers-B0CUFQ_q.webp",import.meta.url).href,Bh=""+new URL("glossary-BxwP0uiM.webp",import.meta.url).href,Gh=""+new URL("shortcuts-BJZ-pTKZ.webp",import.meta.url).href,kh=""+new URL("typesetting-QRA4wu4C.webp",import.meta.url).href,Hh=""+new URL("watermark-rB4fdMlh.webp",import.meta.url).href,Vh=""+new URL("translation-editor-BsENheLS.webp",import.meta.url).href;function Uo(e,{navigation:n,screenshot:t}){const i=document.querySelector("#feature-deck-template").content.firstElementChild.cloneNode(!0),a=i.querySelector(".feature-index"),r=i.querySelector(".feature-card"),o=i.querySelector(".feature-image"),c=i.querySelector(".feature-caption strong"),u=i.querySelector(".feature-caption span"),f=i.querySelector(".comparison-zoom"),v=matchMedia("(prefers-reduced-motion: reduce)");a.setAttribute("aria-label",n);let g,h;const _=e.map(([T],d)=>{const s=document.createElement("button");return s.type="button",s.textContent=T,s.addEventListener("click",()=>b(d,!0)),a.append(s),s});function b(T,d=!1){if(g===T)return;g=T;const[s,R,U]=e[T];if(c.textContent=s,u.textContent=R,_.forEach((S,w)=>S.setAttribute("aria-pressed",String(w===T))),o.replaceChildren(),U){const S=new Image;S.decoding="async",S.alt=`${s} · ${t}`,S.src=U,o.append(S)}o.hidden=!U,d&&!v.matches&&(h==null||h.cancel(),h=r.animate([{transform:"translateX(14px) rotate(1.4deg)"},{transform:"none"}],{duration:230,easing:"ease-out"}))}return{frame:i,zoom:f,prepare:()=>{g===void 0&&b(Math.max(0,e.findIndex(([,,T])=>T)))}}}const zh=Object.assign({".local-art/translation/14-original.webp":bh,".local-art/translation/14-translated.webp":Eh,".local-art/translation/15-original.webp":Mh,".local-art/translation/15-translated.webp":Th,".local-art/translation/16-original.webp":wh,".local-art/translation/16-translated.webp":Ah,".local-art/translation/17-original.webp":Rh,".local-art/translation/17-translated.webp":Ch,".local-art/translation/18-original.webp":Ph,".local-art/translation/18-translated.webp":Lh,".local-art/translation/19-original.webp":yh,".local-art/translation/19-translated.webp":Uh,".local-art/translation/20-original.webp":Dh,".local-art/translation/20-translated.webp":Ih,".local-art/translation/21-original.webp":Nh,".local-art/translation/21-translated.webp":Fh,".local-art/translation/analysis-layers.webp":Oh,".local-art/translation/glossary.webp":Bh,".local-art/translation/shortcuts.webp":Gh,".local-art/translation/typesetting.webp":kh,".local-art/translation/watermark.webp":Hh}),ui=e=>zh[`.local-art/translation/${e}.webp`],Wh=[["watermark","批量去水印","用画笔标记水印，选定页码范围后批量应用修复。"],["shortcuts","自定义快捷键","给撤销、保存草稿和常用编辑工具录入自己习惯的按键。"],["glossary","术语表一键更名","在术语表中修改统一译名，将改动应用到已绑定的对白，统一角色名称。"],["typesetting","拖拽排版","拖拽排版框调整译文位置，拆分或合并对话框，再按需修改字体、字号和描边。"],["analysis-layers","分析图层与模型","用右侧工具栏单独查看或叠加分析图层，并快速切换各类分析模型。"]];function Xh(){const e=[];for(let i=14;i<=20;i+=2){const a=[i,i+1].map(r=>({page:r,ratio:.705,original:ui(`${r}-original`),translated:ui(`${r}-translated`)})).filter(({original:r,translated:o})=>r&&o);a.length&&e.push(a)}if(!e.length)return null;const n=yo({spreads:e,labels:{translated:"简体中文"},sourceLabel:"日文原图",reverseSpread:!0});n.frame.classList.add("translation-comparison");const t=document.createElement("span");return t.className="translation-sample",t.textContent="罗德岛厨房 TIDBITS · 卷 2",n.frame.querySelector(".comparison-toolbar").prepend(t),n}function qh(){const e=Wh.map(([n,t,i])=>[t,i,ui(n)]);return ui("watermark")||e.unshift(["文字与排版","校对译文，调整对话框位置、字体和排版。",Vh]),Uo(e,{navigation:"翻译编辑器功能",screenshot:"编辑器截图"})}const Yh=""+new URL("reader-Bsm4sFai.mp4",import.meta.url).href,Kh=""+new URL("reader-B87fkCqZ.webp",import.meta.url).href,$h=""+new URL("real-shelf-U2_PJCUP.mp4",import.meta.url).href,Zh=""+new URL("real-shelf-CBI5Tia5.webp",import.meta.url).href,jh=""+new URL("simple-shelf-DuhK3XFn.mp4",import.meta.url).href,Qh=""+new URL("simple-shelf-Anx--rDL.webp",import.meta.url).href,Jh=""+new URL("library-D3S_If6n.webp",import.meta.url).href,em=""+new URL("real-shelf-yLQiqh9C.webp",import.meta.url).href,tm=""+new URL("reading-original-B2p949GV.webp",import.meta.url).href,nm=Object.assign({".local-art/shelf-videos/reader.mp4":Yh,".local-art/shelf-videos/reader.webp":Kh,".local-art/shelf-videos/real-shelf.mp4":$h,".local-art/shelf-videos/real-shelf.webp":Zh,".local-art/shelf-videos/simple-shelf.mp4":jh,".local-art/shelf-videos/simple-shelf.webp":Qh}),Da=e=>nm[`.local-art/shelf-videos/${e}`],Ia=[["simple-shelf","简约书架","按封面浏览漫画，筛选书库、查看阅读进度，接着上次读。",Jh],["real-shelf","拟物书架","像逛实体书架一样找书，看书脊、切换书柜，再从架上抽出一册。",em],["reader","漫画阅读器","可切换单页、双页和连续滚动，按需要调整阅读方向和翻页效果。",tm]];function im(){const e=document.querySelector("#shelf-video-template").content.firstElementChild.cloneNode(!0),n=e.querySelector("nav"),t=e.querySelector("img"),i=e.querySelector("video"),a=e.querySelector(".shelf-play"),r=e.querySelector(".comparison-zoom"),o=e.querySelector("figcaption strong"),c=e.querySelector("figcaption span"),u=e.querySelector(".shelf-video-error");let f,v;const g=Ia.map(([,b],T)=>{const d=document.createElement("button");return d.type="button",d.textContent=b,d.addEventListener("click",()=>_(T)),n.append(d),d});function h(){i.hasAttribute("src")&&(i.pause(),i.removeAttribute("src"),i.load()),i.hidden=!0,t.hidden=!1,a.hidden=!v,u.hidden=!0}function _(b){if(f===b)return;f=b;const[T,d,s,R]=Ia[b];v=Da(`${T}.mp4`),h(),o.textContent=d,c.textContent=s,t.src=Da(`${T}.webp`)??R,i.poster=t.src,i.setAttribute("aria-label",`${d}演示`),a.setAttribute("aria-label",`播放${d}演示`),g.forEach((U,S)=>U.setAttribute("aria-pressed",String(S===b)))}return a.addEventListener("click",()=>{u.hidden=!0,i.src=v,i.hidden=!1,t.hidden=!0,a.hidden=!0,i.focus({preventScroll:!0}),i.play().catch(()=>{})}),i.addEventListener("error",()=>{if(!i.hasAttribute("src"))return;const b=document.activeElement===i;h(),u.hidden=!1,b&&a.focus({preventScroll:!0})}),{frame:e,zoom:r,prepare:()=>{f===void 0&&_(0)},pause:()=>i.pause()}}const rm=""+new URL("browse-BlsyI86A.webp",import.meta.url).href,am=""+new URL("builtin-Bz24JpJU.webp",import.meta.url).href,om=""+new URL("import-CEhchazC.webp",import.meta.url).href,sm=""+new URL("mihon-DL_FnGsH.webp",import.meta.url).href,lm=""+new URL("read-B2XLHJGA.webp",import.meta.url).href,cm=""+new URL("search-IzvZS8wj.webp",import.meta.url).href,dm=""+new URL("subscribe-CxTNVfEj.webp",import.meta.url).href,fm=""+new URL("online-sources-CmXk_yyi.webp",import.meta.url).href,um=Object.assign({".local-art/sources/browse.webp":rm,".local-art/sources/builtin.webp":am,".local-art/sources/import.webp":om,".local-art/sources/mihon.webp":sm,".local-art/sources/read.webp":lm,".local-art/sources/search.webp":cm,".local-art/sources/subscribe.webp":dm}),pm=[["builtin","内置站点","应用内置 Komiic、KXO、漫画狗等常用来源。按站点要求登录后，可下载有权限的卷或章节。"],["mihon","Mihon 扩展","添加自定义的 Mihon 扩展仓库，也可以导入扩展 APK，接入更多漫画来源。"],["browse","在线浏览","按来源浏览热门和最新漫画，也可以打开收藏或订阅通知。",fm],["search","跨站搜索","选择「全部来源」后输入书名，一次搜索已配置且可搜索的站点，结果按来源分组。"],["subscribe","订阅下载","从卷话目录直接阅读或下载，也能订阅更新，选择自动下载新卷、新话或两者。"],["read","在线阅读","在卷话目录点「在线阅读」即可打开漫画。示例展示了阅读器的双页画面。"],["import","自动入库","下载完成后自动导入书库。可在任务页查看进度，完成后直接去书库整理。"]];function hm(){const e=pm.map(([t,i,a,r])=>[i,a,um[`.local-art/sources/${t}.webp`]??r]),n=Uo(e,{navigation:"在线下载功能",screenshot:"在线下载截图"});return n.frame.classList.add("sources-deck"),n}const Do=new Ae(-790,1680,1380);function mm(e){const n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),e.append(n);const t=n.getContext("2d"),i=new Ae,a=new Ae,r=Do.clone().normalize();let o,c,u;function f(g,h,_){c=n.width=Math.ceil(g/2),u=n.height=Math.ceil(h/2),o=_}function v(g,h){t.clearRect(0,0,c,u);function _(y){i.project(g);const P=(i.x+1)*c/2,N=(1-i.y)*u/2;y===0?t.moveTo(P,N):t.lineTo(P,N)}function b(){const{object:y,lift:P}=h,N=P.width/2,q=P.height/2;[[-N,-q],[N,-q],[N,q],[-N,q]].forEach(([V,k],W)=>{i.set(V,k,0).applyMatrix4(y.matrixWorld),_(W)}),t.closePath()}let T=0;if(h){a.set(0,0,1).applyQuaternion(h.object.quaternion),T=a.dot(r);const y=.93+.07*Math.max(0,T/r.z);h.object.element.style.setProperty("--shot-exposure",y)}let d=!1;function s(y,P,N,q,V){[[y,N],[P,N],[P,q],[y,q]].forEach(([W,H],Z)=>{if(i.set(W-H*V,H,5),d){const Q=(a.dot(h.object.position)-a.dot(i))/T;i.addScaledVector(r,Q)}_(Z)}),t.closePath()}const R=o?650:1200,U=o?90:260,S=Math.floor((g.position.x-3300)/R)*R+U,w=g.position.x+3600,E=.62,D=-430,m=3100;function M(){t.beginPath();for(let y=S;y<w;y+=R)s(y+42,y+R-26,D,m,E);t.filter=o?"blur(5.5px)":"blur(9px)",t.fillStyle="#fff3bd77",t.fill(),t.beginPath();for(let y=S;y<w;y+=R)s(y-16,y+29,D,m,E);s(S-R,w+R,430,472,E),t.filter=o?"blur(3px)":"blur(5px)",t.fillStyle="#492b5462",t.fill(),t.filter="none"}if(!h){M();return}t.save(),t.beginPath(),t.rect(0,0,c,u),b(),t.clip("evenodd"),M(),t.restore(),T>.18&&(t.save(),t.beginPath(),b(),t.clip(),d=!0,t.globalAlpha=Math.min(1,(T-.18)/.26),M(),t.restore())}return{resize:f,render:v}}const gm=""+new URL("latte-surface-D89zEUiJ.webp",import.meta.url).href,_m=""+new URL("coast-BPomhLTW.jpg",import.meta.url).href,Na=""+new URL("bridge-C4BTFDY9.jpg",import.meta.url).href,Fa=""+new URL("wave-DXKi0v4c.jpg",import.meta.url).href,Oa=""+new URL("mountain-CmTRU9rP.jpg",import.meta.url).href,tn=274/140;function Zn(e,n,t){return e.scale.setScalar(t*tn/n),e}function ht(e,n){const t=n.isMaterial?n:new bn({color:n}),i=new ct(e,t);return i.castShadow=i.receiveShadow=!0,i}function pi(e,n){const t=document.createElement("canvas");t.width=t.height=e,n(t.getContext("2d"),e);const i=new Pn(t);return i.colorSpace=hn,i.anisotropy=4,i}function ji(e,n){const t=ht(new bo(e.map(([i,a])=>new st(i,a)),52),n);return t.rotation.x=Math.PI/2,t}function Io(e,n,t,i){const a=document.createElement("canvas");a.width=480,a.height=680;const r=a.getContext("2d"),o=new Pn(a);o.colorSpace=hn;function c(u=[]){r.fillStyle="#fff5e0",r.fillRect(0,0,480,680),t(r,u),o.needsUpdate=!0,i()}return c(),Promise.all(n.map(u=>new Promise(f=>{const v=new Image;v.onload=()=>f(v),v.onerror=()=>f(null),v.src=u}))).then(c),o}function No(e,n,t,i,a,r){if(e.save(),e.beginPath(),e.rect(t,i,a,r),e.clip(),n){const o=Math.max(a/n.width,r/n.height),c=n.width*o,u=n.height*o;e.drawImage(n,t+(a-c)/2,i+(r-u)/2,c,u)}else e.fillStyle="#d8c5a3",e.fillRect(t,i,a,r);e.restore()}function vm(e){const n=new vt,t=135*tn,i=195*tn,a=14*tn,r=ht(new rn(t-2.6,i-3,a-2),15916986);r.position.set(-.2,0,a/2);const o=ht(new rn(t,i,1),15655625);o.position.z=.5;const c=ht(new It(t,i),new Xt({map:Io("nausicaa",[_m],(f,[v])=>{f.strokeStyle="#97674d",f.lineWidth=2,f.strokeRect(13,13,454,654),No(f,v,39,155,402,435),f.fillStyle="#8b372d",f.textAlign="center",f.font="bold 56px sans-serif",f.fillText("海边手记",240,112),f.font="bold 27px serif",f.fillText("VOL. 1",240,630)},e),shininess:27,specular:3747882}));c.position.z=a;const u=ht(new rn(2.5,i,a),11032641);u.position.set(-t/2+1.25,0,a/2),n.add(o,r,u,c);for(let f=3;f<a-1;f+=1.6){const v=new ct(new It(.19,i-3),new Cn({color:11834996}));v.rotation.y=Math.PI/2,v.position.set(t/2-1.48,0,f),n.add(v)}return n}function xm(e){const n=new vt;return[["draft-64",[Na,Fa,Oa],[[25,30,430,207],[25,249,201,393],[238,249,217,393]]],["draft-65",[Oa,Na,Fa],[[25,30,430,225],[25,267,430,182],[25,463,430,181]]]].forEach(([i,a,r],o)=>{const c=Io(i,a,(v,g)=>{r.forEach(([h,_,b,T],d)=>{v.filter="grayscale(1)",No(v,g[d],h,_,b,T),v.filter="none",v.lineWidth=4,v.strokeStyle="#433b34",v.strokeRect(h,_,b,T),v.beginPath(),v.ellipse(h+b*.72,_+T*.28,29,21,-.24,0,Math.PI*2),v.fillStyle="#fff5e0",v.fill(),v.stroke()})},e),u=ht(new It(148*tn,210*tn,14,10),new Xt({map:c,side:Ut,shininess:12,specular:2827301})),f=u.geometry.attributes.position;for(let v=0;v<f.count;v++){const g=f.getX(v)/(74*tn),h=f.getY(v)/(105*tn);f.setZ(v,.32+5*Math.max(0,Math.abs(g*h)-.52)**2)}u.geometry.computeVertexNormals(),u.position.set(o?39:-46,o?-16:10,o*1.65),u.rotation.z=o?-.23:.18,n.add(u)}),n}let Nn;function Ba(e){const n=new vt,t=new Lt({color:15855077,roughness:.35,clearcoat:.32,clearcoatRoughness:.32}),i=ji([[0,1],[33,1],[44,2],[56,4],[66,8],[69,11],[69,13],[67,14],[64,13],[52,9],[40,7],[32,7],[30,5.5],[0,5.5]],t),a=ji([[0,6],[23,6],[25,7],[26,9],[31,11],[36,15],[41,22],[45,31],[47,41],[47.5,45],[46.5,46.3],[44.3,46.3],[43.7,45],[43,39],[40,28],[35,21],[29,16],[22,14],[0,14]],t),r=new vo([[44,0,38],[53,0,40],[62,0,36],[65,0,29],[60,0,22],[49,0,19],[37,0,20]].map(u=>new Ae(...u))),o=ht(new xo(r,34,4.1,14,!1),t);Nn||(Nn=new wl().load(gm,e),Nn.colorSpace=hn,Nn.anisotropy=4);const c=ht(new _o(43.2,80),new Lt({map:Nn,roughness:.88,specularIntensity:.1}));return c.position.z=41.3,c.rotation.z=-.37,c.castShadow=!1,n.add(i,a,o,c),Zn(n,95,84)}let Hi;function Sm(){return pi(256,(e,n)=>{const t=n/2,i=e.createLinearGradient(0,0,n,n);i.addColorStop(0,"#bdcc90"),i.addColorStop(.48,"#668951"),i.addColorStop(1,"#354f2c"),e.fillStyle=i,e.fillRect(0,0,n,n);let a=149;for(let o=0;o<2300;o++){a=Math.imul(a,1664525)+1013904223>>>0;const c=a&255,u=a>>>8&255;e.fillStyle=a&65536?"#c9d69a25":"#35492d22",e.fillRect(c,u,1+(a>>>19&1),1)}for(const o of[-1,1])for(let c=0;c<9;c++){const u=17+c*22+Math.sin(c*3.2+o)*7,f=t+o*(130-c*4);e.beginPath(),e.moveTo(u,t),e.quadraticCurveTo(u+9,t+o*46,u+33,f),e.strokeStyle="#dce3ac70",e.lineWidth=2.5-c*.12,e.stroke(),e.beginPath(),e.moveTo(u+15,t+o*49),e.quadraticCurveTo(u+30,t+o*68,u+32,f),e.lineWidth=1,e.strokeStyle="#bac98745",e.stroke()}const r=e.createLinearGradient(0,t-2,0,t+3);r.addColorStop(0,"#557748"),r.addColorStop(.55,"#d3df9b"),r.addColorStop(1,"#9bb471"),e.fillStyle=r,e.beginPath(),e.moveTo(0,t-3),e.lineTo(n,t),e.lineTo(0,t+4),e.fill()})}function bm(e,n,t,i,a,r){const u=new It(1,1,24,10),f=u.attributes.position,v=u.attributes.uv;for(let h=0;h<f.count;h++){const _=h%25/24,b=1-2*Math.floor(h/25)/10,T=Math.sin(Math.PI*_)**.72*(1.12-_*.44),d=t*Math.sin(_*1.78)-i*_**3,s=-8.5*Math.abs(b)**1.6*T,R=Math.sin(_*19+b*2.4+r)*2.1*T*b**2,U=Math.sin(r*1.7)*13*_**1.7,S=1+b*Math.sin(_*6.5+r)*.12;f.setXYZ(h,e*_+9*T*(1-b**2),U+n*b*T*S,d+s+R+6*b*T*Math.sin(_*4+r)),v.setXY(h,_,(b+1)/2)}u.computeVertexNormals(),Hi??(Hi=Sm());const g=ht(u,new Lt({color:a,map:Hi,side:Ut,roughness:.51,clearcoat:.19,clearcoatRoughness:.53,emissive:8560226,emissiveMap:Hi,emissiveIntensity:.17}));return g.receiveShadow=!1,g}function Ga(){const e=new vt,n=new Xt({color:13142123,shininess:18,specular:7097152}),t=ji([[0,1],[29,1],[33,3],[34,7],[39,42],[40,44],[43,44],[43,51],[41.5,54],[38,53.5],[36,48],[32,12],[0,12]],n),i=ht(new _o(36.3,44),5850164);return i.position.z=45,e.add(t,i),[[.05,42,69,27,18,31,14278567],[1.03,67,71,24,27,24,14215874],[1.86,74,59,22,27,13,14805187],[2.88,47,78,28,18,34,11653523],[3.7,56,70,28,25,34,12639149],[4.42,36,62,23,15,22,13688726],[5.38,61,78,29,25,31,13229733],[.62,31,51,18,11,16,11979405],[2.47,37,58,22,15,19,14804914],[4.93,48,44,17,20,14,11192709]].forEach(([r,o,c,u,f,v,g],h)=>{const _=new vt;_.position.z=44,_.rotation.z=r;const b=new vo([new Ae(0,0,0),new Ae(9,1,o*.58),new Ae(26,0,o)]),T=ht(new xo(b,20,1.35,7),8885589),d=bm(c,u,f,v,g,h);d.position.set(26,0,o),d.rotation.x=Math.sin(h*2.5)*.51,_.add(T,d),e.add(_)}),Zn(e,86,94)}function ka(){const e=new vt,n=new An;n.moveTo(-96,-56),n.lineTo(96,-56),n.lineTo(-96,69),n.closePath();const t=new So;t.moveTo(-73,-34),t.lineTo(-73,28),t.lineTo(24,-34),t.closePath(),n.holes.push(t);const i=new Xt({color:6601916,opacity:.29,transparent:!0,shininess:85,specular:16777215,depthWrite:!1}),a=ht(new pn(n,{depth:2,bevelSize:.65,bevelThickness:.55,bevelSegments:2}),i);a.position.z=.55,a.castShadow=!1,e.add(a);const r=new Cn({color:4613996});for(let o=0;o<30;o++){const c=o%5===0?9:4.8,u=new ct(new It(.75,c),r);u.position.set(-83+o*5.65,-53+c/2,3.2),e.add(u)}return Zn(e,192,145)}let Ha,Va;function za(){const e=new vt,n=new vt;e.add(n);const t=new Lt({color:14917949,roughness:.44,clearcoat:.4,clearcoatRoughness:.42}),i=new Lt({color:13028798,metalness:.42,roughness:.37}),a=new Lt({color:7372667,metalness:.34,roughness:.5});Ha??(Ha=pi(128,(u,f)=>{u.fillStyle="#e3b48a",u.fillRect(0,0,f,f);for(let v=1;v<f;v+=3){const g=1.2+Math.sin(v*1.7)*2;u.strokeStyle=v%2?"#8f573332":"#fff3c650",u.lineWidth=1,u.beginPath(),u.moveTo(v,0),u.bezierCurveTo(v-g,f*.34,v+g,f*.78,v-1,f),u.stroke()}}));const r=new Lt({color:16777215,map:Ha,roughness:.85});function o(u,f,v,g,h,_=32){const b=new oi(g,v,f,_);_===6&&b.rotateY(Math.PI/6);const T=ht(b,h);T.rotation.z=-Math.PI/2,T.position.x=u,n.add(T)}o(-12,153,5.6,5.6,t,6),o(73.8,20.6,5.56,1.25,r,6),o(86.4,4.8,1.26,.23,4012352),o(-93.2,11.4,5.8,5.8,i);for(const u of[-98,-95.7,-92.1,-89.7])o(u,.62,5.84,5.84,a);o(-102.4,7.6,4.9,5.49,12484224),o(-106.3,1.5,4.45,4.92,13997716),Va??(Va=pi(128,(u,f)=>{u.clearRect(0,0,f,f),u.fillStyle="#6e421d",u.font="700 29px serif",u.fillText("CEDAR   HB",5,f/2+9)}));const c=new ct(new It(41,8),new Cn({map:Va,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return c.position.set(-17,0,4.88),n.add(c),n.position.z=5.86,Zn(e,197,170)}function Wa(){const e=new An;e.moveTo(-23,-12),e.lineTo(18,-12),e.quadraticCurveTo(22,-11,22,-7),e.lineTo(21,9),e.quadraticCurveTo(20,12,16,12),e.lineTo(-23,12),e.closePath();const n=ht(new pn(e,{depth:8,bevelSize:1.55,bevelThickness:1.55,bevelSegments:4}),new Lt({color:15850442,roughness:.92})),t=new An;t.moveTo(-14,-12.4),t.lineTo(13,-12.4),t.lineTo(13,12.4),t.lineTo(-14,12.4),t.closePath();const i=ht(new pn(t,{depth:8.1,bevelSize:1.61,bevelThickness:1.62,bevelSegments:3}),new Lt({color:4359809,roughness:.77}));i.position.x=-5;const a=pi(128,(u,f)=>{u.fillStyle="#488b85",u.fillRect(0,0,f,f),u.fillStyle="#eadfc2",u.fillRect(0,13,f,40),u.fillStyle="#39665e",u.font="bold 23px sans-serif",u.fillText("ERASER",13,43),u.fillStyle="#e1d6b3",u.fillRect(13,81,f-26,3),u.fillRect(13,92,f-47,2),u.fillRect(13,102,f-56,2)}),r=ht(new It(26.9,24.6),new bn({map:a}));r.position.set(-5.45,0,9.75),r.castShadow=!1;const o=new vt;o.add(n,i,r),o.position.z=1.75;const c=new vt;return c.add(o),Zn(c,48,42)}function Em(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n,t(i.getContext("2d"),e,n);const a=new Pn(i);return a.colorSpace=hn,a}function Mm(){let e=72;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}return Em(2048,2048,(t,i,a)=>{const r=["#eaba82","#f0c38b","#edbc85","#f4c990","#edbe86","#edbc85","#f0c38b"],c=a/21;for(let u=0;u<21;u++)t.fillStyle=r[u%r.length],t.fillRect(0,Math.floor(u*c),i,Math.ceil(c)),t.fillStyle="#af774b50",t.fillRect(0,Math.floor(u*c),i,1);for(let u=0;u<6800;u++){const f=n()*i,v=n()*a,g=4+n()**2*280;t.strokeStyle=u%3===0?"#fff1c42b":"#90593722",t.lineWidth=.35+n()*.8,t.beginPath(),t.moveTo(f,v),t.bezierCurveTo(f+g/3,v-1.2,f+g*.65,v+.78,f+g,v),t.stroke()}for(let u=0;u<38;u++){const f=n()*i,v=n()*a;t.strokeStyle="#a35e3733",t.lineWidth=.7;for(let g=2;g<9;g++)t.beginPath(),t.ellipse(f,v,g*3.8,g*.64,-.035,0,Math.PI*2),t.stroke()}})}function Tm(){const e=new vt,n=new Xt({color:2440535,shininess:47,specular:15654084}),t=new Xt({color:2302265,shininess:32,specular:11511215}),i=new Xt({color:14066009,shininess:76,specular:16771514}),a=new Xt({color:15781253,shininess:92,specular:16775132});function r(_,b){const T=new ct(_,b);return T.castShadow=!0,T.receiveShadow=!0,e.add(T),T}function o(_,b){const T=new bo(_.map(([d,s])=>new st(s,d)),40);r(T,b).rotation.z=-Math.PI/2}o([[-162,0],[-162,5],[-158,8],[-152,10],[-139,11.3],[-110,12.3],[-30,12.2],[11,11.6],[22,10.6],[25,9.8],[25,0]],n),o([[15,10.8],[15,11.9],[21,11.9],[22,10.8]],i),o([[-140,10.8],[-140,11.5],[-136,11.7],[-135,11.1]],i),o([[23,9.8],[27,9.6],[38,8.7],[53,7.65],[67,7.9],[72,7.15],[72,0]],t),o([[66,7.6],[66,8.15],[69,8.05],[70,7.55]],a),o([[70,5],[86,4.6],[94,2.5],[101,0]],t);const c=new An;c.moveTo(-150,-2.75),c.quadraticCurveTo(-144,-4.6,-134,-3.6),c.bezierCurveTo(-117,-3,-97,-2.5,-87,-.9),c.quadraticCurveTo(-84,0,-87,1.1),c.bezierCurveTo(-100,2.6,-122,3.1,-134,3.8),c.quadraticCurveTo(-146,4.6,-150,2.7),c.closePath();const u=r(new pn(c,{depth:1.1,bevelSize:.7,bevelThickness:.5,bevelSegments:2}),i);u.position.z=12.3;const f=new An;f.moveTo(66,-5.3),f.bezierCurveTo(76,-8.4,83,-8.1,91,-4.9),f.quadraticCurveTo(98,-1.6,110,-.55),f.quadraticCurveTo(112,0,110,.55),f.quadraticCurveTo(98,1.6,91,4.9),f.bezierCurveTo(83,8.1,76,8.4,66,5.3),f.closePath();const v=new So;v.absellipse(87,0,1.55,1.25,0,Math.PI*2,!0),f.holes.push(v);const g=r(new pn(f,{depth:1.15,bevelSize:.45,bevelThickness:.45,bevelSegments:2}),a);g.position.z=5.4;const h=new ct(new It(21,.52),new Cn({color:5718360}));return h.position.set(99.5,0,7.04),e.add(h),e}function Fo(e){let n;try{n=new Ap({antialias:!0,...e})}catch{return null}return n.domElement.setAttribute("aria-hidden","true"),n.shadowMap.enabled=!0,n.shadowMap.type=Gn,n}function Oo(e){const n=new Al(16769966,2.05);return n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=3.6,n.shadow.bias=-14e-5,n.shadow.normalBias=1.4,Object.assign(n.shadow.camera,{left:-1560,right:1560,top:1560,bottom:-1560,far:4700}),n.shadow.camera.updateProjectionMatrix(),e.add(n,n.target,new Rl(16774371,9661062,1.65)),t=>{n.target.position.set(t.x,t.y,0),n.position.copy(n.target.position).add(Do)}}function wm(e,n){const t=Fo({alpha:!1});if(!t)return n.classList.add("desk-fallback"),null;t.domElement.className="world",t.setClearColor(6505808),n.prepend(t.domElement);const i=13200,a=10500,r=-495,o=new ct(new It(i,a),new bn({map:Mm()}));o.position.y=r+a/2,o.receiveShadow=!0;const c=ht(new rn(i,26,64),12419415);c.position.set(0,r+13,-32.15);const u=ht(new rn(i,12,8),14918251);u.position.set(0,r+5,-3.7),e.add(o,c,u);const f=Oo(e);function v(g,h){f(h),t.render(e,g)}return{renderer:t,draw:v}}function Am(e,n,t,i){const a=new Eo,r=Oo(a),o=t.clone(),c=new vt;o.matrixAutoUpdate=c.matrixAutoUpdate=!1,a.add(o,c);const u=new Cn({colorWrite:!1}),f=new er,v=new Yt,g=new Cl,h=new st;let _,b,T=!1;function d(s,R){if(v.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f.setFromProjectionMatrix(v),g.setFromObject(t),!f.intersectsBox(g)){b&&(b.domElement.hidden=!0);return}if(T)return;if(!b){if(b=Fo({alpha:!0}),!b){T=!0;return}b.setClearColor(0,0),b.domElement.className="foreground",e.append(b.domElement)}b.domElement.hidden=!1;const U=n.getPixelRatio();n.getSize(h),(b.domElement.width!==Math.floor(h.x*U)||b.domElement.height!==Math.floor(h.y*U))&&(b.setPixelRatio(U),b.setSize(h.x,h.y));const S=i.surface;if(S&&S.geometry!==_){_=S.geometry,c.clear();const w=new ct(_,u);w.position.copy(S.position),w.renderOrder=-1,c.add(w)}o.matrix.copy(t.matrixWorld),c.matrix.copy(i.group.matrixWorld),o.matrixWorldNeedsUpdate=c.matrixWorldNeedsUpdate=!0,r(R),b.render(a,s)}return{draw:d}}function Rm(e,n,t,i){const a=new vt;a.name=`${t} props`;const r=[];function o(f,v,g,h){const _=new vt;return _.rotation.z=v,_.add(f),r.push({holder:_,desktop:g,portrait:h}),a.add(_),_}let c;switch(t){case"desk":{const f=Tm();f.position.z=12.4,o(f,-.24,[-500,-309],[-86,-365]),o(vm(i),-.22,[628,396],[181,378]);break}case"kindle":o(Ba(i),-.45,[-556,-326],[144,315]),o(za(),-.23,[407,-316],[-64,-303]);break;case"translation":o(xm(i),.05,[268,-416],[79,-393]),o(ka(),-.17,[-410,-302],[-124,284]);break;case"sources":o(ka(),.42,[345,-357],[107,285]),o(za(),.27,[-472,-316],[-64,-304]),o(Wa(),-.15,[-229,-291],[115,-325]);break;case"shelves":o(Ga(),.19,[543,226],[158,287]);break;case"download":o(Ga(),-.31,[555,207],[159,224]),c=o(Ba(i),.49,[-490,-277],[-133,-254]),o(Wa(),-.28,[249,-263],[116,-280]);break}e.add(a);function u(f,v){a.position.set(n.x,n.y,0);for(const{holder:g,desktop:h,portrait:_}of r){const[b,T]=f?_:h,d=v(b,T);g.position.set(d.x,d.y,0),g.scale.setScalar(f?.66:1)}}return{arrange:u,foregroundCup:c}}const Cm=':root{color:#251c27;background:#e8b77c;font:16px DM Sans,Microsoft YaHei,PingFang SC,sans-serif;--ink: #2e2430;--paper: #fff6df;--red: #f4614b}*,*:before,*:after{box-sizing:border-box}html,body{width:100%;height:100%;margin:0;overflow:hidden;overscroll-behavior:none}button,a{-webkit-tap-highlight-color:transparent}button{font:inherit}a{color:inherit}[hidden]{display:none!important}:focus-visible{outline:4px solid #1a4fc7;outline-offset:5px}#desk{position:relative;isolation:isolate;width:100%;height:100dvh;overflow:clip}#home{visibility:hidden}.world,.scene,.foreground{position:absolute;top:0;right:0;bottom:0;left:0}.foreground{z-index:1;pointer-events:none}.scene{overflow:clip!important;pointer-events:none}.scene a,.scene button,.scene .liftable{pointer-events:auto}.scene [inert],.scene [inert] *{pointer-events:none}.liftable:not(.raised){cursor:zoom-in}#lighting{position:absolute;z-index:2;top:0;right:0;bottom:0;left:0;mix-blend-mode:soft-light;background:radial-gradient(ellipse at 28% -13%,#fff8df91,#ffebaf00 64%),radial-gradient(ellipse at 40% 29%,#65435000 43%,#50233d52);pointer-events:none}#lighting canvas{display:block;width:100%;height:100%}.desk-fallback{background:repeating-linear-gradient(0deg,#af64351f 0 1px,transparent 1px 27px),repeating-linear-gradient(2deg,#fff1c81f 0 1px,transparent 1px 9px),radial-gradient(ellipse at 32% 21%,#ffe5b7,#dea06a 86%)}.sr-only{position:absolute;overflow:hidden;width:1px;height:1px;clip-path:inset(50%);white-space:nowrap}.brand{display:flex;align-items:center;gap:11px;width:max-content;padding:10px 18px 11px 13px;background:#fff3d4;border:2px solid var(--ink);box-shadow:2px 3px #3d2930,4px 8px 13px #76432745;border-radius:4px;white-space:nowrap}.wordmark{font-size:26px;font-weight:950;letter-spacing:-.07em;line-height:1}.wordmark span{color:#bb3729}.brand-mark{width:28px;height:24px;display:flex;gap:2px;align-items:center}.brand-mark i{width:7px;height:18px;border-radius:2px;background:var(--ink);transform:skewY(-12deg)}.brand-mark i:nth-child(2){height:22px}.brand-mark i:nth-child(3){height:19px;background:#dc5138;transform:rotate(-18deg) translate(2px)}.brand-divider{width:1px;height:21px;background:#854e38;opacity:.34}.brand-label{font-size:13px;font-weight:750;letter-spacing:.1em}.card{--surface: #fff6df;--edge: #b37d57;display:block;position:relative;color:var(--ink);text-decoration:none;border:3px solid var(--ink);border-radius:12px;background-color:var(--surface);box-shadow:0 5px 0 -1px var(--edge),0 7px 0 -1px var(--ink),2px 6px 4px #522b314f,11px 16px 17px #54323c3f;transition:filter .15s,box-shadow .15s;-webkit-user-select:none;user-select:none}.card:hover{filter:brightness(1.04) saturate(1.08);box-shadow:0 6px 0 -1px var(--edge),0 8px 0 -1px var(--ink),13px 20px 24px #652e3460}.rendered-paper .card-arrow{box-shadow:inset 0 1px #fffaf2a6}.card-arrow{display:grid;place-items:center;width:45px;height:43px;flex:none;background:var(--paper);border:2px solid var(--ink);border-radius:50%;font-size:28px;font-weight:800;line-height:1;transition:color .15s,background .15s}.card:hover .card-arrow,.card:focus-visible .card-arrow{color:#fff8e5;background:var(--ink)}.direction{display:inline-block;rotate:var(--direction, 0deg);line-height:.9;font-style:normal}.card-copy{display:grid;gap:5px}.card-copy strong{font-size:33px;line-height:1.09;font-weight:950;letter-spacing:-.04em}.card-copy small{font-size:15px;font-weight:700}.cover{--edge: #d78955;display:flex;flex-direction:column;width:573px;height:517px;align-items:flex-start;padding:26px 30px 23px;border-radius:5px 13px 12px 5px;background-image:repeating-linear-gradient(94deg,#89514405 0 1px,transparent 1px 5px)}.cover-comic{position:absolute;overflow:hidden;display:grid;grid-template-columns:5fr 1.08fr;gap:6px;top:21px;right:18px;bottom:73px;left:19px}.panel{position:relative;display:block;min-width:0;overflow:hidden;border:2.5px solid var(--ink)}.panel-main{background:#f8c365}.comic{position:absolute;width:100%;height:100%;object-fit:cover;object-position:50% 55%}.comic-mascot{position:absolute;right:2%;bottom:2%;width:76%;height:76%;object-fit:contain;object-position:right bottom;pointer-events:none}.panel-side{display:grid;place-items:center;background:radial-gradient(#6c314b52 1px,transparent 1.4px) 0 0 / 6px 6px,#f48ba0}.panel-side:after{content:"";position:absolute;top:-45%;right:-45%;bottom:-45%;left:-45%;background:repeating-conic-gradient(from -15deg,transparent 0 12deg,#57223a25 12deg 13deg,transparent 13deg 18deg)}.spark{width:67px;height:78px;background:#fff5cc;clip-path:polygon(50% 0,60% 35%,100% 50%,61% 61%,50% 100%,40% 60%,0 50%,40% 40%)}.spark-small{position:absolute;width:31px;height:38px;top:60%;right:7%}.cover-line,.cover-title,.cover-bottom{position:relative}.cover-kicker{display:inline-block;background:#302332;color:#fff7e1;font-size:14px;line-height:1;font-weight:850;letter-spacing:.09em;padding:9px 12px;margin:11px 0 0 4px;transform:rotate(-2deg)}.cover-title{margin:9px 0 0 6px;font-family:Archivo Black,Microsoft YaHei,PingFang SC,sans-serif;font-weight:950;font-size:64px;line-height:1.01;letter-spacing:-.085em;text-shadow:2px 0 #fff6e5,-2px 0 #fff6e5,0 2px #fff6e5,0 -2px #fff6e5}.cover-title em{font-style:normal;color:#b63628;letter-spacing:-.09em}.cover-bottom{margin-top:auto;width:100%;display:flex;align-items:center;justify-content:space-between;font-size:18px;font-weight:800}.cover-bottom .card-arrow{width:47px;height:43px;background:#ffdd90}.cover:hover .card-arrow,.cover:focus-visible .card-arrow{background:var(--ink)}.translation,.upscale,.sources,.shelves,.download,.donate{overflow:hidden}.translation{--surface: #b5a4ee;--edge: #7460ad;display:flex;align-items:flex-end;width:476px;height:192px;padding:24px;background-image:radial-gradient(#4934672a 1px,transparent 1.7px);background-size:7px 7px}.translation:before{content:"";position:absolute;top:9px;right:9px;bottom:9px;left:9px;border:1.5px solid #3625499c;border-radius:5px;pointer-events:none}.translation .card-copy{z-index:1}.translation .card-copy strong{font-size:38px}.translation .card-arrow,.sources .card-arrow,.shelves .card-arrow{position:absolute;right:13px;bottom:12px}.upscale{--surface: #f9d28a;--edge: #b6783e;display:flex;align-items:center;gap:13px;width:323px;height:85px;padding:11px 13px;background-image:repeating-linear-gradient(-39deg,#a7754025 0 1px,transparent 1px 6px)}.upscale .card-copy{gap:2px}.upscale .card-copy strong{font-size:28px;white-space:nowrap}.upscale .card-copy small{font-size:13px}.upscale .card-arrow{width:33px;height:32px;margin-left:auto;font-size:21px}.upscale-mark{position:relative;flex:none;width:50px;height:48px}.upscale-mark i{position:absolute;right:0;width:25px;height:25px;background:#56372b;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}.upscale-mark i:first-child{inset:7px auto auto 0;width:39px;height:39px}.upscale-mark i:last-child{top:28px;right:1px;width:12px;height:12px}.bubbles{position:absolute;top:14px;right:27px;width:236px;height:132px}.bubbles i{position:absolute;display:grid;place-items:center;width:119px;height:75px;color:var(--ink);font-size:40px;font-style:normal;font-weight:900;border:2.5px solid var(--ink);border-radius:50%;box-shadow:3px 4px #55417392}.bubbles i:first-child{top:5px;left:4px;transform:rotate(-12deg);background:var(--paper)}.bubbles i:last-child{top:35px;right:2px;transform:rotate(12deg);background:#ffe29b}.bubbles i:after{position:absolute;content:"";top:83%;left:25%;width:16px;height:15px;background:inherit;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:skew(-24deg) rotate(27deg)}.bubbles i:last-child:after{left:auto;right:23%;transform:skew(12deg) rotate(31deg)}.sources,.shelves{width:224px;height:192px;display:flex;flex-direction:column;justify-content:flex-end;padding:15px 16px;background-image:repeating-linear-gradient(-49deg,#56433e11 0 1px,transparent 1px 7px)}.sources{--surface: #a7d99b;--edge: #569164}.shelves{--surface: #9cd5e8;--edge: #518da9}.sources .card-copy small,.shelves .card-copy small{font-size:13px}.sources .card-arrow,.shelves .card-arrow{width:34px;height:33px;font-size:21px}.source-icon{position:absolute;top:18px;left:21px;width:100px;height:83px;transform:rotate(-8deg)}.source-icon i{position:absolute;display:grid;place-items:center;width:60px;height:66px;background:#fff5d6;border:2.5px solid var(--ink);border-radius:4px;font-style:normal;font-size:42px;font-weight:900}.source-icon i:first-child{left:39px;top:14px;background:#63a973}.source-icon i:nth-child(2){left:29px;top:8px;background:#c7ebac}.source-icon i:last-child{left:18px;color:#27583e}.shelf-icon{position:absolute;top:26px;left:31px;display:flex;gap:5px;align-items:flex-end;height:66px}.shelf-icon:after{content:"";position:absolute;bottom:-5px;left:-5px;right:-12px;height:5px;background:var(--ink)}.shelf-icon i{width:21px;height:61px;border:2.5px solid var(--ink);border-radius:3px;background:#ffe094}.shelf-icon i:nth-child(2){height:67px;background:#fff5d6}.shelf-icon i:nth-child(3){height:57px;transform:rotate(-14deg);transform-origin:bottom;background:#f18579}.shelf-icon i:after{content:"";display:block;width:100%;height:7px;margin-top:10px;border-block:1px solid var(--ink)}.download{--surface: #f47761;--edge: #ac3d3d;display:flex;align-items:center;gap:21px;width:446px;height:102px;padding:13px 19px;background-image:radial-gradient(#6a23274d 1px,transparent 1.5px);background-size:6px 6px}.download .card-arrow{flex:none;margin-left:auto}.donate{--surface: #f4a9bb;--edge: #9c4b65;display:flex;align-items:center;gap:12px;width:257px;height:72px;padding:9px 11px;background-image:repeating-linear-gradient(-48deg,#77294719 0 1px,transparent 1px 6px)}.donate .card-copy{gap:2px}.donate .card-copy strong{font-size:23px}.donate .card-copy small{font-size:13px}.donate .card-arrow{width:33px;height:33px;margin-left:auto;font-size:23px}.donate-emblem{color:#9c3452;font-size:35px;line-height:1}.download-emblem{flex:none;display:grid;place-items:center;width:64px;height:64px;color:#fff0c6;background:#922b30;border:2.5px solid var(--ink);border-radius:8px;font-size:47px;line-height:1;font-weight:900}.back{position:absolute;z-index:4;top:max(20px,env(safe-area-inset-top));left:max(20px,env(safe-area-inset-left));display:flex;align-items:center;gap:9px;padding:9px 15px;border:2px solid var(--ink);border-radius:6px;background:var(--paper);box-shadow:0 3px var(--ink);text-decoration:none;font-weight:800}.detail-sheet,.detail-frame{--surface: #fff6df;--edge: #c78a61;margin:0;background:var(--paper);border:3px solid var(--ink);border-radius:7px;box-shadow:0 6px 0 -1px #c78a61,0 8px 0 -1px var(--ink),13px 18px 22px #68333147}.detail-sheet{--surface: var(--tint);width:355px;padding:23px 26px 29px;background:var(--surface)}.rendered-paper .paper-surface{background-color:transparent;border-color:transparent;box-shadow:none}.detail-tag{display:inline-block;margin:0 0 11px;padding:6px 9px;color:#fff7e1;background:var(--ink);border-radius:2px;font-size:13px;font-weight:850;letter-spacing:.07em}.detail-sheet h2{margin:0 0 13px;font-size:43px;font-weight:950;line-height:1.08;letter-spacing:-.075em}.detail-description{margin:0 0 21px;font-size:17px;font-weight:600;line-height:1.65}.detail-tabs{display:flex;flex-wrap:wrap;gap:6px}.detail-tabs button,.detail-link{padding:7px 10px;border:2px solid var(--ink);border-radius:4px;background:var(--paper);color:var(--ink);font-weight:750;cursor:pointer}.detail-tabs button[aria-pressed=true],.detail-link{background:var(--ink);color:var(--paper)}.detail-link{display:inline-block;margin-top:13px;text-decoration:none}.detail-frame{width:724px;padding:13px 13px 11px}.detail-zoom{position:relative;display:block;width:100%;padding:0;overflow:hidden;border:2px solid var(--ink);border-radius:4px;background:#ede1ce;cursor:zoom-in}.detail-zoom img{display:block;width:100%;aspect-ratio:1.77;object-fit:contain;filter:brightness(var(--shot-exposure, 1))}.detail-zoom span,.lift-board{display:grid;place-items:center;width:37px;height:34px;border:2px solid var(--ink);border-radius:4px;background:var(--paper);color:var(--ink)}.detail-zoom span{position:absolute;right:6px;bottom:6px}.detail-zoom:focus-visible{outline:none}.detail-zoom:focus-visible span{outline:3px solid #1a4fc7;outline-offset:2px}.magnifier{position:relative;width:14px;height:14px;border-radius:50%;border:2px solid currentColor;translate:-2px -2px}.magnifier:after{content:"";position:absolute;width:8px;height:2px;top:10px;left:9px;background:currentColor;rotate:47deg;transform-origin:left center}.magnifier:before{content:"+";display:block;font:900 10px/10px sans-serif;font-style:normal}.detail-zoom[aria-pressed=true],.clipboard:has(.lift-board[aria-pressed=true]){cursor:zoom-out}button[aria-pressed=true] .magnifier:before{content:"−"}.detail-frame figcaption{padding:8px 3px 0;font-size:15px;font-weight:800}.kindle-workflow{--surface: #fff0d1;--edge: #a96f51;--line: #76513b;--step-gap: 20px;width:842px;padding:18px 23px 21px;color:#392a32}.kindle-note{width:326px}.kindle-note h2{letter-spacing:-.055em}.kindle-note .detail-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.kindle-export-shot{width:746px}.kindle-export-shot .detail-zoom img{aspect-ratio:1.48;background:#efe3ce}.kindle-export-shot.raised{background-color:var(--surface)}.kindle-export-shot figcaption{min-height:36px}.kindle-workflow.raised{background-color:var(--surface)}.workflow-heading{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}.workflow-heading h3{margin:0;font-size:24px;font-weight:900}.workflow-zoom{padding:0;cursor:zoom-in}.raised .workflow-zoom{cursor:zoom-out}.workflow-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--step-gap)}.workflow-node,.workflow-library{border:2px solid var(--line);border-radius:6px;box-shadow:0 2px var(--line)}.workflow-node{display:grid;align-content:start;gap:4px;padding:8px 13px 9px;background:#ffedc1;font-size:15px;font-weight:600;line-height:1.4}.workflow-node strong{font-size:20px;font-weight:900;line-height:1.2}.workflow-node small{font-size:13px;font-weight:800}.workflow-library{width:max-content;margin-inline:auto;padding:4px 20px;background:#edbe73;font-size:17px;line-height:1.3;font-weight:900}.workflow-automatic{background:#e4d5f2;--line: #776086}.workflow-automatic ol{margin:0;padding-left:1.3em}.workflow-automatic>span{font-size:13px}.workflow-manual{background:#dce9cb;--line: #52694b}.workflow-output{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:9px;align-items:stretch}.workflow-output .workflow-node{background:#f5d19b}.workflow-output .workflow-node:last-child{color:#fff5e2;background:#513647;--line: #392a32}.workflow-next{align-self:center;color:var(--line);font-size:25px;font-weight:900;line-height:1}.workflow-connector{position:relative;height:22px;color:var(--line);margin:0 calc(25% - var(--step-gap) / 4)}.workflow-connector:before,.workflow-connector:after,.workflow-connector i:before,.workflow-connector i:after{position:absolute;content:""}.workflow-connector:before{top:0;right:0;bottom:50%;left:0;border:solid currentColor;border-width:0 2px 2px}.workflow-connector:after{top:50%;bottom:0;left:calc(50% - 1px);border-left:2px solid currentColor}.workflow-connector i:before,.workflow-connector i:after{bottom:1px;width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg}.workflow-connector.merge i:after{display:none}.workflow-connector.merge i:before{left:calc(50% - 3px)}.workflow-connector.to-export:after{left:0}.workflow-connector.to-export i:before{left:-2px}.workflow-connector.split:before{top:50%;right:0;bottom:0;left:0;border-width:2px 2px 0}.workflow-connector.split:after{top:0;bottom:50%}.workflow-connector.split i:before{left:-2px}.workflow-connector.split i:after{right:-2px}.shelf-player{position:relative}.shelf-video-tabs{margin-bottom:9px}.shelf-screen{position:relative;aspect-ratio:16 / 9;border:2px solid var(--ink);border-radius:4px;background:#29232d}.shelf-screen img,.shelf-screen video{display:block;width:100%;height:100%;object-fit:contain;filter:brightness(var(--shot-exposure, 1))}.scene .shelf-player:not([inert]) video{pointer-events:auto}.shelf-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:9px;padding:10px 15px;color:#fdf6e6;background:#302631;border:2px solid #fdf6e6;border-radius:5px;font-weight:800;white-space:nowrap;cursor:pointer}.shelf-play:hover{background:#533a4e}.shelf-player figcaption{display:grid;gap:4px;min-height:59px;line-height:1.4}.shelf-player figcaption span{font-weight:600}.shelf-video-error{position:absolute;right:14px;bottom:72px;margin:0;padding:5px 8px;color:#fff6df;background:#302631;font-size:13px}.rendered-paper .shelf-player:has(.comparison-zoom[aria-pressed=true]){background-color:#ecdbc4}.comparison-frame{--compare-height: 442px;width:746px}.comparison-toolbar,.comparison-pager{display:flex;align-items:center;gap:8px}.comparison-toolbar{justify-content:space-between;margin-bottom:8px}.comparison-models{flex-wrap:nowrap}.comparison-models button:disabled,.comparison-pager button[aria-disabled=true]{opacity:.52;cursor:default}.comparison-pager[hidden]{display:none}.comparison-pager span{min-width:6.8em;text-align:center;font-weight:800;white-space:nowrap}.comparison-pager button{width:34px;height:33px;padding:0;border:2px solid var(--ink);border-radius:4px;background:var(--paper);color:var(--ink);font-size:23px;line-height:1;cursor:pointer}.comparison-mat{position:relative;display:grid;place-items:center;height:var(--compare-height);border:2px solid var(--ink);border-radius:4px;background:#40323a}.comparison-spread{position:relative;width:min(100%,calc((var(--compare-height) - 4px) * var(--spread-ratio)));aspect-ratio:var(--spread-ratio);overflow:hidden;background:#fff9ed}.comparison-pages{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;filter:brightness(var(--shot-exposure, 1))}.comparison-pages img{display:block;flex:none;height:100%;color:#4b3c34}.comparison-pages[data-layer=enhanced]{clip-path:inset(0 0 0 var(--split));background:#fff9ed}.comparison-divider{position:absolute;inset:0 auto 0 var(--split);width:2px;transform:translate(-50%);background:#fffdf3;box-shadow:0 0 0 1px #302330ab}.comparison-divider span{position:absolute;top:50%;left:50%;display:grid;place-items:center;width:39px;height:36px;transform:translate(-50%,-50%);border:2px solid var(--ink);border-radius:50%;background:#fff3d9;color:var(--ink);font:800 25px/1 sans-serif}.comparison-spread:has(.comparison-split:focus-visible) .comparison-divider span{outline:3px solid #1a4fc7;outline-offset:2px}.comparison-split{-webkit-appearance:none;-moz-appearance:none;appearance:none;position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;margin:0;opacity:0;touch-action:none;cursor:ew-resize}.scene .comparison-frame:not([inert]) .comparison-split{pointer-events:auto}.comparison-split::-webkit-slider-thumb{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:1px;height:1px}.comparison-split::-moz-range-thumb{width:1px;height:1px;border:0}.comparison-zoom{position:absolute;top:7px;right:7px;padding:0;cursor:zoom-in}.comparison-zoom[aria-pressed=true]{cursor:zoom-out}.rendered-paper .comparison-frame:has(.comparison-zoom[aria-pressed=true]){background-color:#ecdbc4}.comparison-frame figcaption{display:flex;justify-content:space-between;gap:12px}.comparison-frame figcaption span:last-child{color:#754527}.translation-sample{font-weight:800}.translation-modes{display:grid;gap:7px;margin:0 0 15px;padding:0;list-style:none;font-size:16px;font-weight:600;line-height:1.5}.translation-modes strong{margin-right:.45em;font-weight:850}.feature-deck{width:730px;padding:20px 23px 23px}.feature-index{gap:7px;margin-bottom:14px}.feature-index button{padding:5px 9px}.feature-card{position:relative;z-index:0;padding:9px 9px 11px;border:2px solid #513758;border-radius:5px;background:#fff5e5;box-shadow:5px 5px #cfa9df,6px 6px 0 1px #68466c,-5px 9px #e8bf86,-6px 10px 0 1px #725035;transform-origin:center}.feature-image{overflow:hidden;border-radius:3px;background:#4a3847;aspect-ratio:1.88}.feature-image img{display:block;width:100%;height:100%;object-fit:contain;filter:brightness(var(--shot-exposure, 1))}.feature-caption{display:grid;gap:4px;padding:10px 3px 0;line-height:1.35;min-height:59px}.feature-caption strong{font-size:19px}.feature-caption span{font-size:15px}.rendered-paper .feature-deck:has(.comparison-zoom[aria-pressed=true]){background-color:#ecdbc4}.detail-sheet.support-letter{--tint: #fff1d3;width:606px;padding:26px 30px 29px;font-size:19px}.support-letter .support-author h2{margin:0 0 4px;font-size:39px}.detail-sheet.support-menu{--tint: #f7c4d1;--edge: #aa6176;width:346px;padding:20px;font-size:19px}.detail-sheet.support-menu button{min-height:56px;border-width:2px}.clipboard{--surface: #a5693f;--edge: #693a29;width:700px;height:475px;padding:24px 20px 16px;border-radius:15px;background-image:repeating-linear-gradient(96deg,#62382118 0 2px,transparent 2px 8px);cursor:zoom-in}.clipboard-paper{position:relative;height:100%;padding:28px 25px 14px 38px;border:1px solid #b58d66;border-radius:4px 8px 5px 3px;background:linear-gradient(90deg,transparent 23px,#bb485254 23px 25px,transparent 25px),repeating-linear-gradient(0deg,#fff5dd 0,#fff5dd 23px,#cfdae0 23px,#cfdae0 24px,#fff5dd 24px,#fff5dd 25px);box-shadow:0 3px #ded0b4,2px 5px #754f39a3}.clipboard-clip{position:absolute;z-index:1;left:39%;top:4px;width:22%;height:36px;border:2px solid #5e5145;border-radius:11px 9px 9px 8px;background:linear-gradient(165deg,#fff3d5,#cabfa5 44%,#8f8a80 48%,#e7d6b7 94%);box-shadow:1px 4px 3px #5d40365c,inset 0 -2px 2px #746e58}.clipboard-clip:before,.clipboard-clip:after{content:"";position:absolute;top:8px;width:9px;height:8px;border-radius:50%;background:#fff0d0;box-shadow:inset 0 1px 2px #5a4939,0 1px #f8e8cf}.clipboard-clip:before{left:11px}.clipboard-clip:after{right:11px}.rendered-paper .clipboard-clip{display:none}.rendered-paper .clipboard{background-image:none}.rendered-paper .clipboard-paper{background:none;border-color:transparent;box-shadow:none}.clipboard-paper header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px}.clipboard h2{margin:0;line-height:1.1;font-size:35px;letter-spacing:-.054em}.clipboard h2 em{color:#a2363f;font-style:normal;background:repeating-linear-gradient(-16deg,#bc696046 0,#bc696046 1px,#eaa07849 1px,#eaa07849 3px) no-repeat left 94% / 100% .16em}.lift-board{flex:none;cursor:inherit}.download-platforms{display:grid;gap:12px;margin:15px 0 0;padding:0;list-style:none}.download-platforms li{--pencil: #9c4b49;--wash: #f3beaa;display:grid;grid-template-columns:125px 1fr;align-items:center;gap:14px;padding:13px 16px;border:1px solid var(--pencil);border-radius:5px 3px 6px;background:repeating-linear-gradient(-17deg,#fff3 0 1px,transparent 1px 3px),var(--wash);box-shadow:1px 2px var(--pencil);color:#321f29}.download-platforms li:nth-child(2){--pencil: #796397;--wash: #dbc7ee}.download-platforms li:nth-child(3){--pencil: #40757b;--wash: #bfe3e2}.download-platforms strong{font-size:23px;font-weight:900}.download-platforms span{font-size:16px;font-weight:650;line-height:1.4}noscript p{position:absolute;z-index:4;inset:20px auto auto 20px}@media(max-aspect-ratio:1/1){.brand{padding:7px 13px 8px 10px;gap:8px}.wordmark{font-size:22px}.brand-label{font-size:11px}.cover{width:335px;height:258px;padding:13px 13px 10px}.cover-comic{top:9px;right:9px;bottom:47px;left:9px;gap:4px;grid-template-columns:5fr 1fr}.comic-mascot{height:59%}.cover-kicker{margin:4px 0 0 1px;font-size:11px;padding:6px 7px}.cover-title{font-size:39px;margin:6px 0 0 2px}.cover-bottom{font-size:14px}.cover-bottom .card-arrow{width:34px;height:32px;font-size:22px}.spark{transform:scale(.62)}.card{border-width:2.5px}.card-copy strong{font-size:22px}.card-copy small{font-size:12px}.card-arrow{width:32px;height:31px;font-size:21px}.translation,.upscale{width:153px;height:103px;padding:10px 9px}.translation:before{top:5px;right:5px;bottom:5px;left:5px}.translation .card-copy strong,.upscale .card-copy strong{font-size:20px}.translation .card-copy small,.upscale .card-copy small{font-size:10px}.translation .card-arrow,.upscale .card-arrow{width:24px;height:24px;font-size:16px;position:absolute;bottom:7px;right:6px}.bubbles{transform:scale(.32);transform-origin:top left;top:6px;left:12px;right:auto}.upscale{align-items:flex-end}.upscale-mark{position:absolute;left:12px;top:4px;scale:.75;transform-origin:top left}.sources,.shelves{width:150px;height:114px;padding:9px 8px}.sources .card-arrow,.shelves .card-arrow{width:26px;height:25px;right:6px;bottom:5px;font-size:16px}.sources .card-copy,.shelves .card-copy{gap:2px}.sources .card-copy small,.shelves .card-copy small{font-size:11px}.source-icon,.shelf-icon{transform:scale(.58) rotate(-6deg);transform-origin:left top;top:8px;left:15px}.shelf-icon{left:17px}.download,.donate{width:153px;height:65px;padding:7px 8px;gap:6px}.download .card-copy,.donate .card-copy{gap:2px}.download .card-copy strong,.donate .card-copy strong{font-size:17px;white-space:nowrap}.download .card-copy small,.donate .card-copy small{display:none}.download-emblem{width:28px;height:28px;font-size:22px}.donate-emblem{font-size:28px}.download .card-arrow,.donate .card-arrow{width:24px;height:24px;font-size:16px}.detail-sheet{width:328px;padding:15px 17px}.detail-sheet h2{font-size:34px}.detail-tag{margin-bottom:8px}.detail-description{font-size:15px;margin-bottom:11px}.detail-frame{width:333px;padding:7px}.detail-frame figcaption{padding-top:5px;font-size:13px}.shelf-video-tabs{gap:5px}.shelf-video-tabs button{padding:5px 8px;font-size:13px}.shelf-player figcaption{min-height:63px}.comparison-note h2{font-size:28px;margin-bottom:7px}.comparison-note .detail-description{font-size:14px;line-height:1.45;margin-bottom:8px}.comparison-note .detail-link{margin-top:0;padding:5px 8px;font-size:14px}.kindle-note .detail-tabs{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.kindle-note .detail-tabs button{padding:4px 6px;font-size:13px}.kindle-note .detail-link{margin-top:7px}.kindle-export-shot{width:326px}.kindle-export-shot .detail-zoom img{aspect-ratio:1.2}.kindle-export-shot figcaption{min-height:46px;line-height:1.4}.kindle-workflow{--step-gap: 10px;width:326px;padding:9px 9px 11px}.workflow-heading{margin-bottom:6px}.workflow-heading h3{font-size:17px}.workflow-zoom{width:31px;height:29px}.workflow-node{padding:5px 6px 6px;font-size:12px;gap:3px}.workflow-node strong{font-size:14px}.workflow-node small,.workflow-automatic>span{font-size:11px}.workflow-library{padding:3px 12px;font-size:13px}.workflow-connector{height:16px}.workflow-output{gap:4px}.workflow-next{font-size:16px}.comparison-frame{--compare-height: 378px;width:322px}.comparison-toolbar{flex-direction:column;gap:5px;margin-bottom:6px}.comparison-models button{padding:4px 7px;font-size:13px}.comparison-pager{gap:6px}.comparison-pager span{font-size:13px}.comparison-pager button{width:32px;height:28px}.translation-sample{font-size:13px}.translation-modes{gap:4px;margin-bottom:9px;font-size:13px;line-height:1.4}.translation-comparison{--compare-height: 348px}.feature-deck{width:314px;padding:11px 13px 16px}.feature-index{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px;gap:4px}.sources-deck .feature-index{grid-template-columns:repeat(4,minmax(0,1fr))}.feature-index button{font-size:12px;padding:5px}.feature-card{padding:6px 6px 7px}.feature-caption{min-height:74px}.feature-caption strong{font-size:16px}.feature-caption span{font-size:13px}.sources-deck .feature-caption{min-height:89px}.detail-sheet.support-letter,.detail-sheet.support-menu{width:329px;padding:14px 16px;font-size:15px}.support-letter .support-author{margin-bottom:10px;gap:10px}.support-letter .support-author img{width:48px;height:48px}.support-letter .support-author h2{font-size:26px}.detail-sheet.support-menu{gap:8px}.detail-sheet.support-menu button{min-height:42px;padding:8px 10px}.clipboard{width:329px;height:456px;padding:21px 9px 11px}.clipboard-paper{padding:21px 9px 10px 16px;background-position:-13px 0,0 0}.clipboard-clip{top:1px;height:31px}.clipboard h2{font-size:23px}.download-platforms{gap:10px}.download-platforms li{grid-template-columns:1fr;gap:3px;padding:8px 11px}.download-platforms strong{font-size:18px}.download-platforms span{font-size:13px}}@media(prefers-reduced-motion:reduce){.card,.card-arrow{transition:none}}',Bo=document.createElement("style");Bo.textContent=`${Vp}
${Cm}`;document.head.append(Bo);const Pm={kindle:{tag:"Kindle 转换",title:"把整套漫画装进 Kindle",description:"选好阅读器机型，一次转换多卷漫画。也可以保存预设，让新书入库后自动处理。",tint:"#ffdb92",link:["下载软件","#download"],position:[1490,130]},translation:{tag:"漫画翻译",title:"读原文，也能读中文",tint:"#c4b5ee",position:[-1430,150]},sources:{tag:"在线下载",title:"从找漫画到自动入库",description:"用内置站点或 Mihon 扩展找漫画。选好卷话即可在线阅读、下载到书架，或订阅之后的更新。",tint:"#c1e4ad",position:[-1010,1550],portrait:[-540,1500]},shelves:{tag:"两种书架",title:"从书架到阅读器",description:"在简约书架按封面找书，或在拟物书架翻看书脊。选好一册，打开阅读器接着读。",tint:"#b0dded",position:[1190,1210],portrait:[419,1350]},upscale:{tag:"AI 高清化",title:"把模糊的线条放清楚",description:"左右拖动分界线，对照同一处的线条、网点和文字。导出到 Kindle 时也能开启 AI 高清化。",tint:"#f9d397",link:["查看下载状态","#download"],position:[2710,1560],portrait:[1450,1550]}},Xa=Object.assign({".local-art/kindle-export/advanced.webp":Pl,".local-art/kindle-export/preview.webp":Ll}),qa=[["导出设置",yp,"选择导出格式和目标机型，设置页面尺寸、显示方向、翻页方向与跨页处理。"],["高级设置",Xa[".local-art/kindle-export/advanced.webp"],"可调裁剪、白边、颜色、跨页识别比例和图片编码。"],["导出预览",Xa[".local-art/kindle-export/preview.webp"],"按所选机型的屏幕比例对照处理前后的页面，移动指针可同步放大两边细节。"]].filter(([,e])=>e),Dt=document.querySelector("#desk"),Go=document.querySelector(".comic-mascot"),Qi=oh(Go),ir=document.querySelector("#back"),Lm=document.querySelector("#detail-template"),ym=matchMedia("(max-aspect-ratio: 1/1)"),hi=matchMedia("(prefers-reduced-motion: reduce)"),Kn=new Eo,bt=wm(Kn,Dt),Vi=bt?Zp():null,ko=mm(document.querySelector("#lighting")),Ei=new Lp;Ei.domElement.className="scene";Dt.append(Ei.domElement);const Mt=new Bn(19,1,10,16e3),rr=kn.degToRad(42),En=Math.sin(rr),mi=Math.cos(rr),dn=new st,At=new Map;let Rt="desk",nn=0,li,Qt=0,Hn=0,$n=!0,Vn=0,ci=0,Ya=0,zn=0,pt=null,Ka=0;function Mi(e,n,t=n){const i={center:new st,desktop:n,portrait:t,objects:[]};return i.props=bt?Rm(Kn,i.center,e,()=>{Qt&&!nn&&on()}):null,At.set(e,i),i}function mt(e,n,t,i,a=!0){const r=new Cp(n);r.rotation.order="ZYX";const o=n.matches(".card, .detail-sheet, .detail-frame")?Vi==null?void 0:Vi(n):null;o&&(n.classList.add("paper-surface"),Kn.add(o.group));const c={station:e,object:r,desktop:t,portrait:i,interactive:a,physical:o};return e.objects.push(c),Kn.add(r),c}function ar({object:e,physical:n}){if(!n)return;const{group:t,height:i}=n;t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.position.set(0,0,-(i+.1)).applyQuaternion(t.quaternion).add(e.position)}function or(e){const n=document.createElement("i");return n.className="direction",n.textContent="➜",n.setAttribute("aria-hidden","true"),e.append(n),n}function Ho(e,n,t,i){const a=new Ae(i.center.x-t.center.x,i.center.y-t.center.y,0),r=b=>(b.project(Mt),new st(b.x*Mt.aspect,-b.y)),o=n?n.object.position:new Ae(t.center.x,t.center.y,0),c=r(o.clone()),u=r(o.clone().addScaledVector(a,.04)).sub(c);if(!n){e.style.setProperty("--direction",`${Math.atan2(u.y,u.x)}rad`);return}const{object:f}=n,v=(b,T)=>r(new Ae(b,T,0).multiply(f.scale).applyQuaternion(f.quaternion).add(o)).sub(c),g=v(1,0),h=v(0,-1),_=Math.atan2(g.cross(u),u.cross(h));e.style.setProperty("--direction",`${_}rad`)}function Um(e,n){const t=Lm.content.firstElementChild.cloneNode(!0),i=t.querySelector(".detail-sheet"),a=t.querySelector("h2"),r=t.querySelector(".detail-frame"),o=t.querySelector(".detail-tabs"),c=t.querySelector(".detail-link"),u=Mi(e,n.position,n.portrait);i.style.setProperty("--tint",n.tint),i.querySelector(".detail-tag").textContent=n.tag;const f=i.querySelector(".detail-description");f.textContent=n.description??"",a.textContent=n.title,u.heading=a,n.link&&([c.textContent,c.href]=n.link,c.hidden=!1);const v=["kindle","upscale","translation","sources"].includes(e);i.classList.toggle("comparison-note",v);const g=e==="kindle"?169:e==="translation"?151:v?188:126,h=e==="kindle"?[-448,37,2.6]:v?[-418,31,3]:[-387,10,3];i.classList.toggle("kindle-note",e==="kindle");const _=mt(u,i,h,[0,g,2]);if(n.link&&(_.arrow=or(c),_.destination=c.hash.slice(1).split("/")[0]),e==="translation"){f.replaceWith(document.querySelector("#translation-modes-template").content.cloneNode(!0)),Im(u,o);return}if(e==="sources"){const b=hm();u.prepare=b.prepare;const T=mt(u,b.frame,[196,8,-1.7],[0,-117,-.9]);fn(T,b.zoom,"放大在线下载截图","放下在线下载卡",!0);return}if(e==="shelves"){const b=im();u.prepare=b.prepare,u.leave=b.pause;const T=mt(u,b.frame,[195,8,-2.3],[0,-137,-1.5]);fn(T,b.zoom,"放大视频卡","放下视频卡",!0);return}if(e==="upscale"){const b=Sh();u.prepare=b.prepare;const T=mt(u,b.frame,[196,8,-1.7],[0,-117,-.9]);fn(T,b.zoom,"放大对比","放下对比卡",!0);return}Dm(u,o,r)}function Dm(e,n,t){const i=document.querySelector("#kindle-workflow-template").content.firstElementChild.cloneNode(!0),a=mt(e,i,[206,4,-1.4],[0,-124,-.7]);fn(a,i.querySelector("button"),"放大转换流程图","放下转换流程图",!0),t.hidden=!1,t.classList.add("kindle-export-shot");const r=mt(e,t,[203,8,-2.3],[0,-126,-1.5]);fn(r,t.querySelector("button"),"放大截图","放下展示卡",!0);const o=t.querySelector("img"),c=t.querySelector("figcaption");n.hidden=!1,n.setAttribute("aria-label","Kindle 转换演示");const u=["处理流程",...qa.map(([v])=>v)].map((v,g)=>{const h=document.createElement("button");return h.type="button",h.textContent=v,h.addEventListener("click",()=>f(g)),n.append(h),h});function f(v,g=!1){if(v){const[h,_,b]=qa[v-1];o.alt=`${h} · 应用截图`,o.src=_,c.textContent=b}Ji(a,v===0),Ji(r,v!==0),u.forEach((h,_)=>h.setAttribute("aria-pressed",String(v===_))),g||($n=!0,Rn(Rt),on())}f(0,!0)}function Ji(e,n){e.object.visible=n,e.physical&&(e.physical.group.visible=n)}function Im(e,n){const t=Xh(),i=qh(),a=[[t,"原文与译文","放大对比","放下对比卡"],[i,"编辑器功能","放大编辑器截图","放下编辑器卡"]].filter(([u])=>u);n.hidden=a.length===1,n.setAttribute("aria-label","漫画翻译演示");const r=a.map(([u,f,v,g])=>{const h=mt(e,u.frame,[196,8,-1.7],[0,-144,-.9]);fn(h,u.zoom,v,g,!0);const _=document.createElement("button");return _.type="button",_.textContent=f,_.addEventListener("click",()=>c(f)),n.append(_),{display:u,piece:h,title:f,button:_}});let o;function c(u,f=!0){o=r.find(v=>v.title===u),f&&o.display.prepare();for(const{piece:v,button:g}of r){const h=v===o.piece;Ji(v,h),g.setAttribute("aria-pressed",String(h))}$n=!0,f&&(Rn(Rt),on())}c(r[0].title,!1),e.prepare=()=>o.display.prepare()}const yt=Mi("desk",[0,0]);mt(yt,document.querySelector(".brand"),[-438,324,4],[-44,312,3],!1);mt(yt,document.querySelector(".cover"),[-310,-1,3.2],[0,136,2.5]);mt(yt,document.querySelector(".translation"),[269,164,-5],[-86,-66,4]);mt(yt,document.querySelector(".upscale"),[295,321,3],[85,-67,-4]);mt(yt,document.querySelector(".sources"),[134,-46,4],[-88,-186,4]);mt(yt,document.querySelector(".shelves"),[388,-54,-5.5],[87,-190,-5.5]);mt(yt,document.querySelector(".download"),[250,-231,2.4],[-87,-293,2]);mt(yt,document.querySelector(".donate"),[296,-323,-3],[87,-292,-3]);Wp(document.querySelector(".comic"));for(const[e,n]of Object.entries(Pm))Um(e,n);const sr=Mi("donate",[-2520,1430],[-1525,1450]),{letter:lr,menu:Vo,payment:zo}=Hp();lr.classList.add("detail-sheet");Vo.classList.add("detail-sheet");sr.heading=lr.querySelector("h2");mt(sr,lr,[-196,27,2.6],[0,95,1]);mt(sr,Vo,[326,-15,-3],[0,-204,-1.5]);document.body.append(zo);const cr=Mi("download",[2870,110]),dr=document.querySelector("#download-template").content.firstElementChild.cloneNode(!0),Nm=dr.querySelector(".lift-board");cr.heading=dr.querySelector("h2");const Wo=mt(cr,dr,[0,15,-2],[0,16,-1.5]);fn(Wo,Nm,"拿起记事板","放下记事板");const zi=bt&&Am(Dt,bt.renderer,cr.props.foregroundCup,Wo.physical);for(const e of yt.objects){const n=e.object.element.querySelector(".card-arrow");n&&(e.arrow=or(n),e.destination=e.object.element.hash.slice(1))}const Fm=or(ir.querySelector(".back-direction"));function Xo(){var o;$n=!0;const e=Dt.clientWidth,n=Dt.clientHeight;Mt.aspect=e/n;const t=ym.matches,i=t?710:846,a=kn.degToRad(t?16:19);Hn=Math.max(i,(t?379:1375)/Mt.aspect),Qt=i/(2*Math.tan(a/2)),Mt.fov=kn.radToDeg(2*Math.atan(Hn/(2*Qt))),Mt.updateProjectionMatrix(),bt==null||bt.renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)),bt==null||bt.renderer.setSize(e,n),Ei.setSize(e,n),ko.resize(e,n,t);function r(c,u){const f=u/(En-u*mi/Qt),v=1+f*mi/Qt;return{x:c*v,y:f,perspective:v}}for(const c of At.values()){const[u,f]=t?c.portrait:c.desktop;c.center.set(u,f),(o=c.props)==null||o.arrange(t,r);for(const v of c.objects){const{object:g,desktop:h,portrait:_,physical:b}=v,[T,d,s]=t?_:h,R=r(T,d);g.position.set(c.center.x+R.x,c.center.y+R.y,((b==null?void 0:b.height)??3)+.1),g.rotation.set(0,0,kn.degToRad(s)),g.scale.set(R.perspective,.83*R.perspective**2/En,1),v.restPosition=g.position.clone(),v.restRotation=g.rotation.z,v.restScale=g.scale.clone(),ar(v)}}pt&&(Ko(pt),$o(pt,zn)),nn||dn.copy(At.get(Rt).center);for(const c of At.values()){qo(c.center,Qt);for(const u of c.objects)u.arrow&&Ho(u.arrow,u,c,At.get(u.destination))}on(0,Vn?Math.min(performance.now()-ci,fi):null)}function qo(e,n){Mt.position.set(e.x,e.y-n*mi,n*En),Mt.lookAt(e.x,e.y,0),Mt.updateMatrixWorld()}function on(e=0,n=null){n!==null&&Yo(n),qo(dn,Qt*(1+e));const t=At.get(Rt);if(t!==yt&&Ho(Fm,null,t,yt),Ei.render(Kn,Mt),$n){for(const i of At.values())for(const{physical:a}of i.objects)a==null||a.resize();$n=!1}bt==null||bt.draw(Mt,dn),zi==null||zi.draw(Mt,dn),ko.render(Mt,zn>0?pt:null)}function Yo(e){yt.objects.filter(n=>n.destination).forEach((n,t)=>{const{object:i,restPosition:a,restRotation:r}=n,{height:o,tilt:c,twist:u,drift:f}=Qp(e,t),g=i.element.offsetHeight*i.scale.y/2*Math.abs(Math.sin(c));i.rotation.set(c,0,r+u),i.position.copy(a),i.position.z+=o+g,i.position.x+=f,ar(n)})}function fn(e,n,t,i,a=!1){e.lift={button:n,label:t,returnLabel:i,centerShot:a},e.object.element.classList.add("liftable"),n.addEventListener("click",()=>gi(e,n.getAttribute("aria-pressed")!=="true")),e.object.element.addEventListener("click",r=>{r.target.closest("a, button, input, video")||n.getAttribute("aria-pressed")!=="true"&&(gi(e,!0),n.focus({preventScroll:!0}))})}function Ko(e){const{object:n,restPosition:t,station:i,lift:a}=e,{offsetWidth:r,offsetHeight:o}=n.element;a.width=r,a.height=o;const c=t.z+(a.centerShot?395:300),u=1-c/(Qt*En),f=Math.min(a.centerShot?1.65:1.23,Hn*Mt.aspect*u*(a.centerShot?.96:.91)/r,Hn*u*(a.centerShot?.84:.8)/o),v=(a.centerShot?c:300)*mi/En,g=a.centerShot?i.center.x:t.x,h=a.centerShot?i.center.y:t.y,_=a.centerShot?Hn*u*.028/En:0;a.position=new Ae(g,h-v-_,c),a.scale=new Ae(f,f,1)}function $o(e,n){const{object:t,restPosition:i,restRotation:a,restScale:r,lift:o}=e;t.position.lerpVectors(i,o.position,n),t.rotation.set((Math.PI/2-rr)*n,0,a*(1-n)),t.scale.lerpVectors(r,o.scale,n),ar(e)}function gi(e,n,t=!1){cancelAnimationFrame(Ya);const{button:i,label:a,returnLabel:r}=e.lift;i.setAttribute("aria-pressed",String(n)),i.setAttribute("aria-label",n?r:a),e.object.element.classList.toggle("raised",n),n&&(pt=e,Ko(e),Rn(Rt));const o=zn,c=Number(n),u=performance.now();function f(v){const g=t||hi.matches?1:Math.min((v-u)/510,1);zn=kn.lerp(o,c,g**2*(3-2*g)),$o(e,zn),g===1&&!n&&(e.object.element.style.removeProperty("--shot-exposure"),pt=null,nn||Rn(Rt)),nn||on(),Ya=g===1?0:requestAnimationFrame(f)}f(u)}function Zo(){const{button:e}=pt.lift;gi(pt,!1),e.focus({preventScroll:!0})}function Om(){ci=performance.now();function e(n){const t=Math.min(n-ci,fi);on(0,t),Vn=t===fi?0:requestAnimationFrame(e)}e(ci)}function Rn(e){for(const[n,t]of At)for(const i of t.objects){const{object:a,interactive:r}=i,o=(pt==null?void 0:pt.lift.centerShot)&&pt.station===t&&pt!==i,c=!r||!a.visible||n!==e||o;a.element.inert=c,a.element.setAttribute("aria-hidden",String(c))}}function Bm(e,n=!1){const t=Rt,i=At.get(e),a=dn.clone();if(!n&&e===t)return;Vn&&(cancelAnimationFrame(Vn),Vn=0,Yo(fi)),Rt=e,cancelAnimationFrame(nn),pt&&gi(pt,!1,n),Rn(n||hi.matches?e:null),ir.hidden=e==="desk";function r(){nn=0,dn.copy(i.center),Rn(e),on(),!n&&(e==="desk"?li==null||li.focus({preventScroll:!0}):i.heading.focus({preventScroll:!0}))}if(n||hi.matches){r();return}const o=performance.now();function c(u){const f=Math.min((u-o)/850,1),v=f*f*(3-2*f);if(f===1){r();return}dn.lerpVectors(a,i.center,v),on(Math.sin(f*Math.PI)*.105),nn=requestAnimationFrame(c)}nn=requestAnimationFrame(c)}function _i(){const[e]=location.hash.slice(1).split("/");return At.has(e)?e:"desk"}async function jo(e=!1){var i,a,r,o;const n=++Ka,t=_i();if(t!==Rt&&((a=(i=At.get(Rt)).leave)==null||a.call(i)),!e&&t==="desk"&&Rt!=="desk"){const c=()=>n===Ka&&_i()===t;if(await Qi.reveal(c),!c())return}!e&&t!=="desk"&&Rt==="desk"&&Qi.stage(),(o=(r=At.get(t)).prepare)==null||o.call(r),Bm(t,e)}Dt.addEventListener("click",e=>{if(pt&&!pt.object.element.contains(e.target)&&!ir.contains(e.target)){Zo();return}const n=e.target.closest("a.card");n&&(li=n)});window.addEventListener("hashchange",()=>{Dt.inert||jo()});window.addEventListener("resize",Xo);window.addEventListener("keydown",e=>{Dt.inert||zo.open||document.fullscreenElement||e.key!=="Escape"||(pt?Zo():Rt!=="desk"&&(location.hash="desk"))});async function Gm(){var t;const e=document.querySelector("#desk-progress");Qi.preload(),bt&&Dt.classList.add("rendered-paper"),Xo();let n;do{n=_i();const i=At.get(n);(t=i.prepare)==null||t.call(i);const a=i.objects,r=new Set([Go]);for(const{object:o}of a)if(o.visible)for(const c of o.element.querySelectorAll("img"))r.add(c);e.max=r.size+1,e.value=1,await Promise.all(Array.from(r,async o=>{await o.decode().catch(()=>{}),e.value++}))}while(n!==_i());await jo(!0),n==="desk"&&!hi.matches&&Om(),Dt.inert=!1,Dt.setAttribute("aria-busy","false"),document.querySelector("#desk-loader").hidden=!0}Gm();
