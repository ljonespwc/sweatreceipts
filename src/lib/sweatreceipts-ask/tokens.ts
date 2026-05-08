import { randomBytes } from "crypto";

const TOKEN_BYTES = 16;
const CLIENT_INTERVIEW_TOKEN_PREFIX = "cwi_";
const RESULT_TOKEN_PREFIX = "res_";
const CLIENT_INTERVIEW_SESSION_PREFIX = "cis_";

function generateToken(prefix: string) {
  return `${prefix}${randomBytes(TOKEN_BYTES).toString("hex")}`;
}

function hasTokenFormat(token: string, prefix: string) {
  return new RegExp(`^${prefix}[a-f0-9]{${TOKEN_BYTES * 2}}$`).test(token);
}

export function generateClientInterviewToken() {
  return generateToken(CLIENT_INTERVIEW_TOKEN_PREFIX);
}

export function generateResultToken() {
  return generateToken(RESULT_TOKEN_PREFIX);
}

export function generateClientInterviewSessionId() {
  return generateToken(CLIENT_INTERVIEW_SESSION_PREFIX);
}

export function isClientInterviewToken(token: string) {
  return hasTokenFormat(token, CLIENT_INTERVIEW_TOKEN_PREFIX);
}

export function isResultToken(token: string) {
  return hasTokenFormat(token, RESULT_TOKEN_PREFIX);
}
