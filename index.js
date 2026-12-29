<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Globos al atardecer VR</title>
<style>
body{margin:0;overflow:hidden;background:#2b1b4d;font-family:system-ui,sans-serif}
#info{position:fixed;top:12px;left:12px;color:#fff;background:#2b1b4dcc;padding:10px 14px;border-radius:10px;font-size:14px;pointer-events:none}
</style>
<script type="importmap">
{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
"three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}
</script>
</head>
<body>
<style>
#load{position:fixed;inset:0;z-index:1000;background:#f6edff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity .8s;color:#2b1b4d}
#load img{width:min(360px,70vw);animation:entra 1.2s cubic-bezier(.2,1.6,.4,1) both, flota 2s ease-in-out 1.2s infinite}
#bar{width:240px;height:8px;border-radius:8px;background:#ddd3ee;overflow:hidden}
#bar i{display:block;height:100%;background:linear-gradient(90deg,#7b2d8e,#2ee6a6);animation:carga 3s ease-out both}
@keyframes entra{from{opacity:0;transform:scale(.3) rotate(-8deg)}to{opacity:1;transform:none}}
@keyframes flota{50%{transform:translateY(-10px)}}
@keyframes carga{from{width:0}to{width:100%}}
</style>
<div id="load"><img id="logo" src="data:image/png;base64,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qjUx0DTO8X9QtEpUBGGFzg0ZNhSuKkHQeREas4jSi1qDOFW4FwFVw9C46FIRB0S9JyRIGHrEoCiVns7/7tXfI3bVC5tEad1EH2mAv3W8+ezJcM5nl6RpsVlq9Wr82KNsNjNk6JCddvrKeeee89e77zn3nHM25keJKPktDh/8+K47cj0RDVEiwnP25n/eenfce8zCsIBkw4Tmtddfnz5jBgQTSkikut2obRnW1tasOWJEJhOhNCGpk4cfefi9ceOcjamfmVRVXnr5pRNOOfVre+/zh1tuffudd++44865c+fiokrhQlyUiQ7Yb19yoqyqrh4yZAgk/4QL756nn3mar0Eog08aWde7748bP2ECydh0spGRXzCuOXxNCR8uTvDxIWZEGdwY2Iqc1YkVQU/lEKTIxTtUQEwIecDORFJKeMTE1JqgSkceNF2jpEzGqdRr4GS3Yr0Gvs46az/xr3898+STyNNPPPH0k0+Nefrp554d8/g//vHzm2464rDDhg4dms3aR72qRhFgSODw1fj17KqQRJxMmTL14YcemT79UzSqAMJeiYvjTz755L777uebMjtgGypCprXWGtGnT288VfXYY47u338AAV5U1O7HeT85//U3XudzStXU/fyfnK675upBAwf+4pe/+Pbxx73+5pt2G8wovrbosG98A7fgT9DXv36oRnb4YvsyQVZ9771xd951lz8oVlviadPF494fd/fddy9auMiOgvBWiFR06y9vOWCAFabKSABmCwhBfAGqKqICBpEueLB2jiQoRAW+NLS/CYs/OIa2HPEgvqYEgypocDMJTsZKrjK1qtreAdXV1UOHDhk4kK3oP3Bg/wED+vXv36+n/X8s05IUZYO+ffsedOAB2WwGi7my0S5+6JFHrr529JNPPzXu/Q+mTeO3+VM/GD/+X48/dvU11455bqyV6oS5RYV5TzrpJGKDDBs69MjDD4u4oziwcOfI+cnETy68+JLb7rjj36+/Ri4O2dSpU0asuebPbrxh+223s19j8JNM2AUV0m626Sb8tRIScoL777Pv+uuu68ip/DwVo2lqarr7z/fc/PObn3/xBX5LS9opU6b85513Hn700cuvuPzNN98Kh9hndb171++979686ggsiOVXzp4WNBx9keJQypsrqijGBl4TeIKmTe6sGX1SyqjAI/WTVsZQWPDxU0jQCM2H05sEnkbTcqGyL3SwKIJLCFf7duUsrYohauXyXIvIH9t223WXzTbbFB9bEVfsuHNPPf30hRdffMmll1xy2eWXXXHFpcCVV77w8ks8oOobRyGbye6y887bbL21ajHz0UcdechBBynTO6e84VVo3MJf//Y3l15+BamC/PLXv66v7/XDH35/++22Dx9Smo2yPaqHb7zWUSccPWDQACVQkzq5wSeddOKAAf1VJDIDKaWxsfEv99578SWXXXrF5SaXX37xJZdc/tMr3n73PWf3xHxUNZut2nnHnbbacisKVjWlBOTW2Uhp1vsz7YgM1jQGMxiUEBHWJzSv0QqoeIpUxOQbAFMLRXCBsYvtegAAEABJREFUfgEeimViCRpIWkgehqqaeHs/F7Mcx9zc07zB7DyTSsNQmIi5zdeZosCDxiNTjFhzrZNOPGn48OHiAwOACxYsfHfcuBdfevnFl1/m28OCxoU4o0eYBPnSFlscf9xx/hsr6f0D5KSqqvqUk04+cP/9i3dFrLW35SZOnEi2Z8eMBe+1/wDl+lVXWe3kk07adJNNNIo2PmH7zc/adfVjNn2p/sNHpo1tbm9jSZQckLfOcd/+dr39REY2lqPWOZk5c+Ybb7z1/AsvUSTfRVqaW1XsH1blQEW6+WabHnfct3jJorFslo5SnR13PNEWhDuPhxOWhpepnYGtLfQplli8voT7AWmwVELuXN6TMnFmVo8GpdxrDMK61KgsFVVYhokoAcxltxumohwZLxJpxOR5RC/e2hm6bFa323abKy67dNCgQXgShxvbpDRLqwCivvfASDbcYP0Lzv/xeuuOtJuBVsUcPA4aPPDcc846+aQTamvrvML8RT0GUOUn1fsfuP+W227ZZOMNTznl5MGDhrx/56vV/Woy/Wpmtzc8NfvfP5tw9+Jc8Uct/ph81BGHn3nGGfX2w7aIZeNtyeqFZiOHznqGCMUw2G7UqOtHj157nbXZDTMTgVaFb8cc4tRNF+G15wAT9hNnESlHjYg3H9+JNU28jIswr0g3kCgVGv4RXbeE+vBLzh43KF+/6Tl12FLiFX369Onbr2+/fv34YgH0ru+lrBMvC7FwPr3JZ8iIWrCCXvBkHar0SgsRm2++2UMP3nfSiSeMXGed3vX1mUzGnjhsZPFpodlstm+/vuuNHPmjH/7wlj/+Yc0110TpjYAvm7mMSl2PHqeecsrPb/7ZV76y47Bhq/Sos+OSeODgRCXC5/nnn+dn4G1HjTr7rB8NqO/73q9famtoFbV38MRFM/7w4QNzmhsknzPKZL5+6CG/+81vdt9t91VXWZUfWzJRhBW7+uY5L7Mq3hxbbL75RRde+Muf/7xf/37M67DZzcdXzFfUNo6969vHwK4+fXrX81jhaGIB1nOxTSBJOqKNLWHolxsjYQaVZUUOrKokEql6Ti8Qkqn0ru/1ve+dfu7ZZ5mcc9Z555zz7W8dy/sSn4iFKg1f0eBPCJLnQlMuL56o2oQE9qmvP/07p950w3U/+P4Zh33z67vusvO2o7bZ8stbbPXlL+24w3Z7fm3PI4447Jwf/eiXv7j52KOP5G/9hemILefk3nqrL9984w1XXH7pKSeddOABB+y8006jRm1DTsiBB+z/nVNOOf/HP1l/vXWJ3WP3XS664IJNBq8z618fLZmxyN9Q93HTp2PmvNmca1EVlUQ22nCD0ddcddVPr/jOKScfeMCBu+6yy6htttlqyy232XqrHXfYgd8G8XPW+T8+78brrz/04IP4Vm6ByjckF5JQqmkiPfnkE885++xzzzn7nLN/ZHLOWYcf/s36+p6RmQXn4CkqcFlxFCGJiFg2EVGx5rH4dxx7IHkHcEILiBe8ayQEd44wXhDEc0Bqa2u/usfu++23z/7777v/fvvus89ePLI4eE8fx/SU05l4N0tihAD/MPDKiZ2AEkWrrb76oYccwsN90YUXXHzR+RdeYHLB+edf8JPzvn/G9/bee69BgwY54T7aRHbllxB4AUVVuaJoyy9/+VvfOpbf2Vxw/o8vPP8nF5z/k4vIde65Rx911Mh1RwovOaHp9ttte/455530tSN27bXFtv022XrAhtsM2GRAdd92x7ewfMFU6yTKZPi6fcwxR//4vHPIZhVeaEVeeAHJf/y9756+++679x/Qn8mtTkolyguaWGyZrH3nnXfab7999t13bxDZf799tttu2+qaGvaByXAIQjQkaCSUSlKRRFPgOHXgQVNAH2KAxjouS0JX8V2CnV0UKhcV4QJtX6Eqak3U8wgOEQmnW0UwgImo4IAJVMUieXT2FSV5jIo8ivAnFaiRf/GAFlKIVREVPnHY6FVXW20tfqu/1ohVVx3Wt29vfhladFbxUY53GLsHlktBT1SPHrVDhgxeffXhyKDBg+rqalCmhWyrrLrKV3fd7eBRex46Ytevr7HHQcN32nbgRr2ytZhUwnSGrDQE8rPPoIEDSDhiDdrq/BxeX98Lq1UiVlgSJaxX0YvyT0I2Mvj9ERXx3IgyC6KCc+CJSb21iI6xShJoXMVQxDDwbmMkyXERB+uCY1Ilpfnkj2PgFoOVrqBXNqAwhigrNWcuPNXX2CliDT4EBe7L8U++cyqiqnaBZsZXrAXup3ce7VHDR8xZPBrzGqUJl6IRWj4WyhNp05GCxB55F3m9ATo6olQ1ijJ1tbU9srW9qurqMrU12Wp/koNRQ+cTWz6ijPvCGFtveYMOhSUmRNg0Z68QxomNTOZpPliDXnEjo9fRm2dSN3YUhigRG3g3OMJw6egsPPEMPI+RitWwVBTlnyioBBSJqKAUtTPrn0vJcwl6K1WxiuQ9g74c7ZlgvyOlBa6eq1os4aTyu+Q0EpTmo6oFHxHBE/AYeECOmO2RHVcJHBRViRQkQ0ClRVwohaYKOBbFvCnEF72IWcX7VObOalaPOBKlSZTVz3QRNgwmlk0l0StTm6fioyIq6LlrBR80cPVWI/ikuWIX08vSEIcgISTNg0bD33GYnJ2oiFKwOnP1D5uI2MYHDpLTTj+eDoMWrcJvwYWGD4goO+fo/YMgXSKTmpPgruqxkAG9zWUeJOIeYEa0QiOkglgWKvFCoiCFbKnAtGMJT9eT4snqrFLL4lOKrYZ3nsVzMalHEbOGWFbKAA2BcBH2kJ21bASbhhGdoSQ+npvOLnQEcdYshPRe1xm3aHM2n065s6eJ0kRFVPOS5nmlqHCWgw8ckqA/vwn3Pjx2Bav6d4OImCaPQinO7iskrfc88YzsbcHcuCQaUeORTaehwU1VcnW5UuZUlbxoh1aSIzUopOsyUrXgnqLBXUOjTiOReq2/H2pBmsLEx9/ToEeDk3GVjlwtE/ts+oSLWn7Ta0HjSRiWoHi3pSIOiE/i/47DGRS20Q6a7wEb0jn2yTquROMZPBj8iBJ8H0BVMQceUPMtDLuDzOsfqaIvOYqDPEPZleRdOu0pvkRU/cZpsXUahrIkLKxTk+CQooCdeBJfJuqbz0REYkaXMCFf8scNEeOSb2mfvM6nsXPoFSGfR/bTVIHDwh3Pu5s6aNKYskaqIipFZKRizaPpGXguKqrKyMR6S26cq6CHi7l5RcpBrGn3mrmWXelDQ5oye0cFPkuVEPPRO9Ov/94Db4792G8LNZuohlVooeHMD7yP3vrqdac98MFr09L1YAoye9qCW6948srj/3rVCci915x8L85/vfm5+bPC71eCl2Gcc5+8N+MPFzz2o33+cNrOvz5rv9tv/sEjrz39YVtLjhnNI38VJirVU2Teg14VMMn3cHu7WMfFWgzFW81XxVA8Bl4R7fclwvaUToqmK1HVlCkVVqI3F7UGwQeBdFcsLnWVhxU2rmCiphBR0HSHhJDFC5rffO6TGZPmMyyNouyiqMrMKQ0P/fKld1+cPPah91qa2kudbbRkUfP416fNmb5w+DqDVltn4CojBvToVfP4n97g3DTMbtJ8w/WdlybedOZDE9+ftfkOI756xBZb7jyirSW+66pnn33gHawIvmBBSod8XrPivFFTvPAiyRsr9yXvGNaaPwlBX0A+/y1PyUSmqHSpdlFWiT7JoEkT1USopGtJotKdlra0qcBZIEcHKWjKiVoBWq6Pokj4kI+FpqnGMC387e3ua5/tO7DX9vtu8Orj4yePn6XKirRDE9GRmw478tydjzp3l6PO3fXkK/daa8NhjXMWLZi7qLDqOBdPHj9n/szF3/j+9kedt8uBJ29z2I++8r0b9zvlqr22+dp64lt6LUzhdQFKjggLD1qPxVFpiDd2Bqpe6zHwTpEN8n4rBMXi2LbUoPOkWqmRIJH8nnZM0iG6o7nrMU9GeuuDo7JBzn5SU4UFXYJa2sa/PvU/Yydut896ex7z5aFr9L/3phfa23P5Ill0IgRNmTDnH7e/9s/bX/vHba/dM3rM5PGzt9xt5KDV+iZ5RfgsGDCkV23P6od+9cqDv37p1ccnTPlgdq49Xu9Lq/YZ0ENKm2q6MKeaHrJXhSEFJJGqBWWiWcFuOU+Japd1qCq1r2BZhGvSLJkqCnYBgZSIdruVhOUHHB1xvEaSzGoT5W2pnlv40K9fibL61aO+tMraAzbedvX335j69vOTtLTxviFo5pT5zz383piH33vukXGvPjFhwfzmBfOWtC5pK/hmMtFWu4886bI9q2uyf7/l3786+x+XHvXn8w687c83PrdkcQsZggT/wDmOqmyF5oe+R+X7zxqW85RQlmq64mSX0SeClV+KJIOV0GnS2CkTdi0v3U2eJEh1IZInm7Pi7P8ohECCMiC+gfz7qQ8/fHdG7/49n/jzW4/+4ZUli1r4nLrjymeXLGoNDgFRUtXWe6x75f3HXHX/0Vfef9RNT5x4/i2Hvv385HtuGNvexrsnOEp1bdVWe4w894+H/ur571x+31FHn7fzamsPfOQ3r/zmJ49xIpkXSVyt6/gKMZ12vv+qab05rvi1/KeEuVXTBXFQENRFUVW7pSnEoztSTNEF02LrMAMBHWZA07kkOaKMiuRyjrvY3h4HiZNDQypZ1LDklX9OqKutWm3kgAlvTBv/2qezpzaut/kq82YseO7Rcfzgk8ru+PoY5+KCkHPgKn2yNdHihhZ+fgmeufZ46oQ5H741nS/O2arMKmv13/GgjY7+8S71/ev46Glr6fC9+H98RKh5hU4J8Ww0mBK2FUkpSin+3ZHCna+UqzRzYVSWP0nGU56Xgq8nLo7b3OvPfHz3dWP/fN1z94we+6fRY8Y+9G7TQnv581Vm/Bufjntl8v4nbPP9mw/8wc8P+v7PDzjz5gPO+Nl+/Yf1fu7hcXOnL2RGn4iJ7HcbH7094y83jv3zjWP/cuNz91w39vcXPJbJRJt9Zc2a2mxwa2vNvfr4h3+4+PE7rnrm0T+8+sQ9b/3tj6/dfd1zLUvat91nvZq6quBGtaqWMz+03jYErdFwmSIwVQ1kpeOKnhIKUi0vjtILgsvyi6qyT2kh7/Kl02IjAWmCSL8h9dvvt9Hg1fosamxunNe0qKF58fxm+yjBzjumPaaN2nu9LXZdK1sVBamqzvTqU3fMeTuvudGgxrlNnCQyIj3qa760y1prbjR43uymebMWz5+9uGlh69qbDf3udfvueMBGUTbZbY7LDvtvuOfRX+JN89qTH4194N3XnvqoujZ70hVf2/vYLaNMcOv8FcIimCgvvkQ/KNV71cqDUNCK5qNEpIssrGRZpYtMXm0TacnRIbu3LANosckqa/Y76bI9Trx0jxMv2QNywqW7n3jZHnscsXmP3jV4VVVnt9hp7SPO2nnAsN4dJth8xxFH/minERsNKegHDOtz0Knbnnz5nqRCToJ3gGQAAAOPSURBVLhkj29duOshp2+3yfZr1PWqLrjxTWjQar13PGDDky//2jm/O+TcPxx67u8OOeGS3bfZc13OWaevEItVNSxexXWrdjAVnVYKWzmnJJSi+RaGK4Csv4NUSsa06ZdNmpOlUqS38exW11ZV12arajJeINlsVcbSegd4VXUmilCUSqTVNdkoU7xDqsKpqq6tqqrJJliTJVy16ENK9S2TzeDD6eFk1Pa0AiK7G529QnwMkJLiykiW0n8m1Opa6YmpO8jKy8ymlMvS01NG4dAQXzkAZy944RsE3qV4547Qwbuj2Y87+PihTeeNJecJEwZbAqwopgsjQgL5TPEzOSWFilnDckghfGmEzUrLUtypxLZbFSSsgrcWG174IpBuSTHUs27EkNzeH7iXO2Mr06Mrd/xsNZ/NKVmxmtmXDtK9fGxfB+kyjvxLPSshGE8vjNLJGa64WEKfXDvP5W2lJkKKCuzFwWfJPo+npHy9bEenUu5ZqmFPC1Jq8SNyclYQnLyiEuCcEjwJKhf0FaTor8q0SuvUGz/MZSZTF5RdxRYcViL5/8cp6WrB7FRaunLzerY4iB+VAkm4K5hL1ZVGhHQmpKkgxYilpi5zKFYXspQ5fIaK/3+fkg4bE7YP7KAvHbLdSKnOjyxQ7Rnv3Ox9Plvws3c2RbEiVe3M4bPV/T91SgpbpaWtoE8R9h1JKVKU6PBC6NIj5bxSqE2knd5+LEgyiWqnPon1s+v+3zwlHfZLfeug9ENuAOJpZ0BcOC4BK7l2Fr5UnSVUJbmqduZs9oJetVOfgv0zJP8nTknYP/Ut8FLkZgQpVZeNSMAdTUsIA8t8u1TgjIQklrBzR1yQoq1rz6LPZ8f+D52SsIlsNxJ4GXJjgpRZulCQKojdddXuoPrWRb4wO1hiJ6Jk/F8f/J87JWGH2Xck8M6Q+5SWzlxWsi5M1zEpRSIdtf/18f/RUxL2mRuABF4Rwy0MWNFx2YwhYcCOkRSGdNT+j8b/p09J2HNuRkGCpiKGm7pUJEd3fHDrRKinE+3/TvXFKSnZe25PkBLt8gw4IsscFqYGlznyMw744pR0vsHcqoJ07rFStWGulZpyZSb74pQsfTfDLeyASw9bmkc64dJ8/8f2L07Jct6A9D1ePr6cE/8vwiqdkv9FPV/M+XncgS9OyefxrnzeavrilHze7sjnsZ4vTsnn8a583mr64pR83u7I57Ge/w8AAP//b587egAAAAZJREFUAwCBuO/vwZkFUgAAAABJRU5ErkJggg==" alt="Puqui Labs"><div id="bar"><i></i></div><div>Cargando…</div></div>
<div id="info">PC: apunta con el mouse, mantén clic para tensar y suelta.<br>Quest 2: pulsa "ENTER VR".</div>
<script type="module">
import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { OBJExporter } from 'three/addons/exporters/OBJExporter.js';

const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const rand = (a,b) => a + Math.random()*(b-a);

// ---------- Escena, cámara y renderer ----------
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd9718a, 25, 75);
const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, .05, 200);
camera.position.set(0,1.6,0);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.xr.enabled = true;
document.body.append(renderer.domElement, VRButton.createButton(renderer));
addEventListener('resize', () => {
  camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

function mesh(geo, color, parent=scene, extra={}) {
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color, roughness:.7, ...extra}));
  parent.add(m); return m;
}

