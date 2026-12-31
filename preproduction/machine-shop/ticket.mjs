import { readTicket } from "./reader.mjs";

const shop = Deno.args.length === 2 && Deno.args[0] === "--shop";
if (!shop && Deno.args.length !== 1 || Deno.args.at(-1)?.startsWith("-")) {
  console.error("Usage: ticket.mjs [--shop] file");
  Deno.exit(2);
}
try {
  const ticket = Deno.readTextFileSync(Deno.args.at(-1));
  console.log(JSON.stringify(readTicket(ticket, { shop }), null, 2));
} catch (error) {
  if (error.line) {
    console.error(error.code + " · " + error.message);
    Deno.exit(1);
  }
  console.error(error.message);
  Deno.exit(2);
}
