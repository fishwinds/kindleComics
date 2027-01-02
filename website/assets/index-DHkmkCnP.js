import{U as zt,c as ws,N as Xt,S as xn,C as Ze,M as Lt,R as Rs,e as $e,w as Be,V as Tt,l as Nr,F as Ei,W as Fr,a as qt,b as Qe,L as Tn,H as sn,D as Nt,B as Pt,d as Kn,f as Re,p as As,g as $n,h as Mi,i as Or,j as Cs,k as dt,O as po,m as Ke,E as Ps,P as Wn,A as Ls,n as yi,o as at,q as Yt,r as wn,s as Pn,t as Zn,u as gn,v as ys,x as Us,y as Ln,z as At,G as Qi,I as Ds,J as Mn,K as Br,Q as Is,T as Ns,X as On,Y as Fs,Z as Os,_ as Bs,$ as Gs,a0 as ks,a1 as Hs,a2 as Vs,a3 as zs,a4 as Ws,a5 as Xs,a6 as qs,a7 as Ys,a8 as Ks,a9 as $s,aa as Zs,ab as js,ac as ho,ad as Ui,ae as ii,af as Qs,ag as un,ah as Js,ai as el,aj as lr,ak as tl,al as cr,am as nl,an as il,ao as rl,ap as Ie,aq as al,ar as ol,as as sl,at as Zt,au as li,av as Xn,aw as ll,ax as $t,ay as Vn,az as tn,aA as cl,aB as mo,aC as go,aD as _o,aE as mi,aF as vo,aG as xo,aH as bo,aI as Ft,aJ as dl,aK as fl,aL as ul,aM as pl,aN as So,aO as hl,aP as ml,aQ as gl,aR as Di,aS as Ii,aT as Ni,aU as Fi,aV as Gr,aW as kr,aX as Hr,aY as Vr,aZ as zr,a_ as Wr,a$ as Xr,b0 as qr,b1 as Yr,b2 as Ji,b3 as Kr,b4 as $r,b5 as Zr,b6 as jr,b7 as Qr,b8 as Jr,b9 as ea,ba as ta,bb as na,bc as ia,bd as ra,be as aa,bf as oa,bg as sa,bh as la,bi as ca,bj as da,bk as fa,bl as ua,bm as pa,bn as er,bo as ha,bp as _l,bq as vl,br as xl,bs as bl,bt as Sl,bu as El,bv as Ml,bw as Tl,bx as ma,by as wl,bz as ci,bA as Rl,bB as ga,bC as _a,bD as va,bE as Eo,bF as Al,bG as Ti,bH as xa,bI as Cl,bJ as Mo,bK as an,bL as tr,bM as To,bN as Pl,bO as wo,bP as Ro,bQ as Ao,bR as Co,bS as Po,bT as Lo,bU as yo,bV as ba,bW as Uo,bX as di,bY as Oi,bZ as Ll,b_ as yl,b$ as Sa,c0 as Mt,c1 as Ul,c2 as Do,c3 as jn,c4 as yn,c5 as In,c6 as Dl,c7 as Il,c8 as Nl,c9 as Fl,ca as Ol,cb as Bl,cc as Gl,cd as kl,ce as Hl,cf as Vl,cg as zl,ch as bt,ci as Ut,cj as Nn,ck as Wl,cl as _n,cm as fi,cn as Kt,co as Rn,cp as Un,cq as Io,cr as No,cs as Fo,ct as Xl,cu as Oo,cv as Bo,cw as dr,cx as ql,cy as Yl,cz as Kl,cA as qn,cB as $l}from"./three-core-Bfw-IJ4k.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const Zl=""+new URL("advanced.mobile-DvsMdxAE.webp",import.meta.url).href,jl=""+new URL("advanced-ThdX-yq9.webp",import.meta.url).href,Ql=""+new URL("preview.mobile-B6B_V9c9.webp",import.meta.url).href,Jl=""+new URL("preview-Ds0PSETz.webp",import.meta.url).href;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Go(){let e=null,n=!1,t=null,i=null;function r(a,o){t(a,o),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function ec(e){const n=new WeakMap;function t(d,p){const f=d.array,v=d.usage,_=f.byteLength,u=e.createBuffer();e.bindBuffer(p,u),e.bufferData(p,f,v),d.onUploadCallback();let g;if(f instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=e.HALF_FLOAT;else if(f instanceof Uint16Array)d.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=e.SHORT;else if(f instanceof Uint32Array)g=e.UNSIGNED_INT;else if(f instanceof Int32Array)g=e.INT;else if(f instanceof Int8Array)g=e.BYTE;else if(f instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:d.version,size:_}}function i(d,p,f){const v=p.array,_=p.updateRanges;if(e.bindBuffer(f,d),_.length===0)e.bufferSubData(f,0,v);else{_.sort((g,S)=>g.start-S.start);let u=0;for(let g=1;g<_.length;g++){const S=_[u],T=_[g];T.start<=S.start+S.count+1?S.count=Math.max(S.count,T.start+T.count-S.start):(++u,_[u]=T)}_.length=u+1;for(let g=0,S=_.length;g<S;g++){const T=_[g];e.bufferSubData(f,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function r(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function a(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=n.get(d);p&&(e.deleteBuffer(p.buffer),n.delete(d))}function o(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=n.get(d);(!v||v.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const f=n.get(d);if(f===void 0)n.set(d,t(d,p));else if(f.version<d.version){if(f.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,d,p),f.version=d.version}}return{get:r,remove:a,update:o}}var tc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nc=`#ifdef USE_ALPHAHASH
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
#endif`,ic=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ac=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sc=`#ifdef USE_AOMAP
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
#endif`,lc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cc=`#ifdef USE_BATCHING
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
#endif`,dc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hc=`#ifdef USE_IRIDESCENCE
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
#endif`,mc=`#ifdef USE_BUMPMAP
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
#endif`,gc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ec=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tc=`#define PI 3.141592653589793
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
} // validated`,wc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rc=`vec3 transformedNormal = objectNormal;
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
#endif`,Ac=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dc=`#ifdef USE_ENVMAP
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
#endif`,Ic=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Nc=`#ifdef USE_ENVMAP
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
#endif`,Fc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oc=`#ifdef USE_ENVMAP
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
#endif`,Bc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vc=`#ifdef USE_GRADIENTMAP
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
}`,zc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qc=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yc=`#ifdef USE_ENVMAP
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
#endif`,Kc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$c=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qc=`PhysicalMaterial material;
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
#endif`,Jc=`uniform sampler2D dfgLUT;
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
}`,ed=`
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
#endif`,td=`#if defined( RE_IndirectDiffuse )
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
#endif`,nd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,id=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,rd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ld=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fd=`#if defined( USE_POINTS_UV )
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
#endif`,ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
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
#endif`,vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Td=`#ifdef USE_NORMALMAP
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
#endif`,wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ad=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ud=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Id=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kd=`float getShadowMask() {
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
}`,Hd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vd=`#ifdef USE_SKINNING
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
#endif`,zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wd=`#ifdef USE_SKINNING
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
#endif`,Xd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nf=`uniform sampler2D t2D;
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`#ifdef ENVMAP_TYPE_CUBE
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lf=`#include <common>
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
}`,cf=`#if DEPTH_PACKING == 3200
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
}`,df=`#define DISTANCE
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
}`,ff=`#define DISTANCE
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
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`uniform float scale;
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
}`,mf=`uniform vec3 diffuse;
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
}`,gf=`#include <common>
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
}`,_f=`uniform vec3 diffuse;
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
}`,vf=`#define LAMBERT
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
}`,xf=`#define LAMBERT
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
}`,bf=`#define MATCAP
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
}`,Sf=`#define MATCAP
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
}`,Ef=`#define NORMAL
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
}`,Mf=`#define NORMAL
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
}`,Tf=`#define PHONG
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
}`,wf=`#define PHONG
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
}`,Rf=`#define STANDARD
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
}`,Af=`#define STANDARD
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
}`,Cf=`#define TOON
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
}`,Pf=`#define TOON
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
}`,Lf=`uniform float size;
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
}`,yf=`uniform vec3 diffuse;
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
}`,Uf=`#include <common>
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
}`,Df=`uniform vec3 color;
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
}`,If=`uniform float rotation;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:tc,alphahash_pars_fragment:nc,alphamap_fragment:ic,alphamap_pars_fragment:rc,alphatest_fragment:ac,alphatest_pars_fragment:oc,aomap_fragment:sc,aomap_pars_fragment:lc,batching_pars_vertex:cc,batching_vertex:dc,begin_vertex:fc,beginnormal_vertex:uc,bsdfs:pc,iridescence_fragment:hc,bumpmap_pars_fragment:mc,clipping_planes_fragment:gc,clipping_planes_pars_fragment:_c,clipping_planes_pars_vertex:vc,clipping_planes_vertex:xc,color_fragment:bc,color_pars_fragment:Sc,color_pars_vertex:Ec,color_vertex:Mc,common:Tc,cube_uv_reflection_fragment:wc,defaultnormal_vertex:Rc,displacementmap_pars_vertex:Ac,displacementmap_vertex:Cc,emissivemap_fragment:Pc,emissivemap_pars_fragment:Lc,colorspace_fragment:yc,colorspace_pars_fragment:Uc,envmap_fragment:Dc,envmap_common_pars_fragment:Ic,envmap_pars_fragment:Nc,envmap_pars_vertex:Fc,envmap_physical_pars_fragment:Yc,envmap_vertex:Oc,fog_vertex:Bc,fog_pars_vertex:Gc,fog_fragment:kc,fog_pars_fragment:Hc,gradientmap_pars_fragment:Vc,lightmap_pars_fragment:zc,lights_lambert_fragment:Wc,lights_lambert_pars_fragment:Xc,lights_pars_begin:qc,lights_toon_fragment:Kc,lights_toon_pars_fragment:$c,lights_phong_fragment:Zc,lights_phong_pars_fragment:jc,lights_physical_fragment:Qc,lights_physical_pars_fragment:Jc,lights_fragment_begin:ed,lights_fragment_maps:td,lights_fragment_end:nd,lightprobes_pars_fragment:id,logdepthbuf_fragment:rd,logdepthbuf_pars_fragment:ad,logdepthbuf_pars_vertex:od,logdepthbuf_vertex:sd,map_fragment:ld,map_pars_fragment:cd,map_particle_fragment:dd,map_particle_pars_fragment:fd,metalnessmap_fragment:ud,metalnessmap_pars_fragment:pd,morphinstance_vertex:hd,morphcolor_vertex:md,morphnormal_vertex:gd,morphtarget_pars_vertex:_d,morphtarget_vertex:vd,normal_fragment_begin:xd,normal_fragment_maps:bd,normal_pars_fragment:Sd,normal_pars_vertex:Ed,normal_vertex:Md,normalmap_pars_fragment:Td,clearcoat_normal_fragment_begin:wd,clearcoat_normal_fragment_maps:Rd,clearcoat_pars_fragment:Ad,iridescence_pars_fragment:Cd,opaque_fragment:Pd,packing:Ld,premultiplied_alpha_fragment:yd,project_vertex:Ud,dithering_fragment:Dd,dithering_pars_fragment:Id,roughnessmap_fragment:Nd,roughnessmap_pars_fragment:Fd,shadowmap_pars_fragment:Od,shadowmap_pars_vertex:Bd,shadowmap_vertex:Gd,shadowmask_pars_fragment:kd,skinbase_vertex:Hd,skinning_pars_vertex:Vd,skinning_vertex:zd,skinnormal_vertex:Wd,specularmap_fragment:Xd,specularmap_pars_fragment:qd,tonemapping_fragment:Yd,tonemapping_pars_fragment:Kd,transmission_fragment:$d,transmission_pars_fragment:Zd,uv_pars_fragment:jd,uv_pars_vertex:Qd,uv_vertex:Jd,worldpos_vertex:ef,background_vert:tf,background_frag:nf,backgroundCube_vert:rf,backgroundCube_frag:af,cube_vert:of,cube_frag:sf,depth_vert:lf,depth_frag:cf,distance_vert:df,distance_frag:ff,equirect_vert:uf,equirect_frag:pf,linedashed_vert:hf,linedashed_frag:mf,meshbasic_vert:gf,meshbasic_frag:_f,meshlambert_vert:vf,meshlambert_frag:xf,meshmatcap_vert:bf,meshmatcap_frag:Sf,meshnormal_vert:Ef,meshnormal_frag:Mf,meshphong_vert:Tf,meshphong_frag:wf,meshphysical_vert:Rf,meshphysical_frag:Af,meshtoon_vert:Cf,meshtoon_frag:Pf,points_vert:Lf,points_frag:yf,shadow_vert:Uf,shadow_frag:Df,sprite_vert:If,sprite_frag:Nf},ce={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Re},probesMax:{value:new Re},probesResolution:{value:new Re}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Vt={basic:{uniforms:Mt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Mt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Mt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Mt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Mt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Mt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Mt([ce.points,ce.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Mt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Mt([ce.common,ce.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Mt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Mt([ce.sprite,ce.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Mt([ce.common,ce.displacementmap,{referencePosition:{value:new Re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Mt([ce.lights,ce.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Vt.physical={uniforms:Mt([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const ri={r:0,b:0,g:0},Ff=new Lt,ko=new Ie;ko.set(-1,0,0,0,1,0,0,0,1);function Of(e,n,t,i,r,a){const o=new Ze(0);let d=r===!0?0:1,p,f,v=null,_=0,u=null;function g(R){let D=R.isScene===!0?R.background:null;if(D&&D.isTexture){const b=R.backgroundBlurriness>0;D=n.get(D,b)}return D}function S(R){let D=!1;const b=g(R);b===null?c(o,d):b&&b.isColor&&(c(b,1),D=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(R,D){const b=g(D);b&&(b.isCubeTexture||b.mapping===Ti)?(f===void 0&&(f=new dt(new an(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:tr(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,E,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=b,f.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Ff.makeRotationFromEuler(D.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(ko),f.material.toneMapped=Qe.getTransfer(b.colorSpace)!==Ke,(v!==b||_!==b.version||u!==e.toneMapping)&&(f.material.needsUpdate=!0,v=b,_=b.version,u=e.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(p===void 0&&(p=new dt(new Ft(2,2),new Zt({name:"BackgroundMaterial",uniforms:tr(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(p)),p.material.uniforms.t2D.value=b,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Qe.getTransfer(b.colorSpace)!==Ke,b.matrixAutoUpdate===!0&&b.updateMatrix(),p.material.uniforms.uvTransform.value.copy(b.matrix),(v!==b||_!==b.version||u!==e.toneMapping)&&(p.material.needsUpdate=!0,v=b,_=b.version,u=e.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null))}function c(R,D){R.getRGB(ri,Mo(e)),t.buffers.color.setClear(ri.r,ri.g,ri.b,D,a)}function s(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return o},setClearColor:function(R,D=1){o.set(R),d=D,c(o,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,c(o,d)},render:S,addToRenderList:T,dispose:s}}function Bf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=u(null);let a=r,o=!1;function d(P,N,$,z,k){let H=!1;const V=_(P,z,$,N);a!==V&&(a=V,f(a.object)),H=g(P,z,$,k),H&&S(P,z,$,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(P,N,$,z),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function p(){return e.createVertexArray()}function f(P){return e.bindVertexArray(P)}function v(P){return e.deleteVertexArray(P)}function _(P,N,$,z){const k=z.wireframe===!0;let H=i[N.id];H===void 0&&(H={},i[N.id]=H);const V=P.isInstancedMesh===!0?P.id:0;let Z=H[V];Z===void 0&&(Z={},H[V]=Z);let te=Z[$.id];te===void 0&&(te={},Z[$.id]=te);let ee=te[k];return ee===void 0&&(ee=u(p()),te[k]=ee),ee}function u(P){const N=[],$=[],z=[];for(let k=0;k<t;k++)N[k]=0,$[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:$,attributeDivisors:z,object:P,attributes:{},index:null}}function g(P,N,$,z){const k=a.attributes,H=N.attributes;let V=0;const Z=$.getAttributes();for(const te in Z)if(Z[te].location>=0){const fe=k[te];let Se=H[te];if(Se===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(Se=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(Se=P.instanceColor)),fe===void 0||fe.attribute!==Se||Se&&fe.data!==Se.data)return!0;V++}return a.attributesNum!==V||a.index!==z}function S(P,N,$,z){const k={},H=N.attributes;let V=0;const Z=$.getAttributes();for(const te in Z)if(Z[te].location>=0){let fe=H[te];fe===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor));const Se={};Se.attribute=fe,fe&&fe.data&&(Se.data=fe.data),k[te]=Se,V++}a.attributes=k,a.attributesNum=V,a.index=z}function T(){const P=a.newAttributes;for(let N=0,$=P.length;N<$;N++)P[N]=0}function c(P){s(P,0)}function s(P,N){const $=a.newAttributes,z=a.enabledAttributes,k=a.attributeDivisors;$[P]=1,z[P]===0&&(e.enableVertexAttribArray(P),z[P]=1),k[P]!==N&&(e.vertexAttribDivisor(P,N),k[P]=N)}function R(){const P=a.newAttributes,N=a.enabledAttributes;for(let $=0,z=N.length;$<z;$++)N[$]!==P[$]&&(e.disableVertexAttribArray($),N[$]=0)}function D(P,N,$,z,k,H,V){V===!0?e.vertexAttribIPointer(P,N,$,k,H):e.vertexAttribPointer(P,N,$,z,k,H)}function b(P,N,$,z){T();const k=z.attributes,H=$.getAttributes(),V=N.defaultAttributeValues;for(const Z in H){const te=H[Z];if(te.location>=0){let ee=k[Z];if(ee===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){const fe=ee.normalized,Se=ee.itemSize,Xe=n.get(ee);if(Xe===void 0)continue;const ot=Xe.buffer,ke=Xe.type,K=Xe.bytesPerElement,ie=ke===e.INT||ke===e.UNSIGNED_INT||ee.gpuType===So;if(ee.isInterleavedBufferAttribute){const Q=ee.data,Ae=Q.stride,Ce=ee.offset;if(Q.isInstancedInterleavedBuffer){for(let Te=0;Te<te.locationSize;Te++)s(te.location+Te,Q.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Te=0;Te<te.locationSize;Te++)c(te.location+Te);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let Te=0;Te<te.locationSize;Te++)D(te.location+Te,Se/te.locationSize,ke,fe,Ae*K,(Ce+Se/te.locationSize*Te)*K,ie)}else{if(ee.isInstancedBufferAttribute){for(let Q=0;Q<te.locationSize;Q++)s(te.location+Q,ee.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Q=0;Q<te.locationSize;Q++)c(te.location+Q);e.bindBuffer(e.ARRAY_BUFFER,ot);for(let Q=0;Q<te.locationSize;Q++)D(te.location+Q,Se/te.locationSize,ke,fe,Se*K,Se/te.locationSize*Q*K,ie)}}else if(V!==void 0){const fe=V[Z];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(te.location,fe);break;case 3:e.vertexAttrib3fv(te.location,fe);break;case 4:e.vertexAttrib4fv(te.location,fe);break;default:e.vertexAttrib1fv(te.location,fe)}}}}R()}function w(){M();for(const P in i){const N=i[P];for(const $ in N){const z=N[$];for(const k in z){const H=z[k];for(const V in H)v(H[V].object),delete H[V];delete z[k]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;const N=i[P.id];for(const $ in N){const z=N[$];for(const k in z){const H=z[k];for(const V in H)v(H[V].object),delete H[V];delete z[k]}}delete i[P.id]}function U(P){for(const N in i){const $=i[N];for(const z in $){const k=$[z];if(k[P.id]===void 0)continue;const H=k[P.id];for(const V in H)v(H[V].object),delete H[V];delete k[P.id]}}}function m(P){for(const N in i){const $=i[N],z=P.isInstancedMesh===!0?P.id:0,k=$[z];if(k!==void 0){for(const H in k){const V=k[H];for(const Z in V)v(V[Z].object),delete V[Z];delete k[H]}delete $[z],Object.keys($).length===0&&delete i[N]}}}function M(){y(),o=!0,a!==r&&(a=r,f(a.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:d,reset:M,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:m,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:c,disableUnusedAttributes:R}}function Gf(e,n,t){let i;function r(p){i=p}function a(p,f){e.drawArrays(i,p,f),t.update(f,i,1)}function o(p,f,v){v!==0&&(e.drawArraysInstanced(i,p,f,v),t.update(f,i,v))}function d(p,f,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,f,0,v);let u=0;for(let g=0;g<v;g++)u+=f[g];t.update(u,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=d}function kf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const U=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(U){return!(U!==Yt&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(U){const m=U===sn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(U!==zt&&i.convert(U)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==tn&&!m)}function p(U){if(U==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const v=p(f);v!==f&&(Be("WebGLRenderer:",f,"not supported, using",v,"instead."),f=v);const _=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),c=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),s=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),D=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:p,textureFormatReadable:o,textureTypeReadable:d,precision:f,logarithmicDepthBuffer:_,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:S,maxTextureSize:T,maxCubemapSize:c,maxAttributes:s,maxVertexUniforms:R,maxVaryings:D,maxFragmentUniforms:b,maxSamples:w,samples:E}}function Hf(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new al,d=new Ie,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,u){const g=_.length!==0||u||i!==0||r;return r=u,i=_.length,g},this.beginShadows=function(){a=!0,v(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,u){t=v(_,u,0)},this.setState=function(_,u,g){const S=_.clippingPlanes,T=_.clipIntersection,c=_.clipShadows,s=e.get(_);if(!r||S===null||S.length===0||a&&!c)a?v(null):f();else{const R=a?0:i,D=R*4;let b=s.clippingState||null;p.value=b,b=v(S,u,D,g);for(let w=0;w!==D;++w)b[w]=t[w];s.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function f(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(_,u,g,S){const T=_!==null?_.length:0;let c=null;if(T!==0){if(c=p.value,S!==!0||c===null){const s=g+T*4,R=u.matrixWorldInverse;d.getNormalMatrix(R),(c===null||c.length<s)&&(c=new Float32Array(s));for(let D=0,b=g;D!==T;++D,b+=4)o.copy(_[D]).applyMatrix4(R,d),o.normal.toArray(c,b),c[b+3]=o.constant}p.value=c,p.needsUpdate=!0}return n.numPlanes=T,n.numIntersection=0,c}}const nn=4,Ea=[.125,.215,.35,.446,.526,.582],fn=20,Vf=256,Bn=new po,Ma=new Ze;let Bi=null,Gi=0,ki=0,Hi=!1;const zf=new Re;class Ta{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:d=zf}=a;Bi=this._renderer.getRenderTarget(),Gi=this._renderer.getActiveCubeFace(),ki=this._renderer.getActiveMipmapLevel(),Hi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(n,i,r,p,d),t>0&&this._blur(p,0,0,t),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Aa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ra(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Bi,Gi,ki),this._renderer.xr.enabled=Hi,n.scissorTest=!1,En(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===jn||n.mapping===yn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Bi=this._renderer.getRenderTarget(),Gi=this._renderer.getActiveCubeFace(),ki=this._renderer.getActiveMipmapLevel(),Hi=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:sn,format:Yt,colorSpace:Do,depthBuffer:!1},r=wa(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wa(n,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Wf(a)),this._blurMaterial=qf(a,n,t),this._ggxMaterial=Xf(a,n,t)}return r}_compileMaterial(n){const t=new dt(new Mi,n);this._renderer.compile(t,Bn)}_sceneToCubeUV(n,t,i,r,a){const p=new Wn(90,1,t,i),f=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,u=_.autoClear,g=_.toneMapping;_.getClearColor(Ma),_.toneMapping=Xt,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(r),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new an,new In({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,c=T.material;let s=!1;const R=n.background;R?R.isColor&&(c.color.copy(R),n.background=null,s=!0):(c.color.copy(Ma),s=!0);for(let D=0;D<6;D++){const b=D%3;b===0?(p.up.set(0,f[D],0),p.position.set(a.x,a.y,a.z),p.lookAt(a.x+v[D],a.y,a.z)):b===1?(p.up.set(0,0,f[D]),p.position.set(a.x,a.y,a.z),p.lookAt(a.x,a.y+v[D],a.z)):(p.up.set(0,f[D],0),p.position.set(a.x,a.y,a.z),p.lookAt(a.x,a.y,a.z+v[D]));const w=this._cubeSize;En(r,b*w,D>2?w:0,w,w),_.setRenderTarget(r),s&&_.render(T,p),_.render(n,p)}_.toneMapping=g,_.autoClear=u,n.background=R}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===jn||n.mapping===yn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Aa()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ra());const a=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const d=a.uniforms;d.envMap.value=n;const p=this._cubeSize;En(t,0,0,3*p,2*p),i.setRenderTarget(t),i.render(o,Bn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(n,a-1,a);t.autoClear=i}_applyGGXFilter(n,t,i){const r=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,d=this._lodMeshes[i];d.material=o;const p=o.uniforms,f=i/(this._lodMeshes.length-1),v=t/(this._lodMeshes.length-1),_=Math.sqrt(f*f-v*v),u=0+f*1.25,g=_*u,{_lodMax:S}=this,T=this._sizeLods[i],c=3*T*(i>S-nn?i-S+nn:0),s=4*(this._cubeSize-T);p.envMap.value=n.texture,p.roughness.value=g,p.mipInt.value=S-t,En(a,c,s,3*T,2*T),r.setRenderTarget(a),r.render(d,Bn),p.envMap.value=a.texture,p.roughness.value=0,p.mipInt.value=S-i,En(n,c,s,3*T,2*T),r.setRenderTarget(n),r.render(d,Bn)}_blur(n,t,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,r,"latitudinal",a),this._halfBlur(o,n,i,i,r,"longitudinal",a)}_halfBlur(n,t,i,r,a,o,d){const p=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");const v=3,_=this._lodMeshes[r];_.material=f;const u=f.uniforms,g=this._sizeLods[i]-1,S=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*fn-1),T=a/S,c=isFinite(a)?1+Math.floor(v*T):fn;c>fn&&Be(`sigmaRadians, ${a}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${fn}`);const s=[];let R=0;for(let U=0;U<fn;++U){const m=U/T,M=Math.exp(-m*m/2);s.push(M),U===0?R+=M:U<c&&(R+=2*M)}for(let U=0;U<s.length;U++)s[U]=s[U]/R;u.envMap.value=n.texture,u.samples.value=c,u.weights.value=s,u.latitudinal.value=o==="latitudinal",d&&(u.poleAxis.value=d);const{_lodMax:D}=this;u.dTheta.value=S,u.mipInt.value=D-i;const b=this._sizeLods[r],w=3*b*(r>D-nn?r-D+nn:0),E=4*(this._cubeSize-b);En(t,w,E,3*b,2*b),p.setRenderTarget(t),p.render(_,Bn)}}function Wf(e){const n=[],t=[],i=[];let r=e;const a=e-nn+1+Ea.length;for(let o=0;o<a;o++){const d=Math.pow(2,r);n.push(d);let p=1/d;o>e-nn?p=Ea[o-e+nn-1]:o===0&&(p=0),t.push(p);const f=1/(d-2),v=-f,_=1+f,u=[v,v,_,v,_,_,v,v,_,_,v,_],g=6,S=6,T=3,c=2,s=1,R=new Float32Array(T*S*g),D=new Float32Array(c*S*g),b=new Float32Array(s*S*g);for(let E=0;E<g;E++){const U=E%3*2/3-1,m=E>2?0:-1,M=[U,m,0,U+2/3,m,0,U+2/3,m+1,0,U,m,0,U+2/3,m+1,0,U,m+1,0];R.set(M,T*S*E),D.set(u,c*S*E);const y=[E,E,E,E,E,E];b.set(y,s*S*E)}const w=new Mi;w.setAttribute("position",new li(R,T)),w.setAttribute("uv",new li(D,c)),w.setAttribute("faceIndex",new li(b,s)),i.push(new dt(w,null)),r>nn&&r--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function wa(e,n,t){const i=new qt(e,n,t);return i.texture.mapping=Ti,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function En(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function Xf(e,n,t){return new Zt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Vf,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wi(),fragmentShader:`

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
		`,blending:$t,depthTest:!1,depthWrite:!1})}function qf(e,n,t){const i=new Float32Array(fn),r=new Re(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:fn,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wi(),fragmentShader:`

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
		`,blending:$t,depthTest:!1,depthWrite:!1})}function Ra(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wi(),fragmentShader:`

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
		`,blending:$t,depthTest:!1,depthWrite:!1})}function Aa(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$t,depthTest:!1,depthWrite:!1})}function wi(){return`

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
	`}class Ho extends qt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new To(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new an(5,5,5),a=new Zt({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pt,blending:$t});a.uniforms.tEquirect.value=t;const o=new dt(r,a),d=t.minFilter;return t.minFilter===Tn&&(t.minFilter=At),new Pl(1,10,this).update(n,o),t.minFilter=d,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}function Yf(e){let n=new WeakMap,t=new WeakMap,i=null;function r(u,g=!1){return u==null?null:g?o(u):a(u)}function a(u){if(u&&u.isTexture){const g=u.mapping;if(g===di||g===Oi)if(n.has(u)){const S=n.get(u).texture;return d(S,u.mapping)}else{const S=u.image;if(S&&S.height>0){const T=new Ho(S.height);return T.fromEquirectangularTexture(e,u),n.set(u,T),u.addEventListener("dispose",f),d(T.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){const g=u.mapping,S=g===di||g===Oi,T=g===jn||g===yn;if(S||T){let c=t.get(u);const s=c!==void 0?c.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==s)return i===null&&(i=new Ta(e)),c=S?i.fromEquirectangular(u,c):i.fromCubemap(u,c),c.texture.pmremVersion=u.pmremVersion,t.set(u,c),c.texture;if(c!==void 0)return c.texture;{const R=u.image;return S&&R&&R.height>0||T&&R&&p(R)?(i===null&&(i=new Ta(e)),c=S?i.fromEquirectangular(u):i.fromCubemap(u),c.texture.pmremVersion=u.pmremVersion,t.set(u,c),u.addEventListener("dispose",v),c.texture):null}}}return u}function d(u,g){return g===di?u.mapping=jn:g===Oi&&(u.mapping=yn),u}function p(u){let g=0;const S=6;for(let T=0;T<S;T++)u[T]!==void 0&&g++;return g===S}function f(u){const g=u.target;g.removeEventListener("dispose",f);const S=n.get(g);S!==void 0&&(n.delete(g),S.dispose())}function v(u){const g=u.target;g.removeEventListener("dispose",v);const S=t.get(g);S!==void 0&&(t.delete(g),S.dispose())}function _(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:_}}function Kf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ds("WebGLRenderer: "+i+" extension not supported."),r}}}function $f(e,n,t,i){const r={},a=new WeakMap;function o(_){const u=_.target;u.index!==null&&n.remove(u.index);for(const S in u.attributes)n.remove(u.attributes[S]);u.removeEventListener("dispose",o),delete r[u.id];const g=a.get(u);g&&(n.remove(g),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function d(_,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function p(_){const u=_.attributes;for(const g in u)n.update(u[g],e.ARRAY_BUFFER)}function f(_){const u=[],g=_.index,S=_.attributes.position;let T=0;if(S===void 0)return;if(g!==null){const R=g.array;T=g.version;for(let D=0,b=R.length;D<b;D+=3){const w=R[D+0],E=R[D+1],U=R[D+2];u.push(w,E,E,U,U,w)}}else{const R=S.array;T=S.version;for(let D=0,b=R.length/3-1;D<b;D+=3){const w=D+0,E=D+1,U=D+2;u.push(w,E,E,U,U,w)}}const c=new(S.count>=65535?Ll:yl)(u,1);c.version=T;const s=a.get(_);s&&n.remove(s),a.set(_,c)}function v(_){const u=a.get(_);if(u){const g=_.index;g!==null&&u.version<g.version&&f(_)}else f(_);return a.get(_)}return{get:d,update:p,getWireframeAttribute:v}}function Zf(e,n,t){let i;function r(_){i=_}let a,o;function d(_){a=_.type,o=_.bytesPerElement}function p(_,u){e.drawElements(i,u,a,_*o),t.update(u,i,1)}function f(_,u,g){g!==0&&(e.drawElementsInstanced(i,u,a,_*o,g),t.update(u,i,g))}function v(_,u,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,_,0,g);let T=0;for(let c=0;c<g;c++)T+=u[c];t.update(T,i,1)}this.setMode=r,this.setIndex=d,this.render=p,this.renderInstances=f,this.renderMultiDraw=v}function jf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,d){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=d*(a/3);break;case e.LINES:t.lines+=d*(a/2);break;case e.LINE_STRIP:t.lines+=d*(a-1);break;case e.LINE_LOOP:t.lines+=d*a;break;case e.POINTS:t.points+=d*a;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Qf(e,n,t){const i=new WeakMap,r=new Tt;function a(o,d,p){const f=o.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let u=i.get(d);if(u===void 0||u.count!==_){let M=function(){U.dispose(),i.delete(d),d.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const g=d.morphAttributes.position!==void 0,S=d.morphAttributes.normal!==void 0,T=d.morphAttributes.color!==void 0,c=d.morphAttributes.position||[],s=d.morphAttributes.normal||[],R=d.morphAttributes.color||[];let D=0;g===!0&&(D=1),S===!0&&(D=2),T===!0&&(D=3);let b=d.attributes.position.count*D,w=1;b>n.maxTextureSize&&(w=Math.ceil(b/n.maxTextureSize),b=n.maxTextureSize);const E=new Float32Array(b*w*4*_),U=new Eo(E,b,w,_);U.type=tn,U.needsUpdate=!0;const m=D*4;for(let y=0;y<_;y++){const P=c[y],N=s[y],$=R[y],z=b*w*4*y;for(let k=0;k<P.count;k++){const H=k*m;g===!0&&(r.fromBufferAttribute(P,k),E[z+H+0]=r.x,E[z+H+1]=r.y,E[z+H+2]=r.z,E[z+H+3]=0),S===!0&&(r.fromBufferAttribute(N,k),E[z+H+4]=r.x,E[z+H+5]=r.y,E[z+H+6]=r.z,E[z+H+7]=0),T===!0&&(r.fromBufferAttribute($,k),E[z+H+8]=r.x,E[z+H+9]=r.y,E[z+H+10]=r.z,E[z+H+11]=$.itemSize===4?r.w:1)}}u={count:_,texture:U,size:new at(b,w)},i.set(d,u),d.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let g=0;for(let T=0;T<f.length;T++)g+=f[T];const S=d.morphTargetsRelative?1:1-g;p.getUniforms().setValue(e,"morphTargetBaseInfluence",S),p.getUniforms().setValue(e,"morphTargetInfluences",f)}p.getUniforms().setValue(e,"morphTargetsTexture",u.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function Jf(e,n,t,i,r){let a=new WeakMap;function o(f){const v=r.render.frame,_=f.geometry,u=n.get(f,_);if(a.get(u)!==v&&(n.update(u),a.set(u,v)),f.isInstancedMesh&&(f.hasEventListener("dispose",p)===!1&&f.addEventListener("dispose",p),a.get(f)!==v&&(t.update(f.instanceMatrix,e.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,e.ARRAY_BUFFER),a.set(f,v))),f.isSkinnedMesh){const g=f.skeleton;a.get(g)!==v&&(g.update(),a.set(g,v))}return u}function d(){a=new WeakMap}function p(f){const v=f.target;v.removeEventListener("dispose",p),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:o,dispose:d}}const eu={[yo]:"LINEAR_TONE_MAPPING",[Lo]:"REINHARD_TONE_MAPPING",[Po]:"CINEON_TONE_MAPPING",[Co]:"ACES_FILMIC_TONE_MAPPING",[Ao]:"AGX_TONE_MAPPING",[Ro]:"NEUTRAL_TONE_MAPPING",[wo]:"CUSTOM_TONE_MAPPING"};function tu(e,n,t,i,r,a){const o=new qt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,depthTexture:r?new $n(n,t):void 0}),d=new qt(n,t,{type:sn,depthBuffer:!1,stencilBuffer:!1}),p=new Mi;p.setAttribute("position",new Or([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Or([0,2,0,0,2,0],2));const f=new Cs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new dt(p,f),_=new po(-1,1,1,-1,0,1);let u=null,g=null,S=!1,T,c=null,s=[],R=!1;this.setSize=function(D,b){o.setSize(D,b),d.setSize(D,b);for(let w=0;w<s.length;w++){const E=s[w];E.setSize&&E.setSize(D,b)}},this.setEffects=function(D){s=D,R=s.length>0&&s[0].isRenderPass===!0;const b=o.width,w=o.height;for(let E=0;E<s.length;E++){const U=s[E];U.setSize&&U.setSize(b,w)}},this.begin=function(D,b){if(S||D.toneMapping===Xt&&s.length===0)return!1;if(c=b,b!==null){const w=b.width,E=b.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return R===!1&&D.setRenderTarget(o),T=D.toneMapping,D.toneMapping=Xt,!0},this.hasRenderPass=function(){return R},this.end=function(D,b){D.toneMapping=T,S=!0;let w=o,E=d;for(let U=0;U<s.length;U++){const m=s[U];if(m.enabled!==!1&&(m.render(D,E,w,b),m.needsSwap!==!1)){const M=w;w=E,E=M}}if(u!==D.outputColorSpace||g!==D.toneMapping){u=D.outputColorSpace,g=D.toneMapping,f.defines={},Qe.getTransfer(u)===Ke&&(f.defines.SRGB_TRANSFER="");const U=eu[g];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,D.setRenderTarget(c),D.render(v,_),c=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),d.dispose(),p.dispose(),f.dispose()}}const Vo=new Bl,nr=new $n(1,1),zo=new Eo,Wo=new Dl,Xo=new To,Ca=[],Pa=[],La=new Float32Array(16),ya=new Float32Array(9),Ua=new Float32Array(4);function Fn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Ca[r];if(a===void 0&&(a=new Float32Array(r),Ca[r]=a),n!==0){i.toArray(a,0);for(let o=1,d=0;o!==n;++o)d+=t,e[o].toArray(a,d)}return a}function ft(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ut(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ri(e,n){let t=Pa[n];t===void 0&&(t=new Int32Array(n),Pa[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function nu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function iu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2fv(this.addr,n),ut(t,n)}}function ru(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ft(t,n))return;e.uniform3fv(this.addr,n),ut(t,n)}}function au(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4fv(this.addr,n),ut(t,n)}}function ou(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ut(t,n)}else{if(ft(t,i))return;Ua.set(i),e.uniformMatrix2fv(this.addr,!1,Ua),ut(t,i)}}function su(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ut(t,n)}else{if(ft(t,i))return;ya.set(i),e.uniformMatrix3fv(this.addr,!1,ya),ut(t,i)}}function lu(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ft(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ut(t,n)}else{if(ft(t,i))return;La.set(i),e.uniformMatrix4fv(this.addr,!1,La),ut(t,i)}}function cu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function du(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2iv(this.addr,n),ut(t,n)}}function fu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ft(t,n))return;e.uniform3iv(this.addr,n),ut(t,n)}}function uu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4iv(this.addr,n),ut(t,n)}}function pu(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function hu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ft(t,n))return;e.uniform2uiv(this.addr,n),ut(t,n)}}function mu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ft(t,n))return;e.uniform3uiv(this.addr,n),ut(t,n)}}function gu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ft(t,n))return;e.uniform4uiv(this.addr,n),ut(t,n)}}function _u(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(nr.compareFunction=t.isReversedDepthBuffer()?lr:cr,a=nr):a=Vo,t.setTexture2D(n||a,r)}function vu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Wo,r)}function xu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||Xo,r)}function bu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||zo,r)}function Su(e){switch(e){case 5126:return nu;case 35664:return iu;case 35665:return ru;case 35666:return au;case 35674:return ou;case 35675:return su;case 35676:return lu;case 5124:case 35670:return cu;case 35667:case 35671:return du;case 35668:case 35672:return fu;case 35669:case 35673:return uu;case 5125:return pu;case 36294:return hu;case 36295:return mu;case 36296:return gu;case 35678:case 36198:case 36298:case 36306:case 35682:return _u;case 35679:case 36299:case 36307:return vu;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return bu}}function Eu(e,n){e.uniform1fv(this.addr,n)}function Mu(e,n){const t=Fn(n,this.size,2);e.uniform2fv(this.addr,t)}function Tu(e,n){const t=Fn(n,this.size,3);e.uniform3fv(this.addr,t)}function wu(e,n){const t=Fn(n,this.size,4);e.uniform4fv(this.addr,t)}function Ru(e,n){const t=Fn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Au(e,n){const t=Fn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Cu(e,n){const t=Fn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Pu(e,n){e.uniform1iv(this.addr,n)}function Lu(e,n){e.uniform2iv(this.addr,n)}function yu(e,n){e.uniform3iv(this.addr,n)}function Uu(e,n){e.uniform4iv(this.addr,n)}function Du(e,n){e.uniform1uiv(this.addr,n)}function Iu(e,n){e.uniform2uiv(this.addr,n)}function Nu(e,n){e.uniform3uiv(this.addr,n)}function Fu(e,n){e.uniform4uiv(this.addr,n)}function Ou(e,n,t){const i=this.cache,r=n.length,a=Ri(t,r);ft(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=nr:o=Vo;for(let d=0;d!==r;++d)t.setTexture2D(n[d]||o,a[d])}function Bu(e,n,t){const i=this.cache,r=n.length,a=Ri(t,r);ft(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Wo,a[o])}function Gu(e,n,t){const i=this.cache,r=n.length,a=Ri(t,r);ft(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));for(let o=0;o!==r;++o)t.setTextureCube(n[o]||Xo,a[o])}function ku(e,n,t){const i=this.cache,r=n.length,a=Ri(t,r);ft(i,a)||(e.uniform1iv(this.addr,a),ut(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||zo,a[o])}function Hu(e){switch(e){case 5126:return Eu;case 35664:return Mu;case 35665:return Tu;case 35666:return wu;case 35674:return Ru;case 35675:return Au;case 35676:return Cu;case 5124:case 35670:return Pu;case 35667:case 35671:return Lu;case 35668:case 35672:return yu;case 35669:case 35673:return Uu;case 5125:return Du;case 36294:return Iu;case 36295:return Nu;case 36296:return Fu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ou;case 35679:case 36299:case 36307:return Bu;case 35680:case 36300:case 36308:case 36293:return Gu;case 36289:case 36303:case 36311:case 36292:return ku}}class Vu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Su(t.type)}}class zu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hu(t.type)}}class Wu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const d=r[a];d.setValue(n,t[d.id],i)}}}const Vi=/(\w+)(\])?(\[|\.)?/g;function Da(e,n){e.seq.push(n),e.map[n.id]=n}function Xu(e,n,t){const i=e.name,r=i.length;for(Vi.lastIndex=0;;){const a=Vi.exec(i),o=Vi.lastIndex;let d=a[1];const p=a[2]==="]",f=a[3];if(p&&(d=d|0),f===void 0||f==="["&&o+2===r){Da(t,f===void 0?new Vu(d,e,n):new zu(d,e,n));break}else{let _=t.map[d];_===void 0&&(_=new Wu(d),Da(t,_)),t=_}}}class ui{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const d=n.getActiveUniform(t,o),p=n.getUniformLocation(t,d.name);Xu(d,p,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const d=t[a],p=i[d.id];p.needsUpdate!==!1&&d.setValue(n,p.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function Ia(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const qu=37297;let Yu=0;function Ku(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const d=o+1;i.push(`${d===n?">":" "} ${d}: ${t[o]}`)}return i.join(`