// ---------- Cielo con shader propio ----------
scene.add(new THREE.Mesh(new THREE.SphereGeometry(90,32,16), new THREE.ShaderMaterial({
  side: THREE.BackSide, fog:false,
  vertexShader: `varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec3 p; void main(){
    vec3 d=normalize(p); float h=max(d.y,0.);
    vec3 c=mix(vec3(1.,.55,.35), vec3(.75,.3,.55), smoothstep(0.,.2,h));
    c=mix(c, vec3(.12,.08,.3), smoothstep(.2,.7,h));
    float s=max(dot(d,normalize(vec3(-.4,.18,-1.))),0.);
    c+=vec3(1.,.8,.4)*(pow(s,900.)+.35*pow(s,25.));
    gl_FragColor=vec4(c,1.); }`
})));

// ---------- Iluminación ----------
scene.add(new THREE.HemisphereLight(0xffd9c2, 0x26452f, .8));
const sun = new THREE.DirectionalLight(0xffb27a, 2.2);
sun.position.set(-8,12,4);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera, {left:-18, right:18, top:20, bottom:-20, far:50});
sun.target.position.set(0,0,-10);
scene.add(sun, sun.target);

// ---------- Paisaje ----------
const ground = mesh(new THREE.CircleGeometry(80,48), 0x3f7d4e);
ground.rotation.x = -Math.PI/2; ground.receiveShadow = true;
const deck = mesh(new THREE.CylinderGeometry(1.4,1.5,.1,32), 0x8a5a3b);
deck.position.y = -.05; deck.receiveShadow = true;

