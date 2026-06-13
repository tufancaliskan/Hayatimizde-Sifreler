/**
 * Starts FastAPI — uses backend/venv if valid, otherwise prompts setup.
 */
const { spawn } = require('child_process')
const path = require('path')
const fs = require('fs')
const {
  findSystemPython,
  venvPythonPath,
  isVenvUsable,
  isWin,
} = require('./python-env.cjs')

const root = path.join(__dirname, '..')
const backendDir = path.join(root, 'backend')
const PORT = Number(process.env.BACKEND_PORT || 8000)

function portInUse(port) {
  return new Promise((resolve) => {
    const net = require('net')
    const tester = net.createServer()
    tester.once('error', () => resolve(true))
    tester.once('listening', () => tester.close(() => resolve(false)))
    tester.listen(port, '127.0.0.1')
  })
}

function printSetupHelp() {
  console.error(
    '\n[backend] Kurulum gerekli. Proje kökünde bir kez çalıştırın:\n' +
      '  npm run setup\n\n' +
      'Not: backend/venv klasörünü başka bilgisayardan kopyalamayın — her makinede yeniden oluşturulmalıdır.\n',
  )
}

function resolvePython() {
  if (isVenvUsable(backendDir)) {
    return { cmd: venvPythonPath(backendDir), args: [] }
  }

  const venvExists = fs.existsSync(path.join(backendDir, 'venv'))
  if (venvExists) {
    console.warn('[backend] venv bu bilgisayarda geçersiz (muhtemelen kopyalanmış). npm run setup çalıştırın.')
  }

  printSetupHelp()
  return null
}

async function main() {
  const python = resolvePython()
  if (!python) {
    process.exit(1)
  }

  if (await portInUse(PORT)) {
    console.error(
      `\n[backend] Port ${PORT} kullanımda. Eski sunucuyu kapatın veya BACKEND_PORT=8001 npm run dev deneyin.\n`,
    )
    process.exit(1)
  }

  const uvicornArgs = [
    ...python.args,
    '-m',
    'uvicorn',
    'app.main:app',
    '--reload',
    '--host',
    '127.0.0.1',
    '--port',
    String(PORT),
  ]

  const child = spawn(python.cmd, uvicornArgs, {
    cwd: backendDir,
    stdio: 'inherit',
    shell: false,
  })

  child.on('exit', (code) => process.exit(code ?? 0))
}

main().catch((err) => {
  console.error('[backend]', err)
  process.exit(1)
})
