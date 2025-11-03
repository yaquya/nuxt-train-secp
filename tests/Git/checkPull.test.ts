import simpleGit from 'simple-git';
const git = simpleGit();

describe('Проверка origin/dev', () => {
  it('Текущая ветка содержит именно последний origin/dev', async () => {
    await git.fetch();
    const currentBranch = await git.revparse(['--abbrev-ref', 'HEAD']);
    const branchName = currentBranch.trim();

    // Если ветка начинается с "master", пропускаем тест
    if (branchName.startsWith('master')) {
      console.log(`Ветка '${branchName}' — тест пропущен.`);
      return; // Это НЕ пропускает тест формально, просто завершает выполнение
    }
    // Получаем отсутствующие коммиты из origin/dev
    const missingCommits = await git.raw([
      'log',
      '--pretty=format:%h',
      `${branchName}..origin/dev`,
    ]);

    if (missingCommits.trim()) {
      console.error(`Отсутствующие коммиты из origin/dev:\n${missingCommits}`);
    }

    expect(missingCommits.trim()).toBe('');
  }, 15_000);
});
