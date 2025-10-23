const paypal = require("paypal-rest-sdk");

paypal.configure({
    mode: 'sandbox',
    // client_id: process.env.PAYPAL_CLIENT_ID,
    client_id: "AeRbTjfx520IB1R1WhVjuBkX9XfXOWYSkE_OlOvr11u_GbjfJvMkJi9HrG3PnwRCksMTnN1Tpa-IoaCp",
    // client_secret: process.env.PAYPAL_SECRET_KEY,
    client_secret: "ECS6SGVaGSBH-s1TFgL4onh3xpPViKnRS3jGRUBh08A8gInES_fqsLYSUeY3LNP9DcPE7bLg3Ju1J5wY",
});

console.log(paypal.configure());


module.exports = paypal;
