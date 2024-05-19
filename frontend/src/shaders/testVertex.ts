export const testVertex = `
// Ideally a radius doesn't need to be passed into here and the shader would work on any size
// But unsure if that is feasible for what I want to achieve. Each point only really knows about itself (I think)
// but potentially I can calculate distance from the edge. Check out the blobmixer to determine if
// is even something that will work. This must be feasible though because the blobmixer has some 
// smooth arcs that go through the object, so there is certainly some way to correlate the position of
// one point to that of the next point so they morph positions similarly.

// https://www.youtube.com/watch?v=e2ntx-fyXaE

// Oh maybe just use normals, this way we know where all items are pointing and use those x y z values to
// change how the colors look
uniform float radius;

// attribute vec3 barycentric;
// varying vec3 v_edges_Barycentric;
varying vec3 v_Position;
varying vec3 vNormal;
varying float vViewZ;
varying vec4 worldPos;
varying vec4 outPosVar;
varying vec3 v_Normal;

void initVaryings() {
  // v_edges_Barycentric = barycentric;
  v_Position = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 worldPosition = modelMatrix * vec4(position, 1);
  float scalingFactor =  1.0 / radius;
  worldPosition.r = worldPosition.r * scalingFactor;
  worldPosition.g = worldPosition.g * scalingFactor;
  worldPosition.b = worldPosition.b * scalingFactor;
  worldPos = worldPosition;
  vec4 viewPosition = viewMatrix * worldPosition;
  vViewZ = viewPosition.z;

  v_Normal = normal;
  
    
}

void main () {
  initVaryings();
  vec4 outPosition = vec4(position, 1.0);
  outPosVar = outPosition;
  gl_Position = projectionMatrix * modelViewMatrix* vec4(position, 1.0);
}`;
