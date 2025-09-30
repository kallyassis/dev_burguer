import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {PaymentElement, useStripe, useElements,} from "@stripe/react-stripe-js";
import "../styles.css";
import { api } from "../../../services/api";
import { useCart } from "../../../hooks/CartContext";
import { toast } from "react-toastify";

export function CheckoutForm() {
  const { cartProducts, clearCart } = useCart();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const {
    state: { dpmCheckLink },
  } = useLocation();

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      console.error("Erro no Stripe ou Elemntes com valha, tente novamanet");
      return;
    }

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      setMessage(error.message);
      toast.error(error.message);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      try {
        const products = cartProducts.map((product) => {
          return {
            id: product.id,
            quantity: product.quantity,
            price: product.price,
          };
        });

        const { status } = await api.post(
          "/orders",
          { products },
          {
            validateStatus: () => true,
          }
        );

        if (status === 200 || status === 201) {
          setTimeout(() => {
            navigate(
          `/complete?payment_intent_client_secret=${paymentIntent.client_secret}`
          );
          
          }, 3000);

          clearCart();

          toast.success("😊 Pedido Realizado com Sucesso!");
        } else if (status === 400) {
          toast.error("Falha ao realizar seu pedido");
        } else {
          throw new Error("");
        }
      } catch (error) {
        toast.error("😒 Falha no Sistema! tente novamente");
      }
    } else {
      navigate(
          `/complete?payment_intent_client_secret=${paymentIntent.client_secret}`
        );
    }

    setIsLoading(false);
  };

  const paymentElementOptions = {
    layout: "accordion",
  };

  return (
    <div className="container">
      <form id="payment-form" onSubmit={handleSubmit}>
        <PaymentElement id="payment-element" options={paymentElementOptions} />
        <button
          disabled={isLoading || !stripe || !elements}
          id="submit"
          className="button"
        >
          <span id="button-text">
            {isLoading ? (
              <div className="spinner" id="spinner"></div>
            ) : (
              "Pagar agora"
            )}
          </span>
        </button>

        {message && <div id="payment-message">{message}</div>}
      </form>
      <div id="dpm-annotation">
        <p className="paragraph">
          Os métodos de pagamentos são disponibilizado de acordo com a
          região.&nbsp;
          <a href={dpmCheckLink} target="_blank" id="dpm-integration-ckecker">
            Ver métodos de pagamento
          </a>
        </p>
      </div>
    </div>
  );
}

export default CheckoutForm;
