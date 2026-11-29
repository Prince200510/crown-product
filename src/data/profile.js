export const OWNER = { name: 'Prince Maurya' };

/* Used only to work out the age, never shown. Months start at 0, so 9 is October */
const BORN = new Date(2005, 9, 10);

/* Worked out from today's date, so it updates itself every year */
export function currentAge(now = new Date()) {
  const hadBirthday =
    now.getMonth() > BORN.getMonth() ||
    (now.getMonth() === BORN.getMonth() && now.getDate() >= BORN.getDate());
  return now.getFullYear() - BORN.getFullYear() - (hadBirthday ? 0 : 1);
}

export const ownerInsert = () => `INSERT INTO users VALUES ('${OWNER.name}', ${currentAge()});`;