// objetos repetidos con instancing: muchas copias, una sola llamada de dibujo
const dummy = new THREE.Object3D(), tint = new THREE.Color();
function scatter(geo, n, colors, place) {
  const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({roughness:.9}), n);
  for (let i=0;i<n;i++) {
    dummy.rotation.set(0,0,0); place(i, dummy); dummy.updateMatrix();
    im.setMatrixAt(i, dummy.matrix); im.setColorAt(i, tint.set(colors[i%colors.length]));
  }
  scene.add(im); return im;
}
const ball = new THREE.SphereGeometry(1,16,12);
const trees = Array.from({length:55}, () => { const a=rand(0,6.28), r=rand(17,38); return [Math.cos(a)*r, Math.sin(a)*r, rand(.8,1.3)]; });
scatter(new THREE.CylinderGeometry(.15,.28,2,12), 55, [0x6b4330], (i,d) => {
  const [x,z,k]=trees[i]; d.position.set(x,k,z); d.scale.setScalar(k); });
scatter(ball, 165, [0x2f7d5b,0x3f9966,0x277052,0xd9688c], (i,d) => {
  const [x,z,k]=trees[i/3|0], n=i%3; d.position.set(x+(n-1)*.6*k, k*(2.3+(n===1?.8:0)), z); d.scale.setScalar(k*(n===1?1.15:.85)); });
