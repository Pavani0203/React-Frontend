import emailjs from "@emailjs/browser";
function SendOrderEmail({cartItems,netAmount, tax,totalAmount,customerEmail}){
    const sendEmail = () => {

        //mapping our data to the template params
        let templateParams={
            orders:cartItems.map( item => ({
                name:item.name,
                units:item.quantity,
                price:item.price
            })),
            order_id:Date.now(),
            totalAmount:totalAmount.toFixed(2),
            tax:tax.toFixed(2),
            email:customerEmail,
            netAmount:netAmount

        }
        emailjs.send("service_6wem1xj",
                     "template_ntb1yob",
                     templateParams,
                     "raWDoViqHguhq3VRT" )
                .then((response) => {
                    alert("Email Send Suucessfully",response.status,response.text);
                })
                .catch(() => {
                    alert ("Failed to send email..check email settings")
                })
        };

        return(
            <>
            <button onClick={sendEmail}> SendOrderEmail</button>
            </>
        )
    }
    export default SendOrderEmail;

