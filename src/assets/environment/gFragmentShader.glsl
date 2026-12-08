 uniform float uTime;
    uniform vec3 uColor;
    uniform float uThickness;

    varying float vDarknessRandomness;
    varying float vHeightRandomness;
    varying float vSpeedRandomness;
    varying float vStrengthRandomness;

  
    void main(){

    vec2 coord=gl_PointCoord;

    float influence = 1.0-coord.y;

    float wave = sin(uTime* vSpeedRandomness) * vStrengthRandomness;

    coord.x += wave * influence;

    float grassLine = vHeightRandomness-(abs(0.5 - coord.x) * (1.0-uThickness)*10.0);
    if((1.0-coord.y)> grassLine){
    discard;
    };
    gl_FragColor = vec4(uColor * vDarknessRandomness,1.0);
    #include <colorspace_fragment>
    }