scatter(new THREE.SphereGeometry(1,32,16), 18, [0x55397a,0x6a4485,0x452d68], (i,d) => {
  const a=i/18*6.28; d.position.set(Math.cos(a)*60,-1,Math.sin(a)*60); d.scale.set(rand(11,16),rand(7,15),rand(11,16)); });
const blade = new THREE.ConeGeometry(.035,.3,5); blade.translate(0,.15,0);
scatter(blade, 2500, [0x58a85a,0x74bd5e,0x3f8f55], (i,d) => {
  const a=rand(0,6.28), r=rand(1.7,17); let x=Math.cos(a)*r, z=Math.sin(a)*r;
  const dz=z+13; if (Math.hypot(x,dz)<9.3) x = -x + (x<0?10:-10);
  d.position.set(x,0,z); d.scale.setScalar(Math.hypot(x,dz)<9.3?0:rand(.6,1.5)); d.rotation.z=rand(-.25,.25); });
const puffs = Array.from({length:10}, () => [rand(-45,45), rand(14,24), rand(-55,-30)]);
const clouds = scatter(ball, 50, [0xffc2b4,0xf7a8c0], (i,d) => {
  const [x,y,z]=puffs[i/5|0]; d.position.set(x+(i%5-2)*1.5, y+rand(-.3,.4), z); d.scale.set(rand(1.6,2.4),rand(.8,1.4),1.4); });

// ---------- Acabado: tono cinematográfico, reflejos del cielo y nitidez ----------
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.xr.setFramebufferScaleFactor(1.2);
const envScene = new THREE.Scene(); envScene.add(scene.children[0].clone());
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(envScene,0,.1,200).texture;

const flames = [];
for (const [x,z] of [[-2,-2],[2,-2],[-6,-12],[6,-12]]) {
  mesh(new THREE.CylinderGeometry(.05,.08,1.4,8), 0x4a2d1d).position.set(x,.7,z);
  const f = mesh(new THREE.ConeGeometry(.12,.35,8), 0xffb03a, scene, {emissive:0xff6a00, emissiveIntensity:2});
  f.position.set(x,1.55,z);
  const l = new THREE.PointLight(0xff8a30, 6, 9); l.position.set(x,1.7,z); scene.add(l);
  flames.push({f,l});
}
const starPos = [];
for (let i=0;i<300;i++) { const v = V().randomDirection().multiplyScalar(80); v.y = Math.abs(v.y)*.6+25; starPos.push(v); }
scene.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(starPos),
  new THREE.PointsMaterial({color:0xffffff, size:.25, fog:false})));

// ---------- Arco y flecha ----------
const bow = new THREE.Group(); scene.add(bow);
const curve = new THREE.CatmullRomCurve3([V(0,-.6,.12), V(0,-.3,-.02), V(0,0,-.05), V(0,.3,-.02), V(0,.6,.12)]);
mesh(new THREE.TubeGeometry(curve,80,.018,16), 0xb5652b, bow, {roughness:.4});
mesh(new THREE.CylinderGeometry(.028,.028,.14,10), 0x7b2d8e, bow).position.z = -.05;
const stringGeo = new THREE.BufferGeometry().setFromPoints([V(0,.6,.12), V(0,0,.12), V(0,-.6,.12)]);
bow.add(new THREE.Line(stringGeo, new THREE.LineBasicMaterial({color:0xfff4d6})));

function makeArrow() {
  const g = new THREE.Group();
  mesh(new THREE.CylinderGeometry(.008,.008,.72,6), 0xe8c48a, g).rotation.x = Math.PI/2;
  g.children[0].position.z = -.36;
  const tip = mesh(new THREE.ConeGeometry(.025,.08,8), 0xdfe8ff, g, {metalness:.6, emissive:0x334466});
  tip.rotation.x = -Math.PI/2; tip.position.z = -.75;
  for (let i=0;i<3;i++) {
    const p = new THREE.Group(); p.rotation.z = i*Math.PI*2/3;
    mesh(new THREE.BoxGeometry(.003,.04,.12), 0xff3d7f, p).position.set(0,.025,-.07);
    g.add(p);
  }
  return g;
}
const nocked = makeArrow(); bow.add(nocked);
const arrows = [];

// ---------- Textos en canvas ----------
function panel(lines, w, h, bg='#2b1b4d') {
  const c = document.createElement('canvas'); c.width = 768; c.height = Math.round(768*h/w);
  const x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect(0,0,c.width,c.height,40); x.fill(); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 10; x.strokeStyle = '#2b1b4d';
  lines.forEach((t,i) => {
    x.font = `bold ${i?48:86}px system-ui`; x.fillStyle = i?'#fff':'#ffd21f';
    const y = c.height*(i+1)/(lines.length+1);
    if (!bg) x.strokeText(t,384,y,740);
    x.fillText(t,384,y,740);
  });
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map, transparent:true, fog:false}));
}
function drop(o) { scene.remove(o); o.geometry.dispose(); o.material.map.dispose(); o.material.dispose(); }

