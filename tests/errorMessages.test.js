import test from "node:test";
import assert from "node:assert/strict";
import { errorMessage } from "../src/api/errors.js";

test("API validation details never expose submitted secrets", () => {
  const secret = "SENSITIVE_TEST_VALUE_DO_NOT_DISPLAY";
  const error = {
    message: `Request failed with ${secret}`,
    config: { data: JSON.stringify({ password: secret }) },
    response: {
      status: 400,
      data: {
        message: `Invalid password ${secret}`,
        errors: [`password must not be ${secret}`],
      },
    },
  };

  assert.equal(
    errorMessage(error),
    "Please check the information you entered and try again.",
  );
  assert.equal(errorMessage(error).includes(secret), false);
});

test("unknown and server errors use safe fixed text", () => {
  const secret = "SENSITIVE_TEST_TOKEN_DO_NOT_DISPLAY";
  for (const error of [
    { message: secret },
    { response: { status: 500, data: { message: secret } } },
    { response: { status: 401, data: { errors: secret } } },
  ]) {
    assert.equal(errorMessage(error).includes(secret), false);
  }
});
