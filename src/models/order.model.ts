import mongoose, { Schema, model, models } from "mongoose";

import { IProduct } from "./product.model";
import { IUser } from "./user.model";

export interface IOrder {
  _id?: mongoose.Types.ObjectId;
  products: {
    product: IProduct;
    quantity: number;
    price: number;
  }[];
  buyer: IUser;
  productVendor: IUser;
  productTotal: number;
  deliveryCharge: number;
  serviceCharge: number;
  totalAmount: number;
  paymentMethod: "cod" | "stripe";
  isPaid: boolean;
  orderStatus:
    | "pending"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "returned"
    | "cancelled";
  cancelledAt?: Date;
  returnedAmount?: number;
  address: {
    name: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
  };
  paymentDetails?: {
    stripePaymentId?: string;
    stripeSessionId?: string;
  };
  deliveryDate?: Date;
  deliveryOtp?: string;
  otpExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new mongoose.Schema<IOrder>(
  {
    products: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
          min: 0,
        },
      },
    ],

    buyer: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    productVendor: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    productTotal: {
      type: Number,
      required: true,
      default: 0,
    },

    deliveryCharge: {
      type: Number,
      default: 0,
    },

    serviceCharge: {
      type: Number,
      default: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ["cod", "stripe"],
      required: true,
    },

    isPaid: {
      type: Boolean,
      default: false,
    },

    orderStatus: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "shipped",
        "delivered",
        "returned",
        "cancelled",
      ],
      default: "pending",
    },

    cancelledAt: {
      type: Date,
    },

    returnedAmount: {
      type: Number,
      default: 0,
    },

    address: {
      name: {
        type: String,
        required: true,
      },
      phone: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      pincode: {
        type: String,
        required: true,
      },
    },

    paymentDetails: {
      stripePaymentId: {
        type: String,
      },
      stripeSessionId: {
        type: String,
      },
    },

    deliveryDate: {
      type: Date,
    },

    deliveryOtp: {
      type: String,
    },

    otpExpiresAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

const Order = models.Order || model<IOrder>("Order", orderSchema);

export default Order;
