// Secure code example replacing the flagged lines
// AI-generated fix — review before applying.
export async function getUser(id: string) {
  const query = `SELECT * FROM users WHERE id = ?`;
  return db.query(query, [id]);
}
