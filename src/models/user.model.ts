import mongoose, { Schema, model } from "mongoose";

export interface IUser {
  _id?: mongoose.Types.ObjectId;

  name: string;
  email: string;
  password?: string;
  image?: string;
  phone?: string;

  role: "user" | "vendor" | "admin";

  shopName?: string;
  shopAddress?: string;
  gstNumber?: string;

  isApproved?: boolean;
  verificationStatus?: "pending" | "approved" | "rejected";

  requestedAt?: Date;
  approvedAt?: Date;
  rejectedReason?: string;

  vendorProducts?: mongoose.Types.ObjectId[];
  orders?: mongoose.Types.ObjectId[];

  carts?: {
    product: mongoose.Types.ObjectId;
    quantity: number;
  }[];

  chats?: {
    with: mongoose.Types.ObjectId;
    messages: {
      sender: mongoose.Types.ObjectId;
      text: string;
      createdAt: Date;
    };
  }[];

  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
    },

    image: {
      type: String,
    },

    phone: {
      type: String,
    },

    role: {
      type: String,
      enum: ["user", "vendor", "admin"],
      default: "user",
    },

    shopName: String,

    shopAddress: String,

    gstNumber: String,

    isApproved: {
      type: Boolean,
      default: false,
    },

    verificationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    requestedAt: Date,

    approvedAt: Date,

    rejectedReason: String,

    vendorProducts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    orders: [
      {
        type: Schema.Types.ObjectId,
        ref: "Order",
      },
    ],

    carts: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: "Product",
        },
        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],
    chats: [
      {
        with: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        messages: [
          {
            sender: {
              type: mongoose.Schema.Types.ObjectId,
              ref: "User",
              required: true,
            },
            text: {
              type: String,
              required: true,
            },
            createdAt: {
              type: Date,
              default: Date.now(),
            },
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  },
);

const User = mongoose.models?.User || model<IUser>("User", userSchema);

export default User;
