import './style.css';
// import { PLAYER_1, PLAYER_2, SYSTEM } from '@rcade/plugin-input-classic';
import { PLAYER_1, PLAYER_2 } from '@rcade/plugin-input-spinners'

const app = document.querySelector('#app')
app.innerHTML = `
  <canvas id="canvas" width="336" height="262"></canvas>
  <div id="controls"></div>
`

const status = document.querySelector('#status')
const controls = document.querySelector('#controls')
const canvas = document.querySelector('#canvas')
const ctx = canvas.getContext('2d')

let angleL = 0;
let rate = 0;
function update() {
    rate += PLAYER_2.SPINNER.consume_step_delta() / PLAYER_2.SPINNER.step_resolution;
    angleL += PLAYER_1.SPINNER.consume_step_delta() * rate;
    ctx.reset();
    ctx.translate(canvas.width * 0.5, canvas.height * 0.5);
    ctx.fillStyle = '#fff';
    ctx.save();
    ctx.translate(-50, 0);
    ctx.rotate(angleL);
    ctx.fillRect(-10, -10, 20, 20);
    ctx.restore();
    ctx.fillText(`${(angleL * 0.5 / Math.PI).toLocaleString()} rotations`, -60, 30);
    ctx.fillText(`rate: ${rate}`, 60, 30);
    ctx.resetTransform();

    requestAnimationFrame(update)
}

update()
