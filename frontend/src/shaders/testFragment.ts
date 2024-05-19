export const testFragment = `
varying vec3 v_Position;
varying vec3 vNormal;
varying float vViewZ;
varying vec4 worldPos;
varying vec4 outPosition;
varying vec4 outPosVar;
varying vec3 v_Normal;

uniform float thickness;

void main () {
  // Compute color
  #ifndef PI
    #define PI 3.1415926535897932384626433832795
  #endif

  

  // float edge = getWireframe();
  // vec4 colorStroke = vec4(stroke, edge);

  // #ifdef FLIP_SIDED
  //   colorStroke.rgb = backfaceStroke;
  // #endif
  
  // vec4 colorFill = vec4(fill, fillOpacity);
  // vec4 outColor = mix(colorFill, colorStroke, edge * strokeOpacity);
  // vec4 outColor = vec4(worldPos.x, worldPos.y, worldPos.z, 1);
  vec4 outColor = vec4(v_Normal, 1);

  gl_FragColor = outColor;  
}`;