`)}const Na=new Ie;function $u(e){Qe._getMatrix(Na,Qe.workingColorSpace,e);const n=`mat3( ${Na.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(e)){case Uo:return[n,"LinearTransferOETF"];case Ke:return[n,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Fa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const d=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Ku(e.getShaderSource(n),d)}else return a}function Zu(e,n){const t=$u(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ju={[yo]:"Linear",[Lo]:"Reinhard",[Po]:"Cineon",[Co]:"ACESFilmic",[Ao]:"AgX",[Ro]:"Neutral",[wo]:"Custom"};function Qu(e,n){const t=ju[n];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ai=new Re;function Ju(){Qe.getLuminanceCoefficients(ai);const e=ai.x.toFixed(4),n=ai.y.toFixed(4),t=ai.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ep(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zn).join(`
`)}function tp(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function np(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let d=1;a.type===e.FLOAT_MAT2&&(d=2),a.type===e.FLOAT_MAT3&&(d=3),a.type===e.FLOAT_MAT4&&(d=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:d}}return t}function zn(e){return e!==""}function Oa(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Ba(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function ir(e){return e.replace(ip,ap)}const rp=new Map;function ap(e,n){let t=ye[n];if(t===void 0){const i=rp.get(n);if(i!==void 0)t=ye[i],Be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return ir(t)}const op=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ga(e){return e.replace(op,sp)}function sp(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ka(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const lp={[Xn]:"SHADOWMAP_TYPE_PCF",[Vn]:"SHADOWMAP_TYPE_VSM"};function cp(e){return lp[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dp={[jn]:"ENVMAP_TYPE_CUBE",[yn]:"ENVMAP_TYPE_CUBE",[Ti]:"ENVMAP_TYPE_CUBE_UV"};function fp(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":dp[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const up={[yn]:"ENVMAP_MODE_REFRACTION"};function pp(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":up[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const hp={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Fl]:"ENVMAP_BLENDING_MIX",[Nl]:"ENVMAP_BLENDING_ADD"};function mp(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":hp[e.combine]||"ENVMAP_BLENDING_NONE"}function gp(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _p(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,d=t.fragmentShader;const p=cp(t),f=fp(t),v=pp(t),_=mp(t),u=gp(t),g=ep(t),S=tp(a),T=r.createProgram();let c,s,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(zn).join(`
`),c.length>0&&(c+=`
`),s=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(zn).join(`
`),s.length>0&&(s+=`
`)):(c=[ka(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zn).join(`
`),s=[ka(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+v:"",t.envMap?"#define "+_:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xt?"#define TONE_MAPPING":"",t.toneMapping!==Xt?ye.tonemapping_pars_fragment:"",t.toneMapping!==Xt?Qu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Zu("linearToOutputTexel",t.outputColorSpace),Ju(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zn).join(`
`)),o=ir(o),o=Oa(o,t),o=Ba(o,t),d=ir(d),d=Oa(d,t),d=Ba(d,t),o=Ga(o),d=Ga(d),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,c=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,s=["#define varying in",t.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+s);const D=R+c+o,b=R+s+d,w=Ia(r,r.VERTEX_SHADER,D),E=Ia(r,r.FRAGMENT_SHADER,b);r.attachShader(T,w),r.attachShader(T,E),t.index0AttributeName!==void 0?r.bindAttribLocation(T,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function U(P){if(e.debug.checkShaderErrors){const N=r.getProgramInfoLog(T)||"",$=r.getShaderInfoLog(w)||"",z=r.getShaderInfoLog(E)||"",k=N.trim(),H=$.trim(),V=z.trim();let Z=!0,te=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(Z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,T,w,E);else{const ee=Fa(r,w,"vertex"),fe=Fa(r,E,"fragment");$e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ee+`
`+fe)}else k!==""?Be("WebGLProgram: Program Info Log:",k):(H===""||V==="")&&(te=!1);te&&(P.diagnostics={runnable:Z,programLog:k,vertexShader:{log:H,prefix:c},fragmentShader:{log:V,prefix:s}})}r.deleteShader(w),r.deleteShader(E),m=new ui(r,T),M=np(r,T)}let m;this.getUniforms=function(){return m===void 0&&U(this),m};let M;this.getAttributes=function(){return M===void 0&&U(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(T,qu)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yu++,this.cacheKey=n,this.usedTimes=1,this.program=T,this.vertexShader=w,this.fragmentShader=E,this}let vp=0;class xp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new bp(n),t.set(n,i)),i}}class bp{constructor(n){this.id=vp++,this.code=n,this.usedTimes=0}}function Sp(e){return e===Ln||e===Ji||e===er}function Ep(e,n,t,i,r,a){const o=new Ul,d=new xp,p=new Set,f=[],v=new Map,_=i.logarithmicDepthBuffer;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(m){return p.add(m),m===0?"uv":`uv${m}`}function T(m,M,y,P,N,$){const z=P.fog,k=N.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Z=n.get(m.envMap||H,V),te=Z&&Z.mapping===Ti?Z.image.height:null,ee=g[m.type];m.precision!==null&&(u=i.getMaxPrecision(m.precision),u!==m.precision&&Be("WebGLProgram.getParameters:",m.precision,"not supported, using",u,"instead."));const fe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Se=fe!==void 0?fe.length:0;let Xe=0;k.morphAttributes.position!==void 0&&(Xe=1),k.morphAttributes.normal!==void 0&&(Xe=2),k.morphAttributes.color!==void 0&&(Xe=3);let ot,ke,K,ie;if(ee){const ge=Vt[ee];ot=ge.vertexShader,ke=ge.fragmentShader}else{ot=m.vertexShader,ke=m.fragmentShader;const ge=d.getVertexShaderStage(m),et=d.getFragmentShaderStage(m);d.update(m,ge,et),K=ge.id,ie=et.id}const Q=e.getRenderTarget(),Ae=e.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,nt=!!m.map,De=!!m.matcap,Ve=!!Z,Oe=!!m.aoMap,Ne=!!m.lightMap,st=!!m.bumpMap&&m.wireframe===!1,ct=!!m.normalMap,pt=!!m.displacementMap,gt=!!m.emissiveMap,Je=!!m.metalnessMap,lt=!!m.roughnessMap,C=m.anisotropy>0,Et=m.clearcoat>0,Ge=m.dispersion>0,x=m.iridescence>0,l=m.sheen>0,I=m.transmission>0,B=C&&!!m.anisotropyMap,W=Et&&!!m.clearcoatMap,J=Et&&!!m.clearcoatNormalMap,re=Et&&!!m.clearcoatRoughnessMap,X=x&&!!m.iridescenceMap,Y=x&&!!m.iridescenceThicknessMap,ae=l&&!!m.sheenColorMap,xe=l&&!!m.sheenRoughnessMap,le=!!m.specularMap,oe=!!m.specularColorMap,Me=!!m.specularIntensityMap,we=I&&!!m.transmissionMap,Pe=I&&!!m.thicknessMap,A=!!m.gradientMap,ne=!!m.alphaMap,q=m.alphaTest>0,se=!!m.alphaHash,pe=!!m.extensions;let j=Xt;m.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(j=e.toneMapping);const ve={shaderID:ee,shaderType:m.type,shaderName:m.name,vertexShader:ot,fragmentShader:ke,defines:m.defines,customVertexShaderID:K,customFragmentShaderID:ie,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:u,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:Q===null?e.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:nt,matcap:De,envMap:Ve,envMapMode:Ve&&Z.mapping,envMapCubeUVHeight:te,aoMap:Oe,lightMap:Ne,bumpMap:st,normalMap:ct,displacementMap:pt,emissiveMap:gt,normalMapObjectSpace:ct&&m.normalMapType===Cl,normalMapTangentSpace:ct&&m.normalMapType===xa,packedNormalMap:ct&&m.normalMapType===xa&&Sp(m.normalMap.format),metalnessMap:Je,roughnessMap:lt,anisotropy:C,anisotropyMap:B,clearcoat:Et,clearcoatMap:W,clearcoatNormalMap:J,clearcoatRoughnessMap:re,dispersion:Ge,iridescence:x,iridescenceMap:X,iridescenceThicknessMap:Y,sheen:l,sheenColorMap:ae,sheenRoughnessMap:xe,specularMap:le,specularColorMap:oe,specularIntensityMap:Me,transmission:I,transmissionMap:we,thicknessMap:Pe,gradientMap:A,opaque:m.transparent===!1&&m.blending===ci&&m.alphaToCoverage===!1,alphaMap:ne,alphaTest:q,alphaHash:se,combine:m.combine,mapUv:nt&&S(m.map.channel),aoMapUv:Oe&&S(m.aoMap.channel),lightMapUv:Ne&&S(m.lightMap.channel),bumpMapUv:st&&S(m.bumpMap.channel),normalMapUv:ct&&S(m.normalMap.channel),displacementMapUv:pt&&S(m.displacementMap.channel),emissiveMapUv:gt&&S(m.emissiveMap.channel),metalnessMapUv:Je&&S(m.metalnessMap.channel),roughnessMapUv:lt&&S(m.roughnessMap.channel),anisotropyMapUv:B&&S(m.anisotropyMap.channel),clearcoatMapUv:W&&S(m.clearcoatMap.channel),clearcoatNormalMapUv:J&&S(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&S(m.clearcoatRoughnessMap.channel),iridescenceMapUv:X&&S(m.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&S(m.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&S(m.sheenColorMap.channel),sheenRoughnessMapUv:xe&&S(m.sheenRoughnessMap.channel),specularMapUv:le&&S(m.specularMap.channel),specularColorMapUv:oe&&S(m.specularColorMap.channel),specularIntensityMapUv:Me&&S(m.specularIntensityMap.channel),transmissionMapUv:we&&S(m.transmissionMap.channel),thicknessMapUv:Pe&&S(m.thicknessMap.channel),alphaMapUv:ne&&S(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ct||C),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(nt||ne),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&ct===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:j,decodeVideoTexture:nt&&m.map.isVideoTexture===!0&&Qe.getTransfer(m.map.colorSpace)===Ke,decodeVideoTextureEmissive:gt&&m.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(m.emissiveMap.colorSpace)===Ke,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Nt,flipSided:m.side===Pt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&m.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ve.vertexUv1s=p.has(1),ve.vertexUv2s=p.has(2),ve.vertexUv3s=p.has(3),p.clear(),ve}function c(m){const M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(const y in m.defines)M.push(y),M.push(m.defines[y]);return m.isRawShaderMaterial===!1&&(s(M,m),R(M,m),M.push(e.outputColorSpace)),M.push(m.customProgramCacheKey),M.join()}function s(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapCubeUVHeight),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.morphAttributeCount),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbes),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function R(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function D(m){const M=g[m.type];let y;if(M){const P=Vt[M];y=Al.clone(P.uniforms)}else y=m.uniforms;return y}function b(m,M){let y=v.get(M);return y!==void 0?++y.usedTimes:(y=new _p(e,M,m,r),f.push(y),v.set(M,y)),y}function w(m){if(--m.usedTimes===0){const M=f.indexOf(m);f[M]=f[f.length-1],f.pop(),v.delete(m.cacheKey),m.destroy()}}function E(m){d.remove(m)}function U(){d.dispose()}return{getParameters:T,getProgramCacheKey:c,getUniforms:D,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:f,dispose:U}}function Mp(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let d=e.get(o);return d===void 0&&(d={},e.set(o,d)),d}function i(o){e.delete(o)}function r(o,d,p){e.get(o)[d]=p}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Tp(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Ha(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Va(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function d(u,g,S,T,c,s){let R=e[n];return R===void 0?(R={id:u.id,object:u,geometry:g,material:S,materialVariant:o(u),groupOrder:T,renderOrder:u.renderOrder,z:c,group:s},e[n]=R):(R.id=u.id,R.object=u,R.geometry=g,R.material=S,R.materialVariant=o(u),R.groupOrder=T,R.renderOrder=u.renderOrder,R.z=c,R.group=s),n++,R}function p(u,g,S,T,c,s){const R=d(u,g,S,T,c,s);S.transmission>0?i.push(R):S.transparent===!0?r.push(R):t.push(R)}function f(u,g,S,T,c,s){const R=d(u,g,S,T,c,s);S.transmission>0?i.unshift(R):S.transparent===!0?r.unshift(R):t.unshift(R)}function v(u,g,S){t.length>1&&t.sort(u||Tp),i.length>1&&i.sort(g||Ha),r.length>1&&r.sort(g||Ha),S&&(t.reverse(),i.reverse(),r.reverse())}function _(){for(let u=n,g=e.length;u<g;u++){const S=e[u];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:p,unshift:f,finish:_,sort:v}}function wp(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new Va,e.set(i,[o])):r>=a.length?(o=new Va,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Rp(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Re,color:new Ze};break;case"SpotLight":t={position:new Re,direction:new Re,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Re,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Re,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new Re,halfWidth:new Re,halfHeight:new Re};break}return e[n.id]=t,t}}}function Ap(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Cp=0;function Pp(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Lp(e){const n=new Rp,t=Ap(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new Re);const r=new Re,a=new Lt,o=new Lt;function d(f){let v=0,_=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let g=0,S=0,T=0,c=0,s=0,R=0,D=0,b=0,w=0,E=0,U=0;f.sort(Pp);for(let M=0,y=f.length;M<y;M++){const P=f[M],N=P.color,$=P.intensity,z=P.distance;let k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ln?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)v+=N.r*$,_+=N.g*$,u+=N.b*$;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],$);U++}else if(P.isDirectionalLight){const H=n.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=P.shadow.matrix,R++}i.directional[g]=H,g++}else if(P.isSpotLight){const H=n.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar($),H.distance=z,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[T]=H;const V=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,V.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[T]=V.matrix,P.castShadow){const Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[T]=Z,i.spotShadowMap[T]=k,b++}T++}else if(P.isRectAreaLight){const H=n.get(P);H.color.copy(N).multiplyScalar($),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[c]=H,c++}else if(P.isPointLight){const H=n.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const V=P.shadow,Z=t.get(P);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[S]=Z,i.pointShadowMap[S]=k,i.pointShadowMatrix[S]=P.shadow.matrix,D++}i.point[S]=H,S++}else if(P.isHemisphereLight){const H=n.get(P);H.skyColor.copy(P.color).multiplyScalar($),H.groundColor.copy(P.groundColor).multiplyScalar($),i.hemi[s]=H,s++}}c>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=_,i.ambient[2]=u;const m=i.hash;(m.directionalLength!==g||m.pointLength!==S||m.spotLength!==T||m.rectAreaLength!==c||m.hemiLength!==s||m.numDirectionalShadows!==R||m.numPointShadows!==D||m.numSpotShadows!==b||m.numSpotMaps!==w||m.numLightProbes!==U)&&(i.directional.length=g,i.spot.length=T,i.rectArea.length=c,i.point.length=S,i.hemi.length=s,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=D,i.pointShadowMap.length=D,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=D,i.spotLightMatrix.length=b+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=U,m.directionalLength=g,m.pointLength=S,m.spotLength=T,m.rectAreaLength=c,m.hemiLength=s,m.numDirectionalShadows=R,m.numPointShadows=D,m.numSpotShadows=b,m.numSpotMaps=w,m.numLightProbes=U,i.version=Cp++)}function p(f,v){let _=0,u=0,g=0,S=0,T=0;const c=v.matrixWorldInverse;for(let s=0,R=f.length;s<R;s++){const D=f[s];if(D.isDirectionalLight){const b=i.directional[_];b.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(c),_++}else if(D.isSpotLight){const b=i.spot[g];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(c),b.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(c),g++}else if(D.isRectAreaLight){const b=i.rectArea[S];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(c),o.identity(),a.copy(D.matrixWorld),a.premultiply(c),o.extractRotation(a),b.halfWidth.set(D.width*.5,0,0),b.halfHeight.set(0,D.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),S++}else if(D.isPointLight){const b=i.point[u];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(c),u++}else if(D.isHemisphereLight){const b=i.hemi[T];b.direction.setFromMatrixPosition(D.matrixWorld),b.direction.transformDirection(c),T++}}}return{setup:d,setupView:p,state:i}}function za(e){const n=new Lp(e),t=[],i=[],r=[];function a(u){_.camera=u,t.length=0,i.length=0,r.length=0}function o(u){t.push(u)}function d(u){i.push(u)}function p(u){r.push(u)}function f(){n.setup(t)}function v(u){n.setupView(t,u)}const _={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:_,setupLights:f,setupLightsView:v,pushLight:o,pushShadow:d,pushLightProbeGrid:p}}function yp(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let d;return o===void 0?(d=new za(e),n.set(r,[d])):a>=o.length?(d=new za(e),o.push(d)):d=o[a],d}function i(){n=new WeakMap}return{get:t,dispose:i}}const Up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dp=`uniform sampler2D shadow_pass;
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
}`,Ip=[new Re(1,0,0),new Re(-1,0,0),new Re(0,1,0),new Re(0,-1,0),new Re(0,0,1),new Re(0,0,-1)],Np=[new Re(0,-1,0),new Re(0,-1,0),new Re(0,0,1),new Re(0,0,-1),new Re(0,-1,0),new Re(0,-1,0)],Wa=new Lt,Gn=new Re,zi=new Re;function Fp(e,n,t){let i=new Ei;const r=new at,a=new at,o=new Tt,d=new ol,p=new sl,f={},v=t.maxTextureSize,_={[Kn]:Pt,[Pt]:Kn,[Nt]:Nt},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Up,fragmentShader:Dp}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const S=new Mi;S.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new dt(S,u),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xn;let s=this.type;this.render=function(E,U,m){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||E.length===0)return;this.type===ll&&(Be("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Xn);const M=e.getRenderTarget(),y=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),N=e.state;N.setBlending($t),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const $=s!==this.type;$&&U.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=E.length;z<k;z++){const H=E[z],V=H.shadow;if(V===void 0){Be("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const Z=V.getFrameExtents();r.multiply(Z),a.copy(V.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(a.x=Math.floor(v/Z.x),r.x=a.x*Z.x,V.mapSize.x=a.x),r.y>v&&(a.y=Math.floor(v/Z.y),r.y=a.y*Z.y,V.mapSize.y=a.y));const te=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=te,V.map===null||$===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Vn){if(H.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new qt(r.x,r.y,{format:Ln,type:sn,minFilter:At,magFilter:At,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new $n(r.x,r.y,tn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=Pn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=un,V.map.depthTexture.magFilter=un}else H.isPointLight?(V.map=new Ho(r.x),V.map.depthTexture=new cl(r.x,gn)):(V.map=new qt(r.x,r.y),V.map.depthTexture=new $n(r.x,r.y,gn)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=Pn,this.type===Xn?(V.map.depthTexture.compareFunction=te?lr:cr,V.map.depthTexture.minFilter=At,V.map.depthTexture.magFilter=At):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=un,V.map.depthTexture.magFilter=un);V.camera.updateProjectionMatrix()}const ee=V.map.isWebGLCubeRenderTarget?6:1;for(let fe=0;fe<ee;fe++){if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,fe),e.clear();else{fe===0&&(e.setRenderTarget(V.map),e.clear());const Se=V.getViewport(fe);o.set(a.x*Se.x,a.y*Se.y,a.x*Se.z,a.y*Se.w),N.viewport(o)}if(H.isPointLight){const Se=V.camera,Xe=V.matrix,ot=H.distance||Se.far;ot!==Se.far&&(Se.far=ot,Se.updateProjectionMatrix()),Gn.setFromMatrixPosition(H.matrixWorld),Se.position.copy(Gn),zi.copy(Se.position),zi.add(Ip[fe]),Se.up.copy(Np[fe]),Se.lookAt(zi),Se.updateMatrixWorld(),Xe.makeTranslation(-Gn.x,-Gn.y,-Gn.z),Wa.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Wa,Se.coordinateSystem,Se.reversedDepth)}else V.updateMatrices(H);i=V.getFrustum(),b(U,m,V.camera,H,this.type)}V.isPointLightShadow!==!0&&this.type===Vn&&R(V,m),V.needsUpdate=!1}s=this.type,c.needsUpdate=!1,e.setRenderTarget(M,y,P)};function R(E,U){const m=n.update(T);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qt(r.x,r.y,{format:Ln,type:sn})),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(U,null,m,u,T,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(U,null,m,g,T,null)}function D(E,U,m,M){let y=null;const P=m.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=m.isPointLight===!0?p:d,e.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const N=y.uuid,$=U.uuid;let z=f[N];z===void 0&&(z={},f[N]=z);let k=z[$];k===void 0&&(k=y.clone(),z[$]=k,U.addEventListener("dispose",w)),y=k}if(y.visible=U.visible,y.wireframe=U.wireframe,M===Vn?y.side=U.shadowSide!==null?U.shadowSide:U.side:y.side=U.shadowSide!==null?U.shadowSide:_[U.side],y.alphaMap=U.alphaMap,y.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,y.map=U.map,y.clipShadows=U.clipShadows,y.clippingPlanes=U.clippingPlanes,y.clipIntersection=U.clipIntersection,y.displacementMap=U.displacementMap,y.displacementScale=U.displacementScale,y.displacementBias=U.displacementBias,y.wireframeLinewidth=U.wireframeLinewidth,y.linewidth=U.linewidth,m.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=e.properties.get(y);N.light=m}return y}function b(E,U,m,M,y){if(E.visible===!1)return;if(E.layers.test(U.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Vn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,E.matrixWorld);const $=n.update(E),z=E.material;if(Array.isArray(z)){const k=$.groups;for(let H=0,V=k.length;H<V;H++){const Z=k[H],te=z[Z.materialIndex];if(te&&te.visible){const ee=D(E,te,M,y);E.onBeforeShadow(e,E,U,m,$,ee,Z),e.renderBufferDirect(m,null,$,ee,E,Z),E.onAfterShadow(e,E,U,m,$,ee,Z)}}}else if(z.visible){const k=D(E,z,M,y);E.onBeforeShadow(e,E,U,m,$,k,null),e.renderBufferDirect(m,null,$,k,E,null),E.onAfterShadow(e,E,U,m,$,k,null)}}const N=E.children;for(let $=0,z=N.length;$<z;$++)b(N[$],U,m,M,y)}function w(E){E.target.removeEventListener("dispose",w);for(const m in f){const M=f[m],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}function Op(e,n){function t(){let A=!1;const ne=new Tt;let q=null;const se=new Tt(0,0,0,0);return{setMask:function(pe){q!==pe&&!A&&(e.colorMask(pe,pe,pe,pe),q=pe)},setLocked:function(pe){A=pe},setClear:function(pe,j,ve,ge,et){et===!0&&(pe*=ge,j*=ge,ve*=ge),ne.set(pe,j,ve,ge),se.equals(ne)===!1&&(e.clearColor(pe,j,ve,ge),se.copy(ne))},reset:function(){A=!1,q=null,se.set(-1,0,0,0)}}}function i(){let A=!1,ne=!1,q=null,se=null,pe=null;return{setReversed:function(j){if(ne!==j){const ve=n.get("EXT_clip_control");j?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ne=j;const ge=pe;pe=null,this.setClear(ge)}},getReversed:function(){return ne},setTest:function(j){j?Q(e.DEPTH_TEST):Ae(e.DEPTH_TEST)},setMask:function(j){q!==j&&!A&&(e.depthMask(j),q=j)},setFunc:function(j){if(ne&&(j=Gl[j]),se!==j){switch(j){case Ml:e.depthFunc(e.NEVER);break;case El:e.depthFunc(e.ALWAYS);break;case Sl:e.depthFunc(e.LESS);break;case Br:e.depthFunc(e.LEQUAL);break;case bl:e.depthFunc(e.EQUAL);break;case xl:e.depthFunc(e.GEQUAL);break;case vl:e.depthFunc(e.GREATER);break;case _l:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}se=j}},setLocked:function(j){A=j},setClear:function(j){pe!==j&&(pe=j,ne&&(j=1-j),e.clearDepth(j))},reset:function(){A=!1,q=null,se=null,pe=null,ne=!1}}}function r(){let A=!1,ne=null,q=null,se=null,pe=null,j=null,ve=null,ge=null,et=null;return{setTest:function(qe){A||(qe?Q(e.STENCIL_TEST):Ae(e.STENCIL_TEST))},setMask:function(qe){ne!==qe&&!A&&(e.stencilMask(qe),ne=qe)},setFunc:function(qe,Ot,Bt){(q!==qe||se!==Ot||pe!==Bt)&&(e.stencilFunc(qe,Ot,Bt),q=qe,se=Ot,pe=Bt)},setOp:function(qe,Ot,Bt){(j!==qe||ve!==Ot||ge!==Bt)&&(e.stencilOp(qe,Ot,Bt),j=qe,ve=Ot,ge=Bt)},setLocked:function(qe){A=qe},setClear:function(qe){et!==qe&&(e.clearStencil(qe),et=qe)},reset:function(){A=!1,ne=null,q=null,se=null,pe=null,j=null,ve=null,ge=null,et=null}}}const a=new t,o=new i,d=new r,p=new WeakMap,f=new WeakMap;let v={},_={},u={},g=new WeakMap,S=[],T=null,c=!1,s=null,R=null,D=null,b=null,w=null,E=null,U=null,m=new Ze(0,0,0),M=0,y=!1,P=null,N=null,$=null,z=null,k=null;const H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const te=e.getParameter(e.VERSION);te.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(te)[1]),V=Z>=1):te.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),V=Z>=2);let ee=null,fe={};const Se=e.getParameter(e.SCISSOR_BOX),Xe=e.getParameter(e.VIEWPORT),ot=new Tt().fromArray(Se),ke=new Tt().fromArray(Xe);function K(A,ne,q,se){const pe=new Uint8Array(4),j=e.createTexture();e.bindTexture(A,j),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ve=0;ve<q;ve++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,se,0,e.RGBA,e.UNSIGNED_BYTE,pe):e.texImage2D(ne+ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return j}const ie={};ie[e.TEXTURE_2D]=K(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=K(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=K(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=K(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),d.setClear(0),Q(e.DEPTH_TEST),o.setFunc(Br),st(!1),ct(ma),Q(e.CULL_FACE),Oe($t);function Q(A){v[A]!==!0&&(e.enable(A),v[A]=!0)}function Ae(A){v[A]!==!1&&(e.disable(A),v[A]=!1)}function Ce(A,ne){return u[A]!==ne?(e.bindFramebuffer(A,ne),u[A]=ne,A===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ne),A===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ne),!0):!1}function Te(A,ne){let q=S,se=!1;if(A){q=g.get(ne),q===void 0&&(q=[],g.set(ne,q));const pe=A.textures;if(q.length!==pe.length||q[0]!==e.COLOR_ATTACHMENT0){for(let j=0,ve=pe.length;j<ve;j++)q[j]=e.COLOR_ATTACHMENT0+j;q.length=pe.length,se=!0}}else q[0]!==e.BACK&&(q[0]=e.BACK,se=!0);se&&e.drawBuffers(q)}function nt(A){return T!==A?(e.useProgram(A),T=A,!0):!1}const De={[On]:e.FUNC_ADD,[Ns]:e.FUNC_SUBTRACT,[Is]:e.FUNC_REVERSE_SUBTRACT};De[kl]=e.MIN,De[Hl]=e.MAX;const Ve={[Zs]:e.ZERO,[$s]:e.ONE,[Ks]:e.SRC_COLOR,[Ys]:e.SRC_ALPHA,[qs]:e.SRC_ALPHA_SATURATE,[Xs]:e.DST_COLOR,[Ws]:e.DST_ALPHA,[zs]:e.ONE_MINUS_SRC_COLOR,[Vs]:e.ONE_MINUS_SRC_ALPHA,[Hs]:e.ONE_MINUS_DST_COLOR,[ks]:e.ONE_MINUS_DST_ALPHA,[Gs]:e.CONSTANT_COLOR,[Bs]:e.ONE_MINUS_CONSTANT_COLOR,[Os]:e.CONSTANT_ALPHA,[Fs]:e.ONE_MINUS_CONSTANT_ALPHA};function Oe(A,ne,q,se,pe,j,ve,ge,et,qe){if(A===$t){c===!0&&(Ae(e.BLEND),c=!1);return}if(c===!1&&(Q(e.BLEND),c=!0),A!==Rl){if(A!==s||qe!==y){if((R!==On||w!==On)&&(e.blendEquation(e.FUNC_ADD),R=On,w=On),qe)switch(A){case ci:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case va:e.blendFunc(e.ONE,e.ONE);break;case _a:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ga:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e("WebGLState: Invalid blending: ",A);break}else switch(A){case ci:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case va:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case _a:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ga:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",A);break}D=null,b=null,E=null,U=null,m.set(0,0,0),M=0,s=A,y=qe}return}pe=pe||ne,j=j||q,ve=ve||se,(ne!==R||pe!==w)&&(e.blendEquationSeparate(De[ne],De[pe]),R=ne,w=pe),(q!==D||se!==b||j!==E||ve!==U)&&(e.blendFuncSeparate(Ve[q],Ve[se],Ve[j],Ve[ve]),D=q,b=se,E=j,U=ve),(ge.equals(m)===!1||et!==M)&&(e.blendColor(ge.r,ge.g,ge.b,et),m.copy(ge),M=et),s=A,y=!1}function Ne(A,ne){A.side===Nt?Ae(e.CULL_FACE):Q(e.CULL_FACE);let q=A.side===Pt;ne&&(q=!q),st(q),A.blending===ci&&A.transparent===!1?Oe($t):Oe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),a.setMask(A.colorWrite);const se=A.stencilWrite;d.setTest(se),se&&(d.setMask(A.stencilWriteMask),d.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),d.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),gt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Q(e.SAMPLE_ALPHA_TO_COVERAGE):Ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function st(A){P!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),P=A)}function ct(A){A!==Tl?(Q(e.CULL_FACE),A!==N&&(A===ma?e.cullFace(e.BACK):A===wl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ae(e.CULL_FACE),N=A}function pt(A){A!==$&&(V&&e.lineWidth(A),$=A)}function gt(A,ne,q){A?(Q(e.POLYGON_OFFSET_FILL),(z!==ne||k!==q)&&(z=ne,k=q,o.getReversed()&&(ne=-ne),e.polygonOffset(ne,q))):Ae(e.POLYGON_OFFSET_FILL)}function Je(A){A?Q(e.SCISSOR_TEST):Ae(e.SCISSOR_TEST)}function lt(A){A===void 0&&(A=e.TEXTURE0+H-1),ee!==A&&(e.activeTexture(A),ee=A)}function C(A,ne,q){q===void 0&&(ee===null?q=e.TEXTURE0+H-1:q=ee);let se=fe[q];se===void 0&&(se={type:void 0,texture:void 0},fe[q]=se),(se.type!==A||se.texture!==ne)&&(ee!==q&&(e.activeTexture(q),ee=q),e.bindTexture(A,ne||ie[A]),se.type=A,se.texture=ne)}function Et(){const A=fe[ee];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ge(){try{e.compressedTexImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function x(){try{e.compressedTexImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function l(){try{e.texSubImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function I(){try{e.texSubImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function W(){try{e.compressedTexSubImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function J(){try{e.texStorage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function re(){try{e.texStorage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function X(){try{e.texImage2D(...arguments)}catch(A){$e("WebGLState:",A)}}function Y(){try{e.texImage3D(...arguments)}catch(A){$e("WebGLState:",A)}}function ae(A){return _[A]!==void 0?_[A]:e.getParameter(A)}function xe(A,ne){_[A]!==ne&&(e.pixelStorei(A,ne),_[A]=ne)}function le(A){ot.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),ot.copy(A))}function oe(A){ke.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),ke.copy(A))}function Me(A,ne){let q=f.get(ne);q===void 0&&(q=new WeakMap,f.set(ne,q));let se=q.get(A);se===void 0&&(se=e.getUniformBlockIndex(ne,A.name),q.set(A,se))}function we(A,ne){const se=f.get(ne).get(A);p.get(ne)!==se&&(e.uniformBlockBinding(ne,se,A.__bindingPointIndex),p.set(ne,se))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},_={},ee=null,fe={},u={},g=new WeakMap,S=[],T=null,c=!1,s=null,R=null,D=null,b=null,w=null,E=null,U=null,m=new Ze(0,0,0),M=0,y=!1,P=null,N=null,$=null,z=null,k=null,ot.set(0,0,e.canvas.width,e.canvas.height),ke.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),d.reset()}return{buffers:{color:a,depth:o,stencil:d},enable:Q,disable:Ae,bindFramebuffer:Ce,drawBuffers:Te,useProgram:nt,setBlending:Oe,setMaterial:Ne,setFlipSided:st,setCullFace:ct,setLineWidth:pt,setPolygonOffset:gt,setScissorTest:Je,activeTexture:lt,bindTexture:C,unbindTexture:Et,compressedTexImage2D:Ge,compressedTexImage3D:x,texImage2D:X,texImage3D:Y,pixelStorei:xe,getParameter:ae,updateUBOMapping:Me,uniformBlockBinding:we,texStorage2D:J,texStorage3D:re,texSubImage2D:l,texSubImage3D:I,compressedTexSubImage2D:B,compressedTexSubImage3D:W,scissor:le,viewport:oe,reset:Pe}}function Bp(e,n,t,i,r,a,o){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new at,v=new WeakMap,_=new Set;let u;const g=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(x,l){return S?new OffscreenCanvas(x,l):Il("canvas")}function c(x,l,I){let B=1;const W=Ge(x);if((W.width>I||W.height>I)&&(B=I/Math.max(W.width,W.height)),B<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const J=Math.floor(B*W.width),re=Math.floor(B*W.height);u===void 0&&(u=T(J,re));const X=l?T(J,re):u;return X.width=J,X.height=re,X.getContext("2d").drawImage(x,0,0,J,re),Be("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+J+"x"+re+")."),X}else return"data"in x&&Be("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),x;return x}function s(x){return x.generateMipmaps}function R(x){e.generateMipmap(x)}function D(x){return x.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?e.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(x,l,I,B,W,J=!1){if(x!==null){if(e[x]!==void 0)return e[x];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let re;B&&(re=n.get("EXT_texture_norm16"),re||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=l;if(l===e.RED&&(I===e.FLOAT&&(X=e.R32F),I===e.HALF_FLOAT&&(X=e.R16F),I===e.UNSIGNED_BYTE&&(X=e.R8),I===e.UNSIGNED_SHORT&&re&&(X=re.R16_EXT),I===e.SHORT&&re&&(X=re.R16_SNORM_EXT)),l===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.R8UI),I===e.UNSIGNED_SHORT&&(X=e.R16UI),I===e.UNSIGNED_INT&&(X=e.R32UI),I===e.BYTE&&(X=e.R8I),I===e.SHORT&&(X=e.R16I),I===e.INT&&(X=e.R32I)),l===e.RG&&(I===e.FLOAT&&(X=e.RG32F),I===e.HALF_FLOAT&&(X=e.RG16F),I===e.UNSIGNED_BYTE&&(X=e.RG8),I===e.UNSIGNED_SHORT&&re&&(X=re.RG16_EXT),I===e.SHORT&&re&&(X=re.RG16_SNORM_EXT)),l===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RG8UI),I===e.UNSIGNED_SHORT&&(X=e.RG16UI),I===e.UNSIGNED_INT&&(X=e.RG32UI),I===e.BYTE&&(X=e.RG8I),I===e.SHORT&&(X=e.RG16I),I===e.INT&&(X=e.RG32I)),l===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGB8UI),I===e.UNSIGNED_SHORT&&(X=e.RGB16UI),I===e.UNSIGNED_INT&&(X=e.RGB32UI),I===e.BYTE&&(X=e.RGB8I),I===e.SHORT&&(X=e.RGB16I),I===e.INT&&(X=e.RGB32I)),l===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),I===e.UNSIGNED_INT&&(X=e.RGBA32UI),I===e.BYTE&&(X=e.RGBA8I),I===e.SHORT&&(X=e.RGBA16I),I===e.INT&&(X=e.RGBA32I)),l===e.RGB&&(I===e.UNSIGNED_SHORT&&re&&(X=re.RGB16_EXT),I===e.SHORT&&re&&(X=re.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),l===e.RGBA){const Y=J?Uo:Qe.getTransfer(W);I===e.FLOAT&&(X=e.RGBA32F),I===e.HALF_FLOAT&&(X=e.RGBA16F),I===e.UNSIGNED_BYTE&&(X=Y===Ke?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&re&&(X=re.RGBA16_EXT),I===e.SHORT&&re&&(X=re.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function w(x,l){let I;return x?l===null||l===gn||l===Zn?I=e.DEPTH24_STENCIL8:l===tn?I=e.DEPTH32F_STENCIL8:l===mi&&(I=e.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===gn||l===Zn?I=e.DEPTH_COMPONENT24:l===tn?I=e.DEPTH_COMPONENT32F:l===mi&&(I=e.DEPTH_COMPONENT16),I}function E(x,l){return s(x)===!0||x.isFramebufferTexture&&x.minFilter!==un&&x.minFilter!==At?Math.log2(Math.max(l.width,l.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?l.mipmaps.length:1}function U(x){const l=x.target;l.removeEventListener("dispose",U),M(l),l.isVideoTexture&&v.delete(l),l.isHTMLTexture&&_.delete(l)}function m(x){const l=x.target;l.removeEventListener("dispose",m),P(l)}function M(x){const l=i.get(x);if(l.__webglInit===void 0)return;const I=x.source,B=g.get(I);if(B){const W=B[l.__cacheKey];W.usedTimes--,W.usedTimes===0&&y(x),Object.keys(B).length===0&&g.delete(I)}i.remove(x)}function y(x){const l=i.get(x);e.deleteTexture(l.__webglTexture);const I=x.source,B=g.get(I);delete B[l.__cacheKey],o.memory.textures--}function P(x){const l=i.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),i.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(l.__webglFramebuffer[B]))for(let W=0;W<l.__webglFramebuffer[B].length;W++)e.deleteFramebuffer(l.__webglFramebuffer[B][W]);else e.deleteFramebuffer(l.__webglFramebuffer[B]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[B])}else{if(Array.isArray(l.__webglFramebuffer))for(let B=0;B<l.__webglFramebuffer.length;B++)e.deleteFramebuffer(l.__webglFramebuffer[B]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let B=0;B<l.__webglColorRenderbuffer.length;B++)l.__webglColorRenderbuffer[B]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[B]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const I=x.textures;for(let B=0,W=I.length;B<W;B++){const J=i.get(I[B]);J.__webglTexture&&(e.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(I[B])}i.remove(x)}let N=0;function $(){N=0}function z(){return N}function k(x){N=x}function H(){const x=N;return x>=r.maxTextures&&Be("WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+r.maxTextures),N+=1,x}function V(x){const l=[];return l.push(x.wrapS),l.push(x.wrapT),l.push(x.wrapR||0),l.push(x.magFilter),l.push(x.minFilter),l.push(x.anisotropy),l.push(x.internalFormat),l.push(x.format),l.push(x.type),l.push(x.generateMipmaps),l.push(x.premultiplyAlpha),l.push(x.flipY),l.push(x.unpackAlignment),l.push(x.colorSpace),l.join()}function Z(x,l){const I=i.get(x);if(x.isVideoTexture&&C(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&I.__version!==x.version){const B=x.image;if(B===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(I,x,l);return}}else x.isExternalTexture&&(I.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+l)}function te(x,l){const I=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){Ae(I,x,l);return}else x.isExternalTexture&&(I.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+l)}function ee(x,l){const I=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&I.__version!==x.version){Ae(I,x,l);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+l)}function fe(x,l){const I=i.get(x);if(x.isCubeDepthTexture!==!0&&x.version>0&&I.__version!==x.version){Ce(I,x,l);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+l)}const Se={[ho]:e.REPEAT,[Qi]:e.CLAMP_TO_EDGE,[js]:e.MIRRORED_REPEAT},Xe={[un]:e.NEAREST,[Qs]:e.NEAREST_MIPMAP_NEAREST,[ii]:e.NEAREST_MIPMAP_LINEAR,[At]:e.LINEAR,[Ui]:e.LINEAR_MIPMAP_NEAREST,[Tn]:e.LINEAR_MIPMAP_LINEAR},ot={[rl]:e.NEVER,[il]:e.ALWAYS,[nl]:e.LESS,[cr]:e.LEQUAL,[tl]:e.EQUAL,[lr]:e.GEQUAL,[el]:e.GREATER,[Js]:e.NOTEQUAL};function ke(x,l){if(l.type===tn&&n.has("OES_texture_float_linear")===!1&&(l.magFilter===At||l.magFilter===Ui||l.magFilter===ii||l.magFilter===Tn||l.minFilter===At||l.minFilter===Ui||l.minFilter===ii||l.minFilter===Tn)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(x,e.TEXTURE_WRAP_S,Se[l.wrapS]),e.texParameteri(x,e.TEXTURE_WRAP_T,Se[l.wrapT]),(x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY)&&e.texParameteri(x,e.TEXTURE_WRAP_R,Se[l.wrapR]),e.texParameteri(x,e.TEXTURE_MAG_FILTER,Xe[l.magFilter]),e.texParameteri(x,e.TEXTURE_MIN_FILTER,Xe[l.minFilter]),l.compareFunction&&(e.texParameteri(x,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(x,e.TEXTURE_COMPARE_FUNC,ot[l.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===un||l.minFilter!==ii&&l.minFilter!==Tn||l.type===tn&&n.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(x,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,r.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function K(x,l){let I=!1;x.__webglInit===void 0&&(x.__webglInit=!0,l.addEventListener("dispose",U));const B=l.source;let W=g.get(B);W===void 0&&(W={},g.set(B,W));const J=V(l);if(J!==x.__cacheKey){W[J]===void 0&&(W[J]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),W[J].usedTimes++;const re=W[x.__cacheKey];re!==void 0&&(W[x.__cacheKey].usedTimes--,re.usedTimes===0&&y(l)),x.__cacheKey=J,x.__webglTexture=W[J].texture}return I}function ie(x,l,I){return Math.floor(Math.floor(x/I)/l)}function Q(x,l,I,B){const J=x.updateRanges;if(J.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,I,B,l.data);else{J.sort((xe,le)=>xe.start-le.start);let re=0;for(let xe=1;xe<J.length;xe++){const le=J[re],oe=J[xe],Me=le.start+le.count,we=ie(oe.start,l.width,4),Pe=ie(le.start,l.width,4);oe.start<=Me+1&&we===Pe&&ie(oe.start+oe.count-1,l.width,4)===we?le.count=Math.max(le.count,oe.start+oe.count-le.start):(++re,J[re]=oe)}J.length=re+1;const X=t.getParameter(e.UNPACK_ROW_LENGTH),Y=t.getParameter(e.UNPACK_SKIP_PIXELS),ae=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let xe=0,le=J.length;xe<le;xe++){const oe=J[xe],Me=Math.floor(oe.start/4),we=Math.ceil(oe.count/4),Pe=Me%l.width,A=Math.floor(Me/l.width),ne=we,q=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(e.UNPACK_SKIP_ROWS,A),t.texSubImage2D(e.TEXTURE_2D,0,Pe,A,ne,q,I,B,l.data)}x.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,X),t.pixelStorei(e.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function Ae(x,l,I){let B=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(B=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(B=e.TEXTURE_3D);const W=K(x,l),J=l.source;t.bindTexture(B,x.__webglTexture,e.TEXTURE0+I);const re=i.get(J);if(J.version!==re.__version||W===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&l.image instanceof ImageBitmap)===!1){const q=Qe.getPrimaries(Qe.workingColorSpace),se=l.colorSpace===Mn?null:Qe.getPrimaries(l.colorSpace),pe=l.colorSpace===Mn||q===se?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment);let Y=c(l.image,!1,r.maxTextureSize);Y=Et(l,Y);const ae=a.convert(l.format,l.colorSpace),xe=a.convert(l.type);let le=b(l.internalFormat,ae,xe,l.normalized,l.colorSpace,l.isVideoTexture);ke(B,l);let oe;const Me=l.mipmaps,we=l.isVideoTexture!==!0,Pe=re.__version===void 0||W===!0,A=J.dataReady,ne=E(l,Y);if(l.isDepthTexture)le=w(l.format===wn,l.type),Pe&&(we?t.texStorage2D(e.TEXTURE_2D,1,le,Y.width,Y.height):t.texImage2D(e.TEXTURE_2D,0,le,Y.width,Y.height,0,ae,xe,null));else if(l.isDataTexture)if(Me.length>0){we&&Pe&&t.texStorage2D(e.TEXTURE_2D,ne,le,Me[0].width,Me[0].height);for(let q=0,se=Me.length;q<se;q++)oe=Me[q],we?A&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,oe.width,oe.height,ae,xe,oe.data):t.texImage2D(e.TEXTURE_2D,q,le,oe.width,oe.height,0,ae,xe,oe.data);l.generateMipmaps=!1}else we?(Pe&&t.texStorage2D(e.TEXTURE_2D,ne,le,Y.width,Y.height),A&&Q(l,Y,ae,xe)):t.texImage2D(e.TEXTURE_2D,0,le,Y.width,Y.height,0,ae,xe,Y.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){we&&Pe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ne,le,Me[0].width,Me[0].height,Y.depth);for(let q=0,se=Me.length;q<se;q++)if(oe=Me[q],l.format!==Yt)if(ae!==null)if(we){if(A)if(l.layerUpdates.size>0){const pe=ba(oe.width,oe.height,l.format,l.type);for(const j of l.layerUpdates){const ve=oe.data.subarray(j*pe/oe.data.BYTES_PER_ELEMENT,(j+1)*pe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,j,oe.width,oe.height,1,ae,ve)}l.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,Y.depth,ae,oe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,q,le,oe.width,oe.height,Y.depth,0,oe.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?A&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,q,0,0,0,oe.width,oe.height,Y.depth,ae,xe,oe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,q,le,oe.width,oe.height,Y.depth,0,ae,xe,oe.data)}else{we&&Pe&&t.texStorage2D(e.TEXTURE_2D,ne,le,Me[0].width,Me[0].height);for(let q=0,se=Me.length;q<se;q++)oe=Me[q],l.format!==Yt?ae!==null?we?A&&t.compressedTexSubImage2D(e.TEXTURE_2D,q,0,0,oe.width,oe.height,ae,oe.data):t.compressedTexImage2D(e.TEXTURE_2D,q,le,oe.width,oe.height,0,oe.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?A&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,oe.width,oe.height,ae,xe,oe.data):t.texImage2D(e.TEXTURE_2D,q,le,oe.width,oe.height,0,ae,xe,oe.data)}else if(l.isDataArrayTexture)if(we){if(Pe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ne,le,Y.width,Y.height,Y.depth),A)if(l.layerUpdates.size>0){const q=ba(Y.width,Y.height,l.format,l.type);for(const se of l.layerUpdates){const pe=Y.data.subarray(se*q/Y.data.BYTES_PER_ELEMENT,(se+1)*q/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,se,Y.width,Y.height,1,ae,xe,pe)}l.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ae,xe,Y.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,le,Y.width,Y.height,Y.depth,0,ae,xe,Y.data);else if(l.isData3DTexture)we?(Pe&&t.texStorage3D(e.TEXTURE_3D,ne,le,Y.width,Y.height,Y.depth),A&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ae,xe,Y.data)):t.texImage3D(e.TEXTURE_3D,0,le,Y.width,Y.height,Y.depth,0,ae,xe,Y.data);else if(l.isFramebufferTexture){if(Pe)if(we)t.texStorage2D(e.TEXTURE_2D,ne,le,Y.width,Y.height);else{let q=Y.width,se=Y.height;for(let pe=0;pe<ne;pe++)t.texImage2D(e.TEXTURE_2D,pe,le,q,se,0,ae,xe,null),q>>=1,se>>=1}}else if(l.isHTMLTexture){if("texElementImage2D"in e){const q=e.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),Y.parentNode!==q){q.appendChild(Y),_.add(l),q.onpaint=se=>{const pe=se.changedElements;for(const j of _)pe.includes(j.image)&&(j.needsUpdate=!0)},q.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Y);else{const pe=e.RGBA,j=e.RGBA,ve=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,pe,j,ve,Y)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Me.length>0){if(we&&Pe){const q=Ge(Me[0]);t.texStorage2D(e.TEXTURE_2D,ne,le,q.width,q.height)}for(let q=0,se=Me.length;q<se;q++)oe=Me[q],we?A&&t.texSubImage2D(e.TEXTURE_2D,q,0,0,ae,xe,oe):t.texImage2D(e.TEXTURE_2D,q,le,ae,xe,oe);l.generateMipmaps=!1}else if(we){if(Pe){const q=Ge(Y);t.texStorage2D(e.TEXTURE_2D,ne,le,q.width,q.height)}A&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,xe,Y)}else t.texImage2D(e.TEXTURE_2D,0,le,ae,xe,Y);s(l)&&R(B),re.__version=J.version,l.onUpdate&&l.onUpdate(l)}x.__version=l.version}function Ce(x,l,I){if(l.image.length!==6)return;const B=K(x,l),W=l.source;t.bindTexture(e.TEXTURE_CUBE_MAP,x.__webglTexture,e.TEXTURE0+I);const J=i.get(W);if(W.version!==J.__version||B===!0){t.activeTexture(e.TEXTURE0+I);const re=Qe.getPrimaries(Qe.workingColorSpace),X=l.colorSpace===Mn?null:Qe.getPrimaries(l.colorSpace),Y=l.colorSpace===Mn||re===X?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const ae=l.isCompressedTexture||l.image[0].isCompressedTexture,xe=l.image[0]&&l.image[0].isDataTexture,le=[];for(let j=0;j<6;j++)!ae&&!xe?le[j]=c(l.image[j],!0,r.maxCubemapSize):le[j]=xe?l.image[j].image:l.image[j],le[j]=Et(l,le[j]);const oe=le[0],Me=a.convert(l.format,l.colorSpace),we=a.convert(l.type),Pe=b(l.internalFormat,Me,we,l.normalized,l.colorSpace),A=l.isVideoTexture!==!0,ne=J.__version===void 0||B===!0,q=W.dataReady;let se=E(l,oe);ke(e.TEXTURE_CUBE_MAP,l);let pe;if(ae){A&&ne&&t.texStorage2D(e.TEXTURE_CUBE_MAP,se,Pe,oe.width,oe.height);for(let j=0;j<6;j++){pe=le[j].mipmaps;for(let ve=0;ve<pe.length;ve++){const ge=pe[ve];l.format!==Yt?Me!==null?A?q&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,ge.width,ge.height,Me,ge.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,Pe,ge.width,ge.height,0,ge.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,ge.width,ge.height,Me,we,ge.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,Pe,ge.width,ge.height,0,Me,we,ge.data)}}}else{if(pe=l.mipmaps,A&&ne){pe.length>0&&se++;const j=Ge(le[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,se,Pe,j.width,j.height)}for(let j=0;j<6;j++)if(xe){A?q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,le[j].width,le[j].height,Me,we,le[j].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Pe,le[j].width,le[j].height,0,Me,we,le[j].data);for(let ve=0;ve<pe.length;ve++){const et=pe[ve].image[j].image;A?q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,et.width,et.height,Me,we,et.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,Pe,et.width,et.height,0,Me,we,et.data)}}else{A?q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me,we,le[j]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Pe,Me,we,le[j]);for(let ve=0;ve<pe.length;ve++){const ge=pe[ve];A?q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,Me,we,ge.image[j]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,Pe,Me,we,ge.image[j])}}}s(l)&&R(e.TEXTURE_CUBE_MAP),J.__version=W.version,l.onUpdate&&l.onUpdate(l)}x.__version=l.version}function Te(x,l,I,B,W,J){const re=a.convert(I.format,I.colorSpace),X=a.convert(I.type),Y=b(I.internalFormat,re,X,I.normalized,I.colorSpace),ae=i.get(l),xe=i.get(I);if(xe.__renderTarget=l,!ae.__hasExternalTextures){const le=Math.max(1,l.width>>J),oe=Math.max(1,l.height>>J);W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?t.texImage3D(W,J,Y,le,oe,l.depth,0,re,X,null):t.texImage2D(W,J,Y,le,oe,0,re,X,null)}t.bindFramebuffer(e.FRAMEBUFFER,x),lt(l)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,B,W,xe.__webglTexture,0,Je(l)):(W===e.TEXTURE_2D||W>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,B,W,xe.__webglTexture,J),t.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(x,l,I){if(e.bindRenderbuffer(e.RENDERBUFFER,x),l.depthBuffer){const B=l.depthTexture,W=B&&B.isDepthTexture?B.type:null,J=w(l.stencilBuffer,W),re=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;lt(l)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Je(l),J,l.width,l.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Je(l),J,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,J,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,x)}else{const B=l.textures;for(let W=0;W<B.length;W++){const J=B[W],re=a.convert(J.format,J.colorSpace),X=a.convert(J.type),Y=b(J.internalFormat,re,X,J.normalized,J.colorSpace);lt(l)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Je(l),Y,l.width,l.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,Je(l),Y,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,Y,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(x,l,I){const B=l.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,x),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const W=i.get(l.depthTexture);if(W.__renderTarget=l,(!W.__webglTexture||l.depthTexture.image.width!==l.width||l.depthTexture.image.height!==l.height)&&(l.depthTexture.image.width=l.width,l.depthTexture.image.height=l.height,l.depthTexture.needsUpdate=!0),B){if(W.__webglInit===void 0&&(W.__webglInit=!0,l.depthTexture.addEventListener("dispose",U)),W.__webglTexture===void 0){W.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),ke(e.TEXTURE_CUBE_MAP,l.depthTexture);const ae=a.convert(l.depthTexture.format),xe=a.convert(l.depthTexture.type);let le;l.depthTexture.format===Pn?le=e.DEPTH_COMPONENT24:l.depthTexture.format===wn&&(le=e.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,le,l.width,l.height,0,ae,xe,null)}}else Z(l.depthTexture,0);const J=W.__webglTexture,re=Je(l),X=B?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,Y=l.depthTexture.format===wn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(l.depthTexture.format===Pn)lt(l)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,X,J,0,re):e.framebufferTexture2D(e.FRAMEBUFFER,Y,X,J,0);else if(l.depthTexture.format===wn)lt(l)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,X,J,0,re):e.framebufferTexture2D(e.FRAMEBUFFER,Y,X,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(x){const l=i.get(x),I=x.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==x.depthTexture){const B=x.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),B){const W=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,B.removeEventListener("dispose",W)};B.addEventListener("dispose",W),l.__depthDisposeCallback=W}l.__boundDepthTexture=B}if(x.depthTexture&&!l.__autoAllocateDepthBuffer)if(I)for(let B=0;B<6;B++)De(l.__webglFramebuffer[B],x,B);else{const B=x.texture.mipmaps;B&&B.length>0?De(l.__webglFramebuffer[0],x,0):De(l.__webglFramebuffer,x,0)}else if(I){l.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[B]),l.__webglDepthbuffer[B]===void 0)l.__webglDepthbuffer[B]=e.createRenderbuffer(),nt(l.__webglDepthbuffer[B],x,!1);else{const W=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=l.__webglDepthbuffer[B];e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,W,e.RENDERBUFFER,J)}}else{const B=x.texture.mipmaps;if(B&&B.length>0?t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),nt(l.__webglDepthbuffer,x,!1);else{const W=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,J),e.framebufferRenderbuffer(e.FRAMEBUFFER,W,e.RENDERBUFFER,J)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(x,l,I){const B=i.get(x);l!==void 0&&Te(B.__webglFramebuffer,x,x.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Ve(x)}function Ne(x){const l=x.texture,I=i.get(x),B=i.get(l);x.addEventListener("dispose",m);const W=x.textures,J=x.isWebGLCubeRenderTarget===!0,re=W.length>1;if(re||(B.__webglTexture===void 0&&(B.__webglTexture=e.createTexture()),B.__version=l.version,o.memory.textures++),J){I.__webglFramebuffer=[];for(let X=0;X<6;X++)if(l.mipmaps&&l.mipmaps.length>0){I.__webglFramebuffer[X]=[];for(let Y=0;Y<l.mipmaps.length;Y++)I.__webglFramebuffer[X][Y]=e.createFramebuffer()}else I.__webglFramebuffer[X]=e.createFramebuffer()}else{if(l.mipmaps&&l.mipmaps.length>0){I.__webglFramebuffer=[];for(let X=0;X<l.mipmaps.length;X++)I.__webglFramebuffer[X]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(re)for(let X=0,Y=W.length;X<Y;X++){const ae=i.get(W[X]);ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture(),o.memory.textures++)}if(x.samples>0&&lt(x)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let X=0;X<W.length;X++){const Y=W[X];I.__webglColorRenderbuffer[X]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[X]);const ae=a.convert(Y.format,Y.colorSpace),xe=a.convert(Y.type),le=b(Y.internalFormat,ae,xe,Y.normalized,Y.colorSpace,x.isXRRenderTarget===!0),oe=Je(x);e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,le,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+X,e.RENDERBUFFER,I.__webglColorRenderbuffer[X])}e.bindRenderbuffer(e.RENDERBUFFER,null),x.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),nt(I.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(J){t.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture),ke(e.TEXTURE_CUBE_MAP,l);for(let X=0;X<6;X++)if(l.mipmaps&&l.mipmaps.length>0)for(let Y=0;Y<l.mipmaps.length;Y++)Te(I.__webglFramebuffer[X][Y],x,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else Te(I.__webglFramebuffer[X],x,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);s(l)&&R(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let X=0,Y=W.length;X<Y;X++){const ae=W[X],xe=i.get(ae);let le=e.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(le=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(le,xe.__webglTexture),ke(le,ae),Te(I.__webglFramebuffer,x,ae,e.COLOR_ATTACHMENT0+X,le,0),s(ae)&&R(le)}t.unbindTexture()}else{let X=e.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(X=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(X,B.__webglTexture),ke(X,l),l.mipmaps&&l.mipmaps.length>0)for(let Y=0;Y<l.mipmaps.length;Y++)Te(I.__webglFramebuffer[Y],x,l,e.COLOR_ATTACHMENT0,X,Y);else Te(I.__webglFramebuffer,x,l,e.COLOR_ATTACHMENT0,X,0);s(l)&&R(X),t.unbindTexture()}x.depthBuffer&&Ve(x)}function st(x){const l=x.textures;for(let I=0,B=l.length;I<B;I++){const W=l[I];if(s(W)){const J=D(x),re=i.get(W).__webglTexture;t.bindTexture(J,re),R(J),t.unbindTexture()}}}const ct=[],pt=[];function gt(x){if(x.samples>0){if(lt(x)===!1){const l=x.textures,I=x.width,B=x.height;let W=e.COLOR_BUFFER_BIT;const J=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(x),X=l.length>1;if(X)for(let ae=0;ae<l.length;ae++)t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);const Y=x.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ae=0;ae<l.length;ae++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(W|=e.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(W|=e.STENCIL_BUFFER_BIT)),X){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);const xe=i.get(l[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0)}e.blitFramebuffer(0,0,I,B,0,0,I,B,W,e.NEAREST),p===!0&&(ct.length=0,pt.length=0,ct.push(e.COLOR_ATTACHMENT0+ae),x.depthBuffer&&x.resolveDepthBuffer===!1&&(ct.push(J),pt.push(J),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,pt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),X)for(let ae=0;ae<l.length;ae++){t.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,re.__webglColorRenderbuffer[ae]);const xe=i.get(l[ae]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,xe,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&p){const l=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function Je(x){return Math.min(r.maxSamples,x.samples)}function lt(x){const l=i.get(x);return x.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function C(x){const l=o.render.frame;v.get(x)!==l&&(v.set(x,l),x.update())}function Et(x,l){const I=x.colorSpace,B=x.format,W=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||I!==Do&&I!==Mn&&(Qe.getTransfer(I)===Ke?(B!==Yt||W!==zt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",I)),l}function Ge(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(f.width=x.naturalWidth||x.width,f.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(f.width=x.displayWidth,f.height=x.displayHeight):(f.width=x.width,f.height=x.height),f}this.allocateTextureUnit=H,this.resetTextureUnits=$,this.getTextureUnits=z,this.setTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=te,this.setTexture3D=ee,this.setTextureCube=fe,this.rebindTextures=Oe,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=lt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Gp(e,n){function t(i,r=Mn){let a;const o=Qe.getTransfer(r);if(i===zt)return e.UNSIGNED_BYTE;if(i===vo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===xo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===dl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ul)return e.BYTE;if(i===pl)return e.SHORT;if(i===mi)return e.UNSIGNED_SHORT;if(i===So)return e.INT;if(i===gn)return e.UNSIGNED_INT;if(i===tn)return e.FLOAT;if(i===sn)return e.HALF_FLOAT;if(i===hl)return e.ALPHA;if(i===ml)return e.RGB;if(i===Yt)return e.RGBA;if(i===Pn)return e.DEPTH_COMPONENT;if(i===wn)return e.DEPTH_STENCIL;if(i===gl)return e.RED;if(i===_o)return e.RED_INTEGER;if(i===Ln)return e.RG;if(i===go)return e.RG_INTEGER;if(i===mo)return e.RGBA_INTEGER;if(i===Di||i===Ii||i===Ni||i===Fi)if(o===Ke)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Di)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ii)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ni)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Di)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ii)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ni)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fi)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gr||i===kr||i===Hr||i===Vr)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Gr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zr||i===Wr||i===Xr||i===qr||i===Yr||i===Ji||i===Kr)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===zr||i===Wr)return o===Ke?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Xr)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===qr)return a.COMPRESSED_R11_EAC;if(i===Yr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ji)return a.COMPRESSED_RG11_EAC;if(i===Kr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$r||i===Zr||i===jr||i===Qr||i===Jr||i===ea||i===ta||i===na||i===ia||i===ra||i===aa||i===oa||i===sa||i===la)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===$r)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zr)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jr)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qr)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jr)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ea)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ta)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===na)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ia)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ra)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===aa)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oa)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sa)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===la)return o===Ke?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===da||i===fa)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ca)return o===Ke?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===da)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fa)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ua||i===pa||i===er||i===ha)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===ua)return a.COMPRESSED_RED_RGTC1_EXT;if(i===pa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===er)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ha)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const kp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hp=`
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

}`;class Vp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new bo(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Zt({vertexShader:kp,fragmentShader:Hp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Ft(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zp extends Ps{constructor(n,t){super();const i=this;let r=null,a=1,o=null,d="local-floor",p=1,f=null,v=null,_=null,u=null,g=null,S=null;const T=typeof XRWebGLBinding<"u",c=new Vp,s={},R=t.getContextAttributes();let D=null,b=null;const w=[],E=[],U=new at;let m=null;const M=new Wn;M.viewport=new Tt;const y=new Wn;y.viewport=new Tt;const P=[M,y],N=new Ls;let $=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=w[K];return ie===void 0&&(ie=new yi,w[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=w[K];return ie===void 0&&(ie=new yi,w[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=w[K];return ie===void 0&&(ie=new yi,w[K]=ie),ie.getHandSpace()};function k(K){const ie=E.indexOf(K.inputSource);if(ie===-1)return;const Q=w[ie];Q!==void 0&&(Q.update(K.inputSource,K.frame,f||o),Q.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",V);for(let K=0;K<w.length;K++){const ie=E[K];ie!==null&&(E[K]=null,w[K].disconnect(ie))}$=null,z=null,c.reset();for(const K in s)delete s[K];n.setRenderTarget(D),g=null,u=null,_=null,r=null,b=null,ke.stop(),i.isPresenting=!1,n.setPixelRatio(m),n.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){d=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(K){f=K},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return _===null&&T&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(D=n.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",H),r.addEventListener("inputsourceschange",V),R.xrCompatible!==!0&&await t.makeXRCompatible(),m=n.getPixelRatio(),n.getSize(U),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,Ae=null,Ce=null;R.depth&&(Ce=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=R.stencil?wn:Pn,Ae=R.stencil?Zn:gn);const Te={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};_=this.getBinding(),u=_.createProjectionLayer(Te),r.updateRenderState({layers:[u]}),n.setPixelRatio(1),n.setSize(u.textureWidth,u.textureHeight,!1),b=new qt(u.textureWidth,u.textureHeight,{format:Yt,type:zt,depthTexture:new $n(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Q={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new qt(g.framebufferWidth,g.framebufferHeight,{format:Yt,type:zt,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(p),f=null,o=await r.requestReferenceSpace(d),ke.setContext(r),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return c.getDepthTexture()};function V(K){for(let ie=0;ie<K.removed.length;ie++){const Q=K.removed[ie],Ae=E.indexOf(Q);Ae>=0&&(E[Ae]=null,w[Ae].disconnect(Q))}for(let ie=0;ie<K.added.length;ie++){const Q=K.added[ie];let Ae=E.indexOf(Q);if(Ae===-1){for(let Te=0;Te<w.length;Te++)if(Te>=E.length){E.push(Q),Ae=Te;break}else if(E[Te]===null){E[Te]=Q,Ae=Te;break}if(Ae===-1)break}const Ce=w[Ae];Ce&&Ce.connect(Q)}}const Z=new Re,te=new Re;function ee(K,ie,Q){Z.setFromMatrixPosition(ie.matrixWorld),te.setFromMatrixPosition(Q.matrixWorld);const Ae=Z.distanceTo(te),Ce=ie.projectionMatrix.elements,Te=Q.projectionMatrix.elements,nt=Ce[14]/(Ce[10]-1),De=Ce[14]/(Ce[10]+1),Ve=(Ce[9]+1)/Ce[5],Oe=(Ce[9]-1)/Ce[5],Ne=(Ce[8]-1)/Ce[0],st=(Te[8]+1)/Te[0],ct=nt*Ne,pt=nt*st,gt=Ae/(-Ne+st),Je=gt*-Ne;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Je),K.translateZ(gt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const lt=nt+gt,C=De+gt,Et=ct-Je,Ge=pt+(Ae-Je),x=Ve*De/C*lt,l=Oe*De/C*lt;K.projectionMatrix.makePerspective(Et,Ge,x,l,lt,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function fe(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ie=K.near,Q=K.far;c.texture!==null&&(c.depthNear>0&&(ie=c.depthNear),c.depthFar>0&&(Q=c.depthFar)),N.near=y.near=M.near=ie,N.far=y.far=M.far=Q,($!==N.near||z!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),$=N.near,z=N.far),N.layers.mask=K.layers.mask|6,M.layers.mask=N.layers.mask&-5,y.layers.mask=N.layers.mask&-3;const Ae=K.parent,Ce=N.cameras;fe(N,Ae);for(let Te=0;Te<Ce.length;Te++)fe(Ce[Te],Ae);Ce.length===2?ee(N,M,y):N.projectionMatrix.copy(M.projectionMatrix),Se(K,N,Ae)};function Se(K,ie,Q){Q===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(Q.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ys*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&g===null))return p},this.setFoveation=function(K){p=K,u!==null&&(u.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return c.texture!==null},this.getDepthSensingMesh=function(){return c.getMesh(N)},this.getCameraTexture=function(K){return s[K]};let Xe=null;function ot(K,ie){if(v=ie.getViewerPose(f||o),S=ie,v!==null){const Q=v.views;g!==null&&(n.setRenderTargetFramebuffer(b,g.framebuffer),n.setRenderTarget(b));let Ae=!1;Q.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let De=0;De<Q.length;De++){const Ve=Q[De];let Oe=null;if(g!==null)Oe=g.getViewport(Ve);else{const st=_.getViewSubImage(u,Ve);Oe=st.viewport,De===0&&(n.setRenderTargetTextures(b,st.colorTexture,st.depthStencilTexture),n.setRenderTarget(b))}let Ne=P[De];Ne===void 0&&(Ne=new Wn,Ne.layers.enable(De),Ne.viewport=new Tt,P[De]=Ne),Ne.matrix.fromArray(Ve.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ve.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),De===0&&(N.matrix.copy(Ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(Ne)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){_=i.getBinding();const De=_.getDepthInformation(Q[0]);De&&De.isValid&&De.texture&&c.init(De,r.renderState)}if(Ce&&Ce.includes("camera-access")&&T){n.state.unbindTexture(),_=i.getBinding();for(let De=0;De<Q.length;De++){const Ve=Q[De].camera;if(Ve){let Oe=s[Ve];Oe||(Oe=new bo,s[Ve]=Oe);const Ne=_.getCameraImage(Ve);Oe.sourceTexture=Ne}}}}for(let Q=0;Q<w.length;Q++){const Ae=E[Q],Ce=w[Q];Ae!==null&&Ce!==void 0&&Ce.update(Ae,ie,f||o)}Xe&&Xe(K,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),S=null}const ke=new Go;ke.setAnimationLoop(ot),this.setAnimationLoop=function(K){Xe=K},this.dispose=function(){}}}const Wp=new Lt,qo=new Ie;qo.set(-1,0,0,0,1,0,0,0,1);function Xp(e,n){function t(c,s){c.matrixAutoUpdate===!0&&c.updateMatrix(),s.value.copy(c.matrix)}function i(c,s){s.color.getRGB(c.fogColor.value,Mo(e)),s.isFog?(c.fogNear.value=s.near,c.fogFar.value=s.far):s.isFogExp2&&(c.fogDensity.value=s.density)}function r(c,s,R,D,b){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?a(c,s):s.isMeshLambertMaterial?(a(c,s),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(a(c,s),_(c,s)):s.isMeshPhongMaterial?(a(c,s),v(c,s),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(a(c,s),u(c,s),s.isMeshPhysicalMaterial&&g(c,s,b)):s.isMeshMatcapMaterial?(a(c,s),S(c,s)):s.isMeshDepthMaterial?a(c,s):s.isMeshDistanceMaterial?(a(c,s),T(c,s)):s.isMeshNormalMaterial?a(c,s):s.isLineBasicMaterial?(o(c,s),s.isLineDashedMaterial&&d(c,s)):s.isPointsMaterial?p(c,s,R,D):s.isSpriteMaterial?f(c,s):s.isShadowMaterial?(c.color.value.copy(s.color),c.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}function a(c,s){c.opacity.value=s.opacity,s.color&&c.diffuse.value.copy(s.color),s.emissive&&c.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(c.map.value=s.map,t(s.map,c.mapTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,t(s.alphaMap,c.alphaMapTransform)),s.bumpMap&&(c.bumpMap.value=s.bumpMap,t(s.bumpMap,c.bumpMapTransform),c.bumpScale.value=s.bumpScale,s.side===Pt&&(c.bumpScale.value*=-1)),s.normalMap&&(c.normalMap.value=s.normalMap,t(s.normalMap,c.normalMapTransform),c.normalScale.value.copy(s.normalScale),s.side===Pt&&c.normalScale.value.negate()),s.displacementMap&&(c.displacementMap.value=s.displacementMap,t(s.displacementMap,c.displacementMapTransform),c.displacementScale.value=s.displacementScale,c.displacementBias.value=s.displacementBias),s.emissiveMap&&(c.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,c.emissiveMapTransform)),s.specularMap&&(c.specularMap.value=s.specularMap,t(s.specularMap,c.specularMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest);const R=n.get(s),D=R.envMap,b=R.envMapRotation;D&&(c.envMap.value=D,c.envMapRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(b)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&c.envMapRotation.value.premultiply(qo),c.reflectivity.value=s.reflectivity,c.ior.value=s.ior,c.refractionRatio.value=s.refractionRatio),s.lightMap&&(c.lightMap.value=s.lightMap,c.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,c.lightMapTransform)),s.aoMap&&(c.aoMap.value=s.aoMap,c.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,c.aoMapTransform))}function o(c,s){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,s.map&&(c.map.value=s.map,t(s.map,c.mapTransform))}function d(c,s){c.dashSize.value=s.dashSize,c.totalSize.value=s.dashSize+s.gapSize,c.scale.value=s.scale}function p(c,s,R,D){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,c.size.value=s.size*R,c.scale.value=D*.5,s.map&&(c.map.value=s.map,t(s.map,c.uvTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,t(s.alphaMap,c.alphaMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest)}function f(c,s){c.diffuse.value.copy(s.color),c.opacity.value=s.opacity,c.rotation.value=s.rotation,s.map&&(c.map.value=s.map,t(s.map,c.mapTransform)),s.alphaMap&&(c.alphaMap.value=s.alphaMap,t(s.alphaMap,c.alphaMapTransform)),s.alphaTest>0&&(c.alphaTest.value=s.alphaTest)}function v(c,s){c.specular.value.copy(s.specular),c.shininess.value=Math.max(s.shininess,1e-4)}function _(c,s){s.gradientMap&&(c.gradientMap.value=s.gradientMap)}function u(c,s){c.metalness.value=s.metalness,s.metalnessMap&&(c.metalnessMap.value=s.metalnessMap,t(s.metalnessMap,c.metalnessMapTransform)),c.roughness.value=s.roughness,s.roughnessMap&&(c.roughnessMap.value=s.roughnessMap,t(s.roughnessMap,c.roughnessMapTransform)),s.envMap&&(c.envMapIntensity.value=s.envMapIntensity)}function g(c,s,R){c.ior.value=s.ior,s.sheen>0&&(c.sheenColor.value.copy(s.sheenColor).multiplyScalar(s.sheen),c.sheenRoughness.value=s.sheenRoughness,s.sheenColorMap&&(c.sheenColorMap.value=s.sheenColorMap,t(s.sheenColorMap,c.sheenColorMapTransform)),s.sheenRoughnessMap&&(c.sheenRoughnessMap.value=s.sheenRoughnessMap,t(s.sheenRoughnessMap,c.sheenRoughnessMapTransform))),s.clearcoat>0&&(c.clearcoat.value=s.clearcoat,c.clearcoatRoughness.value=s.clearcoatRoughness,s.clearcoatMap&&(c.clearcoatMap.value=s.clearcoatMap,t(s.clearcoatMap,c.clearcoatMapTransform)),s.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=s.clearcoatRoughnessMap,t(s.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),s.clearcoatNormalMap&&(c.clearcoatNormalMap.value=s.clearcoatNormalMap,t(s.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(s.clearcoatNormalScale),s.side===Pt&&c.clearcoatNormalScale.value.negate())),s.dispersion>0&&(c.dispersion.value=s.dispersion),s.iridescence>0&&(c.iridescence.value=s.iridescence,c.iridescenceIOR.value=s.iridescenceIOR,c.iridescenceThicknessMinimum.value=s.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=s.iridescenceThicknessRange[1],s.iridescenceMap&&(c.iridescenceMap.value=s.iridescenceMap,t(s.iridescenceMap,c.iridescenceMapTransform)),s.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=s.iridescenceThicknessMap,t(s.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),s.transmission>0&&(c.transmission.value=s.transmission,c.transmissionSamplerMap.value=R.texture,c.transmissionSamplerSize.value.set(R.width,R.height),s.transmissionMap&&(c.transmissionMap.value=s.transmissionMap,t(s.transmissionMap,c.transmissionMapTransform)),c.thickness.value=s.thickness,s.thicknessMap&&(c.thicknessMap.value=s.thicknessMap,t(s.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=s.attenuationDistance,c.attenuationColor.value.copy(s.attenuationColor)),s.anisotropy>0&&(c.anisotropyVector.value.set(s.anisotropy*Math.cos(s.anisotropyRotation),s.anisotropy*Math.sin(s.anisotropyRotation)),s.anisotropyMap&&(c.anisotropyMap.value=s.anisotropyMap,t(s.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=s.specularIntensity,c.specularColor.value.copy(s.specularColor),s.specularColorMap&&(c.specularColorMap.value=s.specularColorMap,t(s.specularColorMap,c.specularColorMapTransform)),s.specularIntensityMap&&(c.specularIntensityMap.value=s.specularIntensityMap,t(s.specularIntensityMap,c.specularIntensityMapTransform))}function S(c,s){s.matcap&&(c.matcap.value=s.matcap)}function T(c,s){const R=n.get(s).light;c.referencePosition.value.setFromMatrixPosition(R.matrixWorld),c.nearDistance.value=R.shadow.camera.near,c.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function qp(e,n,t,i){let r={},a={},o=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function p(b,w){const E=w.program;i.uniformBlockBinding(b,E)}function f(b,w){let E=r[b.id];E===void 0&&(c(b),E=v(b),r[b.id]=E,b.addEventListener("dispose",R));const U=w.program;i.updateUBOMapping(b,U);const m=n.render.frame;a[b.id]!==m&&(u(b),a[b.id]=m)}function v(b){const w=_();b.__bindingPointIndex=w;const E=e.createBuffer(),U=b.__size,m=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,U,m),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,E),E}function _(){for(let b=0;b<d;b++)if(o.indexOf(b)===-1)return o.push(b),b;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const w=r[b.id],E=b.uniforms,U=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let m=0,M=E.length;m<M;m++){const y=E[m];if(Array.isArray(y))for(let P=0,N=y.length;P<N;P++)g(y[P],m,P,U);else g(y,m,0,U)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(b,w,E,U){if(T(b,w,E,U)===!0){const m=b.__offset,M=b.value;if(Array.isArray(M)){let y=0;for(let P=0;P<M.length;P++){const N=M[P],$=s(N);S(N,b.__data,y),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(y+=$.storage/Float32Array.BYTES_PER_ELEMENT)}}else S(M,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,b.__data)}}function S(b,w,E){typeof b=="number"||typeof b=="boolean"?w[0]=b:b.isMatrix3?(w[0]=b.elements[0],w[1]=b.elements[1],w[2]=b.elements[2],w[3]=0,w[4]=b.elements[3],w[5]=b.elements[4],w[6]=b.elements[5],w[7]=0,w[8]=b.elements[6],w[9]=b.elements[7],w[10]=b.elements[8],w[11]=0):ArrayBuffer.isView(b)?w.set(new b.constructor(b.buffer,b.byteOffset,w.length)):b.toArray(w,E)}function T(b,w,E,U){const m=b.value,M=w+"_"+E;if(U[M]===void 0)return typeof m=="number"||typeof m=="boolean"?U[M]=m:ArrayBuffer.isView(m)?U[M]=m.slice():U[M]=m.clone(),!0;{const y=U[M];if(typeof m=="number"||typeof m=="boolean"){if(y!==m)return U[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(y.equals(m)===!1)return y.copy(m),!0}}return!1}function c(b){const w=b.uniforms;let E=0;const U=16;for(let M=0,y=w.length;M<y;M++){const P=Array.isArray(w[M])?w[M]:[w[M]];for(let N=0,$=P.length;N<$;N++){const z=P[N],k=Array.isArray(z.value)?z.value:[z.value];for(let H=0,V=k.length;H<V;H++){const Z=k[H],te=s(Z),ee=E%U,fe=ee%te.boundary,Se=ee+fe;E+=fe,Se!==0&&U-Se<te.storage&&(E+=U-Se),z.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=te.storage}}}const m=E%U;return m>0&&(E+=U-m),b.__size=E,b.__cache={},this}function s(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",b),w}function R(b){const w=b.target;w.removeEventListener("dispose",R);const E=o.indexOf(w.__bindingPointIndex);o.splice(E,1),e.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function D(){for(const b in r)e.deleteBuffer(r[b]);o=[],r={},a={}}return{bind:p,update:f,dispose:D}}const Yp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kt=null;function Kp(){return kt===null&&(kt=new Us(Yp,16,16,Ln,sn),kt.name="DFG_LUT",kt.minFilter=At,kt.magFilter=At,kt.wrapS=Qi,kt.wrapT=Qi,kt.generateMipmaps=!1,kt.needsUpdate=!0),kt}class $p{constructor(n={}){const{canvas:t=ws(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:f=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:u=!1,outputBufferType:g=zt}=n;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=o;const T=g,c=new Set([mo,go,_o]),s=new Set([zt,gn,mi,Zn,vo,xo]),R=new Uint32Array(4),D=new Int32Array(4),b=new Re;let w=null,E=null;const U=[],m=[];let M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let P=!1,N=null,$=null,z=null,k=null;this._outputColorSpace=xn;let H=0,V=0,Z=null,te=-1,ee=null;const fe=new Tt,Se=new Tt;let Xe=null;const ot=new Ze(0);let ke=0,K=t.width,ie=t.height,Q=1,Ae=null,Ce=null;const Te=new Tt(0,0,K,ie),nt=new Tt(0,0,K,ie);let De=!1;const Ve=new Ei;let Oe=!1,Ne=!1;const st=new Lt,ct=new Re,pt=new Tt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function lt(){return Z===null?Q:1}let C=i;function Et(h,L){return t.getContext(h,L)}try{const h={alpha:!0,depth:r,stencil:a,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:f,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rs}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ot,!1),C===null){const L="webgl2";if(C=Et(L,h),C===null)throw Et(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(h){throw $e("WebGLRenderer: "+h.message),h}let Ge,x,l,I,B,W,J,re,X,Y,ae,xe,le,oe,Me,we,Pe,A,ne,q,se,pe,j;function ve(){Ge=new Kf(C),Ge.init(),se=new Gp(C,Ge),x=new kf(C,Ge,n,se),l=new Op(C,Ge),x.reversedDepthBuffer&&u&&l.buffers.depth.setReversed(!0),$=C.createFramebuffer(),z=C.createFramebuffer(),k=C.createFramebuffer(),I=new jf(C),B=new Mp,W=new Bp(C,Ge,l,B,x,se,I),J=new Yf(y),re=new ec(C),pe=new Bf(C,re),X=new $f(C,re,I,pe),Y=new Jf(C,X,re,pe,I),A=new Qf(C,x,W),Me=new Hf(B),ae=new Ep(y,J,Ge,x,pe,Me),xe=new Xp(y,B),le=new wp,oe=new yp(Ge),Pe=new Of(y,J,l,Y,S,p),we=new Fp(y,Y,x),j=new qp(C,I,x,l),ne=new Gf(C,Ge,I),q=new Zf(C,Ge,I),I.programs=ae.programs,y.capabilities=x,y.extensions=Ge,y.properties=B,y.renderLists=le,y.shadowMap=we,y.state=l,y.info=I}ve(),T!==zt&&(M=new tu(T,t.width,t.height,d,r,a));const ge=new zp(y,C);this.xr=ge,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const h=Ge.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=Ge.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(h){h!==void 0&&(Q=h,this.setSize(K,ie,!1))},this.getSize=function(h){return h.set(K,ie)},this.setSize=function(h,L,G=!0){if(ge.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}K=h,ie=L,t.width=Math.floor(h*Q),t.height=Math.floor(L*Q),G===!0&&(t.style.width=h+"px",t.style.height=L+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,h,L)},this.getDrawingBufferSize=function(h){return h.set(K*Q,ie*Q).floor()},this.setDrawingBufferSize=function(h,L,G){K=h,ie=L,Q=G,t.width=Math.floor(h*G),t.height=Math.floor(L*G),this.setViewport(0,0,h,L)},this.setEffects=function(h){if(T===zt){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let L=0;L<h.length;L++)if(h[L].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(fe)},this.getViewport=function(h){return h.copy(Te)},this.setViewport=function(h,L,G,F){h.isVector4?Te.set(h.x,h.y,h.z,h.w):Te.set(h,L,G,F),l.viewport(fe.copy(Te).multiplyScalar(Q).round())},this.getScissor=function(h){return h.copy(nt)},this.setScissor=function(h,L,G,F){h.isVector4?nt.set(h.x,h.y,h.z,h.w):nt.set(h,L,G,F),l.scissor(Se.copy(nt).multiplyScalar(Q).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(h){l.setScissorTest(De=h)},this.setOpaqueSort=function(h){Ae=h},this.setTransparentSort=function(h){Ce=h},this.getClearColor=function(h){return h.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(h=!0,L=!0,G=!0){let F=0;if(h){let O=!1;if(Z!==null){const ue=Z.texture.format;O=c.has(ue)}if(O){const ue=Z.texture.type,me=s.has(ue),de=Pe.getClearColor(),_e=Pe.getClearAlpha(),be=de.r,Le=de.g,Ue=de.b;me?(R[0]=be,R[1]=Le,R[2]=Ue,R[3]=_e,C.clearBufferuiv(C.COLOR,0,R)):(D[0]=be,D[1]=Le,D[2]=Ue,D[3]=_e,C.clearBufferiv(C.COLOR,0,D))}else F|=C.COLOR_BUFFER_BIT}L&&(F|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&C.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),N=h},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ot,!1),Pe.dispose(),le.dispose(),oe.dispose(),B.dispose(),J.dispose(),Y.dispose(),pe.dispose(),j.dispose(),ae.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ar),ge.removeEventListener("sessionend",Cr),dn.stop()};function et(h){h.preventDefault(),Nr("WebGLRenderer: Context Lost."),P=!0}function qe(){Nr("WebGLRenderer: Context Restored."),P=!1;const h=I.autoReset,L=we.enabled,G=we.autoUpdate,F=we.needsUpdate,O=we.type;ve(),I.autoReset=h,we.enabled=L,we.autoUpdate=G,we.needsUpdate=F,we.type=O}function Ot(h){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function Bt(h){const L=h.target;L.removeEventListener("dispose",Bt),vs(L)}function vs(h){xs(h),B.remove(h)}function xs(h){const L=B.get(h).programs;L!==void 0&&(L.forEach(function(G){ae.releaseProgram(G)}),h.isShaderMaterial&&ae.releaseShaderCache(h))}this.renderBufferDirect=function(h,L,G,F,O,ue){L===null&&(L=gt);const me=O.isMesh&&O.matrixWorld.determinantAffine()<0,de=Es(h,L,G,F,O);l.setMaterial(F,me);let _e=G.index,be=1;if(F.wireframe===!0){if(_e=X.getWireframeAttribute(G),_e===void 0)return;be=2}const Le=G.drawRange,Ue=G.attributes.position;let Ee=Le.start*be,He=(Le.start+Le.count)*be;ue!==null&&(Ee=Math.max(Ee,ue.start*be),He=Math.min(He,(ue.start+ue.count)*be)),_e!==null?(Ee=Math.max(Ee,0),He=Math.min(He,_e.count)):Ue!=null&&(Ee=Math.max(Ee,0),He=Math.min(He,Ue.count));const it=He-Ee;if(it<0||it===1/0)return;pe.setup(O,F,de,G,_e);let tt,ze=ne;if(_e!==null&&(tt=re.get(_e),ze=q,ze.setIndex(tt)),O.isMesh)F.wireframe===!0?(l.setLineWidth(F.wireframeLinewidth*lt()),ze.setMode(C.LINES)):ze.setMode(C.TRIANGLES);else if(O.isLine){let _t=F.linewidth;_t===void 0&&(_t=1),l.setLineWidth(_t*lt()),O.isLineSegments?ze.setMode(C.LINES):O.isLineLoop?ze.setMode(C.LINE_LOOP):ze.setMode(C.LINE_STRIP)}else O.isPoints?ze.setMode(C.POINTS):O.isSprite&&ze.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))ze.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const _t=O._multiDrawStarts,he=O._multiDrawCounts,Rt=O._multiDrawCount,Fe=_e?re.get(_e).bytesPerElement:1,yt=B.get(F).currentProgram.getUniforms();for(let Gt=0;Gt<Rt;Gt++)yt.setValue(C,"_gl_DrawID",Gt),ze.render(_t[Gt]/Fe,he[Gt])}else if(O.isInstancedMesh)ze.renderInstances(Ee,it,O.count);else if(G.isInstancedBufferGeometry){const _t=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,he=Math.min(G.instanceCount,_t);ze.renderInstances(Ee,it,he)}else ze.render(Ee,it)};function Rr(h,L,G){h.transparent===!0&&h.side===Nt&&h.forceSinglePass===!1?(h.side=Pt,h.needsUpdate=!0,ni(h,L,G),h.side=Kn,h.needsUpdate=!0,ni(h,L,G),h.side=Nt):ni(h,L,G)}this.compile=function(h,L,G=null){G===null&&(G=h),E=oe.get(G),E.init(L),m.push(E),G.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),h!==G&&h.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),E.setupLights();const F=new Set;return h.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ue=O.material;if(ue)if(Array.isArray(ue))for(let me=0;me<ue.length;me++){const de=ue[me];Rr(de,G,O),F.add(de)}else Rr(ue,G,O),F.add(ue)}),E=m.pop(),F},this.compileAsync=function(h,L,G=null){const F=this.compile(h,L,G);return new Promise(O=>{function ue(){if(F.forEach(function(me){B.get(me).currentProgram.isReady()&&F.delete(me)}),F.size===0){O(h);return}setTimeout(ue,10)}Ge.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Pi=null;function bs(h){Pi&&Pi(h)}function Ar(){dn.stop()}function Cr(){dn.start()}const dn=new Go;dn.setAnimationLoop(bs),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(h){Pi=h,ge.setAnimationLoop(h),h===null?dn.stop():dn.start()},ge.addEventListener("sessionstart",Ar),ge.addEventListener("sessionend",Cr),this.render=function(h,L){if(L!==void 0&&L.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(h,L);const G=ge.enabled===!0&&ge.isPresenting===!0,F=M!==null&&(Z===null||G)&&M.begin(y,Z);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(L),L=ge.getCamera()),h.isScene===!0&&h.onBeforeRender(y,h,L,Z),E=oe.get(h,m.length),E.init(L),E.state.textureUnits=W.getTextureUnits(),m.push(E),st.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ve.setFromProjectionMatrix(st,Fr,L.reversedDepth),Ne=this.localClippingEnabled,Oe=Me.init(this.clippingPlanes,Ne),w=le.get(h,U.length),w.init(),U.push(w),ge.enabled===!0&&ge.isPresenting===!0){const me=y.xr.getDepthSensingMesh();me!==null&&Li(me,L,-1/0,y.sortObjects)}Li(h,L,0,y.sortObjects),w.finish(),y.sortObjects===!0&&w.sort(Ae,Ce,L.reversedDepth),Je=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Je&&Pe.addToRenderList(w,h),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Me.beginShadows();const O=E.state.shadowsArray;if(we.render(O,h,L),Oe===!0&&Me.endShadows(),(F&&M.hasRenderPass())===!1){const me=w.opaque,de=w.transmissive;if(E.setupLights(),L.isArrayCamera){const _e=L.cameras;if(de.length>0)for(let be=0,Le=_e.length;be<Le;be++){const Ue=_e[be];Lr(me,de,h,Ue)}Je&&Pe.render(h);for(let be=0,Le=_e.length;be<Le;be++){const Ue=_e[be];Pr(w,h,Ue,Ue.viewport)}}else de.length>0&&Lr(me,de,h,L),Je&&Pe.render(h),Pr(w,h,L)}Z!==null&&V===0&&(W.updateMultisampleRenderTarget(Z),W.updateRenderTargetMipmap(Z)),F&&M.end(y),h.isScene===!0&&h.onAfterRender(y,h,L),pe.resetDefaultState(),te=-1,ee=null,m.pop(),m.length>0?(E=m[m.length-1],W.setTextureUnits(E.state.textureUnits),Oe===!0&&Me.setGlobalState(y.clippingPlanes,E.state.camera)):E=null,U.pop(),U.length>0?w=U[U.length-1]:w=null,N!==null&&N.renderEnd()};function Li(h,L,G,F){if(h.visible===!1)return;if(h.layers.test(L.layers)){if(h.isGroup)G=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(L);else if(h.isLightProbeGrid)E.pushLightProbeGrid(h);else if(h.isLight)E.pushLight(h),h.castShadow&&E.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||Ve.intersectsSprite(h)){F&&pt.setFromMatrixPosition(h.matrixWorld).applyMatrix4(st);const me=Y.update(h),de=h.material;de.visible&&w.push(h,me,de,G,pt.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||Ve.intersectsObject(h))){const me=Y.update(h),de=h.material;if(F&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),pt.copy(h.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),pt.copy(me.boundingSphere.center)),pt.applyMatrix4(h.matrixWorld).applyMatrix4(st)),Array.isArray(de)){const _e=me.groups;for(let be=0,Le=_e.length;be<Le;be++){const Ue=_e[be],Ee=de[Ue.materialIndex];Ee&&Ee.visible&&w.push(h,me,Ee,G,pt.z,Ue)}}else de.visible&&w.push(h,me,de,G,pt.z,null)}}const ue=h.children;for(let me=0,de=ue.length;me<de;me++)Li(ue[me],L,G,F)}function Pr(h,L,G,F){const{opaque:O,transmissive:ue,transparent:me}=h;E.setupLightsView(G),Oe===!0&&Me.setGlobalState(y.clippingPlanes,G),F&&l.viewport(fe.copy(F)),O.length>0&&ti(O,L,G),ue.length>0&&ti(ue,L,G),me.length>0&&ti(me,L,G),l.buffers.depth.setTest(!0),l.buffers.depth.setMask(!0),l.buffers.color.setMask(!0),l.setPolygonOffset(!1)}function Lr(h,L,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[F.id]===void 0){const Ee=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[F.id]=new qt(1,1,{generateMipmaps:!0,type:Ee?sn:zt,minFilter:Tn,samples:Math.max(4,x.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const ue=E.state.transmissionRenderTarget[F.id],me=F.viewport||fe;ue.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);const de=y.getRenderTarget(),_e=y.getActiveCubeFace(),be=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(ot),ke=y.getClearAlpha(),ke<1&&y.setClearColor(16777215,.5),y.clear(),Je&&Pe.render(G);const Le=y.toneMapping;y.toneMapping=Xt;const Ue=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),E.setupLightsView(F),Oe===!0&&Me.setGlobalState(y.clippingPlanes,F),ti(h,G,F),W.updateMultisampleRenderTarget(ue),W.updateRenderTargetMipmap(ue),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let He=0,it=L.length;He<it;He++){const tt=L[He],{object:ze,geometry:_t,material:he,group:Rt}=tt;if(he.side===Nt&&ze.layers.test(F.layers)){const Fe=he.side;he.side=Pt,he.needsUpdate=!0,yr(ze,G,F,_t,he,Rt),he.side=Fe,he.needsUpdate=!0,Ee=!0}}Ee===!0&&(W.updateMultisampleRenderTarget(ue),W.updateRenderTargetMipmap(ue))}y.setRenderTarget(de,_e,be),y.setClearColor(ot,ke),Ue!==void 0&&(F.viewport=Ue),y.toneMapping=Le}function ti(h,L,G){const F=L.isScene===!0?L.overrideMaterial:null;for(let O=0,ue=h.length;O<ue;O++){const me=h[O],{object:de,geometry:_e,group:be}=me;let Le=me.material;Le.allowOverride===!0&&F!==null&&(Le=F),de.layers.test(G.layers)&&yr(de,L,G,_e,Le,be)}}function yr(h,L,G,F,O,ue){h.onBeforeRender(y,L,G,F,O,ue),h.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),O.onBeforeRender(y,L,G,F,h,ue),O.transparent===!0&&O.side===Nt&&O.forceSinglePass===!1?(O.side=Pt,O.needsUpdate=!0,y.renderBufferDirect(G,L,F,O,h,ue),O.side=Kn,O.needsUpdate=!0,y.renderBufferDirect(G,L,F,O,h,ue),O.side=Nt):y.renderBufferDirect(G,L,F,O,h,ue),h.onAfterRender(y,L,G,F,O,ue)}function ni(h,L,G){L.isScene!==!0&&(L=gt);const F=B.get(h),O=E.state.lights,ue=E.state.shadowsArray,me=O.state.version,de=ae.getParameters(h,O.state,ue,L,G,E.state.lightProbeGridArray),_e=ae.getProgramCacheKey(de);let be=F.programs;F.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;const Le=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;F.envMap=J.get(h.envMap||F.environment,Le),F.envMapRotation=F.environment!==null&&h.envMap===null?L.environmentRotation:h.envMapRotation,be===void 0&&(h.addEventListener("dispose",Bt),be=new Map,F.programs=be);let Ue=be.get(_e);if(Ue!==void 0){if(F.currentProgram===Ue&&F.lightsStateVersion===me)return Dr(h,de),Ue}else de.uniforms=ae.getUniforms(h),N!==null&&h.isNodeMaterial&&N.build(h,G,de),h.onBeforeCompile(de,y),Ue=ae.acquireProgram(de,_e),be.set(_e,Ue),F.uniforms=de.uniforms;const Ee=F.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(Ee.clippingPlanes=Me.uniform),Dr(h,de),F.needsLights=Ts(h),F.lightsStateVersion=me,F.needsLights&&(Ee.ambientLightColor.value=O.state.ambient,Ee.lightProbe.value=O.state.probe,Ee.directionalLights.value=O.state.directional,Ee.directionalLightShadows.value=O.state.directionalShadow,Ee.spotLights.value=O.state.spot,Ee.spotLightShadows.value=O.state.spotShadow,Ee.rectAreaLights.value=O.state.rectArea,Ee.ltc_1.value=O.state.rectAreaLTC1,Ee.ltc_2.value=O.state.rectAreaLTC2,Ee.pointLights.value=O.state.point,Ee.pointLightShadows.value=O.state.pointShadow,Ee.hemisphereLights.value=O.state.hemi,Ee.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ee.spotLightMatrix.value=O.state.spotLightMatrix,Ee.spotLightMap.value=O.state.spotLightMap,Ee.pointShadowMatrix.value=O.state.pointShadowMatrix),F.lightProbeGrid=E.state.lightProbeGridArray.length>0,F.currentProgram=Ue,F.uniformsList=null,Ue}function Ur(h){if(h.uniformsList===null){const L=h.currentProgram.getUniforms();h.uniformsList=ui.seqWithValue(L.seq,h.uniforms)}return h.uniformsList}function Dr(h,L){const G=B.get(h);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Ss(h,L){if(h.length===0)return null;if(h.length===1)return h[0].texture!==null?h[0]:null;b.setFromMatrixPosition(L.matrixWorld);for(let G=0,F=h.length;G<F;G++){const O=h[G];if(O.texture!==null&&O.boundingBox.containsPoint(b))return O}return null}function Es(h,L,G,F,O){L.isScene!==!0&&(L=gt),W.resetTextureUnits();const ue=L.fog,me=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,de=Z===null?y.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Qe.workingColorSpace,_e=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,be=J.get(F.envMap||me,_e),Le=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Ee=!!G.morphAttributes.position,He=!!G.morphAttributes.normal,it=!!G.morphAttributes.color;let tt=Xt;F.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(tt=y.toneMapping);const ze=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=ze!==void 0?ze.length:0,he=B.get(F),Rt=E.state.lights;if(Oe===!0&&(Ne===!0||h!==ee)){const Ye=h===ee&&F.id===te;Me.setState(F,h,Ye)}let Fe=!1;F.version===he.__version?(he.needsLights&&he.lightsStateVersion!==Rt.state.version||he.outputColorSpace!==de||O.isBatchedMesh&&he.batching===!1||!O.isBatchedMesh&&he.batching===!0||O.isBatchedMesh&&he.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&he.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&he.instancing===!1||!O.isInstancedMesh&&he.instancing===!0||O.isSkinnedMesh&&he.skinning===!1||!O.isSkinnedMesh&&he.skinning===!0||O.isInstancedMesh&&he.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&he.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&he.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&he.instancingMorph===!1&&O.morphTexture!==null||he.envMap!==be||F.fog===!0&&he.fog!==ue||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==Me.numPlanes||he.numIntersection!==Me.numIntersection)||he.vertexAlphas!==Le||he.vertexTangents!==Ue||he.morphTargets!==Ee||he.morphNormals!==He||he.morphColors!==it||he.toneMapping!==tt||he.morphTargetsCount!==_t||!!he.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Fe=!0):(Fe=!0,he.__version=F.version);let yt=he.currentProgram;Fe===!0&&(yt=ni(F,L,O),N&&F.isNodeMaterial&&N.onUpdateProgram(F,yt,he));let Gt=!1,jt=!1,bn=!1;const We=yt.getUniforms(),rt=he.uniforms;if(l.useProgram(yt.program)&&(Gt=!0,jt=!0,bn=!0),F.id!==te&&(te=F.id,jt=!0),he.needsLights){const Ye=Ss(E.state.lightProbeGridArray,O);he.lightProbeGrid!==Ye&&(he.lightProbeGrid=Ye,jt=!0)}if(Gt||ee!==h){l.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),We.setValue(C,"projectionMatrix",h.projectionMatrix),We.setValue(C,"viewMatrix",h.matrixWorldInverse);const Jt=We.map.cameraPosition;Jt!==void 0&&Jt.setValue(C,ct.setFromMatrixPosition(h.matrixWorld)),x.logarithmicDepthBuffer&&We.setValue(C,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&We.setValue(C,"isOrthographic",h.isOrthographicCamera===!0),ee!==h&&(ee=h,jt=!0,bn=!0)}if(he.needsLights&&(Rt.state.directionalShadowMap.length>0&&We.setValue(C,"directionalShadowMap",Rt.state.directionalShadowMap,W),Rt.state.spotShadowMap.length>0&&We.setValue(C,"spotShadowMap",Rt.state.spotShadowMap,W),Rt.state.pointShadowMap.length>0&&We.setValue(C,"pointShadowMap",Rt.state.pointShadowMap,W)),O.isSkinnedMesh){We.setOptional(C,O,"bindMatrix"),We.setOptional(C,O,"bindMatrixInverse");const Ye=O.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),We.setValue(C,"boneTexture",Ye.boneTexture,W))}O.isBatchedMesh&&(We.setOptional(C,O,"batchingTexture"),We.setValue(C,"batchingTexture",O._matricesTexture,W),We.setOptional(C,O,"batchingIdTexture"),We.setValue(C,"batchingIdTexture",O._indirectTexture,W),We.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&We.setValue(C,"batchingColorTexture",O._colorsTexture,W));const Qt=G.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&A.update(O,G,yt),(jt||he.receiveShadow!==O.receiveShadow)&&(he.receiveShadow=O.receiveShadow,We.setValue(C,"receiveShadow",O.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(rt.envMapIntensity.value=L.environmentIntensity),rt.dfgLUT!==void 0&&(rt.dfgLUT.value=Kp()),jt){if(We.setValue(C,"toneMappingExposure",y.toneMappingExposure),he.needsLights&&Ms(rt,bn),ue&&F.fog===!0&&xe.refreshFogUniforms(rt,ue),xe.refreshMaterialUniforms(rt,F,Q,ie,E.state.transmissionRenderTarget[h.id]),he.needsLights&&he.lightProbeGrid){const Ye=he.lightProbeGrid;rt.probesSH.value=Ye.texture,rt.probesMin.value.copy(Ye.boundingBox.min),rt.probesMax.value.copy(Ye.boundingBox.max),rt.probesResolution.value.copy(Ye.resolution)}ui.upload(C,Ur(he),rt,W)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ui.upload(C,Ur(he),rt,W),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&We.setValue(C,"center",O.center),We.setValue(C,"modelViewMatrix",O.modelViewMatrix),We.setValue(C,"normalMatrix",O.normalMatrix),We.setValue(C,"modelMatrix",O.matrixWorld),F.uniformsGroups!==void 0){const Ye=F.uniformsGroups;for(let Jt=0,Sn=Ye.length;Jt<Sn;Jt++){const Ir=Ye[Jt];j.update(Ir,yt),j.bind(Ir,yt)}}return yt}function Ms(h,L){h.ambientLightColor.needsUpdate=L,h.lightProbe.needsUpdate=L,h.directionalLights.needsUpdate=L,h.directionalLightShadows.needsUpdate=L,h.pointLights.needsUpdate=L,h.pointLightShadows.needsUpdate=L,h.spotLights.needsUpdate=L,h.spotLightShadows.needsUpdate=L,h.rectAreaLights.needsUpdate=L,h.hemisphereLights.needsUpdate=L}function Ts(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(h,L,G){const F=B.get(h);F.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),B.get(h.texture).__webglTexture=L,B.get(h.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,L){const G=B.get(h);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(h,L=0,G=0){Z=h,H=L,V=G;let F=null,O=!1,ue=!1;if(h){const de=B.get(h);if(de.__useDefaultFramebuffer!==void 0){l.bindFramebuffer(C.FRAMEBUFFER,de.__webglFramebuffer),fe.copy(h.viewport),Se.copy(h.scissor),Xe=h.scissorTest,l.viewport(fe),l.scissor(Se),l.setScissorTest(Xe),te=-1;return}else if(de.__webglFramebuffer===void 0)W.setupRenderTarget(h);else if(de.__hasExternalTextures)W.rebindTextures(h,B.get(h.texture).__webglTexture,B.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Le=h.depthTexture;if(de.__boundDepthTexture!==Le){if(Le!==null&&B.has(Le)&&(h.width!==Le.image.width||h.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(h)}}const _e=h.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ue=!0);const be=B.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(be[L])?F=be[L][G]:F=be[L],O=!0):h.samples>0&&W.useMultisampledRTT(h)===!1?F=B.get(h).__webglMultisampledFramebuffer:Array.isArray(be)?F=be[G]:F=be,fe.copy(h.viewport),Se.copy(h.scissor),Xe=h.scissorTest}else fe.copy(Te).multiplyScalar(Q).floor(),Se.copy(nt).multiplyScalar(Q).floor(),Xe=De;if(G!==0&&(F=$),l.bindFramebuffer(C.FRAMEBUFFER,F)&&l.drawBuffers(h,F),l.viewport(fe),l.scissor(Se),l.setScissorTest(Xe),O){const de=B.get(h.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,G)}else if(ue){const de=L;for(let _e=0;_e<h.textures.length;_e++){const be=B.get(h.textures[_e]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+_e,be.__webglTexture,G,de)}}else if(h!==null&&G!==0){const de=B.get(h.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,de.__webglTexture,G)}te=-1},this.readRenderTargetPixels=function(h,L,G,F,O,ue,me,de=0){if(!(h&&h.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=B.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e){l.bindFramebuffer(C.FRAMEBUFFER,_e);try{const be=h.textures[de],Le=be.format,Ue=be.type;if(h.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),!x.textureFormatReadable(Le)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!x.textureTypeReadable(Ue)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=h.width-F&&G>=0&&G<=h.height-O&&C.readPixels(L,G,F,O,se.convert(Le),se.convert(Ue),ue)}finally{const be=Z!==null?B.get(Z).__webglFramebuffer:null;l.bindFramebuffer(C.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(h,L,G,F,O,ue,me,de=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=B.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&me!==void 0&&(_e=_e[me]),_e)if(L>=0&&L<=h.width-F&&G>=0&&G<=h.height-O){l.bindFramebuffer(C.FRAMEBUFFER,_e);const be=h.textures[de],Le=be.format,Ue=be.type;if(h.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),!x.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!x.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ee),C.bufferData(C.PIXEL_PACK_BUFFER,ue.byteLength,C.STREAM_READ),C.readPixels(L,G,F,O,se.convert(Le),se.convert(Ue),0);const He=Z!==null?B.get(Z).__webglFramebuffer:null;l.bindFramebuffer(C.FRAMEBUFFER,He);const it=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await As(C,it,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ee),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ue),C.deleteBuffer(Ee),C.deleteSync(it),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,L=null,G=0){const F=Math.pow(2,-G),O=Math.floor(h.image.width*F),ue=Math.floor(h.image.height*F),me=L!==null?L.x:0,de=L!==null?L.y:0;W.setTexture2D(h,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,me,de,O,ue),l.unbindTexture()},this.copyTextureToTexture=function(h,L,G=null,F=null,O=0,ue=0){let me,de,_e,be,Le,Ue,Ee,He,it;const tt=h.isCompressedTexture?h.mipmaps[ue]:h.image;if(G!==null)me=G.max.x-G.min.x,de=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,be=G.min.x,Le=G.min.y,Ue=G.isBox3?G.min.z:0;else{const rt=Math.pow(2,-O);me=Math.floor(tt.width*rt),de=Math.floor(tt.height*rt),h.isDataArrayTexture?_e=tt.depth:h.isData3DTexture?_e=Math.floor(tt.depth*rt):_e=1,be=0,Le=0,Ue=0}F!==null?(Ee=F.x,He=F.y,it=F.z):(Ee=0,He=0,it=0);const ze=se.convert(L.format),_t=se.convert(L.type);let he;L.isData3DTexture?(W.setTexture3D(L,0),he=C.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(W.setTexture2DArray(L,0),he=C.TEXTURE_2D_ARRAY):(W.setTexture2D(L,0),he=C.TEXTURE_2D),l.activeTexture(C.TEXTURE0),l.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,L.flipY),l.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),l.pixelStorei(C.UNPACK_ALIGNMENT,L.unpackAlignment);const Rt=l.getParameter(C.UNPACK_ROW_LENGTH),Fe=l.getParameter(C.UNPACK_IMAGE_HEIGHT),yt=l.getParameter(C.UNPACK_SKIP_PIXELS),Gt=l.getParameter(C.UNPACK_SKIP_ROWS),jt=l.getParameter(C.UNPACK_SKIP_IMAGES);l.pixelStorei(C.UNPACK_ROW_LENGTH,tt.width),l.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tt.height),l.pixelStorei(C.UNPACK_SKIP_PIXELS,be),l.pixelStorei(C.UNPACK_SKIP_ROWS,Le),l.pixelStorei(C.UNPACK_SKIP_IMAGES,Ue);const bn=h.isDataArrayTexture||h.isData3DTexture,We=L.isDataArrayTexture||L.isData3DTexture;if(h.isDepthTexture){const rt=B.get(h),Qt=B.get(L),Ye=B.get(rt.__renderTarget),Jt=B.get(Qt.__renderTarget);l.bindFramebuffer(C.READ_FRAMEBUFFER,Ye.__webglFramebuffer),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Sn=0;Sn<_e;Sn++)bn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B.get(h).__webglTexture,O,Ue+Sn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B.get(L).__webglTexture,ue,it+Sn)),C.blitFramebuffer(be,Le,me,de,Ee,He,me,de,C.DEPTH_BUFFER_BIT,C.NEAREST);l.bindFramebuffer(C.READ_FRAMEBUFFER,null),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||h.isRenderTargetTexture||B.has(h)){const rt=B.get(h),Qt=B.get(L);l.bindFramebuffer(C.READ_FRAMEBUFFER,z),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,k);for(let Ye=0;Ye<_e;Ye++)bn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rt.__webglTexture,O,Ue+Ye):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,rt.__webglTexture,O),We?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Qt.__webglTexture,ue,it+Ye):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Qt.__webglTexture,ue),O!==0?C.blitFramebuffer(be,Le,me,de,Ee,He,me,de,C.COLOR_BUFFER_BIT,C.NEAREST):We?C.copyTexSubImage3D(he,ue,Ee,He,it+Ye,be,Le,me,de):C.copyTexSubImage2D(he,ue,Ee,He,be,Le,me,de);l.bindFramebuffer(C.READ_FRAMEBUFFER,null),l.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else We?h.isDataTexture||h.isData3DTexture?C.texSubImage3D(he,ue,Ee,He,it,me,de,_e,ze,_t,tt.data):L.isCompressedArrayTexture?C.compressedTexSubImage3D(he,ue,Ee,He,it,me,de,_e,ze,tt.data):C.texSubImage3D(he,ue,Ee,He,it,me,de,_e,ze,_t,tt):h.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ue,Ee,He,me,de,ze,_t,tt.data):h.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ue,Ee,He,tt.width,tt.height,ze,tt.data):C.texSubImage2D(C.TEXTURE_2D,ue,Ee,He,me,de,ze,_t,tt);l.pixelStorei(C.UNPACK_ROW_LENGTH,Rt),l.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Fe),l.pixelStorei(C.UNPACK_SKIP_PIXELS,yt),l.pixelStorei(C.UNPACK_SKIP_ROWS,Gt),l.pixelStorei(C.UNPACK_SKIP_IMAGES,jt),ue===0&&L.generateMipmaps&&C.generateMipmap(he),l.unbindTexture()},this.initRenderTarget=function(h){B.get(h).__webglFramebuffer===void 0&&W.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?W.setTextureCube(h,0):h.isData3DTexture?W.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?W.setTexture2DArray(h,0):W.setTexture2D(h,0),l.unbindTexture()},this.resetState=function(){H=0,V=0,Z=null,l.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(n),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Xa=new Re,Zp=new Vl,qa=new Re;class jp extends zl{constructor(n=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=n,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(n,t){return super.copy(n,t),this.element=n.element.cloneNode(!0),this}}const Ht=new Lt,Qp=new Lt;class Jp{constructor(n={}){const t=this;let i,r,a,o;const d={camera:{style:""},objects:new WeakMap},p=n.element!==void 0?n.element:document.createElement("div");p.style.overflow="hidden",this.domElement=p;const f=document.createElement("div");f.style.transformOrigin="0 0",f.style.pointerEvents="none",p.appendChild(f);const v=document.createElement("div");v.style.transformStyle="preserve-3d",f.appendChild(v),this.getSize=function(){return{width:i,height:r}},this.render=function(c,s){const R=s.projectionMatrix.elements[5]*o;s.view&&s.view.enabled?(f.style.transform=`translate( ${-s.view.offsetX*(i/s.view.width)}px, ${-s.view.offsetY*(r/s.view.height)}px )`,f.style.transform+=`scale( ${s.view.fullWidth/s.view.width}, ${s.view.fullHeight/s.view.height} )`):f.style.transform="",c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),s.parent===null&&s.matrixWorldAutoUpdate===!0&&s.updateMatrixWorld();let D,b;s.isOrthographicCamera&&(D=-(s.right+s.left)/2,b=(s.top+s.bottom)/2);const w=s.view&&s.view.enabled?s.view.height/s.view.fullHeight:1,E=s.isOrthographicCamera?`scale( ${w} )scale(`+R+")translate("+_(D)+"px,"+_(b)+"px)"+u(s.matrixWorldInverse):`scale( ${w} )translateZ(`+R+"px)"+u(s.matrixWorldInverse),m=(s.isPerspectiveCamera?"perspective("+R+"px) ":"")+E+"translate("+a+"px,"+o+"px)";d.camera.style!==m&&(v.style.transform=m,d.camera.style=m),T(c,c,s)},this.setSize=function(c,s){i=c,r=s,a=i/2,o=r/2,p.style.width=c+"px",p.style.height=s+"px",f.style.width=c+"px",f.style.height=s+"px",v.style.width=c+"px",v.style.height=s+"px"};function _(c){return Math.abs(c)<1e-10?0:c}function u(c){const s=c.elements;return"matrix3d("+_(s[0])+","+_(-s[1])+","+_(s[2])+","+_(s[3])+","+_(s[4])+","+_(-s[5])+","+_(s[6])+","+_(s[7])+","+_(s[8])+","+_(-s[9])+","+_(s[10])+","+_(s[11])+","+_(s[12])+","+_(-s[13])+","+_(s[14])+","+_(s[15])+")"}function g(c){const s=c.elements;return"translate(-50%,-50%)"+("matrix3d("+_(s[0])+","+_(s[1])+","+_(s[2])+","+_(s[3])+","+_(-s[4])+","+_(-s[5])+","+_(-s[6])+","+_(-s[7])+","+_(s[8])+","+_(s[9])+","+_(s[10])+","+_(s[11])+","+_(s[12])+","+_(s[13])+","+_(s[14])+","+_(s[15])+")")}function S(c){c.isCSS3DObject&&(c.element.style.display="none");for(let s=0,R=c.children.length;s<R;s++)S(c.children[s])}function T(c,s,R,D){if(c.visible===!1){S(c);return}if(c.isCSS3DObject){const b=c.layers.test(R.layers)===!0,w=c.element;if(w.style.display=b===!0?"":"none",b===!0){c.onBeforeRender(t,s,R);let E;c.isCSS3DSprite?(Ht.copy(R.matrixWorldInverse),Ht.transpose(),c.rotation2D!==0&&Ht.multiply(Qp.makeRotationZ(c.rotation2D)),c.matrixWorld.decompose(Xa,Zp,qa),Ht.setPosition(Xa),Ht.scale(qa),Ht.elements[3]=0,Ht.elements[7]=0,Ht.elements[11]=0,Ht.elements[15]=1,E=g(Ht)):E=g(c.matrixWorld);const U=d.objects.get(c);if(U===void 0||U.style!==E){w.style.transform=E;const m={style:E};d.objects.set(c,m)}w.parentNode!==v&&v.appendChild(w),c.onAfterRender(t,s,R)}}for(let b=0,w=c.children.length;b<w;b++)T(c.children[b],s,R)}}}const eh=""+new URL("batch-export-Cub670j5.webp",import.meta.url).href,th=`<article class="support-letter">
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
`,nh=""+new URL("author-avatar-Dmuig_va.webp",import.meta.url).href,ih=""+new URL("alipay-5-CwgQgaBT.png",import.meta.url).href,rh=""+new URL("alipay-15-CNhOLLJd.png",import.meta.url).href,ah=""+new URL("alipay-30-LkcYQN-5.png",import.meta.url).href,oh=""+new URL("wechat-5-_P_19GmW.png",import.meta.url).href,sh=""+new URL("wechat-15-DzgH8Mpz.png",import.meta.url).href,lh=""+new URL("wechat-30-OWMYcXFg.png",import.meta.url).href,ch={alipay:{label:"支付宝",codes:{5:ih,15:rh,30:ah}},wechat:{label:"微信支付",codes:{5:oh,15:sh,30:lh}}};function dh(){const e=document.createElement("template");e.innerHTML=th;const[n,t,i]=e.content.children;n.querySelector("img").src=nh;const r=i.querySelector("h2"),a=i.querySelector(".support-qr"),o=i.querySelector(".support-scan"),d=i.querySelector(".support-save"),p=i.querySelectorAll("[data-method]");let f=a,v,_;function u(g){const{label:S,codes:T}=ch[g];for(const R of p)R.setAttribute("aria-pressed",String(R.dataset.method===g));const c=T[v],s=a.cloneNode();s.alt=`小马鹿的 ${S} ¥${v} 收款码`,s.src=c,f.replaceWith(s),f=s,d.href=c,d.download=`小马鹿-${S}-${v}元.png`,o.textContent=`使用${S}扫码，或保存图片后在 App 中识别。`}for(const g of p)g.addEventListener("click",()=>u(g.dataset.method));for(const g of t.querySelectorAll("[data-amount]"))g.addEventListener("click",()=>{_=g,v=g.dataset.amount,r.textContent=`${g.children[1].textContent} · ¥${v}`,u("alipay"),i.showModal()});return i.addEventListener("close",()=>_==null?void 0:_.focus({preventScroll:!0})),{letter:n,menu:t,payment:i}}const fh=".support-author{display:flex;align-items:center;gap:14px;margin-bottom:15px}.support-author img{flex:none;object-fit:cover;border:1px solid #845d4e;border-radius:10px}.support-author h2{margin:0 0 4px;line-height:1.1}.support-author span{font-size:13px;font-weight:700}.support-note p{margin:0 0 .78em;line-height:1.62}.support-note p:last-child{margin-bottom:0}.support-menu{display:grid;gap:10px;align-content:start}.support-menu button{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px;padding:10px 12px;color:#34252c;background:var(--snack);border:1px solid #885a53;border-radius:7px;box-shadow:0 2px #885a53;cursor:pointer;text-align:left;font:inherit;font-weight:750}.support-menu button:nth-child(1){--snack: #f9d1be}.support-menu button:nth-child(2){--snack: #f7dfad}.support-menu button:nth-child(3){--snack: #f1c8d6}.support-menu button:hover{filter:brightness(1.04)}.support-menu strong{font-size:1.1em}.support-food{font-size:1.2em;line-height:1}.support-payment{box-sizing:border-box;position:fixed;top:0;right:0;bottom:0;left:0;width:min(380px,calc(100vw - 24px));max-height:94vh;max-height:94dvh;padding:22px 17px 18px;color:#332430;background:#fffaed;border:2px solid #654438;border-radius:13px;box-shadow:0 5px #654438,0 14px 40px #26192045;overflow:auto;text-align:center}.support-payment::backdrop{background:#211825a6}.support-payment form{position:absolute;top:7px;right:7px;margin:0}.support-close{display:grid;place-items:center;width:33px;height:33px;padding:0;font:inherit;font-size:23px;line-height:1;color:inherit;background:#fff4dc;border:1px solid #8f6958;border-radius:50%;cursor:pointer}.support-payment h2{margin:8px 24px 4px;font-size:19px;line-height:1.25}.support-recipient{margin:0 0 10px;font-weight:700}.support-methods{display:flex;justify-content:center;gap:7px;margin-bottom:10px}.support-methods button,.support-save{color:#332430;background:#fff2d7;border:1px solid #a8846e;border-radius:5px;padding:5px 10px;font:inherit;font-weight:700;cursor:pointer}.support-methods [aria-pressed=true]{background:#275da8;border-color:#275da8;color:#fff}.support-methods [data-method=wechat][aria-pressed=true]{background:#17663f;border-color:#17663f}.support-qr{display:block;width:min(248px,100%);height:auto;aspect-ratio:1;margin:0 auto;background:#fff}.support-scan,.support-payment-note{margin:7px 0;font-size:13px}.support-save{display:inline-block;margin-top:4px;text-decoration:none}",uh="#332430";function ph(e){const n=e.getContext("2d"),{width:t,height:i}=e;n.fillStyle="#f6c56c",n.fillRect(0,0,t,i);function r(d,p,f=6){const v=new Path2D(d);p&&(n.fillStyle=p,n.fill(v)),f&&(n.lineJoin="round",n.lineCap="round",n.lineWidth=f,n.strokeStyle=uh,n.stroke(v))}function a(d,p,f,v,_,u=0){n.beginPath(),n.ellipse(d,p,f,v,u,0,Math.PI*2),n.fillStyle=_,n.fill()}const o=["#fce3a0","#f6a65a","#ffcf77","#e47e49"];for(let d=0;d<48;d++){const p=d*Math.PI*2/48,f=p+(d%3===0?.035:.087),v=[p,f].map(_=>[493+850*Math.cos(_),405+850*Math.sin(_)]);r(`M493 405 L${v[0].join(" ")} L${v[1].join(" ")} Z`,o[d%4],0)}for(let d=4;d<i;d+=8)for(let p=4;p<t;p+=8){const f=.35+1.6*Math.min(1,Math.hypot(p-405,d-337)/445);a(p,d,f,f,"#7d40233f")}r("M0 562 Q147 512 276 552 Q364 562 418 541 Q570 507 700 536 L700 625 H0Z","#d46845",0),r("M0 585 Q212 543 394 582 Q550 539 700 568 V625 H0Z","#a94a42",0),r("M212 322 Q227 355 255 357 Q227 362 212 390 Q207 367 175 357 Q207 352 212 322Z","#fff5d8",4),r("M193 508 Q201 528 218 530 Q202 532 193 552 Q186 535 169 530 Q186 526 193 508Z","#ffe1a2",3),r("M147 396 L170 402 M144 410 L159 412",null,3)}function hh(){const e=document.createElement("canvas");e.width=128,e.height=64;const n=e.getContext("2d"),t=n.createImageData(e.width,e.height);for(let r=0;r<e.height;r++){const a=(.5-(r+.5)/e.height)*Math.PI;for(let o=0;o<e.width;o++){const d=((o+.5)/e.width-.5)*2*Math.PI,p=Math.cos(a)*Math.cos(d),f=Math.sin(a),v=Math.cos(a)*Math.sin(d),_=Math.max(0,-.34*p+.73*f+.59*v)**10,g=62+98*(Math.max(0,v)*.45+Math.max(0,-.68*f+.72*v)**3*.32)+144*_,S=(r*e.width+o)*4;t.data.set([g+5*_,g,g-9*_,255],S)}}n.putImageData(t,0,0);const i=new Nn(e);return i.colorSpace=xn,i.mapping=di,i}function mh(e,n,t){const i=document.createElement("canvas");i.width=e*2,i.height=n*2;const r=i.getContext("2d");r.scale(2,2),r.fillStyle="#fff6e4",r.fillRect(0,0,e,n),r.fillStyle="#d3dce2";for(let o=n-25;o>0;o-=25)r.fillRect(0,o,e,.85);r.fillStyle="#efc3b4",r.fillRect(t,0,1.3,n);const a=new Nn(i);return a.colorSpace=xn,a}function gh(e){const n=new bt,t=new Ut({color:12763072,metalness:.67,roughness:.33,envMap:hh(),envMapIntensity:1.05}),i=new Ut({color:6119523,metalness:.39,roughness:.4}),r=t.clone();r.color.set(14736603);const a=new Ut({color:14933720,roughness:.91,emissive:16777215,emissiveIntensity:.5});function o(p,f,v,_,u){const g=new dt(p,f);return g.position.set(v,_,u),g.castShadow=!0,g.receiveShadow=!0,n.add(g),g}function d(p,f,v){var y;for(const P of n.children)P.geometry.dispose();n.clear(),(y=a.map)==null||y.dispose();const _=p<400,u=_?12:23,g=_?38:46,S=p-2*u,T=f-g,c=new Wl(e(S,T,4)),s=c.attributes.uv;for(let P=0;P<s.count;P++)s.setXY(P,s.getX(P)/S+.5,s.getY(P)/T+.5);a.map=mh(S,T,_?9:24),a.emissiveMap=a.map,a.needsUpdate=!0;const R=o(c,a,0,_?-5:-4,v+.35);R.castShadow=!1;const D=Math.round(p*.215),b=_?28:33,w=f/2-b/2-(_?2:5),E=new _n(e(D,b,6),{depth:2.3,bevelSize:1.5,bevelThickness:1.1,bevelSegments:3}),U=o(E,t,0,w-2,v+4.8);U.rotation.x=.19;const m=o(new fi(3.9,3.9,D*.94,24),i,0,w+b/2-2,v+4.4);m.rotation.z=Math.PI/2;const M=o(new fi(1.45,1.45,D*.91,16),t,0,w-b/2-1.5,v+3.6);M.rotation.z=Math.PI/2;for(const P of[-1,1]){const N=o(new fi(2.8,3.25,1.45,24),r,P*D*.36,w+3.2,v+9);N.rotation.x=Math.PI/2+.19}}return{group:n,resize:d}}function _h(){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),t=n.createImageData(e.width,e.height);let i=82;for(let a=0;a<t.data.length;a+=4){i=Math.imul(i,1664525)+1013904223>>>0;const o=107+(i>>>26);t.data.set([o,o,o,255],a)}n.putImageData(t,0,0);const r=new Nn(e);return r.wrapS=r.wrapT=ho,r}function Ya(e,n,t){const i=-e/2,r=e/2,a=-n/2,o=n/2,d=new Un;return d.moveTo(i+t,a),d.lineTo(r-t,a),d.quadraticCurveTo(r,a,r,a+t),d.lineTo(r,o-t),d.quadraticCurveTo(r,o,r-t,o),d.lineTo(i+t,o),d.quadraticCurveTo(i,o,i,o-t),d.lineTo(i,a+t),d.quadraticCurveTo(i,a,i+t,a),d}function vh(e,n){const t=new bt,i=e.classList.contains("cover"),r=e.classList.contains("clipboard")?gh(Ya):null,a=i?16:e.classList.contains("detail-frame")?13:11,o=new Kt({emissiveIntensity:.18,shininess:23,specular:3683893,bumpMap:n,bumpScale:.22}),d=new Rn,p=new Rn,f=new Rn;let v,_,u;function g(){const S=e.offsetWidth,T=e.offsetHeight;if(!S||!T||S===v&&T===_)return;const c=getComputedStyle(e),s=c.getPropertyValue("--surface").trim(),R=c.getPropertyValue("--edge").trim();o.color.set(s),o.emissive.set(s),d.color.set(i?15122571:R),p.color.set(i?16771259:s),f.color.set(i?16178610:s),v=S,_=T;for(const w of[...t.children])w!==(r==null?void 0:r.group)&&(w.geometry.dispose(),t.remove(w));const D=parseFloat(c.borderTopRightRadius);function b(w,E,U,m,M){const y=Ya(S-2*w,T-2*w,D-w),P=new _n(y,{depth:U,bevelEnabled:!0,bevelThickness:E,bevelSize:E,bevelSegments:3,curveSegments:9}),N=P.getAttribute("uv");for(let z=0;z<N.count;z++)N.setXY(z,N.getX(z)/123,N.getY(z)/123);const $=new dt(P,M);return $.position.z=m,$.castShadow=!0,$.receiveShadow=!0,t.add($),$}b(2.65,1.45,a-7,1.5,[d,d]),b(2,.5,2.5,a-5.1,[f,f]),u=b(1.6,1.6,1.5,a-3.1,[o,p]),r&&(r.resize(S,T,a),t.add(r.group))}return{group:t,height:a,resize:g,get surface(){return u}}}function xh(){const e=_h();return n=>vh(n,e)}const kn=3400,bh=68,Qn=1650;function Sh(e,n){const t=(e-n*bh)/1e3,i=790+n*13,r=Math.sqrt(2*i/kn),a=n%2?-1:1;if(t<r){const p=Math.max(0,t),f=p/r;return{height:i-kn*p**2/2,tilt:a*(.23-.17*f),twist:a*.14*(1-f),drift:a*35*(1-f)}}let o=t-r,d=kn*r*.23;for(let p=0;p<2;p++){const f=2*d/kn;if(o<f){const v=o/f;return{height:d*o-kn*o**2/2,tilt:a*(p===0?.06*Math.cos(Math.PI*v):-.06+.033*v),twist:0,drift:0}}o-=f,d*=.28}return{height:0,tilt:a*-.027*Math.max(0,1-o/.085),twist:0,drift:0}}const Eh=""+new URL("mascot-talk-left-MdvkJM_m.webp",import.meta.url).href,Mh=""+new URL("mascot-talk-center-DXHni-Ut.webp",import.meta.url).href,Th=""+new URL("mascot-talk-right-BJF4MwVo.webp",import.meta.url).href,wh=""+new URL("mascot-joy-right-PqUzeeMV.webp",import.meta.url).href,Rh=""+new URL("mascot-explain-left-BBFntz1n.webp",import.meta.url).href,Ah=""+new URL("mascot-explain-center-qzpxVpg3.webp",import.meta.url).href,Ch=""+new URL("mascot-explain-right-BmKZO3VL.webp",import.meta.url).href,oi=[Eh,Ch,Mh,wh,Th,Rh,Ah];function Ph(e,n){const t=new Map;let i=e,r=0,a=null;function o(v){if(t.has(v))return t.get(v);const _=new Image(406,368);_.alt="",_.className=e.className,_.fetchPriority="low",_.src=oi[v];const u={image:_,ready:!1,decoded:null};return u.decoded=_.decode().then(()=>{u.ready=!0},()=>{t.delete(v)}),t.set(v,u),u}async function d(){const v=n?1:oi.length,_=r;for(let u=0;u<v;u++){const g=(_+u)%oi.length;await o(g).decoded}}function p(){a=o(r)}function f(){a!=null&&a.ready&&(i.replaceWith(a.image),i=a.image,n&&t.delete(r),r=(r+1)%oi.length,a=null)}return{preload:d,stage:p,reveal:f}}const Lh=""+new URL("02-esrgan.mobile-Col97ek2.webp",import.meta.url).href,yh=""+new URL("02-esrgan-DUtgcXOq.webp",import.meta.url).href,Uh=""+new URL("02-manga.mobile--BzhG5Ti.webp",import.meta.url).href,Dh=""+new URL("02-manga-Dc93yJIv.webp",import.meta.url).href,Ih=""+new URL("02-original.mobile-CPeMBTk4.webp",import.meta.url).href,Nh=""+new URL("02-original-D38MxfPw.webp",import.meta.url).href,Fh=""+new URL("03-esrgan.mobile-C3N5bzBL.webp",import.meta.url).href,Oh=""+new URL("03-esrgan-DjHfSGoW.webp",import.meta.url).href,Bh=""+new URL("03-manga.mobile-Cp-XXTaw.webp",import.meta.url).href,Gh=""+new URL("03-manga-i7pFKKWV.webp",import.meta.url).href,kh=""+new URL("03-original-C74u28zL.webp",import.meta.url).href,Hh=""+new URL("47-manga.mobile-bomaGOH5.webp",import.meta.url).href,Vh=""+new URL("47-manga-oOmHbsN6.webp",import.meta.url).href,zh=""+new URL("47-original.mobile-CKYA2lIJ.webp",import.meta.url).href,Wh=""+new URL("47-original-BIkwJOC4.webp",import.meta.url).href,Xh=""+new URL("48-manga.mobile-DeT3HYFD.webp",import.meta.url).href,qh=""+new URL("48-manga-CVYnHJM9.webp",import.meta.url).href,Yh=""+new URL("48-original.mobile-BjqKzF8N.webp",import.meta.url).href,Kh=""+new URL("48-original-BEer4abH.webp",import.meta.url).href,$h=""+new URL("upscale-before-DD8fRLZU.webp",import.meta.url).href,Zh=""+new URL("upscale-after-BVwlOr22.webp",import.meta.url).href,Yo=matchMedia("(pointer: coarse) and (max-width: 1100px)");function pn(e,n,t){return Yo.matches&&e[`${n}.mobile.webp`]||e[`${n}.webp`]||t}function Ai(e){const n=document.createElement("div");n.className="preview-status",n.hidden=!0;const t=document.createElement("span");t.setAttribute("role","status");const i=document.createElement("button");i.type="button",i.textContent="重试",n.append(t,i),e.append(n);let r=[],a;function o(){const d=r.some(f=>!f.complete),p=r.some(f=>f.complete&&!f.naturalWidth);n.hidden=!d&&!p,t.textContent=d?"正在加载图片…":p?"图片加载失败":"",i.hidden=d||!p}return i.addEventListener("click",()=>{for(const d of r){if(d.naturalWidth)continue;const p=d.getAttribute("src");d.removeAttribute("src"),d.src=p}o()}),(d=[])=>{a==null||a.abort(),a=new AbortController,r=[...d];for(const p of r)p.addEventListener("load",o,{signal:a.signal}),p.addEventListener("error",o,{signal:a.signal});o()}}const Wi=Object.assign({".local-art/upscale/02-esrgan.mobile.webp":Lh,".local-art/upscale/02-esrgan.webp":yh,".local-art/upscale/02-manga.mobile.webp":Uh,".local-art/upscale/02-manga.webp":Dh,".local-art/upscale/02-original.mobile.webp":Ih,".local-art/upscale/02-original.webp":Nh,".local-art/upscale/03-esrgan.mobile.webp":Fh,".local-art/upscale/03-esrgan.webp":Oh,".local-art/upscale/03-manga.mobile.webp":Bh,".local-art/upscale/03-manga.webp":Gh,".local-art/upscale/03-original.webp":kh,".local-art/upscale/47-manga.mobile.webp":Hh,".local-art/upscale/47-manga.webp":Vh,".local-art/upscale/47-original.mobile.webp":zh,".local-art/upscale/47-original.webp":Wh,".local-art/upscale/48-manga.mobile.webp":Xh,".local-art/upscale/48-manga.webp":qh,".local-art/upscale/48-original.mobile.webp":Yh,".local-art/upscale/48-original.webp":Kh}),jh={manga:"MangaJaNai 2×",esrgan:"Real-ESRGAN 4×"};function si(e,n){const t=`.local-art/upscale/${String(e).padStart(2,"0")}`;return{page:e,ratio:n,original:pn(Wi,`${t}-original`),manga:pn(Wi,`${t}-manga`),esrgan:pn(Wi,`${t}-esrgan`)}}const rr=[[si(2,913/1500),si(3,938/1477)],[si(47,738/1200),si(48,789/1200)]].map(e=>e.filter(n=>n.original&&n.manga)).filter(e=>e.length);rr.length||rr.push([{ratio:410/230,original:$h,manga:Zh}]);function Qh(){const e=Ko({spreads:rr,labels:jh,fallbackTitle:"神奈川冲浪里",sourceLabel:"对照样张"});return e.frame.classList.add("upscale-comparison"),e}function Ko({spreads:e,labels:n,fallbackTitle:t,sourceLabel:i="原图",reverseSpread:r=!1}){const a=document.querySelector("#comparison-template").content.firstElementChild.cloneNode(!0),o=a.querySelector(".comparison-zoom"),d=a.querySelector(".comparison-spread"),p=a.querySelector(".comparison-split"),f=a.querySelector('[data-layer="original"]'),v=a.querySelector('[data-layer="enhanced"]'),_=Ai(a.querySelector(".comparison-mat")),u=a.querySelector("[data-model-label]"),g=a.querySelector(".comparison-models"),S=Object.keys(n),T=S.length>1?S.map(z=>{const k=document.createElement("button");return k.type="button",k.dataset.model=z,k.textContent=n[z],g.append(k),k}):[];g.hidden=!T.length,a.querySelector("[data-source-label]").textContent=i;const c=a.querySelector(".comparison-pager"),s=c.querySelector("span"),R=c.querySelectorAll("button"),D=matchMedia("(min-width: 1024px) and (min-aspect-ratio: 4/3)"),b=e.flatMap(z=>z.map(k=>[k]));let w=e[0][0],E=S[0],U,m,M=!1;function y(){d.style.setProperty("--split",`${p.value}%`),p.setAttribute("aria-valuetext",`${i}占 ${p.value}%`)}function P(z,k,H){const V=n[H]??i,Z=k.reduce((ee,fe)=>ee+fe.ratio,0),te=r?[...k].reverse():k;z.replaceChildren(...te.map(ee=>{const fe=new Image;return fe.alt=`${ee.page?`第 ${ee.page} 页`:t} · ${V}`,fe.decoding="async",fe.draggable=!1,fe.style.width=`${ee.ratio/Z*100}%`,fe.src=ee[H],fe}))}function N(){return D.matches?e:b}function $(){const z=N(),k=z.findIndex(ee=>ee.includes(w)),H=z[k],V=S.filter(ee=>H.every(fe=>fe[ee])),Z=V.includes(E)?E:V[0],te=H.reduce((ee,fe)=>ee+fe.ratio,0);d.style.setProperty("--spread-ratio",te),a.dataset.pageCount=H.length,u.textContent=n[Z],c.hidden=z.length===1,s.textContent=H.length===2?`第 ${H[0].page}–${H[1].page} 页`:`第 ${H[0].page} 页`;for(const ee of R)ee.setAttribute("aria-disabled",String(!z[k+Number(ee.dataset.page)]));for(const ee of T){const fe=!V.includes(ee.dataset.model);ee.disabled=fe,ee.title=fe?"这组样页未提供该模型的结果":"",ee.setAttribute("aria-pressed",String(ee.dataset.model===Z))}if(U!==H){const ee=r?H.at(-1):H[0];p.value=Math.round(50*ee.ratio/te),y(),M&&P(f,H,"original")}M&&(U!==H||m!==Z)&&P(v,H,Z),M&&(_(d.querySelectorAll("img")),U=H,m=Z)}p.addEventListener("input",y),D.addEventListener("change",$);for(const z of T)z.addEventListener("click",()=>{E=z.dataset.model,$()});for(const z of R)z.addEventListener("click",()=>{const k=N(),H=k.findIndex(Z=>Z.includes(w)),V=k[H+Number(z.dataset.page)];V&&([w]=V,$())});return $(),{frame:a,zoom:o,prepare(){M||(M=!0,$())}}}const Jh=""+new URL("14-original.mobile-X2y1iZiA.webp",import.meta.url).href,em=""+new URL("14-original-CFo98BGs.webp",import.meta.url).href,tm=""+new URL("14-translated.mobile-CtDZjGWe.webp",import.meta.url).href,nm=""+new URL("14-translated-BJBueG3v.webp",import.meta.url).href,im=""+new URL("15-original.mobile-CRy2K8cF.webp",import.meta.url).href,rm=""+new URL("15-original-C5dkGBKm.webp",import.meta.url).href,am=""+new URL("15-translated.mobile-vvQUfha1.webp",import.meta.url).href,om=""+new URL("15-translated-CieMayaQ.webp",import.meta.url).href,sm=""+new URL("16-original.mobile-Dvtuo1Aw.webp",import.meta.url).href,lm=""+new URL("16-original-Dry7oF-j.webp",import.meta.url).href,cm=""+new URL("16-translated.mobile-BFfaZ5g1.webp",import.meta.url).href,dm=""+new URL("16-translated-C2rPpQ8t.webp",import.meta.url).href,fm=""+new URL("17-original.mobile-B7BUVcie.webp",import.meta.url).href,um=""+new URL("17-original-CRS52Ya9.webp",import.meta.url).href,pm=""+new URL("17-translated.mobile-BS75ETC0.webp",import.meta.url).href,hm=""+new URL("17-translated-DT9fd0DQ.webp",import.meta.url).href,mm=""+new URL("18-original.mobile-D-xrsqig.webp",import.meta.url).href,gm=""+new URL("18-original-Cg5fa_6Q.webp",import.meta.url).href,_m=""+new URL("18-translated.mobile-Ctxu4Nfv.webp",import.meta.url).href,vm=""+new URL("18-translated-Vq5a8c-q.webp",import.meta.url).href,xm=""+new URL("19-original.mobile-D9BcP7Nu.webp",import.meta.url).href,bm=""+new URL("19-original-DV1aXktS.webp",import.meta.url).href,Sm=""+new URL("19-translated.mobile-BAndubT1.webp",import.meta.url).href,Em=""+new URL("19-translated-DmyXJlfS.webp",import.meta.url).href,Mm=""+new URL("20-original.mobile-B7YSu3Z6.webp",import.meta.url).href,Tm=""+new URL("20-original-DCuBxRt8.webp",import.meta.url).href,wm=""+new URL("20-translated.mobile-BHj4sN4A.webp",import.meta.url).href,Rm=""+new URL("20-translated-9ZDA6MHE.webp",import.meta.url).href,Am=""+new URL("21-original.mobile-DSy72Zl2.webp",import.meta.url).href,Cm=""+new URL("21-original-Ceo_kA-7.webp",import.meta.url).href,Pm=""+new URL("21-translated.mobile-dx4aa1C0.webp",import.meta.url).href,Lm=""+new URL("21-translated-C_PuWvc5.webp",import.meta.url).href,ym=""+new URL("analysis-layers.mobile-Df-ajicY.webp",import.meta.url).href,Um=""+new URL("analysis-layers-B0CUFQ_q.webp",import.meta.url).href,Dm=""+new URL("glossary.mobile-Bv3ppboH.webp",import.meta.url).href,Im=""+new URL("glossary-BxwP0uiM.webp",import.meta.url).href,Nm=""+new URL("shortcuts.mobile-MPEXmiLk.webp",import.meta.url).href,Fm=""+new URL("shortcuts-BJZ-pTKZ.webp",import.meta.url).href,Om=""+new URL("typesetting.mobile-DO4UxrIx.webp",import.meta.url).href,Bm=""+new URL("typesetting-QRA4wu4C.webp",import.meta.url).href,Gm=""+new URL("watermark.mobile-BRSNWXvF.webp",import.meta.url).href,km=""+new URL("watermark-rB4fdMlh.webp",import.meta.url).href,Hm=""+new URL("translation-editor-BsENheLS.webp",import.meta.url).href;function $o(e,{navigation:n,screenshot:t}){const i=document.querySelector("#feature-deck-template").content.firstElementChild.cloneNode(!0),r=i.querySelector(".feature-index"),a=i.querySelector(".feature-card"),o=i.querySelector(".feature-image"),d=Ai(o),p=i.querySelector(".feature-caption strong"),f=i.querySelector(".feature-caption span"),v=i.querySelector(".comparison-zoom"),_=matchMedia("(prefers-reduced-motion: reduce)");r.setAttribute("aria-label",n);let u,g;const S=e.map(([c],s)=>{const R=document.createElement("button");return R.type="button",R.textContent=c,R.addEventListener("click",()=>T(s,!0)),r.append(R),R});function T(c,s=!1){var w;if(u===c)return;u=c;const[R,D,b]=e[c];if(p.textContent=R,f.textContent=D,S.forEach((E,U)=>E.setAttribute("aria-pressed",String(U===c))),(w=o.querySelector("img"))==null||w.remove(),b){const E=new Image;E.decoding="async",E.alt=`${R} · ${t}`,E.src=b,o.append(E),d([E])}else d();o.hidden=!b,s&&!_.matches&&(g==null||g.cancel(),g=a.animate([{transform:"translateX(14px) rotate(1.4deg)"},{transform:"none"}],{duration:230,easing:"ease-out"}))}return{frame:i,zoom:v,prepare:()=>{u===void 0&&T(Math.max(0,e.findIndex(([,,c])=>c)))}}}const Vm=Object.assign({".local-art/translation/14-original.mobile.webp":Jh,".local-art/translation/14-original.webp":em,".local-art/translation/14-translated.mobile.webp":tm,".local-art/translation/14-translated.webp":nm,".local-art/translation/15-original.mobile.webp":im,".local-art/translation/15-original.webp":rm,".local-art/translation/15-translated.mobile.webp":am,".local-art/translation/15-translated.webp":om,".local-art/translation/16-original.mobile.webp":sm,".local-art/translation/16-original.webp":lm,".local-art/translation/16-translated.mobile.webp":cm,".local-art/translation/16-translated.webp":dm,".local-art/translation/17-original.mobile.webp":fm,".local-art/translation/17-original.webp":um,".local-art/translation/17-translated.mobile.webp":pm,".local-art/translation/17-translated.webp":hm,".local-art/translation/18-original.mobile.webp":mm,".local-art/translation/18-original.webp":gm,".local-art/translation/18-translated.mobile.webp":_m,".local-art/translation/18-translated.webp":vm,".local-art/translation/19-original.mobile.webp":xm,".local-art/translation/19-original.webp":bm,".local-art/translation/19-translated.mobile.webp":Sm,".local-art/translation/19-translated.webp":Em,".local-art/translation/20-original.mobile.webp":Mm,".local-art/translation/20-original.webp":Tm,".local-art/translation/20-translated.mobile.webp":wm,".local-art/translation/20-translated.webp":Rm,".local-art/translation/21-original.mobile.webp":Am,".local-art/translation/21-original.webp":Cm,".local-art/translation/21-translated.mobile.webp":Pm,".local-art/translation/21-translated.webp":Lm,".local-art/translation/analysis-layers.mobile.webp":ym,".local-art/translation/analysis-layers.webp":Um,".local-art/translation/glossary.mobile.webp":Dm,".local-art/translation/glossary.webp":Im,".local-art/translation/shortcuts.mobile.webp":Nm,".local-art/translation/shortcuts.webp":Fm,".local-art/translation/typesetting.mobile.webp":Om,".local-art/translation/typesetting.webp":Bm,".local-art/translation/watermark.mobile.webp":Gm,".local-art/translation/watermark.webp":km}),gi=e=>pn(Vm,`.local-art/translation/${e}`),zm=[["watermark","批量去水印","用画笔标记水印，选定页码范围后批量应用修复。"],["shortcuts","自定义快捷键","给撤销、保存草稿和常用编辑工具录入自己习惯的按键。"],["glossary","术语表一键更名","在术语表中修改统一译名，将改动应用到已绑定的对白，统一角色名称。"],["typesetting","拖拽排版","拖拽排版框调整译文位置，拆分或合并对话框，再按需修改字体、字号和描边。"],["analysis-layers","分析图层与模型","用右侧工具栏单独查看或叠加分析图层，并快速切换各类分析模型。"]];function Wm(){const e=[];for(let i=14;i<=20;i+=2){const r=[i,i+1].map(a=>({page:a,ratio:.705,original:gi(`${a}-original`),translated:gi(`${a}-translated`)})).filter(({original:a,translated:o})=>a&&o);r.length&&e.push(r)}if(!e.length)return null;const n=Ko({spreads:e,labels:{translated:"简体中文"},sourceLabel:"日文原图",reverseSpread:!0});n.frame.classList.add("translation-comparison");const t=document.createElement("span");return t.className="translation-sample",t.textContent="罗德岛厨房 TIDBITS · 卷 2",n.frame.querySelector(".comparison-toolbar").prepend(t),n}function Xm(){const e=zm.map(([n,t,i])=>[t,i,gi(n)]);return gi("watermark")||e.unshift(["文字与排版","校对译文，调整对话框位置、字体和排版。",Hm]),$o(e,{navigation:"翻译编辑器功能",screenshot:"编辑器截图"})}const qm=""+new URL("reader-Bsm4sFai.mp4",import.meta.url).href,Ym=""+new URL("reader-B87fkCqZ.webp",import.meta.url).href,Km=""+new URL("real-shelf-U2_PJCUP.mp4",import.meta.url).href,$m=""+new URL("real-shelf-CBI5Tia5.webp",import.meta.url).href,Zm=""+new URL("simple-shelf-DuhK3XFn.mp4",import.meta.url).href,jm=""+new URL("simple-shelf-Anx--rDL.webp",import.meta.url).href,Qm=""+new URL("library-D3S_If6n.webp",import.meta.url).href,Jm=""+new URL("real-shelf-yLQiqh9C.webp",import.meta.url).href,eg=""+new URL("reading-original-B2p949GV.webp",import.meta.url).href,tg=Object.assign({".local-art/shelf-videos/reader.mp4":qm,".local-art/shelf-videos/reader.webp":Ym,".local-art/shelf-videos/real-shelf.mp4":Km,".local-art/shelf-videos/real-shelf.webp":$m,".local-art/shelf-videos/simple-shelf.mp4":Zm,".local-art/shelf-videos/simple-shelf.webp":jm}),Ka=e=>tg[`.local-art/shelf-videos/${e}`],$a=[["simple-shelf","简约书架","按封面浏览漫画，筛选书库、查看阅读进度，接着上次读。",Qm],["real-shelf","拟物书架","像逛实体书架一样找书，看书脊、切换书柜，再从架上抽出一册。",Jm],["reader","漫画阅读器","可切换单页、双页和连续滚动，按需要调整阅读方向和翻页效果。",eg]];function ng(){const e=document.querySelector("#shelf-video-template").content.firstElementChild.cloneNode(!0),n=e.querySelector("nav"),t=e.querySelector("img"),i=Ai(e.querySelector(".shelf-screen")),r=e.querySelector("video"),a=e.querySelector(".shelf-play"),o=e.querySelector(".comparison-zoom"),d=e.querySelector("figcaption strong"),p=e.querySelector("figcaption span"),f=e.querySelector(".shelf-video-error");let v,_;const u=$a.map(([,T],c)=>{const s=document.createElement("button");return s.type="button",s.textContent=T,s.addEventListener("click",()=>S(c)),n.append(s),s});function g(){r.hasAttribute("src")&&(r.pause(),r.removeAttribute("src"),r.load()),r.hidden=!0,t.hidden=!1,a.hidden=!_,f.hidden=!0}function S(T){if(v===T)return;v=T;const[c,s,R,D]=$a[T];_=Ka(`${c}.mp4`),g(),d.textContent=s,p.textContent=R,t.src=Ka(`${c}.webp`)??D,i([t]),r.poster=t.src,r.setAttribute("aria-label",`${s}演示`),a.setAttribute("aria-label",`播放${s}演示`),u.forEach((b,w)=>b.setAttribute("aria-pressed",String(w===T)))}return a.addEventListener("click",()=>{f.hidden=!0,r.src=_,r.hidden=!1,t.hidden=!0,a.hidden=!0,i(),r.focus({preventScroll:!0}),r.play().catch(()=>{})}),r.addEventListener("error",()=>{if(!r.hasAttribute("src"))return;const T=document.activeElement===r;g(),i([t]),f.hidden=!1,T&&a.focus({preventScroll:!0})}),{frame:e,zoom:o,prepare:()=>{v===void 0&&S(0)},pause:()=>r.pause()}}const ig=""+new URL("browse.mobile-ChuNiVqo.webp",import.meta.url).href,rg=""+new URL("browse-BlsyI86A.webp",import.meta.url).href,ag=""+new URL("builtin.mobile-DINVBA4Y.webp",import.meta.url).href,og=""+new URL("builtin-Bz24JpJU.webp",import.meta.url).href,sg=""+new URL("import.mobile-BYXcn90v.webp",import.meta.url).href,lg=""+new URL("import-CEhchazC.webp",import.meta.url).href,cg=""+new URL("mihon.mobile-COjYyZ-Q.webp",import.meta.url).href,dg=""+new URL("mihon-DL_FnGsH.webp",import.meta.url).href,fg=""+new URL("read.mobile-CyX4gzMh.webp",import.meta.url).href,ug=""+new URL("read-B2XLHJGA.webp",import.meta.url).href,pg=""+new URL("search.mobile-DnzxOomV.webp",import.meta.url).href,hg=""+new URL("search-IzvZS8wj.webp",import.meta.url).href,mg=""+new URL("subscribe.mobile-BbN8gsyk.webp",import.meta.url).href,gg=""+new URL("subscribe-CxTNVfEj.webp",import.meta.url).href,_g=""+new URL("online-sources-CmXk_yyi.webp",import.meta.url).href,vg=Object.assign({".local-art/sources/browse.mobile.webp":ig,".local-art/sources/browse.webp":rg,".local-art/sources/builtin.mobile.webp":ag,".local-art/sources/builtin.webp":og,".local-art/sources/import.mobile.webp":sg,".local-art/sources/import.webp":lg,".local-art/sources/mihon.mobile.webp":cg,".local-art/sources/mihon.webp":dg,".local-art/sources/read.mobile.webp":fg,".local-art/sources/read.webp":ug,".local-art/sources/search.mobile.webp":pg,".local-art/sources/search.webp":hg,".local-art/sources/subscribe.mobile.webp":mg,".local-art/sources/subscribe.webp":gg}),xg=[["builtin","内置站点","应用内置 Komiic、KXO、漫画狗等常用来源。按站点要求登录后，可下载有权限的卷或章节。"],["mihon","Mihon 扩展","添加自定义的 Mihon 扩展仓库，也可以导入扩展 APK，接入更多漫画来源。"],["browse","在线浏览","按来源浏览热门和最新漫画，也可以打开收藏或订阅通知。",_g],["search","跨站搜索","选择「全部来源」后输入书名，一次搜索已配置且可搜索的站点，结果按来源分组。"],["subscribe","订阅下载","从卷话目录直接阅读或下载，也能订阅更新，选择自动下载新卷、新话或两者。"],["read","在线阅读","在卷话目录点「在线阅读」即可打开漫画。示例展示了阅读器的双页画面。"],["import","自动入库","下载完成后自动导入书库。可在任务页查看进度，完成后直接去书库整理。"]];function bg(){const e=xg.map(([t,i,r,a])=>[i,r,pn(vg,`.local-art/sources/${t}`,a)]),n=$o(e,{navigation:"在线下载功能",screenshot:"在线下载截图"});return n.frame.classList.add("sources-deck"),n}const Zo=new Re(-790,1680,1380);function Sg(e){const n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),e.append(n);const t=n.getContext("2d"),i=new Re,r=new Re,a=Zo.clone().normalize();let o,d,p;function f(_,u,g){d=n.width=Math.ceil(_/2),p=n.height=Math.ceil(u/2),o=g}function v(_,u){t.clearRect(0,0,d,p);function g(y){i.project(_);const P=(i.x+1)*d/2,N=(1-i.y)*p/2;y===0?t.moveTo(P,N):t.lineTo(P,N)}function S(){const{object:y,lift:P}=u,N=P.width/2,$=P.height/2;[[-N,-$],[N,-$],[N,$],[-N,$]].forEach(([z,k],H)=>{i.set(z,k,0).applyMatrix4(y.matrixWorld),g(H)}),t.closePath()}let T=0;if(u){r.set(0,0,1).applyQuaternion(u.object.quaternion),T=r.dot(a);const y=.93+.07*Math.max(0,T/a.z);u.object.element.style.setProperty("--shot-exposure",y)}let c=!1;function s(y,P,N,$,z){[[y,N],[P,N],[P,$],[y,$]].forEach(([H,V],Z)=>{if(i.set(H-V*z,V,5),c){const te=(r.dot(u.object.position)-r.dot(i))/T;i.addScaledVector(a,te)}g(Z)}),t.closePath()}const R=o?650:1200,D=o?90:260,b=Math.floor((_.position.x-3300)/R)*R+D,w=_.position.x+3600,E=.62,U=-430,m=3100;function M(){t.beginPath();for(let y=b;y<w;y+=R)s(y+42,y+R-26,U,m,E);t.filter=o?"blur(5.5px)":"blur(9px)",t.fillStyle="#fff3bd77",t.fill(),t.beginPath();for(let y=b;y<w;y+=R)s(y-16,y+29,U,m,E);s(b-R,w+R,430,472,E),t.filter=o?"blur(3px)":"blur(5px)",t.fillStyle="#492b5462",t.fill(),t.filter="none"}if(!u){M();return}t.save(),t.beginPath(),t.rect(0,0,d,p),S(),t.clip("evenodd"),M(),t.restore(),T>.18&&(t.save(),t.beginPath(),S(),t.clip(),c=!0,t.globalAlpha=Math.min(1,(T-.18)/.26),M(),t.restore())}return{resize:f,render:v}}const Eg=""+new URL("draft-64-XNH-WTUq.webp",import.meta.url).href,Mg=""+new URL("draft-65-DiiVNV_3.webp",import.meta.url).href,Tg=""+new URL("nausicaa-BIYscicw.webp",import.meta.url).href,wg=""+new URL("latte-surface-D89zEUiJ.webp",import.meta.url).href,Rg=""+new URL("coast-BPomhLTW.jpg",import.meta.url).href,Za=""+new URL("bridge-C4BTFDY9.jpg",import.meta.url).href,ja=""+new URL("wave-DXKi0v4c.jpg",import.meta.url).href,Qa=""+new URL("mountain-CmTRU9rP.jpg",import.meta.url).href,Ag=Object.assign({".local-art/draft-64.webp":Eg,".local-art/draft-65.webp":Mg,".local-art/nausicaa.webp":Tg}),rn=274/140;function Jn(e,n,t){return e.scale.setScalar(t*rn/n),e}function ht(e,n){const t=n.isMaterial?n:new Rn({color:n}),i=new dt(e,t);return i.castShadow=i.receiveShadow=!0,i}function _i(e,n){const t=document.createElement("canvas");t.width=t.height=e,n(t.getContext("2d"),e);const i=new Nn(t);return i.colorSpace=xn,i.anisotropy=4,i}function ar(e,n){const t=ht(new Bo(e.map(([i,r])=>new at(i,r)),52),n);return t.rotation.x=Math.PI/2,t}function Ja(e){return new Promise(n=>{const t=new Image;t.fetchPriority="low",t.onload=()=>n(t),t.onerror=()=>n(null),t.src=e})}function jo(e,n,t,i){const r=document.createElement("canvas");r.width=480,r.height=680;const a=r.getContext("2d"),o=new Nn(r);o.colorSpace=xn;function d(f=[]){a.fillStyle="#fff5e0",a.fillRect(0,0,480,680),t(a,f),o.needsUpdate=!0,i()}d();async function p(){const f=Ag[`.local-art/${e}.webp`],v=f&&await Ja(f);if(!v){d(await Promise.all(n.map(Ja)));return}a.fillStyle="#f9eddb",a.fillRect(0,0,480,680);const _=Math.min(480/v.width,680/v.height),u=v.width*_,g=v.height*_;a.drawImage(v,(480-u)/2,(680-g)/2,u,g),o.needsUpdate=!0,i()}return p(),o}function Qo(e,n,t,i,r,a){if(e.save(),e.beginPath(),e.rect(t,i,r,a),e.clip(),n){const o=Math.max(r/n.width,a/n.height),d=n.width*o,p=n.height*o;e.drawImage(n,t+(r-d)/2,i+(a-p)/2,d,p)}else e.fillStyle="#d8c5a3",e.fillRect(t,i,r,a);e.restore()}function Cg(e){const n=new bt,t=135*rn,i=195*rn,r=14*rn,a=ht(new an(t-2.6,i-3,r-2),15916986);a.position.set(-.2,0,r/2);const o=ht(new an(t,i,1),15655625);o.position.z=.5;const d=ht(new Ft(t,i),new Kt({map:jo("nausicaa",[Rg],(f,[v])=>{f.strokeStyle="#97674d",f.lineWidth=2,f.strokeRect(13,13,454,654),Qo(f,v,39,155,402,435),f.fillStyle="#8b372d",f.textAlign="center",f.font="bold 56px sans-serif",f.fillText("海边手记",240,112),f.font="bold 27px serif",f.fillText("VOL. 1",240,630)},e),shininess:27,specular:3747882}));d.position.z=r;const p=ht(new an(2.5,i,r),11032641);p.position.set(-t/2+1.25,0,r/2),n.add(o,a,p,d);for(let f=3;f<r-1;f+=1.6){const v=new dt(new Ft(.19,i-3),new In({color:11834996}));v.rotation.y=Math.PI/2,v.position.set(t/2-1.48,0,f),n.add(v)}return n}function Pg(e){const n=new bt;return[["draft-64",[Za,ja,Qa],[[25,30,430,207],[25,249,201,393],[238,249,217,393]]],["draft-65",[Qa,Za,ja],[[25,30,430,225],[25,267,430,182],[25,463,430,181]]]].forEach(([i,r,a],o)=>{const d=jo(i,r,(v,_)=>{a.forEach(([u,g,S,T],c)=>{v.filter="grayscale(1)",Qo(v,_[c],u,g,S,T),v.filter="none",v.lineWidth=4,v.strokeStyle="#433b34",v.strokeRect(u,g,S,T),v.beginPath(),v.ellipse(u+S*.72,g+T*.28,29,21,-.24,0,Math.PI*2),v.fillStyle="#fff5e0",v.fill(),v.stroke()})},e),p=ht(new Ft(148*rn,210*rn,14,10),new Kt({map:d,side:Nt,shininess:12,specular:2827301})),f=p.geometry.attributes.position;for(let v=0;v<f.count;v++){const _=f.getX(v)/(74*rn),u=f.getY(v)/(105*rn);f.setZ(v,.32+5*Math.max(0,Math.abs(_*u)-.52)**2)}p.geometry.computeVertexNormals(),p.position.set(o?39:-46,o?-16:10,o*1.65),p.rotation.z=o?-.23:.18,n.add(p)}),n}let Hn;function eo(e){const n=new bt,t=new Ut({color:15855077,roughness:.35,clearcoat:.32,clearcoatRoughness:.32}),i=ar([[0,1],[33,1],[44,2],[56,4],[66,8],[69,11],[69,13],[67,14],[64,13],[52,9],[40,7],[32,7],[30,5.5],[0,5.5]],t),r=ar([[0,6],[23,6],[25,7],[26,9],[31,11],[36,15],[41,22],[45,31],[47,41],[47.5,45],[46.5,46.3],[44.3,46.3],[43.7,45],[43,39],[40,28],[35,21],[29,16],[22,14],[0,14]],t),a=new No([[44,0,38],[53,0,40],[62,0,36],[65,0,29],[60,0,22],[49,0,19],[37,0,20]].map(p=>new Re(...p))),o=ht(new Fo(a,34,4.1,14,!1),t);Hn||(Hn=new Xl().load(wg,e),Hn.colorSpace=xn,Hn.anisotropy=4);const d=ht(new Io(43.2,80),new Ut({map:Hn,roughness:.88,specularIntensity:.1}));return d.position.z=41.3,d.rotation.z=-.37,d.castShadow=!1,n.add(i,r,o,d),Jn(n,95,84)}let Xi;function Lg(){return _i(256,(e,n)=>{const t=n/2,i=e.createLinearGradient(0,0,n,n);i.addColorStop(0,"#bdcc90"),i.addColorStop(.48,"#668951"),i.addColorStop(1,"#354f2c"),e.fillStyle=i,e.fillRect(0,0,n,n);let r=149;for(let o=0;o<2300;o++){r=Math.imul(r,1664525)+1013904223>>>0;const d=r&255,p=r>>>8&255;e.fillStyle=r&65536?"#c9d69a25":"#35492d22",e.fillRect(d,p,1+(r>>>19&1),1)}for(const o of[-1,1])for(let d=0;d<9;d++){const p=17+d*22+Math.sin(d*3.2+o)*7,f=t+o*(130-d*4);e.beginPath(),e.moveTo(p,t),e.quadraticCurveTo(p+9,t+o*46,p+33,f),e.strokeStyle="#dce3ac70",e.lineWidth=2.5-d*.12,e.stroke(),e.beginPath(),e.moveTo(p+15,t+o*49),e.quadraticCurveTo(p+30,t+o*68,p+32,f),e.lineWidth=1,e.strokeStyle="#bac98745",e.stroke()}const a=e.createLinearGradient(0,t-2,0,t+3);a.addColorStop(0,"#557748"),a.addColorStop(.55,"#d3df9b"),a.addColorStop(1,"#9bb471"),e.fillStyle=a,e.beginPath(),e.moveTo(0,t-3),e.lineTo(n,t),e.lineTo(0,t+4),e.fill()})}function yg(e,n,t,i,r,a){const p=new Ft(1,1,24,10),f=p.attributes.position,v=p.attributes.uv;for(let u=0;u<f.count;u++){const g=u%25/24,S=1-2*Math.floor(u/25)/10,T=Math.sin(Math.PI*g)**.72*(1.12-g*.44),c=t*Math.sin(g*1.78)-i*g**3,s=-8.5*Math.abs(S)**1.6*T,R=Math.sin(g*19+S*2.4+a)*2.1*T*S**2,D=Math.sin(a*1.7)*13*g**1.7,b=1+S*Math.sin(g*6.5+a)*.12;f.setXYZ(u,e*g+9*T*(1-S**2),D+n*S*T*b,c+s+R+6*S*T*Math.sin(g*4+a)),v.setXY(u,g,(S+1)/2)}p.computeVertexNormals(),Xi??(Xi=Lg());const _=ht(p,new Ut({color:r,map:Xi,side:Nt,roughness:.51,clearcoat:.19,clearcoatRoughness:.53,emissive:8560226,emissiveMap:Xi,emissiveIntensity:.17}));return _.receiveShadow=!1,_}function to(){const e=new bt,n=new Kt({color:13142123,shininess:18,specular:7097152}),t=ar([[0,1],[29,1],[33,3],[34,7],[39,42],[40,44],[43,44],[43,51],[41.5,54],[38,53.5],[36,48],[32,12],[0,12]],n),i=ht(new Io(36.3,44),5850164);return i.position.z=45,e.add(t,i),[[.05,42,69,27,18,31,14278567],[1.03,67,71,24,27,24,14215874],[1.86,74,59,22,27,13,14805187],[2.88,47,78,28,18,34,11653523],[3.7,56,70,28,25,34,12639149],[4.42,36,62,23,15,22,13688726],[5.38,61,78,29,25,31,13229733],[.62,31,51,18,11,16,11979405],[2.47,37,58,22,15,19,14804914],[4.93,48,44,17,20,14,11192709]].forEach(([a,o,d,p,f,v,_],u)=>{const g=new bt;g.position.z=44,g.rotation.z=a;const S=new No([new Re(0,0,0),new Re(9,1,o*.58),new Re(26,0,o)]),T=ht(new Fo(S,20,1.35,7),8885589),c=yg(d,p,f,v,_,u);c.position.set(26,0,o),c.rotation.x=Math.sin(u*2.5)*.51,g.add(T,c),e.add(g)}),Jn(e,86,94)}function no(){const e=new bt,n=new Un;n.moveTo(-96,-56),n.lineTo(96,-56),n.lineTo(-96,69),n.closePath();const t=new Oo;t.moveTo(-73,-34),t.lineTo(-73,28),t.lineTo(24,-34),t.closePath(),n.holes.push(t);const i=new Kt({color:6601916,opacity:.29,transparent:!0,shininess:85,specular:16777215,depthWrite:!1}),r=ht(new _n(n,{depth:2,bevelSize:.65,bevelThickness:.55,bevelSegments:2}),i);r.position.z=.55,r.castShadow=!1,e.add(r);const a=new In({color:4613996});for(let o=0;o<30;o++){const d=o%5===0?9:4.8,p=new dt(new Ft(.75,d),a);p.position.set(-83+o*5.65,-53+d/2,3.2),e.add(p)}return Jn(e,192,145)}let io,ro;function ao(){const e=new bt,n=new bt;e.add(n);const t=new Ut({color:14917949,roughness:.44,clearcoat:.4,clearcoatRoughness:.42}),i=new Ut({color:13028798,metalness:.42,roughness:.37}),r=new Ut({color:7372667,metalness:.34,roughness:.5});io??(io=_i(128,(p,f)=>{p.fillStyle="#e3b48a",p.fillRect(0,0,f,f);for(let v=1;v<f;v+=3){const _=1.2+Math.sin(v*1.7)*2;p.strokeStyle=v%2?"#8f573332":"#fff3c650",p.lineWidth=1,p.beginPath(),p.moveTo(v,0),p.bezierCurveTo(v-_,f*.34,v+_,f*.78,v-1,f),p.stroke()}}));const a=new Ut({color:16777215,map:io,roughness:.85});function o(p,f,v,_,u,g=32){const S=new fi(_,v,f,g);g===6&&S.rotateY(Math.PI/6);const T=ht(S,u);T.rotation.z=-Math.PI/2,T.position.x=p,n.add(T)}o(-12,153,5.6,5.6,t,6),o(73.8,20.6,5.56,1.25,a,6),o(86.4,4.8,1.26,.23,4012352),o(-93.2,11.4,5.8,5.8,i);for(const p of[-98,-95.7,-92.1,-89.7])o(p,.62,5.84,5.84,r);o(-102.4,7.6,4.9,5.49,12484224),o(-106.3,1.5,4.45,4.92,13997716),ro??(ro=_i(128,(p,f)=>{p.clearRect(0,0,f,f),p.fillStyle="#6e421d",p.font="700 29px serif",p.fillText("CEDAR   HB",5,f/2+9)}));const d=new dt(new Ft(41,8),new In({map:ro,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return d.position.set(-17,0,4.88),n.add(d),n.position.z=5.86,Jn(e,197,170)}function oo(){const e=new Un;e.moveTo(-23,-12),e.lineTo(18,-12),e.quadraticCurveTo(22,-11,22,-7),e.lineTo(21,9),e.quadraticCurveTo(20,12,16,12),e.lineTo(-23,12),e.closePath();const n=ht(new _n(e,{depth:8,bevelSize:1.55,bevelThickness:1.55,bevelSegments:4}),new Ut({color:15850442,roughness:.92})),t=new Un;t.moveTo(-14,-12.4),t.lineTo(13,-12.4),t.lineTo(13,12.4),t.lineTo(-14,12.4),t.closePath();const i=ht(new _n(t,{depth:8.1,bevelSize:1.61,bevelThickness:1.62,bevelSegments:3}),new Ut({color:4359809,roughness:.77}));i.position.x=-5;const r=_i(128,(p,f)=>{p.fillStyle="#488b85",p.fillRect(0,0,f,f),p.fillStyle="#eadfc2",p.fillRect(0,13,f,40),p.fillStyle="#39665e",p.font="bold 23px sans-serif",p.fillText("ERASER",13,43),p.fillStyle="#e1d6b3",p.fillRect(13,81,f-26,3),p.fillRect(13,92,f-47,2),p.fillRect(13,102,f-56,2)}),a=ht(new Ft(26.9,24.6),new Rn({map:r}));a.position.set(-5.45,0,9.75),a.castShadow=!1;const o=new bt;o.add(n,i,a),o.position.z=1.75;const d=new bt;return d.add(o),Jn(d,48,42)}function Ug(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n,t(i.getContext("2d"),e,n);const r=new Nn(i);return r.colorSpace=xn,r}function Dg(e){let n=72;function t(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}const i=e?1024:2048;return Ug(i,i,r=>{r.scale(i/2048,i/2048);const d=["#eaba82","#f0c38b","#edbc85","#f4c990","#edbe86","#edbc85","#f0c38b"],p=21,f=2048/p;for(let v=0;v<p;v++)r.fillStyle=d[v%d.length],r.fillRect(0,Math.floor(v*f),2048,Math.ceil(f)),r.fillStyle="#af774b50",r.fillRect(0,Math.floor(v*f),2048,1);for(let v=0;v<6800;v++){const _=t()*2048,u=t()*2048,g=4+t()**2*280;r.strokeStyle=v%3===0?"#fff1c42b":"#90593722",r.lineWidth=.35+t()*.8,r.beginPath(),r.moveTo(_,u),r.bezierCurveTo(_+g/3,u-1.2,_+g*.65,u+.78,_+g,u),r.stroke()}for(let v=0;v<38;v++){const _=t()*2048,u=t()*2048;r.strokeStyle="#a35e3733",r.lineWidth=.7;for(let g=2;g<9;g++)r.beginPath(),r.ellipse(_,u,g*3.8,g*.64,-.035,0,Math.PI*2),r.stroke()}})}function Ig(){const e=new bt,n=new Kt({color:2440535,shininess:47,specular:15654084}),t=new Kt({color:2302265,shininess:32,specular:11511215}),i=new Kt({color:14066009,shininess:76,specular:16771514}),r=new Kt({color:15781253,shininess:92,specular:16775132});function a(g,S){const T=new dt(g,S);return T.castShadow=!0,T.receiveShadow=!0,e.add(T),T}function o(g,S){const T=new Bo(g.map(([c,s])=>new at(s,c)),40);a(T,S).rotation.z=-Math.PI/2}o([[-162,0],[-162,5],[-158,8],[-152,10],[-139,11.3],[-110,12.3],[-30,12.2],[11,11.6],[22,10.6],[25,9.8],[25,0]],n),o([[15,10.8],[15,11.9],[21,11.9],[22,10.8]],i),o([[-140,10.8],[-140,11.5],[-136,11.7],[-135,11.1]],i),o([[23,9.8],[27,9.6],[38,8.7],[53,7.65],[67,7.9],[72,7.15],[72,0]],t),o([[66,7.6],[66,8.15],[69,8.05],[70,7.55]],r),o([[70,5],[86,4.6],[94,2.5],[101,0]],t);const d=new Un;d.moveTo(-150,-2.75),d.quadraticCurveTo(-144,-4.6,-134,-3.6),d.bezierCurveTo(-117,-3,-97,-2.5,-87,-.9),d.quadraticCurveTo(-84,0,-87,1.1),d.bezierCurveTo(-100,2.6,-122,3.1,-134,3.8),d.quadraticCurveTo(-146,4.6,-150,2.7),d.closePath();const p=a(new _n(d,{depth:1.1,bevelSize:.7,bevelThickness:.5,bevelSegments:2}),i);p.position.z=12.3;const f=new Un;f.moveTo(66,-5.3),f.bezierCurveTo(76,-8.4,83,-8.1,91,-4.9),f.quadraticCurveTo(98,-1.6,110,-.55),f.quadraticCurveTo(112,0,110,.55),f.quadraticCurveTo(98,1.6,91,4.9),f.bezierCurveTo(83,8.1,76,8.4,66,5.3),f.closePath();const v=new Oo;v.absellipse(87,0,1.55,1.25,0,Math.PI*2,!0),f.holes.push(v);const _=a(new _n(f,{depth:1.15,bevelSize:.45,bevelThickness:.45,bevelSegments:2}),r);_.position.z=5.4;const u=new dt(new Ft(21,.52),new In({color:5718360}));return u.position.set(99.5,0,7.04),e.add(u),e}function Jo(e){let n;try{n=new $p({antialias:!0,...e})}catch{return null}return n.domElement.setAttribute("aria-hidden","true"),n.shadowMap.enabled=!0,n.shadowMap.type=Xn,n}function es(e,n){const t=new ql(16769966,2.05);return t.castShadow=!0,t.shadow.mapSize.set(n,n),t.shadow.radius=3.6,t.shadow.bias=-14e-5,t.shadow.normalBias=1.4,Object.assign(t.shadow.camera,{left:-1560,right:1560,top:1560,bottom:-1560,far:4700}),t.shadow.camera.updateProjectionMatrix(),e.add(t,t.target,new Yl(16774371,9661062,1.65)),i=>{t.target.position.set(i.x,i.y,0),t.position.copy(t.target.position).add(Zo)}}function Ng(e,n,t){const i=Jo({alpha:!1});if(!i)return n.classList.add("desk-fallback"),null;i.domElement.className="world",i.setClearColor(6505808),n.prepend(i.domElement);const r=13200,a=10500,o=-495,d=new dt(new Ft(r,a),new Rn({map:Dg(t)}));d.position.y=o+a/2,d.receiveShadow=!0;const p=ht(new an(r,26,64),12419415);p.position.set(0,o+13,-32.15);const f=ht(new an(r,12,8),14918251);f.position.set(0,o+5,-3.7),e.add(d,p,f);const v=es(e,t?1024:2048);let _=-1/0;i.shadowMap.autoUpdate=!t;function u(g,S,T){const c=performance.now();(!t||!T||c-_>=90)&&(v(S),i.shadowMap.needsUpdate=!0,_=c),i.render(e,g)}return{renderer:i,draw:u}}function Fg(e,n,t,i,r){const a=new dr,o=es(a,r?512:2048),d=t.clone(),p=new bt;d.matrixAutoUpdate=p.matrixAutoUpdate=!1,a.add(d,p);const f=new In({colorWrite:!1}),v=new Ei,_=new Lt,u=new Kl,g=new at;let S,T,c=!1;function s(R,D){if(_.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),v.setFromProjectionMatrix(_),u.setFromObject(t),!v.intersectsBox(u)){T&&(T.domElement.hidden=!0);return}if(c)return;if(!T){if(T=Jo({alpha:!0}),!T){c=!0;return}T.setClearColor(0,0),T.domElement.className="foreground",e.append(T.domElement)}T.domElement.hidden=!1;const b=n.getPixelRatio();n.getSize(g),(T.domElement.width!==Math.floor(g.x*b)||T.domElement.height!==Math.floor(g.y*b))&&T.setDrawingBufferSize(g.x,g.y,b);const w=i.surface;if(w&&w.geometry!==S){S=w.geometry,p.clear();const E=new dt(S,f);E.position.copy(w.position),E.renderOrder=-1,p.add(E)}d.matrix.copy(t.matrixWorld),p.matrix.copy(i.group.matrixWorld),d.matrixWorldNeedsUpdate=p.matrixWorldNeedsUpdate=!0,o(D),T.render(a,R)}return{draw:s}}function Og(e,n,t,i){const r=new bt;r.name=`${t} props`;const a=[];function o(f,v,_,u){const g=new bt;return g.rotation.z=v,g.add(f),a.push({holder:g,desktop:_,portrait:u}),r.add(g),g}let d;switch(t){case"desk":{const f=Ig();f.position.z=12.4,o(f,-.24,[-500,-309],[-86,-365]),o(Cg(i),-.22,[628,396],[181,378]);break}case"kindle":o(eo(i),-.45,[-556,-326],[144,315]),o(ao(),-.23,[407,-316],[-64,-303]);break;case"translation":o(Pg(i),.05,[268,-416],[79,-393]),o(no(),-.17,[-410,-302],[-124,284]);break;case"sources":o(no(),.42,[345,-357],[107,285]),o(ao(),.27,[-472,-316],[-64,-304]),o(oo(),-.15,[-229,-291],[115,-325]);break;case"shelves":o(to(),.19,[543,226],[158,287]);break;case"download":o(to(),-.31,[555,207],[159,224]),d=o(eo(i),.49,[-490,-277],[-133,-254]),o(oo(),-.28,[249,-263],[116,-280]);break}e.add(r);function p(f,v){r.position.set(n.x,n.y,0);for(const{holder:_,desktop:u,portrait:g}of a){const[S,T]=f?g:u,c=v(S,T);_.position.set(c.x,c.y,0),_.scale.setScalar(f?.66:1)}}return{arrange:p,foregroundCup:d}}const Bg=':root{color:#251c27;background:#e8b77c;font:16px DM Sans,Microsoft YaHei,PingFang SC,sans-serif;--ink: #2e2430;--paper: #fff6df;--red: #f4614b}*,*:before,*:after{box-sizing:border-box}html,body{width:100%;height:100%;margin:0;overflow:hidden;overscroll-behavior:none}button,a{-webkit-tap-highlight-color:transparent}button{font:inherit}a{color:inherit}[hidden]{display:none!important}:focus-visible{outline:4px solid #1a4fc7;outline-offset:5px}#desk{position:relative;isolation:isolate;width:100%;height:100dvh;overflow:clip;container:desk / size}#home{visibility:hidden}.world,.scene,.foreground{position:absolute;top:0;right:0;bottom:0;left:0}.world,.foreground{width:100%;height:100%}.foreground{z-index:1;pointer-events:none}.desk-fallback .foreground{visibility:hidden}.scene{overflow:clip!important;pointer-events:none}.scene a,.scene button,.scene .liftable{pointer-events:auto}.scene [inert],.scene [inert] *{pointer-events:none}.liftable:not(.raised){cursor:zoom-in}#lighting{position:absolute;z-index:2;top:0;right:0;bottom:0;left:0;mix-blend-mode:soft-light;background:radial-gradient(ellipse at 28% -13%,#fff8df91,#ffebaf00 64%),radial-gradient(ellipse at 40% 29%,#65435000 43%,#50233d52);pointer-events:none}#lighting canvas{display:block;width:100%;height:100%}.desk-fallback{background:repeating-linear-gradient(0deg,#af64351f 0 1px,transparent 1px 27px),repeating-linear-gradient(2deg,#fff1c81f 0 1px,transparent 1px 9px),radial-gradient(ellipse at 32% 21%,#ffe5b7,#dea06a 86%)}.sr-only{position:absolute;overflow:hidden;width:1px;height:1px;clip-path:inset(50%);white-space:nowrap}.brand{display:flex;align-items:center;gap:11px;width:max-content;padding:10px 18px 11px 13px;background:#fff3d4;border:2px solid var(--ink);box-shadow:2px 3px #3d2930,4px 8px 13px #76432745;border-radius:4px;white-space:nowrap}.wordmark{font-size:26px;font-weight:950;letter-spacing:-.07em;line-height:1}.wordmark span{color:#bb3729}.brand-mark{width:28px;height:24px;display:flex;gap:2px;align-items:center}.brand-mark i{width:7px;height:18px;border-radius:2px;background:var(--ink);transform:skewY(-12deg)}.brand-mark i:nth-child(2){height:22px}.brand-mark i:nth-child(3){height:19px;background:#dc5138;transform:rotate(-18deg) translate(2px)}.brand-divider{width:1px;height:21px;background:#854e38;opacity:.34}.brand-label{font-size:13px;font-weight:750;letter-spacing:.1em}.card{--surface: #fff6df;--edge: #b37d57;display:block;position:relative;color:var(--ink);text-decoration:none;border:3px solid var(--ink);border-radius:12px;background-color:var(--surface);box-shadow:0 5px 0 -1px var(--edge),0 7px 0 -1px var(--ink),2px 6px 4px #522b314f,11px 16px 17px #54323c3f;transition:filter .15s,box-shadow .15s;-webkit-user-select:none;user-select:none}.card:hover{filter:brightness(1.04) saturate(1.08);box-shadow:0 6px 0 -1px var(--edge),0 8px 0 -1px var(--ink),13px 20px 24px #652e3460}.rendered-paper .card-arrow{box-shadow:inset 0 1px #fffaf2a6}.card-arrow{display:grid;place-items:center;width:45px;height:43px;flex:none;background:var(--paper);border:2px solid var(--ink);border-radius:50%;font-size:28px;font-weight:800;line-height:1;transition:color .15s,background .15s}.card:hover .card-arrow,.card:focus-visible .card-arrow{color:#fff8e5;background:var(--ink)}.direction{display:inline-block;rotate:var(--direction, 0deg);line-height:.9;font-style:normal}.card-copy{display:grid;gap:5px}.card-copy strong{font-size:33px;line-height:1.09;font-weight:950;letter-spacing:-.04em}.card-copy small{font-size:15px;font-weight:700}.cover{--edge: #d78955;display:flex;flex-direction:column;width:573px;height:517px;align-items:flex-start;padding:26px 30px 23px;border-radius:5px 13px 12px 5px;background-image:repeating-linear-gradient(94deg,#89514405 0 1px,transparent 1px 5px)}.cover-comic{position:absolute;overflow:hidden;display:grid;grid-template-columns:5fr 1.08fr;gap:6px;top:21px;right:18px;bottom:73px;left:19px}.panel{position:relative;display:block;min-width:0;overflow:hidden;border:2.5px solid var(--ink)}.panel-main{background:#f8c365}.comic{position:absolute;width:100%;height:100%;object-fit:cover;object-position:50% 55%}.comic-mascot{position:absolute;right:2%;bottom:2%;width:76%;height:76%;object-fit:contain;object-position:right bottom;pointer-events:none}.panel-side{display:grid;place-items:center;background:radial-gradient(#6c314b52 1px,transparent 1.4px) 0 0 / 6px 6px,#f48ba0}.panel-side:after{content:"";position:absolute;top:-45%;right:-45%;bottom:-45%;left:-45%;background:repeating-conic-gradient(from -15deg,transparent 0 12deg,#57223a25 12deg 13deg,transparent 13deg 18deg)}.spark{width:67px;height:78px;background:#fff5cc;clip-path:polygon(50% 0,60% 35%,100% 50%,61% 61%,50% 100%,40% 60%,0 50%,40% 40%)}.spark-small{position:absolute;width:31px;height:38px;top:60%;right:7%}.cover-line,.cover-title,.cover-bottom{position:relative}.cover-kicker{display:inline-block;background:#302332;color:#fff7e1;font-size:14px;line-height:1;font-weight:850;letter-spacing:.09em;padding:9px 12px;margin:11px 0 0 4px;transform:rotate(-2deg)}.cover-title{margin:9px 0 0 6px;font-family:Archivo Black,Microsoft YaHei,PingFang SC,sans-serif;font-weight:950;font-size:64px;line-height:1.01;letter-spacing:-.085em;text-shadow:2px 0 #fff6e5,-2px 0 #fff6e5,0 2px #fff6e5,0 -2px #fff6e5}.cover-title em{font-style:normal;color:#b63628;letter-spacing:-.09em}.cover-bottom{margin-top:auto;width:100%;display:flex;align-items:center;justify-content:space-between;font-size:18px;font-weight:800}.cover-bottom .card-arrow{width:47px;height:43px;background:#ffdd90}.cover:hover .card-arrow,.cover:focus-visible .card-arrow{background:var(--ink)}.translation,.upscale,.sources,.shelves,.download,.donate{overflow:hidden}.translation{--surface: #b5a4ee;--edge: #7460ad;display:flex;align-items:flex-end;width:476px;height:192px;padding:24px;background-image:radial-gradient(#4934672a 1px,transparent 1.7px);background-size:7px 7px}.translation:before{content:"";position:absolute;top:9px;right:9px;bottom:9px;left:9px;border:1.5px solid #3625499c;border-radius:5px;pointer-events:none}.translation .card-copy{z-index:1}.translation .card-copy strong{font-size:38px}.translation .card-arrow,.sources .card-arrow,.shelves .card-arrow{position:absolute;right:13px;bottom:12px}.upscale{--surface: #f9d28a;--edge: #b6783e;display:flex;align-items:center;gap:13px;width:323px;height:85px;padding:11px 13px;background-image:repeating-linear-gradient(-39deg,#a7754025 0 1px,transparent 1px 6px)}.upscale .card-copy{gap:2px}.upscale .card-copy strong{font-size:28px;white-space:nowrap}.upscale .card-copy small{font-size:13px}.upscale .card-arrow{width:33px;height:32px;margin-left:auto;font-size:21px}.upscale-mark{position:relative;flex:none;width:50px;height:48px}.upscale-mark i{position:absolute;right:0;width:25px;height:25px;background:#56372b;clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)}.upscale-mark i:first-child{inset:7px auto auto 0;width:39px;height:39px}.upscale-mark i:last-child{top:28px;right:1px;width:12px;height:12px}.bubbles{position:absolute;top:14px;right:27px;width:236px;height:132px}.bubbles i{position:absolute;display:grid;place-items:center;width:119px;height:75px;color:var(--ink);font-size:40px;font-style:normal;font-weight:900;border:2.5px solid var(--ink);border-radius:50%;box-shadow:3px 4px #55417392}.bubbles i:first-child{top:5px;left:4px;transform:rotate(-12deg);background:var(--paper)}.bubbles i:last-child{top:35px;right:2px;transform:rotate(12deg);background:#ffe29b}.bubbles i:after{position:absolute;content:"";top:83%;left:25%;width:16px;height:15px;background:inherit;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transform:skew(-24deg) rotate(27deg)}.bubbles i:last-child:after{left:auto;right:23%;transform:skew(12deg) rotate(31deg)}.sources,.shelves{width:224px;height:192px;display:flex;flex-direction:column;justify-content:flex-end;padding:15px 16px;background-image:repeating-linear-gradient(-49deg,#56433e11 0 1px,transparent 1px 7px)}.sources{--surface: #a7d99b;--edge: #569164}.shelves{--surface: #9cd5e8;--edge: #518da9}.sources .card-copy small,.shelves .card-copy small{font-size:13px}.sources .card-arrow,.shelves .card-arrow{width:34px;height:33px;font-size:21px}.source-icon{position:absolute;top:18px;left:21px;width:100px;height:83px;transform:rotate(-8deg)}.source-icon i{position:absolute;display:grid;place-items:center;width:60px;height:66px;background:#fff5d6;border:2.5px solid var(--ink);border-radius:4px;font-style:normal;font-size:42px;font-weight:900}.source-icon i:first-child{left:39px;top:14px;background:#63a973}.source-icon i:nth-child(2){left:29px;top:8px;background:#c7ebac}.source-icon i:last-child{left:18px;color:#27583e}.shelf-icon{position:absolute;top:26px;left:31px;display:flex;gap:5px;align-items:flex-end;height:66px}.shelf-icon:after{content:"";position:absolute;bottom:-5px;left:-5px;right:-12px;height:5px;background:var(--ink)}.shelf-icon i{width:21px;height:61px;border:2.5px solid var(--ink);border-radius:3px;background:#ffe094}.shelf-icon i:nth-child(2){height:67px;background:#fff5d6}.shelf-icon i:nth-child(3){height:57px;transform:rotate(-14deg);transform-origin:bottom;background:#f18579}.shelf-icon i:after{content:"";display:block;width:100%;height:7px;margin-top:10px;border-block:1px solid var(--ink)}.download{--surface: #f47761;--edge: #ac3d3d;display:flex;align-items:center;gap:21px;width:446px;height:102px;padding:13px 19px;background-image:radial-gradient(#6a23274d 1px,transparent 1.5px);background-size:6px 6px}.download .card-arrow{flex:none;margin-left:auto}.donate{--surface: #f4a9bb;--edge: #9c4b65;display:flex;align-items:center;gap:12px;width:257px;height:72px;padding:9px 11px;background-image:repeating-linear-gradient(-48deg,#77294719 0 1px,transparent 1px 6px)}.donate .card-copy{gap:2px}.donate .card-copy strong{font-size:23px}.donate .card-copy small{font-size:13px}.donate .card-arrow{width:33px;height:33px;margin-left:auto;font-size:23px}.donate-emblem{color:#9c3452;font-size:35px;line-height:1}.download-emblem{flex:none;display:grid;place-items:center;width:64px;height:64px;color:#fff0c6;background:#922b30;border:2.5px solid var(--ink);border-radius:8px;font-size:47px;line-height:1;font-weight:900}.back{position:absolute;z-index:4;top:max(20px,env(safe-area-inset-top));left:max(20px,env(safe-area-inset-left));display:flex;align-items:center;gap:9px;padding:9px 15px;border:2px solid var(--ink);border-radius:6px;background:var(--paper);box-shadow:0 3px var(--ink);text-decoration:none;font-weight:800}.touch-desk .back{min-height:48px;padding:10px 16px;font-size:17px}.detail-sheet,.detail-frame{--surface: #fff6df;--edge: #c78a61;margin:0;background:var(--paper);border:3px solid var(--ink);border-radius:7px;box-shadow:0 6px 0 -1px #c78a61,0 8px 0 -1px var(--ink),13px 18px 22px #68333147}.detail-sheet{--surface: var(--tint);width:355px;padding:23px 26px 29px;background:var(--surface)}.rendered-paper .paper-surface{background-color:transparent;border-color:transparent;box-shadow:none}.scene>.projected-face{inset:0 auto auto 0;transform-origin:0 0;transform:var(--face-projection)}.scene>.projected-face.raised{z-index:1;background-color:var(--surface)}.detail-tag{display:inline-block;margin:0 0 11px;padding:6px 9px;color:#fff7e1;background:var(--ink);border-radius:2px;font-size:13px;font-weight:850;letter-spacing:.07em}.detail-sheet h2{margin:0 0 13px;font-size:43px;font-weight:950;line-height:1.08;letter-spacing:-.075em}.detail-description{margin:0 0 21px;font-size:17px;font-weight:600;line-height:1.65}.detail-tabs{display:flex;flex-wrap:wrap;gap:6px}.detail-tabs button,.detail-link{padding:7px 10px;border:2px solid var(--ink);border-radius:4px;background:var(--paper);color:var(--ink);font-weight:750;cursor:pointer}.detail-tabs button[aria-pressed=true],.detail-link{background:var(--ink);color:var(--paper)}.detail-link{display:inline-block;margin-top:13px;text-decoration:none}.detail-frame{width:724px;padding:13px 13px 11px}.preview-status{position:absolute;z-index:2;inset:50% auto auto 50%;translate:-50% -50%;display:flex;align-items:center;gap:8px;padding:6px 10px;border:1px solid var(--ink);border-radius:5px;background:var(--paper);color:var(--ink);font-size:13px;font-weight:750;white-space:nowrap}.preview-status[hidden],.preview-status button[hidden]{display:none}.preview-status button{font:inherit;cursor:pointer}.detail-zoom{position:relative;display:block;width:100%;padding:0;overflow:hidden;border:2px solid var(--ink);border-radius:4px;background:#ede1ce;cursor:zoom-in}.detail-zoom img{display:block;width:100%;aspect-ratio:1.77;object-fit:contain;filter:brightness(var(--shot-exposure, 1))}.detail-zoom span,.lift-board{display:grid;place-items:center;width:37px;height:34px;border:2px solid var(--ink);border-radius:4px;background:var(--paper);color:var(--ink)}.detail-zoom span{position:absolute;right:6px;bottom:6px}.detail-zoom:focus-visible{outline:none}.detail-zoom:focus-visible span{outline:3px solid #1a4fc7;outline-offset:2px}.magnifier{position:relative;width:14px;height:14px;border-radius:50%;border:2px solid currentColor;translate:-2px -2px}.magnifier:after{content:"";position:absolute;width:8px;height:2px;top:10px;left:9px;background:currentColor;rotate:47deg;transform-origin:left center}.magnifier:before{content:"+";display:block;font:900 10px/10px sans-serif;font-style:normal}.detail-zoom[aria-pressed=true],.clipboard:has(.lift-board[aria-pressed=true]){cursor:zoom-out}button[aria-pressed=true] .magnifier:before{content:"−"}.detail-frame figcaption{padding:8px 3px 0;font-size:15px;font-weight:800}.kindle-workflow{--surface: #fff0d1;--edge: #a96f51;--line: #76513b;--step-gap: 20px;width:842px;padding:18px 23px 21px;color:#392a32}.kindle-note{width:326px}.kindle-note h2{letter-spacing:-.055em}.kindle-note .detail-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.kindle-export-shot{width:746px}.kindle-export-shot .detail-zoom img{aspect-ratio:1.48;background:#efe3ce}.kindle-export-shot.raised{background-color:var(--surface)}.kindle-export-shot figcaption{min-height:36px}.kindle-workflow.raised{background-color:var(--surface)}.workflow-heading{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}.workflow-heading h3{margin:0;font-size:24px;font-weight:900}.workflow-zoom{padding:0;cursor:zoom-in}.raised .workflow-zoom{cursor:zoom-out}.workflow-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--step-gap)}.workflow-node,.workflow-library{border:2px solid var(--line);border-radius:6px;box-shadow:0 2px var(--line)}.workflow-node{display:grid;align-content:start;gap:4px;padding:8px 13px 9px;background:#ffedc1;font-size:15px;font-weight:600;line-height:1.4}.workflow-node strong{font-size:20px;font-weight:900;line-height:1.2}.workflow-node small{font-size:13px;font-weight:800}.workflow-library{width:max-content;margin-inline:auto;padding:4px 20px;background:#edbe73;font-size:17px;line-height:1.3;font-weight:900}.workflow-automatic{background:#e4d5f2;--line: #776086}.workflow-automatic ol{margin:0;padding-left:1.3em}.workflow-automatic>span{font-size:13px}.workflow-manual{background:#dce9cb;--line: #52694b}.workflow-output{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:9px;align-items:stretch}.workflow-output .workflow-node{background:#f5d19b}.workflow-output .workflow-node:last-child{color:#fff5e2;background:#513647;--line: #392a32}.workflow-next{align-self:center;color:var(--line);font-size:25px;font-weight:900;line-height:1}.workflow-connector{position:relative;height:22px;color:var(--line);margin:0 calc(25% - var(--step-gap) / 4)}.workflow-connector:before,.workflow-connector:after,.workflow-connector i:before,.workflow-connector i:after{position:absolute;content:""}.workflow-connector:before{top:0;right:0;bottom:50%;left:0;border:solid currentColor;border-width:0 2px 2px}.workflow-connector:after{top:50%;bottom:0;left:calc(50% - 1px);border-left:2px solid currentColor}.workflow-connector i:before,.workflow-connector i:after{bottom:1px;width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg}.workflow-connector.merge i:after{display:none}.workflow-connector.merge i:before{left:calc(50% - 3px)}.workflow-connector.to-export:after{left:0}.workflow-connector.to-export i:before{left:-2px}.workflow-connector.split:before{top:50%;right:0;bottom:0;left:0;border-width:2px 2px 0}.workflow-connector.split:after{top:0;bottom:50%}.workflow-connector.split i:before{left:-2px}.workflow-connector.split i:after{right:-2px}.shelf-player{position:relative}.shelf-video-tabs{margin-bottom:9px}.shelf-screen{position:relative;aspect-ratio:16 / 9;border:2px solid var(--ink);border-radius:4px;background:#29232d}.shelf-screen .preview-status{inset:7px auto auto 7px;translate:none}.shelf-screen img,.shelf-screen video{display:block;width:100%;height:100%;object-fit:contain;filter:brightness(var(--shot-exposure, 1))}.scene .shelf-player:not([inert]) video{pointer-events:auto}.shelf-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:9px;padding:10px 15px;color:#fdf6e6;background:#302631;border:2px solid #fdf6e6;border-radius:5px;font-weight:800;white-space:nowrap;cursor:pointer}.shelf-play:hover{background:#533a4e}.shelf-player figcaption{display:grid;gap:4px;min-height:59px;line-height:1.4}.shelf-player figcaption span{font-weight:600}.shelf-video-error{position:absolute;right:14px;bottom:72px;margin:0;padding:5px 8px;color:#fff6df;background:#302631;font-size:13px}.rendered-paper .shelf-player:has(.comparison-zoom[aria-pressed=true]){background-color:#ecdbc4}.comparison-frame{--compare-height: 442px;width:746px}.comparison-toolbar,.comparison-pager{display:flex;align-items:center;gap:8px}.comparison-toolbar{justify-content:space-between;margin-bottom:8px}.comparison-models{flex-wrap:nowrap}.comparison-models button:disabled,.comparison-pager button[aria-disabled=true]{opacity:.52;cursor:default}.comparison-pager[hidden]{display:none}.comparison-pager span{min-width:6.8em;text-align:center;font-weight:800;white-space:nowrap}.comparison-pager button{width:34px;height:33px;padding:0;border:2px solid var(--ink);border-radius:4px;background:var(--paper);color:var(--ink);font-size:23px;line-height:1;cursor:pointer}.comparison-mat{position:relative;display:grid;place-items:center;height:var(--compare-height);border:2px solid var(--ink);border-radius:4px;background:#40323a}.comparison-spread{position:relative;width:min(100%,calc((var(--compare-height) - 4px) * var(--spread-ratio)));aspect-ratio:var(--spread-ratio);overflow:hidden;background:#fff9ed}.comparison-pages{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;filter:brightness(var(--shot-exposure, 1))}.comparison-pages img{display:block;flex:none;height:100%;color:#4b3c34}@media(pointer:fine){.upscale-comparison [data-layer=original] img{filter:blur(.3px)}}.comparison-pages[data-layer=enhanced]{clip-path:inset(0 0 0 var(--split));background:#fff9ed}.comparison-divider{position:absolute;inset:0 auto 0 var(--split);width:2px;transform:translate(-50%);background:#fffdf3;box-shadow:0 0 0 1px #302330ab}.comparison-divider span{position:absolute;top:50%;left:50%;display:grid;place-items:center;width:39px;height:36px;transform:translate(-50%,-50%);border:2px solid var(--ink);border-radius:50%;background:#fff3d9;color:var(--ink);font:800 25px/1 sans-serif}.comparison-spread:has(.comparison-split:focus-visible) .comparison-divider span{outline:3px solid #1a4fc7;outline-offset:2px}.comparison-split{-webkit-appearance:none;-moz-appearance:none;appearance:none;position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;margin:0;opacity:0;touch-action:none;cursor:ew-resize}.scene .comparison-frame:not([inert]) .comparison-split{pointer-events:auto}.comparison-split::-webkit-slider-thumb{-webkit-appearance:none;-moz-appearance:none;appearance:none;width:1px;height:1px}.comparison-split::-moz-range-thumb{width:1px;height:1px;border:0}.comparison-zoom{position:absolute;top:7px;right:7px;padding:0;cursor:zoom-in}.comparison-zoom[aria-pressed=true]{cursor:zoom-out}.rendered-paper .comparison-frame:has(.comparison-zoom[aria-pressed=true]){background-color:#ecdbc4}.comparison-frame figcaption{display:flex;justify-content:space-between;gap:12px}.comparison-frame figcaption span:last-child{color:#754527}.translation-sample{font-weight:800}.translation-modes{display:grid;gap:7px;margin:0 0 15px;padding:0;list-style:none;font-size:16px;font-weight:600;line-height:1.5}.translation-modes strong{margin-right:.45em;font-weight:850}.feature-deck{width:730px;padding:20px 23px 23px}.feature-index{gap:7px;margin-bottom:14px}.feature-index button{padding:5px 9px}.feature-card{position:relative;z-index:0;padding:9px 9px 11px;border:2px solid #513758;border-radius:5px;background:#fff5e5;box-shadow:5px 5px #cfa9df,6px 6px 0 1px #68466c,-5px 9px #e8bf86,-6px 10px 0 1px #725035;transform-origin:center}.feature-image{position:relative;overflow:hidden;border-radius:3px;background:#4a3847;aspect-ratio:1.88}.feature-image img{display:block;width:100%;height:100%;object-fit:contain;filter:brightness(var(--shot-exposure, 1))}.feature-caption{display:grid;gap:4px;padding:10px 3px 0;line-height:1.35;min-height:59px}.feature-caption strong{font-size:19px}.feature-caption span{font-size:15px}.rendered-paper .feature-deck:has(.comparison-zoom[aria-pressed=true]){background-color:#ecdbc4}.detail-sheet.support-letter{--tint: #fff1d3;width:606px;padding:26px 30px 29px;font-size:19px}.support-letter .support-author h2{margin:0 0 4px;font-size:39px}.detail-sheet.support-menu{--tint: #f7c4d1;--edge: #aa6176;width:346px;padding:20px;font-size:19px}.detail-sheet.support-menu button{min-height:56px;border-width:2px}.clipboard{--surface: #a5693f;--edge: #693a29;width:700px;height:475px;padding:24px 20px 16px;border-radius:15px;background-image:repeating-linear-gradient(96deg,#62382118 0 2px,transparent 2px 8px);cursor:zoom-in}.clipboard-paper{position:relative;height:100%;padding:28px 25px 14px 38px;border:1px solid #b58d66;border-radius:4px 8px 5px 3px;background:linear-gradient(90deg,transparent 23px,#bb485254 23px 25px,transparent 25px),repeating-linear-gradient(0deg,#fff5dd 0,#fff5dd 23px,#cfdae0 23px,#cfdae0 24px,#fff5dd 24px,#fff5dd 25px);box-shadow:0 3px #ded0b4,2px 5px #754f39a3}.clipboard-clip{position:absolute;z-index:1;left:39%;top:4px;width:22%;height:36px;border:2px solid #5e5145;border-radius:11px 9px 9px 8px;background:linear-gradient(165deg,#fff3d5,#cabfa5 44%,#8f8a80 48%,#e7d6b7 94%);box-shadow:1px 4px 3px #5d40365c,inset 0 -2px 2px #746e58}.clipboard-clip:before,.clipboard-clip:after{content:"";position:absolute;top:8px;width:9px;height:8px;border-radius:50%;background:#fff0d0;box-shadow:inset 0 1px 2px #5a4939,0 1px #f8e8cf}.clipboard-clip:before{left:11px}.clipboard-clip:after{right:11px}.rendered-paper .clipboard-clip{display:none}.rendered-paper .clipboard{background-image:none}.rendered-paper .clipboard-paper{background:none;border-color:transparent;box-shadow:none}.clipboard-paper header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px}.clipboard h2{margin:0;line-height:1.1;font-size:35px;letter-spacing:-.054em}.clipboard h2 em{color:#a2363f;font-style:normal;background:repeating-linear-gradient(-16deg,#bc696046 0,#bc696046 1px,#eaa07849 1px,#eaa07849 3px) no-repeat left 94% / 100% .16em}.lift-board{flex:none;cursor:inherit}.touch-desk :is(.lift-board,.comparison-pager button){width:48px;height:44px}.touch-desk :is(.workflow-zoom,.clipboard .lift-board,.comparison-pager button){position:relative}.touch-desk :is(.lift-board,.comparison-pager button):after{content:"";position:absolute;top:-6px;right:-9px;bottom:-6px;left:-9px}.touch-desk :is(.workflow-zoom,.clipboard .lift-board):after{top:-12px;right:-9px;bottom:-12px;left:-9px}.touch-desk :is(.detail-tabs button,.detail-link){min-height:38px}.download-platforms{display:grid;gap:12px;margin:15px 0 0;padding:0;list-style:none}.download-platforms li{--pencil: #9c4b49;--wash: #f3beaa;display:grid;grid-template-columns:125px 1fr;align-items:center;gap:14px;padding:13px 16px;border:1px solid var(--pencil);border-radius:5px 3px 6px;background:repeating-linear-gradient(-17deg,#fff3 0 1px,transparent 1px 3px),var(--wash);box-shadow:1px 2px var(--pencil);color:#321f29}.download-platforms li:nth-child(2){--pencil: #796397;--wash: #dbc7ee}.download-platforms li:nth-child(3){--pencil: #40757b;--wash: #bfe3e2}.download-platforms strong{font-size:23px;font-weight:900}.download-platforms span{font-size:16px;font-weight:650;line-height:1.4}noscript p{position:absolute;z-index:4;inset:20px auto auto 20px}@container desk (max-aspect-ratio: 1/1){.brand,.card,.detail-sheet,.detail-frame,.back{-webkit-text-size-adjust:100%;text-size-adjust:100%}.touch-desk .back{top:max(10px,env(safe-area-inset-top))}.brand{padding:7px 13px 8px 10px;gap:8px}.wordmark{font-size:25px}.brand-label{font-size:13px}.cover{width:335px;height:258px;padding:13px 13px 10px}.cover-comic{top:9px;right:9px;bottom:47px;left:9px;gap:4px;grid-template-columns:5fr 1fr}.comic-mascot{height:54%}.cover-kicker{margin:4px 0 0 1px;font-size:13px;padding:6px 7px}.cover-title{font-size:44px;margin:5px 0 0 2px}.cover-bottom{font-size:18px}.cover-bottom .card-arrow{width:38px;height:35px;font-size:22px}.spark{transform:scale(.62)}.card{border-width:2.5px}.card .card-copy strong{font-size:26px;white-space:nowrap}.card .card-copy small{font-size:15px;line-height:1.25;letter-spacing:-.03em;white-space:nowrap}.card-arrow{width:31px;height:30px;font-size:18px}.translation,.upscale{width:153px;height:103px;padding:10px 9px}.translation:before{top:5px;right:5px;bottom:5px;left:5px}.translation .card-copy{gap:3px}.translation .card-arrow,.upscale .card-arrow{position:absolute;top:8px;bottom:auto;right:6px}.bubbles{transform:scale(.32);transform-origin:top left;top:6px;left:12px;right:auto}.upscale{align-items:flex-end}.upscale .card-arrow{width:31px;height:30px;font-size:18px}.upscale-mark{position:absolute;left:12px;top:4px;scale:.75;transform-origin:top left}.sources,.shelves{width:150px;height:114px;padding:9px 8px}.sources .card-arrow,.shelves .card-arrow{width:31px;height:30px;right:6px;bottom:23px;font-size:18px}.sources .card-copy,.shelves .card-copy{gap:2px}.source-icon,.shelf-icon{transform:scale(.58) rotate(-6deg);transform-origin:left top;top:8px;left:15px}.shelf-icon{left:17px}.download,.donate{width:157px;height:65px;padding:7px;gap:4px}.download .card-copy,.donate .card-copy{gap:2px}.card.download .card-copy strong,.card.donate .card-copy strong{font-size:22px}.download .card-copy small,.donate .card-copy small{display:none}.download-emblem{width:24px;height:24px;font-size:18px}.donate-emblem{width:24px;flex:none;font-size:23px}.download .card-arrow,.donate .card-arrow{width:25px;height:25px;font-size:16px}.detail-sheet{width:328px;padding:13px 15px}.detail-sheet h2{font-size:34px}.detail-tag{margin-bottom:6px;font-size:15px;padding:5px 8px}.detail-description{font-size:17px;line-height:1.35;margin-bottom:7px}.detail-frame{width:333px;padding:7px}.detail-frame figcaption{padding-top:5px;font-size:16px}.detail-tabs button{font-size:16px}.shelf-video-tabs{gap:5px}.shelf-video-tabs button{padding:5px 8px}.shelf-player figcaption{min-height:70px}.shelf-player figcaption strong{font-size:19px}.comparison-note h2{font-size:32px;margin-bottom:7px}.comparison-note .detail-link{margin-top:0;padding:7px 10px;font-size:17px}.kindle-note h2{font-size:30px;letter-spacing:-.065em}.kindle-note .detail-tabs{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.kindle-note .detail-tabs button{padding:4px 2px;font-size:16px;white-space:nowrap}.kindle-note .detail-link{margin-top:7px}.kindle-export-shot{width:326px}.kindle-export-shot .detail-zoom img{aspect-ratio:1.2}.kindle-export-shot figcaption{min-height:46px;line-height:1.4}.kindle-workflow{--step-gap: 10px;width:326px;padding:9px 9px 11px}.workflow-heading{margin-bottom:6px}.workflow-heading h3{font-size:22px}.workflow-node{padding:5px 6px 6px;font-size:14px;line-height:1.3;gap:3px}.workflow-node strong{font-size:16px}.workflow-node small,.workflow-automatic>span{font-size:13px}.workflow-library{padding:3px 12px;font-size:15px}.workflow-connector{height:13px}.workflow-output{gap:4px}.workflow-next{font-size:16px}.comparison-frame{--compare-height: 348px;width:322px}.comparison-toolbar{flex-direction:column;gap:5px;margin-bottom:6px}.comparison-models button{padding:4px 7px}.comparison-pager{gap:6px}.comparison-pager span,.translation-sample{font-size:16px}.translation-modes{gap:4px;margin-bottom:8px;font-size:16px;line-height:1.35}.translation-comparison{--compare-height: 306px}.feature-deck{width:314px;padding:11px 13px 16px}.feature-index{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px;gap:4px}.sources-deck .feature-index{grid-template-columns:repeat(4,minmax(0,1fr))}.feature-index button{font-size:15px;padding:5px 2px}.feature-card{padding:6px 6px 7px}.feature-caption{align-content:start;min-height:82px}.feature-caption strong{font-size:19px}.feature-caption span{font-size:16px}.sources-deck .feature-caption{min-height:100px}.detail-sheet.support-letter,.detail-sheet.support-menu{width:329px;padding:12px 15px;font-size:17px}.detail-sheet.support-letter{width:339px;font-size:16.5px}.support-letter .support-author{margin-bottom:10px;gap:10px}.support-letter .support-author img{width:48px;height:48px}.support-letter .support-author h2{font-size:30px}.support-letter .support-author span{font-size:14px}.support-letter .support-note p{margin-bottom:.5em;line-height:1.36}.support-letter .support-note p:last-child{margin-bottom:0}.detail-sheet.support-menu{gap:8px}.detail-sheet.support-menu button{min-height:42px;padding:8px 10px}.clipboard{width:329px;height:456px;padding:21px 9px 11px}.clipboard-paper{padding:21px 9px 10px 16px;background-position:-13px 0,0 0}.clipboard-clip{top:1px;height:31px}.clipboard h2{font-size:29px}.download-platforms{gap:10px}.download-platforms li{grid-template-columns:1fr;gap:3px;padding:8px 11px}.download-platforms strong{font-size:23px}.download-platforms span{font-size:18px}}@media(prefers-reduced-motion:reduce){.card,.card-arrow{transition:none}}',ts=document.createElement("style");ts.textContent=`${fh}
${Bg}`;document.head.append(ts);const Gg={kindle:{tag:"Kindle 转换",title:"把整套漫画装进 Kindle",description:"按机型批量转换漫画。保存预设，新书入库后自动处理。",tint:"#ffdb92",link:["下载软件","#download"],position:[1490,130]},translation:{tag:"漫画翻译",title:"读原文，也能读中文",tint:"#c4b5ee",position:[-1430,150]},sources:{tag:"在线下载",title:"从找漫画到自动入库",description:"用内置站点或 Mihon 扩展找漫画。选好卷话即可在线阅读、下载到书架，或订阅之后的更新。",tint:"#c1e4ad",position:[-1010,1550],portrait:[-540,1500]},shelves:{tag:"两种书架",title:"从书架到阅读器",description:"在简约书架按封面找书，或在拟物书架翻看书脊。选好一册，打开阅读器接着读。",tint:"#b0dded",position:[1190,1210],portrait:[419,1350]},upscale:{tag:"AI 高清化",title:"把模糊的线条放清楚",description:"左右拖动分界线，对照同一处的线条、网点和文字。导出到 Kindle 时也能开启 AI 高清化。",tint:"#f9d397",link:["查看下载状态","#download"],position:[2710,1560],portrait:[1450,1550]}},so=Object.assign({".local-art/kindle-export/advanced.mobile.webp":Zl,".local-art/kindle-export/advanced.webp":jl,".local-art/kindle-export/preview.mobile.webp":Ql,".local-art/kindle-export/preview.webp":Jl}),lo=[["导出设置",eh,"选择导出格式和目标机型，设置页面尺寸、显示方向、翻页方向与跨页处理。"],["高级设置",pn(so,".local-art/kindle-export/advanced"),"可调裁剪、白边、颜色、跨页识别比例和图片编码。"],["导出预览",pn(so,".local-art/kindle-export/preview"),"按所选机型的屏幕比例对照处理前后的页面，移动指针可同步放大两边细节。"]].filter(([,e])=>e),St=document.querySelector("#desk"),ns=document.querySelector(".comic-mascot"),fr=document.querySelector("#back"),kg=document.querySelector("#detail-template"),vi=matchMedia("(prefers-reduced-motion: reduce)"),ln=Yo.matches;St.classList.toggle("touch-desk",ln);const or=Ph(ns,ln),ur=new dr,is=new dr,Dt=Ng(ur,St,ln),Wt=Dt==null?void 0:Dt.renderer.domElement,qi=Dt?xh():null,rs=Sg(document.querySelector("#lighting")),ei=new Jp;ei.domElement.className="scene";St.append(ei.domElement);const vt=new Wn(19,1,10,16e3),pr=qn.degToRad(42),An=Math.sin(pr),xi=Math.cos(pr),hn=new at,wt=new Map,as=[],co=new Ei,hr=new Lt,Yi=new $l,os=new Lt,fo=new Lt,Hg=new Lt;let xt="desk",Ct=0,Ki=0,$i=0,Zi=0,ji=0,uo=0,pi,en=0,Yn=0,Dn=!0,on=0,hi=0,bi=0,Cn=0,je=null;const Vg=new ResizeObserver(e=>{Dn=!0,je!=null&&je.lift.centerShot&&e.some(({target:n})=>n===je.object.element)&&(Er(je),Mr(je,Cn)),Sr()});function Ci(e,n,t=n){const i={center:new at,desktop:n,portrait:t,objects:[]};return i.props=Dt?Og(ur,i.center,e,Sr):null,wt.set(e,i),i}function mt(e,n,t,i,{interactive:r=!0,projected:a=!1}={}){const o=new jp(n);o.rotation.order="ZYX";const d=n.matches(".card, .detail-sheet, .detail-frame")?qi==null?void 0:qi(n):null;d&&(n.classList.add("paper-surface"),ur.add(d.group));const p={station:e,object:o,desktop:t,portrait:i,interactive:r,physical:d};return e.objects.push(p),a?(as.push(p),n.classList.add("projected-face"),ei.domElement.append(n),Vg.observe(n)):is.add(o),p}function mr({object:e,physical:n}){if(!n)return;const{group:t,height:i}=n;t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.position.set(0,0,-(i+.1)).applyQuaternion(t.quaternion).add(e.position)}function gr(e){const n=document.createElement("i");return n.className="direction",n.textContent="➜",n.setAttribute("aria-hidden","true"),e.append(n),n}function ss(e,n,t,i){const r=new Re(i.center.x-t.center.x,i.center.y-t.center.y,0),a=S=>(S.project(vt),new at(S.x*vt.aspect,-S.y)),o=n?n.object.position:new Re(t.center.x,t.center.y,0),d=a(o.clone()),p=a(o.clone().addScaledVector(r,.04)).sub(d);if(!n){e.style.setProperty("--direction",`${Math.atan2(p.y,p.x)}rad`);return}const{object:f}=n,v=(S,T)=>a(new Re(S,T,0).multiply(f.scale).applyQuaternion(f.quaternion).add(o)).sub(d),_=v(1,0),u=v(0,-1),g=Math.atan2(_.cross(p),p.cross(u));e.style.setProperty("--direction",`${g}rad`)}function zg(e,n){const t=kg.content.firstElementChild.cloneNode(!0),i=t.querySelector(".detail-sheet"),r=t.querySelector("h2"),a=t.querySelector(".detail-frame"),o=t.querySelector(".detail-tabs"),d=t.querySelector(".detail-link"),p=Ci(e,n.position,n.portrait);i.style.setProperty("--tint",n.tint),i.querySelector(".detail-tag").textContent=n.tag;const f=i.querySelector(".detail-description");f.textContent=n.description??"",r.textContent=n.title,p.heading=r,n.link&&([d.textContent,d.href]=n.link,d.hidden=!1);const v=["kindle","upscale","translation","sources"].includes(e);i.classList.toggle("comparison-note",v);const _=e==="kindle"?174:e==="translation"?163:v?188:126,u=e==="kindle"?[-448,37,2.6]:v?[-418,31,3]:[-387,10,3];i.classList.toggle("kindle-note",e==="kindle");const g=mt(p,i,u,[0,_,2]);if(n.link&&(g.arrow=gr(d),g.destination=d.hash.slice(1).split("/")[0]),e==="translation"){f.replaceWith(document.querySelector("#translation-modes-template").content.cloneNode(!0)),Xg(p,o);return}if(e==="sources"){const S=bg();p.prepare=S.prepare;const T=mt(p,S.frame,[196,8,-1.7],[0,-117,-.9],{projected:!0});mn(T,S.zoom,"放大在线下载截图","放下在线下载卡",!0);return}if(e==="shelves"){const S=ng();p.prepare=S.prepare,p.leave=S.pause;const T=mt(p,S.frame,[195,8,-2.3],[0,-137,-1.5],{projected:!0});mn(T,S.zoom,"放大视频卡","放下视频卡",!0);return}if(e==="upscale"){const S=Qh();p.prepare=S.prepare;const T=mt(p,S.frame,[196,8,-1.7],[0,-117,-.9],{projected:!0});mn(T,S.zoom,"放大对比","放下对比卡",!0);return}Wg(p,o,a)}function Wg(e,n,t){const i=document.querySelector("#kindle-workflow-template").content.firstElementChild.cloneNode(!0),r=mt(e,i,[206,4,-1.4],[0,-129,-.7],{projected:!0});mn(r,i.querySelector("button"),"放大转换流程图","放下转换流程图",!0),t.hidden=!1,t.classList.add("kindle-export-shot");const a=mt(e,t,[203,8,-2.3],[0,-126,-1.5],{projected:!0});mn(a,t.querySelector("button"),"放大截图","放下展示卡",!0);const o=t.querySelector("img"),d=Ai(t),p=t.querySelector("figcaption");n.hidden=!1,n.setAttribute("aria-label","Kindle 转换演示");const f=["处理流程",...lo.map(([_])=>_)].map((_,u)=>{const g=document.createElement("button");return g.type="button",g.textContent=_,g.addEventListener("click",()=>v(u)),n.append(g),g});function v(_,u=!1){if(_){const[g,S,T]=lo[_-1];o.alt=`${g} · 应用截图`,o.src=S,d([o]),p.textContent=T}sr(r,_===0),sr(a,_!==0),f.forEach((g,S)=>g.setAttribute("aria-pressed",String(_===S))),u||(Dn=!0,vn(xt),cn())}v(0,!0)}function sr(e,n){var t;e.object.visible=n,(t=e.lift)!=null&&t.centerShot&&(e.object.element.hidden=!n),e.physical&&(e.physical.group.visible=n)}function Xg(e,n){const t=Wm(),i=Xm(),r=[[t,"原文与译文","放大对比","放下对比卡"],[i,"编辑器功能","放大编辑器截图","放下编辑器卡"]].filter(([p])=>p);n.hidden=r.length===1,n.setAttribute("aria-label","漫画翻译演示");const a=r.map(([p,f,v,_])=>{const u=mt(e,p.frame,[196,8,-1.7],[0,-156,-.9],{projected:!0});mn(u,p.zoom,v,_,!0);const g=document.createElement("button");return g.type="button",g.textContent=f,g.addEventListener("click",()=>d(f)),n.append(g),{display:p,piece:u,title:f,button:g}});let o;function d(p,f=!0){o=a.find(v=>v.title===p),f&&o.display.prepare();for(const{piece:v,button:_}of a){const u=v===o.piece;sr(v,u),_.setAttribute("aria-pressed",String(u))}Dn=!0,f&&(vn(xt),cn())}d(a[0].title,!1),e.prepare=()=>o.display.prepare()}const It=Ci("desk",[0,0]);mt(It,document.querySelector(".brand"),[-438,324,4],[-44,312,3],{interactive:!1});mt(It,document.querySelector(".cover"),[-310,-1,3.2],[0,136,2.5]);mt(It,document.querySelector(".translation"),[269,164,-5],[-86,-66,4]);mt(It,document.querySelector(".upscale"),[295,321,3],[85,-67,-4]);mt(It,document.querySelector(".sources"),[134,-46,4],[-88,-186,4]);mt(It,document.querySelector(".shelves"),[388,-54,-5.5],[87,-190,-5.5]);mt(It,document.querySelector(".download"),[250,-231,2.4],[-87,-293,2]);mt(It,document.querySelector(".donate"),[296,-323,-3],[87,-292,-3]);ph(document.querySelector(".comic"));for(const[e,n]of Object.entries(Gg))zg(e,n);const _r=Ci("donate",[-2520,1430],[-1525,1450]),{letter:vr,menu:ls,payment:cs}=dh();vr.classList.add("detail-sheet");ls.classList.add("detail-sheet");_r.heading=vr.querySelector("h2");mt(_r,vr,[-196,27,2.6],[0,86,1]);mt(_r,ls,[326,-15,-3],[0,-249,-1.5]);document.body.append(cs);const xr=Ci("download",[2870,110]),br=document.querySelector("#download-template").content.firstElementChild.cloneNode(!0),qg=br.querySelector(".lift-board");xr.heading=br.querySelector("h2");const ds=mt(xr,br,[0,15,-2],[0,16,-1.5]);mn(ds,qg,"拿起记事板","放下记事板");const Yg=Dt&&Fg(St,Dt.renderer,xr.props.foregroundCup,ds.physical,ln);for(const e of It.objects){const n=e.object.element.querySelector(".card-arrow");n&&(e.arrow=gr(n),e.destination=e.object.element.hash.slice(1))}const Kg=gr(fr.querySelector(".back-direction"));function fs(e=!0){var p;const n=St.clientWidth,t=St.clientHeight,i=Math.min(devicePixelRatio,ln?1.5:1.6);if(!n||!t||n===Zi&&t===ji&&i===uo)return;const r=n<=t;Ct&&r!==Zi<=ji&&(cancelAnimationFrame(Ct),Ct=0,vn(xt)),Zi=n,ji=t,uo=i,Dn=!0,vt.aspect=n/t;const a=r?710:846,o=qn.degToRad(r?16:19);Yn=Math.max(a,(r?379:1375)/vt.aspect),en=a/(2*Math.tan(o/2)),vt.fov=qn.radToDeg(2*Math.atan(Yn/(2*en))),vt.updateProjectionMatrix(),Dt==null||Dt.renderer.setDrawingBufferSize(n,t,i),ei.setSize(n,t),os.set(n/2,0,0,n/2,0,-t/2,0,t/2,0,0,1,0,0,0,0,1),rs.resize(n,t,r);function d(f,v){const _=v/(An-v*xi/en),u=1+_*xi/en;return{x:f*u,y:_,perspective:u}}for(const f of wt.values()){const[v,_]=r?f.portrait:f.desktop;f.center.set(v,_),(p=f.props)==null||p.arrange(r,d);for(const u of f.objects){const{object:g,desktop:S,portrait:T,physical:c}=u,[s,R,D]=r?T:S,b=d(s,R);g.position.set(f.center.x+b.x,f.center.y+b.y,((c==null?void 0:c.height)??3)+.1),g.rotation.set(0,0,qn.degToRad(D)),g.scale.set(b.perspective,.83*b.perspective**2/An,1),u.restPosition=g.position.clone(),u.restRotation=g.rotation.z,u.restScale=g.scale.clone(),mr(u)}}je&&(Er(je),Mr(je,Cn)),Ct||hn.copy(wt.get(xt).center);for(const f of wt.values()){ps(f.center,en);for(const v of f.objects)v.arrow&&ss(v.arrow,v,f,wt.get(v.destination))}e&&cn(0,on?Math.min(performance.now()-hi,Qn):null)}function us(){$i||($i=requestAnimationFrame(()=>{$i=0,fs()}))}function ps(e,n){vt.position.set(e.x,e.y-n*xi,n*An),vt.lookAt(e.x,e.y,0),vt.updateMatrixWorld()}function Sr(){!en||Ki||Ct||on||bi||(Ki=requestAnimationFrame(()=>{Ki=0,!Ct&&!on&&!bi&&cn()}))}function $g(e){co.setFromProjectionMatrix(hr);for(const n of wt.values())for(const{object:t,dimensions:i}of n.objects){let r="";n!==e&&i&&(Yi.center.copy(t.position),Yi.radius=Math.hypot(i.x*t.scale.x,i.y*t.scale.y)/2+48,co.intersectsSphere(Yi)||(r="hidden")),t.element.style.visibility!==r&&(t.element.style.visibility=r)}}function Zg({object:e,dimensions:n}){if(!n)return;e.updateMatrixWorld(),fo.makeScale(1,-1,1).setPosition(-n.x/2,n.y/2,0);const i=Hg.multiplyMatrices(os,hr).multiply(e.matrixWorld).multiply(fo).elements,r=i[15];e.element.style.setProperty("--face-projection",`matrix3d(${[i[0]/r,i[1]/r,0,i[3]/r,i[4]/r,i[5]/r,0,i[7]/r,0,0,1,0,i[12]/r,i[13]/r,0,1].join(",")})`)}function cn(e=0,n=null){var i,r;n!==null&&hs(n),ps(hn,en*(1+e));const t=wt.get(xt);if(t!==It&&ss(Kg,null,t,It),ei.render(is,vt),Dn){for(const a of wt.values())for(const o of a.objects)if((i=o.physical)==null||i.resize(),(ln||(r=o.lift)!=null&&r.centerShot)&&o.object.visible){const{offsetWidth:d,offsetHeight:p}=o.object.element;o.dimensions??(o.dimensions=new at),o.dimensions.set(d,p)}Dn=!1}hr.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),ln&&$g(t);for(const a of as)a.object.visible&&a.object.element.style.visibility!=="hidden"&&Zg(a);Wt&&!Wt.hidden&&(Dt.draw(vt,hn,!!Ct),Yg.draw(vt,hn)),rs.render(vt,Cn>0?je:null)}function hs(e){It.objects.filter(n=>n.destination).forEach((n,t)=>{const{object:i,restPosition:r,restRotation:a}=n,{height:o,tilt:d,twist:p,drift:f}=Sh(e,t),_=i.element.offsetHeight*i.scale.y/2*Math.abs(Math.sin(d));i.rotation.set(d,0,a+p),i.position.copy(r),i.position.z+=o+_,i.position.x+=f,mr(n)})}function mn(e,n,t,i,r=!1){e.lift={button:n,label:t,returnLabel:i,centerShot:r};const{object:a}=e,o=a.element;o.classList.add("liftable"),n.addEventListener("click",()=>Si(e,n.getAttribute("aria-pressed")!=="true")),o.addEventListener("click",d=>{d.target.closest("a, button, input, video")||n.getAttribute("aria-pressed")!=="true"&&(Si(e,!0),n.focus({preventScroll:!0}))})}function Er(e){const{object:n,restPosition:t,station:i,lift:r}=e,{offsetWidth:a,offsetHeight:o}=n.element;r.width=a,r.height=o;const d=t.z+(r.centerShot?395:300),p=1-d/(en*An),f=Math.min(r.centerShot?1.65:1.23,Yn*vt.aspect*p*(r.centerShot?.96:.91)/a,Yn*p*(r.centerShot?.84:.8)/o),v=(r.centerShot?d:300)*xi/An,_=r.centerShot?i.center.x:t.x,u=r.centerShot?i.center.y:t.y,g=r.centerShot?Yn*p*.028/An:0;r.position=new Re(_,u-v-g,d),r.scale=new Re(f,f,1)}function Mr(e,n){const{object:t,restPosition:i,restRotation:r,restScale:a,lift:o}=e;t.position.lerpVectors(i,o.position,n),t.rotation.set((Math.PI/2-pr)*n,0,r*(1-n)),t.scale.lerpVectors(a,o.scale,n),mr(e)}function Si(e,n,t=!1){cancelAnimationFrame(bi);const{button:i,label:r,returnLabel:a}=e.lift,o=e.object.element;i.setAttribute("aria-pressed",String(n)),i.setAttribute("aria-label",n?a:r),n&&(o.classList.add("raised"),je=e,Er(e),vn(xt));const d=Cn,p=Number(n),f=performance.now();function v(_){const u=t||vi.matches?1:Math.min((_-f)/510,1);Cn=qn.lerp(d,p,u**2*(3-2*u)),Mr(e,Cn),u===1&&!n&&(o.classList.remove("raised"),o.style.removeProperty("--shot-exposure"),je=null,Ct||vn(xt)),Ct||cn(),bi=u===1?0:requestAnimationFrame(v)}v(f)}function ms(){const{button:e}=je.lift;Si(je,!1),e.focus({preventScroll:!0})}function jg(){hi=performance.now();function e(n){const t=Math.min(n-hi,Qn);cn(0,t),on=t===Qn?0:requestAnimationFrame(e)}e(hi)}function vn(e){for(const[n,t]of wt)for(const i of t.objects){const{object:r,interactive:a}=i,o=(je==null?void 0:je.lift.centerShot)&&je.station===t&&je!==i,d=!a||!r.visible||n!==e||o;r.element.inert=d,r.element.setAttribute("aria-hidden",String(d))}}function Qg(e,n=!1){const t=xt,i=wt.get(e),r=hn.clone();if(!n&&e===t)return;on&&(cancelAnimationFrame(on),on=0,hs(Qn)),xt=e,cancelAnimationFrame(Ct),je&&Si(je,!1,n),vn(n||vi.matches?e:null),fr.hidden=e==="desk";function a(){Ct=0,hn.copy(i.center),vn(e),cn(),!n&&(e==="desk"?pi==null||pi.focus({preventScroll:!0}):i.heading.focus({preventScroll:!0}))}if(n||vi.matches){a();return}const o=performance.now(),d=ln?550:850;function p(f){const v=Math.min((f-o)/d,1),_=v*v*(3-2*v);if(v===1){a();return}hn.lerpVectors(r,i.center,_),cn(Math.sin(v*Math.PI)*.105),Ct=requestAnimationFrame(p)}Ct=requestAnimationFrame(p)}function Tr(){const[e]=location.hash.slice(1).split("/");return wt.has(e)?e:"desk"}function wr(e=!1){var t,i,r,a;const n=Tr();n!==xt&&((i=(t=wt.get(xt)).leave)==null||i.call(t)),!e&&n==="desk"&&xt!=="desk"&&or.reveal(),!e&&n!=="desk"&&xt==="desk"&&or.stage(),(a=(r=wt.get(n)).prepare)==null||a.call(r),Qg(n,e)}function gs(e){location.hash!==e&&history.pushState(null,"",e),wr()}St.addEventListener("click",e=>{if(je&&!je.object.element.contains(e.target)&&!fr.contains(e.target)){e.preventDefault(),ms();return}if(e.defaultPrevented||e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const n=e.target.closest('a[href^="#"]');!n||!wt.has(n.hash.slice(1))||(e.preventDefault(),n.classList.contains("card")&&(pi=n),gs(n.hash))});function _s(){!St.inert&&Tr()!==xt&&wr()}window.addEventListener("popstate",_s);window.addEventListener("hashchange",_s);new ResizeObserver(us).observe(St);window.addEventListener("resize",us);Wt==null||Wt.addEventListener("webglcontextlost",()=>{Wt.hidden=!0,St.classList.replace("rendered-paper","desk-fallback")});Wt==null||Wt.addEventListener("webglcontextrestored",()=>{Wt.hidden=!1,St.classList.replace("desk-fallback","rendered-paper"),Sr()});window.addEventListener("keydown",e=>{St.inert||cs.open||document.fullscreenElement||e.key!=="Escape"||(je?ms():xt!=="desk"&&gs("#desk"))});async function Jg(){const e=document.querySelector("#desk-progress");if(Dt&&St.classList.add("rendered-paper"),fs(!1),Tr()==="desk"){e.max=2,e.value=1;let n;await Promise.race([ns.decode().catch(()=>{}),new Promise(t=>{n=setTimeout(t,900)})]),clearTimeout(n),e.value=2}wr(!0),xt==="desk"&&!vi.matches&&jg(),St.inert=!1,St.setAttribute("aria-busy","false"),document.querySelector("#desk-loader").hidden=!0,setTimeout(or.preload,on?Qn:0)}Jg();
