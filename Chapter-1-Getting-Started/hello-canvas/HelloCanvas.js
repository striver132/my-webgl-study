
function main() {
    var canvas = document.getElementById('webgl');

    var gl = getWebGLContext(canvas);

    if(!gl) {
        console.log('Failed to get the rendering context for WebGL');
        return;
    }

    gl.clearColor(1.0, .5, .30, 1.0);

    gl.clear(gl.COLOR_BUFFER_BIT);

}