import { getEmailDomain } from "../src/user";

test("getEmailDomain returns 'unknown' when email is missing", () => {
  expect(getEmailDomain({ id: "1" })).toBe("unknown");
});

test("getEmailDomain returns domain when email exists", () => {
  expect(
    getEmailDomain({ id: "1", email: "test@example.com" })
  ).toBe("example.com");
});