// ---------- Estado e interfaces ----------
const MODES = {time:'Contrarreloj', survival:'Supervivencia', practice:'Práctica'};
let state, mode='time', score=0, combo=0, time=0, elapsed=0, wave=1, lives=3, slow=0, power=null, shots=0;
const signs = [], popups = [], balloons = [], particles = [];
let hud = null, hudText = '';
function setHUD(lines) {
  const key = lines.join('|'); if (key === hudText) return; hudText = key;
  if (hud) drop(hud);
  hud = panel(lines,4,1.5); hud.position.set(0,3.8,-7); scene.add(hud);
}
function sign(text, x, y, z, action) {
  const m = panel([text],1.9,.7,'#7b2d8e'); m.position.set(x,y,z); m.lookAt(0,1.6,0);
  m.userData.action = action; scene.add(m); signs.push(m);
}
function clearAll() {
  labExit();
  signs.splice(0).forEach(drop);
  balloons.splice(0).forEach(b => scene.remove(b.g));
  power = null; slow = 0;
}
const getBest = m => { try { return +localStorage.getItem('best-'+m) || 0; } catch { return 0; } };
function showMenu() {
  clearAll(); state = 'menu';
  setHUD(['Globos al atardecer','Dispara a un cartel para elegir', `Récords: ${getBest('time')} y ${getBest('survival')}`]);
  Object.keys(MODES).forEach((k,i) => sign(MODES[k], (i-1)*2.2, 2.1, -5, () => start(k)));
  sign('Cómo jugar', -1.1, 1.1, -5, showHelp);
  sign('Evaluación', 1.1, 1.1, -5, showLab);
}
function helpPanel() {
  const c = document.createElement('canvas'); c.width = 1536; c.height = 1000;
  const x = c.getContext('2d');
  const box = (X,Y,W,H,col,r=28) => { x.fillStyle = col; x.beginPath(); x.roundRect(X,Y,W,H,r); x.fill(); };
  const txt = (t,X,Y,size,col='#fff',w=700) => { x.font = `${size>40?'bold ':''}${size}px system-ui`; x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t,X,Y,w); };
  box(0,0,1536,1000,'#1d1238',48);
  txt('CÓMO JUGAR',768,75,80,'#ffd21f',1400);
  [['Quest 2',['1. Acerca la mano a la cuerda','2. Mantén el gatillo y jala','3. Suelta para disparar']],
   ['PC',['1. Apunta con el mouse','2. Mantén presionado el clic','3. Suelta para disparar']]].forEach(([t,steps],i) => {
    const X = 40+i*748; box(X,140,708,290,'#33235c');
    txt(t,X+354,190,50,'#2ee6d6');
    steps.forEach((l,j) => txt(l,X+354,265+j*60,38,'#fff',660));
  });
  [['Contrarreloj','90 segundos'],['Supervivencia','3 vidas'],['Práctica','Sin límite']].forEach(([t,d],i) => {
    const X = 40+i*499; box(X,455,458,140,'#7b2d8e'); txt(t,X+229,500,46); txt(d,X+229,558,34,'#ffe9a8');
  });
  [['#ffd21f','Dorado','+50 puntos'],['#aee8ff','Celeste','Cámara lenta'],['#000000','Negro','¡Bomba! -50'],['#d1123f','Jefe','5 flechas']].forEach(([col,t,d],i) => {
    const X = 40+i*374; box(X,620,334,200,'#33235c');
    x.fillStyle = col; x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.ellipse(X+167,678,32,40,0,0,7); x.fill(); x.stroke();
    txt(t,X+167,748,42); txt(d,X+167,794,32,'#ffe9a8',310);
  });
  box(40,845,1456,120,'#4a2d6e');
  txt('Combo x5: flecha triple     •     Combo x10: flecha de fuego',768,880,36,'#ffd21f',1400);
  txt('Modo Evaluación: teclas 1 a 7 o dispara a los carteles',768,932,34,'#fff',1400);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(4.6,3), new THREE.MeshBasicMaterial({map, transparent:true, fog:false, toneMapped:false}));
}
function showHelp() {
  clearAll(); state = 'help';
  if (hud) { drop(hud); hud = null; hudText = ''; }
  const m = helpPanel(); m.position.set(0,2.25,-5); m.userData.action = () => {}; scene.add(m); signs.push(m);
  sign('Volver', 0, .35, -4.8, showMenu);
}
function start(m) {
  clearAll(); mode = m; state = 'play';
  score = combo = elapsed = 0; wave = 1; lives = 3; time = 90;
  sign('Menú', -4, 1.4, -3, showMenu);
}
function endRound() {
  clearAll(); state = 'over';
  const old = getBest(mode);
  try { localStorage.setItem('best-'+mode, Math.max(old,score)); } catch {}
  setHUD([score > old ? '¡Nuevo récord!' : 'Fin del juego', `${score} puntos, oleada ${wave}`]);
  sign('Reintentar', -1.2, 1.8, -5, () => start(mode));
  sign('Menú', 1.2, 1.8, -5, showMenu);
  for (let i=0;i<6;i++) setTimeout(() => burst(V(rand(-8,8), rand(5,9), -14), COLORS[i%5], 60), i*400);
}
function updateHUD() {
  if (state !== 'play') return;
  const extra = mode==='time' ? `${Math.ceil(time)} s` : mode==='survival' ? `Vidas: ${lives}` : 'Sin límite';
  setHUD([`${score} pts`, `Oleada ${wave}. ${extra}. Combo x${combo}`,
    power ? `Flecha ${power}: ${shots}` : slow > 0 ? 'Cámara lenta' : MODES[mode]]);
}
function popup(text, pos) {
  const m = panel([text],1.6,.5,null); m.position.copy(pos); m.lookAt(0,1.6,0);
  scene.add(m); popups.push({m, life:1});
}

// ---------- Globos y efectos ----------
const COLORS = [0xff3d7f, 0x2ee6d6, 0x7c5cff, 0xff8c2e, 0x8cff4f];
const balloonGeo = new THREE.LatheGeometry(Array.from({length:33}, (_,i) => {
  const a = i/32*Math.PI; return new THREE.Vector2(.36*Math.sin(a)*(.86+.14*(1-Math.cos(a))/2), -.43*Math.cos(a)); }), 40);
const TYPES = {normal:{points:10}, gold:{color:0xffd21f, points:50}, ice:{color:0xaee8ff, points:20},
  bomb:{color:0x15101c, points:-50}, boss:{color:0xd1123f, points:300, hp:5}};
