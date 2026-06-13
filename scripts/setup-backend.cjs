/**
 * First-time / portable backend setup: creates backend/venv on this machine.
 */
const { spawnSync } = require('child_process')
const path = require('path')
const fs = require('fs')
const {
  findSystemPython,
  venvPythonPath,
  venvPipPath,
  isVenvUsable,
  removeDir,
} = require('./python-env.cjs')

const root = path.join(__dirname, '..')
const backendDir = path.join(root, 'backend')
const venvDir = path.join(backendDir, 'venv')
const requirements = path.join(backendDir, 'requirements.txt')

function run(cmd, args, label) {
  console.log(`\n[setup] ${label}`)
  const result = spawnSync(cmd, args, { cwd: backendDir, stdio: 'inherit', shell: false })
  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

const systemPython = findSystemPython()
if (!systemPython) {
  console.error(
    '\n[setup] Python bulunamadı.\n' +
      '  Windows: https://www.python.org/downloads/ (kurulumda "Add to PATH" işaretleyin)\n' +
      '  veya: py -3 --version komutunu deneyin\n',
  )
  process.exit(1)
}

if (fs.existsSync(venvDir) && !isVenvUsable(backendDir)) {
  console.log('[setup] Eski/bozuk venv siliniyor (başka bilgisayardan kopyalanmış olabilir)...')
  removeDir(venvDir)
}

if (!fs.existsSync(venvDir)) {
  run(systemPython.cmd, [...systemPython.venvArgs, venvDir], 'Sanal ortam oluşturuluyor...')
}

const pip = venvPipPath(backendDir)
if (!fs.existsSync(pip)) {
  console.error('[setup] pip bulunamadı:', pip)
  process.exit(1)
}

run(pip, ['install', '-r', requirements], 'Bağımlılıklar yükleniyor...')

console.log('\n[setup] Backend hazır:', venvPythonPath(backendDir))
