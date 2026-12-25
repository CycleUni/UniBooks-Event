/**
 * Take a deleted account out of the draw records: the name and masked email go,
 * and the member id becomes one that leads nowhere. The records themselves stay,
 * so each event's participant count and prize stock still add up. One new id for
 * all their records, so they still count as one participant.
 * Returns how many records changed.
 */
export async function eraseMember(db: D1Database, userId: string): Promise<number> {
  const res = await db
    .prepare(`UPDATE event_lottery_entries SET user_id = ?1, user_name = '', user_email_masked = '' WHERE user_id = ?2`)
    .bind(`deleted-${crypto.randomUUID()}`, userId)
    .run();
  return res.meta.changes ?? 0;
}
