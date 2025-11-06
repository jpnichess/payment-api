import "./payment.scss";
import { useState, useEffect } from "react";
import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";

function Payment() {
  const [preferenceId, setPreferenceId] = useState(null);

  initMercadoPago(import.meta.env.VITE_MERCADO_PAGO_PUBLIC_KEY);

  useEffect(() => {
    const createPreference = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/create-preference",
          {
            method: "POST",
            headers: {
              "Content-type": "application/json",
            },
            body: JSON.stringify({
              items: [
                {
                  title: "Café SENAI",
                  quantity: 1,
                  unit_price: 10,
                },
              ],
            }),
          }
        );
        if (response.ok) {
          const data = await response.json();
          setPreferenceId(data.preference_id);
          console.log(data);
        }
      } catch (error) {
        console.error("Erro: ", error.message);
      }
    };
    createPreference();
  }, []);

  return (
    <div className="container">
      <div className="button-wrapper">
        <h1>Botão de Pagamento</h1>
        {preferenceId && (
          <div className="buy">
            <Wallet initialization={{ preferenceId: preferenceId }} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Payment;
