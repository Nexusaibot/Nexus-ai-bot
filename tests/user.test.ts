import { getEmailDomain } from "../src/user";

test("getEmailDomain throws when email is missing (current buggy behavior)", () => {
  expect(() => getEmailDomain({ id: "1" })).toThrow();
});

test("getEmailDomain returns domain when email exists", () => {
  expect(getEmailDomain({ id: "1", email: "test@example.com" })).toBe("example.com");
});