function spawnBalloon(type) {
  if (!type) { const r = Math.random(); type = r<.1?'gold' : r<.17?'ice' : r<.17+Math.min(wave*.03,.18)?'bomb' : 'normal'; }
  const info = TYPES[type], color = info.color ?? COLORS[Math.random()*COLORS.length|0];
  const g = new THREE.Group();
  const body = mesh(balloonGeo, color, g, {roughness:.12, metalness:.35, emissive:color, emissiveIntensity:.18});
  body.castShadow = true;
  mesh(new THREE.ConeGeometry(.06,.09,8), color, g).position.y = -.45;
  if (type==='bomb') mesh(new THREE.SphereGeometry(.08), 0xff2200, g, {emissive:0xff2200, emissiveIntensity:2}).position.y = .47;
  g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0,-.48,0), V(.04,-.75,0), V(-.02,-1.05,0)]),
    new THREE.LineBasicMaterial({color:0xffffff})));
  g.position.set(rand(-7,7), rand(-.5,1), rand(-16,-6));
  if (type==='boss') { g.scale.setScalar(3.5); g.position.set(0,2,-13); }
  scene.add(g);
  const speed = type==='boss' ? .12 : rand(.3,.7)*(1+wave*.12);
  balloons.push({g, color, type, points:info.points, hp:info.hp||1, speed, body, age:0, size:g.scale.x, phase:rand(0,6)});
}
const shard = new THREE.SphereGeometry(.045,10,8);
function burst(pos, color, n=28) {
  const mat = new THREE.MeshBasicMaterial({color, fog:false, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false});
  for (let k=0;k<n;k++) {
    const m = new THREE.Mesh(shard, mat); m.position.copy(pos); scene.add(m);
    particles.push({m, v:V().randomDirection().multiplyScalar(rand(1,4)), life:1});
  }
  flash.position.copy(pos); flash.color.set(color); flash.intensity = 14;
  beep(500+rand(0,300), 60, .15, 'square');
}
// una sola luz reutilizada: crear luces en juego recompila shaders y traba el visor
const flash = new THREE.PointLight(0xffffff, 0, 9); scene.add(flash);

function damage(b) {
  const i = balloons.indexOf(b); if (i < 0) return;
  if (--b.hp > 0) { popup(`Jefe: ${b.hp}`, b.g.position); burst(b.g.position, 0xffffff, 10); return; }
  balloons.splice(i,1); scene.remove(b.g); burst(b.g.position, b.color, b.type==='boss'?90:28);
  if (b.type==='bomb') { combo = 0; score = Math.max(0, score-50); popup('¡Bomba! -50', b.g.position); loseLife(); return; }
  combo++;
  const pts = b.points * Math.min(combo,5); score += pts; popup(`+${pts}`, b.g.position);
  if (b.type==='ice') slow = 6;
  if (combo % 10 === 5) { power = 'triple'; shots = 5; }
  if (combo % 10 === 0) { power = 'fuego'; shots = 3; }
}
function loseLife() { if (mode==='survival' && state==='play' && --lives <= 0) endRound(); }

