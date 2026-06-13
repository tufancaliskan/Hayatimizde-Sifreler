/**
 * Shared helpers — portable Python detection (Windows + macOS + Linux).
 */
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const isWin = process.platform === 'win32'

function commandWorks(cmd, args = ['--version']) {
  try {
    execFileSync(cmd, args, { stdio: 'ignore', windowsHide: true })
    return true
  } catch {
    return false
  }
}

/** Python launcher for creating venv: py -3, python3, or python */
function findSystemPython() {
  if (isWin && commandWorks('py', ['-3', '--version'])) {
    return { cmd: 'py', venvArgs: ['-3', '-m', 'venv'], moduleArgs: ['-3', '-m'] }
  }
  if (commandWorks('python3', ['--version'])) {
    return { cmd: 'python3', venvArgs: ['-m', 'venv'], moduleArgs: ['-m'] }
  }
  if (commandWorks('python', ['--version'])) {
    return { cmd: 'python', venvArgs: ['-m', 'venv'], moduleArgs: ['-m'] }
  }
  return null
}

function venvPythonPath(backendDir) {
  return path.join(backendDir, 'venv', isWin ? 'Scripts/python.exe' : 'bin/python')
}

function venvPipPath(backendDir) {
  return path.join(backendDir, 'venv', isWin ? 'Scripts/pip.exe' : 'bin/pip')
}

/** venv copied from another PC often breaks — home= in pyvenv.cfg points elsewhere */
function isVenvUsable(backendDir) {
  const python = venvPythonPath(backendDir)
  if (!fs.existsSync(python)) return false

  const cfgPath = path.join(backendDir, 'venv', 'pyvenv.cfg')
  if (!fs.existsSync(cfgPath)) return true

  const cfg = fs.readFileSync(cfgPath, 'utf8')
  const homeLine = cfg.split('\n').find((line) => line.startsWith('home ='))
  if (!homeLine) return true

  const home = homeLine.replace('home =', '').trim()
  const baseExe = isWin
    ? path.join(home, 'python.exe')
    : path.join(home, 'bin', 'python3')

  if (!fs.existsSync(baseExe)) {
    return false
  }

  try {
    execFileSync(python, ['--version'], { stdio: 'ignore', windowsHide: true })
    return true
  } catch {
    return false
  }
}

function removeDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

module.exports = {
  findSystemPython,
  venvPythonPath,
  venvPipPath,
  isVenvUsable,
  removeDir,
  isWin,
}
