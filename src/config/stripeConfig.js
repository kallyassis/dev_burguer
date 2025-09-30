import {loadStripe} from '@stripe/stripe-js';

const stripePromise = loadStripe(
    'pk_test_51S8WFVCVuDIuzGNeGLSRLbxfxOmiFpT5NiUmXzysZNKIFvM01icy4snuAxY2QuXXFZ3HCPpG9RXKEuCscUDrn0xg00JlIQUzRN'
);

export default stripePromise;