// ---------- Lago con shader de olas y luciérnagas ----------
const water = new THREE.ShaderMaterial({
  uniforms:{t:{value:0}},
  vertexShader:`uniform float t; varying vec2 u; varying float h;
    void main(){ u=position.xy; vec3 p=position; h=sin(p.x*1.6+t*2.)*cos(p.y*1.3+t*1.4);
    p.z+=h*.06; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
  fragmentShader:`uniform float t; varying vec2 u; varying float h;
    void main(){ vec3 c=mix(vec3(.1,.12,.35),vec3(.85,.4,.55),h*.5+.5);
    c+=vec3(1.,.8,.5)*pow(max(sin(u.x*5.+t)*sin(u.y*7.-t*2.),0.),12.);
    gl_FragColor=vec4(c,1.); }`
});
const lake = new THREE.Mesh(new THREE.RingGeometry(.01,9,64,24), water);
lake.rotation.x = -Math.PI/2; lake.position.set(0,.09,-13); scene.add(lake);
const flies = new THREE.Points(new THREE.BufferGeometry().setFromPoints(
  Array.from({length:80}, () => V(rand(-12,12), rand(.3,3), rand(-20,4)))),
  new THREE.PointsMaterial({color:0xfff27a, size:.07}));
scene.add(flies);

// ---------- Sonido sintetizado ----------
let audio;
const initAudio = () => { audio ||= new AudioContext(); audio.resume(); };
function beep(freq, endFreq, dur, type='sine') {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq,t); o.frequency.exponentialRampToValueAtTime(endFreq,t+dur);
  g.gain.setValueAtTime(.2,t); g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t+dur);
}

// ---------- Controles VR ----------
const hands = [0,1].map(i => {
  const ray = renderer.xr.getController(i), grip = renderer.xr.getControllerGrip(i);
  const h = {ray, grip, side: i ? 'right' : 'left', pad:null};
  ray.addEventListener('connected', e => { h.side = e.data.handedness; h.pad = e.data.gamepad; });
  ray.addEventListener('selectstart', () => {
    initAudio();
    if (h.side === bowSide) return;
    const nockPoint = bow.localToWorld(V(0,0,.12));
    if (grip.getWorldPosition(V()).distanceTo(nockPoint) < .25) { drawing = h; buzz(h,.4,40); }
  });
  ray.addEventListener('selectend', () => { if (drawing === h) release(); });
  ray.addEventListener('squeezestart', () => { if (!drawing) bowSide = h.side; }); // zurdos
  const orb = mesh(new THREE.SphereGeometry(.03,12,8), 0x2ee6d6, grip, {emissive:0x2ee6d6});
  h.orb = orb;
  scene.add(ray, grip);
  return h;
});
const buzz = (h, s, ms) => h?.pad?.hapticActuators?.[0]?.pulse(s,ms);
let bowSide = 'left', drawing = null, pull = 0, cooldown = 0;

let twang = 0;
function release() {
  if (pull > .08) {
    const spread = power==='triple' ? [-.08,0,.08] : [0];
    for (const off of spread) {
      const a = makeArrow();
      nocked.getWorldPosition(a.position); nocked.getWorldQuaternion(a.quaternion);
      a.rotateY(off); scene.add(a);
      const v = V(0,0,-1).applyQuaternion(a.quaternion).multiplyScalar(10 + pull*55);
      arrows.push({a, v, life:4, fire: power==='fuego'});
    }
    if (power && --shots <= 0) power = null;
    beep(220,70,.2,'triangle'); hands.forEach(h => buzz(h,.9,80));
    cooldown = .35; twang = .09;
  }
  drawing = null; pull = 0;
}

// ---------- Controles de PC (para probar) ----------
const mouse = new THREE.Vector2(); let mouseDown = false;
const caster = new THREE.Raycaster();
addEventListener('pointermove', e => mouse.set(e.clientX/innerWidth*2-1, 1-e.clientY/innerHeight*2));
renderer.domElement.addEventListener('pointerdown', () => { initAudio(); mouseDown = true; });
addEventListener('pointerup', () => { if (mouseDown && !renderer.xr.isPresenting) release(); mouseDown = false; });
renderer.xr.addEventListener('sessionstart', () => { initAudio(); showMenu(); });

function updateBow(dt) {
  if (renderer.xr.isPresenting) {
    const hold = hands.find(h => h.side === bowSide) || hands[0];
    hands.forEach(h => h.orb.visible = h !== hold);
    hold.grip.getWorldPosition(bow.position);
    if (drawing) {
      const back = drawing.grip.getWorldPosition(V());
      const up = V(0,1,0).applyQuaternion(hold.ray.quaternion);
      bow.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(back, bow.position, up));
      const next = THREE.MathUtils.clamp(back.distanceTo(bow.position) - .12, 0, .55);
      if (Math.floor(next*20) !== Math.floor(pull*20)) buzz(drawing, .15+next, 15);
      pull = next;
    } else hold.ray.getWorldQuaternion(bow.quaternion);
  } else {
    bow.position.set(.18,1.45,-.6);
    caster.setFromCamera(mouse, camera);
    bow.lookAt(bow.position.clone().multiplyScalar(2).sub(caster.ray.at(15,V())));
    if (mouseDown) pull = Math.min(pull + dt*.6, .55);
  }
  twang *= .9;
  stringGeo.attributes.position.setZ(1, .12+pull+Math.sin(performance.now()*.08)*twang); stringGeo.attributes.position.needsUpdate = true;
  nocked.position.z = .12+pull;
  cooldown -= dt; nocked.visible = cooldown <= 0;
}

// ---------- Modo Evaluación: chakana 3D (unidades: metros) ----------
const U = .2/3, CY = 1, TABLE = .6, R = .02, HOLE = .05, G = 9.81;
const OUT = [[1,3],[1,2],[2,2],[2,1],[3,1],[3,-1],[2,-1],[2,-2],[1,-2],[1,-3],[-1,-3],[-1,-2],[-2,-2],[-2,-1],[-3,-1],[-3,1],[-2,1],[-2,2],[-1,2],[-1,3]].map(([x,y]) => new THREE.Vector2(x*U,y*U));
const shape = new THREE.Shape(OUT); shape.holes.push(new THREE.Path().absarc(0,0,HOLE,0,Math.PI*2,true));
const chGeo = new THREE.ExtrudeGeometry(shape, {depth:.04, bevelEnabled:false, curveSegments:48}); chGeo.translate(0,0,-.02); chGeo.rotateX(-Math.PI/2);
const labG = new THREE.Group(); labG.visible = false; scene.add(labG);
const chakana = mesh(chGeo, 0xd98a2b, labG, {roughness:.2, metalness:.3}); chakana.name = 'chakana_40x40x4cm'; chakana.castShadow = true;
const table = mesh(new THREE.BoxGeometry(1.2,.04,.9), 0xeeeeee, labG, {roughness:.9}); table.position.set(0,TABLE-.02,-1.5); table.receiveShadow = true;
const ball4 = mesh(new THREE.SphereGeometry(R,32,16), 0x2ee6d6, labG, {roughness:.3}); ball4.castShadow = true;
const spot = new THREE.SpotLight(0xffffff, 0, 6, .5, .1); spot.position.set(.6,2.3,-1); spot.target.position.set(0,CY,-1.5);
spot.castShadow = true; spot.shadow.mapSize.set(2048,2048); spot.shadow.bias = -.0005; labG.add(spot, spot.target);
const hemi = scene.children.find(o => o.isHemisphereLight);
const L = {T:2, A:.2, amb:.4, rough:.2, drop:0, osc:true};
let lt = 0, fall = null, msg = 'Elige una prueba', prevX = 0, rising = true, lastMax = null, period = '--';
const panelDOM = document.createElement('div');
panelDOM.style.cssText = 'position:fixed;right:12px;top:12px;width:270px;background:#1d1238ee;color:#fff;padding:12px;border-radius:10px;display:none;font-size:14px';
document.body.append(panelDOM);
const out = document.createElement('div'); out.style.whiteSpace = 'pre-line';
const actions = [
  ['1 Periodo 2 s / 4 s', () => { L.T = L.T===2?4:2; L.osc = true; fall = null; lt = 0; lastMax = null; period = '--'; msg = 'Midiendo entre dos máximos'; }],
  ['2 Soltar al centro', () => dropBall(0)],
  ['3 Soltar a 10 cm', () => dropBall(.1)],
  ['4 Rugosidad 0.2 / 0.9', () => { L.rough = L.rough===.2?.9:.2; msg = 'Cambió solo la rugosidad'; }],
  ['5 Luz ambiente 0.4 / 0.8', () => { L.amb = L.amb===.4?.8:.4; msg = 'Cambió solo la luz ambiente'; }],
  ['6 Restaurar', () => resetLab()],
  ['7 Detener / mover chakana', () => { L.osc = !L.osc; fall = null; lastMax = null; period = '--'; msg = L.osc ? 'Chakana en movimiento' : 'Chakana detenida en el centro'; }],
];
actions.forEach(([t,fn]) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'display:block;width:100%;margin:4px 0;padding:7px'; b.onclick = fn; panelDOM.append(b); });
for (const [t,fn] of [['Exportar malla (.obj)', () => {
    const c = chakana.clone(); c.position.set(0,0,0); c.updateMatrixWorld();
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([new OBJExporter().parse(c)])); a.download = 'chakana_40x40x4cm.obj'; a.click(); }],
  ['Volver al menú', () => showMenu()]]) { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'margin:4px 4px 0 0;padding:6px'; b.onclick = fn; panelDOM.append(b); }
panelDOM.append(out);
addEventListener('keydown', e => { if (state === 'lab') actions[+e.key-1]?.[1](); });

function dropBall(x) {
  L.drop = x;
  fall = {y: CY+.02+.3+R, v:0, t:0, hit:null};
  msg = `Soltada a ${x*100} cm del centro, 30 cm sobre la chakana`;
}
function resetLab() {
  Object.assign(L, {T:2, amb:.4, rough:.2, drop:0, osc:true}); fall = null; lt = 0; lastMax = null; period = '--'; msg = 'Estado inicial restaurado';
}
function showLab() {
  clearAll(); state = 'lab'; resetLab(); labG.visible = true; panelDOM.style.display = 'block'; sun.intensity = 0;
  if (!renderer.xr.isPresenting) { camera.position.set(0,1.9,-.55); camera.lookAt(0,.85,-1.5); }
  actions.forEach(([t,fn],i) => { sign(t.slice(2), i===6?0:i<3?-.95:.95, i===6?1.98:1.55-(i%3)*.3, i===6?-2.2:-1.6, fn); signs.at(-1).scale.setScalar(.35); });
  sign('Menú', 0, 1.75, -2.2, showMenu); signs.at(-1).scale.setScalar(.35);
}
function labExit() {
  if (!labG.visible) return;
  labG.visible = false; panelDOM.style.display = 'none'; sun.intensity = 2.2; hemi.intensity = .8;
  camera.position.set(0,1.6,0); camera.rotation.set(0,0,0);
}
function labUpdate(dt) {
  if (state !== 'lab') return;
  hemi.intensity = L.amb; spot.intensity = 9; chakana.material.roughness = L.rough;
  if (L.osc) {
    lt += dt; const x = L.A*Math.sin(2*Math.PI*lt/L.T);
    if (rising && x < prevX) { if (lastMax !== null) period = (lt-lastMax).toFixed(2); lastMax = lt; }
    rising = x > prevX; prevX = x; chakana.position.set(x,CY,-1.5);
  } else chakana.position.set(0,CY,-1.5);
  if (fall) for (let i=0; i<8; i++) {
    const h = dt/8, d = Math.abs(L.drop - chakana.position.x), before = fall.y - R;
    fall.v -= G*h; fall.y += fall.v*h;
    const solid = d + R > HOLE && d < .2;
    if (!fall.cross && fall.y - R <= CY+.02) fall.cross = d + R <= HOLE ? '¡Encestaste! Pasó por la ventana' : d < .2 ? 'Chocó con la chakana' : 'Cayó fuera de la chakana';
    let floor = null;
    if (solid && before >= CY+.02 - 1e-4 && fall.y - R <= CY+.02) floor = [CY+.02, 'chakana'];
    else if (fall.y - R <= TABLE) floor = [TABLE, 'mesa'];
    if (floor) {
      fall.y = floor[0]+R; if (!fall.hit) { fall.hit = floor[1]; msg = `${fall.cross}. Primer contacto: ${floor[1]} a los ${fall.t.toFixed(2)} s`; beep(fall.cross[0]==='¡'?900:300,200,.2); }
      fall.v = Math.abs(fall.v) > .2 ? -fall.v*.5 : 0;
    }
    fall.t += h;
  }
  ball4.position.set(L.drop, fall ? fall.y : CY+.02+.3+R, -1.5);
  out.textContent = `Chakana 40 x 40 x 4 cm, ventana 10 cm\nEsfera 4 cm\nPeriodo fijado: ${L.T} s | medido: ${period} s\nAmplitud: ${L.A*100} cm\nRugosidad: ${L.rough} | Ambiente: ${L.amb}\n${msg}`;
  setHUD(['Evaluación', msg, `T ${L.T} s (medido ${period}) | rugosidad ${L.rough} | ambiente ${L.amb}`]);
}

// ---------- Pantalla de carga ----------
const loadDiv = document.getElementById('load');
setTimeout(() => { loadDiv.style.opacity = 0; setTimeout(() => loadDiv.remove(), 800); }, Math.max(0, 3200 - performance.now()));
// dentro del visor no se ve el HTML: el logo aparece como panel 3D
const logoTex = new THREE.TextureLoader().load(document.getElementById('logo').src); logoTex.colorSpace = THREE.SRGBColorSpace;
const splash = new THREE.Mesh(new THREE.PlaneGeometry(1.4,1), new THREE.MeshBasicMaterial({map:logoTex, transparent:true, fog:false, depthTest:false, toneMapped:false}));
splash.position.set(0,1.6,-2); splash.renderOrder = 10; splash.visible = false; scene.add(splash);
let splashT = 0;
renderer.xr.addEventListener('sessionstart', () => { splashT = 3; });

// ---------- Bucle principal ----------
const clock = new THREE.Clock(), line = new THREE.Line3(), near = V(), hitRay = new THREE.Raycaster();
const tip = a => V(0,0,-.75).applyQuaternion(a.quaternion).add(a.position);
showMenu();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  updateBow(dt);
  water.uniforms.t.value = t; clouds.position.x = Math.sin(t*.03)*8; flies.position.y = Math.sin(t)*.25; flies.rotation.y = Math.sin(t*.1)*.1;
  flash.intensity *= .85; slow -= dt;
  const bdt = slow > 0 ? dt*.3 : dt;

  if (state === 'play') {
    elapsed += dt;
    const w = 1 + Math.floor(elapsed/15);
    if (w !== wave) { wave = w; popup(`Oleada ${w}`, V(0,2.6,-4)); if (w%3===0) spawnBalloon('boss'); }
    if (balloons.length < Math.min(8+wave, 16)) spawnBalloon();
    if (mode==='time' && (time -= dt) <= 0) endRound();
  }
  for (const b of [...balloons]) {
    const p = b.g.position;
    // aparición elástica y respiración (squash & stretch)
    const k = Math.min((b.age += dt*1.8), 1) - 1, ease = 1 + 2.7*k*k*k + 1.7*k*k;
    b.g.scale.setScalar(b.size*Math.max(ease,.01));
    const q = Math.sin(t*3+b.phase)*.035; b.body.scale.set(1-q, 1+q, 1-q);
    b.g.rotation.x = Math.cos(t*1.2+b.phase)*.08;
    p.y += b.speed*bdt;
    p.x += Math.sin(t*(wave>2?2:1)+b.phase)*(wave>2?1.2:.3)*bdt;
    b.g.rotation.z = Math.sin(t*1.5+b.phase)*.1;
    if (p.y > 7) {
      p.y = -.5;
      if (b.type !== 'bomb') { combo = 0; loseLife(); }
    }
  }
  for (let i=arrows.length-1;i>=0;i--) {
    const r = arrows[i]; r.life -= dt;
    if (r.life > 0 && r.a.position.y > .03) {
      line.start.copy(tip(r.a));
      r.v.y -= 9.8*dt; r.a.position.addScaledVector(r.v, dt);
      r.a.quaternion.setFromUnitVectors(V(0,0,-1), r.v.clone().normalize());
      line.end.copy(tip(r.a));
      // estela
      const m = new THREE.Mesh(shard, new THREE.MeshBasicMaterial({color:r.fire?0xff6a00:0x9ff7ff}));
      m.position.copy(line.start); scene.add(m); particles.push({m, v:V(), life:r.fire?.6:.25});

      hitRay.set(line.start, line.end.clone().sub(line.start).normalize()); hitRay.far = line.distance();
      const s = hitRay.intersectObjects(signs)[0];
      if (s) { r.hit = true; r.life = 0; burst(s.point, 0xffd21f); s.object.userData.action(); }
      for (const b of [...balloons]) {
        if (r.life <= 0 || !balloons.includes(b)) continue;
        line.closestPointToPoint(b.g.position, true, near);
        if (near.distanceTo(b.g.position) > .4*b.g.scale.x) continue;
        r.hit = true;
        if (b.type==='boss') r.life = 0;
        if (r.fire) {
          r.life = 0; burst(near, 0xff6a00, 60);
          balloons.filter(o => o!==b && o.type!=='bomb' && o.g.position.distanceTo(b.g.position) < 3).forEach(damage);
        }
        damage(b);
      }
    }
    if (r.life <= 0) {
      scene.remove(r.a); arrows.splice(i,1);
      if (!r.hit) combo = 0;
    }
  }
  for (let i=particles.length-1;i>=0;i--) {
    const p = particles[i]; p.life -= dt; p.v.y -= 3*dt;
    p.v.multiplyScalar(1-1.5*dt); p.m.position.addScaledVector(p.v,dt);
    p.m.scale.setScalar(Math.max(p.life,0));
    if (p.life <= 0) { scene.remove(p.m); particles.splice(i,1); }
  }
  for (let i=popups.length-1;i>=0;i--) {
    const p = popups[i]; p.life -= dt; p.m.position.y += dt*.6; p.m.material.opacity = p.life; p.m.scale.setScalar(1 + Math.max(p.life-.8,0)*2);
    if (p.life <= 0) { drop(p.m); popups.splice(i,1); }
  }
  flames.forEach(({f,l},i) => {
    const k = 1 + Math.sin(t*13+i)*.15 + Math.sin(t*23+i*3)*.1;
    f.scale.set(1,k,1); l.intensity = 6*k;
  });
  updateHUD();
  labUpdate(dt);
  splashT -= dt; splash.visible = splashT > 0; splash.scale.setScalar(Math.min(1, Math.max(.01, 3-splashT)));
  if (!renderer.xr.isPresenting) bow.visible = state !== 'lab' && state !== 'help'; else bow.visible = true;
  renderer.render(scene, camera);
});
</script>
</body>
</html>
