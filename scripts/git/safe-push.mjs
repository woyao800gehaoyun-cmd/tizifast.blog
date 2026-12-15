import { execSync } from 'node:child_process';

const msg = process.argv.slice(2).join(' ').trim() || `chore: update site (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`;

const env = {
  ...process.env,
  GIT_TERMINAL_PROMPT: '0',
  GCM_INTERACTIVE: 'never',
};

function run(cmd) {
  return execSync(cmd, {
    stdio: 'inherit',
    env,
    timeout: 60000,
  });
}

try {
  run('git add -A');
  const status = execSync('git status --porcelain', { encoding: 'utf8', env, timeout: 15000 }).trim();
  if (!status) {
    console.log('[safe-push] 工作区无新增改动，跳过提交。');
  } else {
    run(`git commit -m "${msg.replace(/"/g, '\\"')}"`);
  }
  run('git push -u origin main');
  console.log('[safe-push] 已成功推送至 origin/main。');
} catch (err) {
  console.error('[safe-push] 推送失败:', err.message);
  process.exit(1);
}
