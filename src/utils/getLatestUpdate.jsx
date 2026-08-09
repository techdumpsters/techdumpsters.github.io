export async function getLatestCommitDate(owner, repo) {
  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits/main`);
    if (!response.ok) return null;
    
    const data = await response.json();
    const commitDate = new Date(data.commit.committer.date);

    return commitDate.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch (error) {
    return null;
  }
}