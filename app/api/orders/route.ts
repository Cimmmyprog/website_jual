import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      address,
      city,
      postalCode,
      country,
      paymentMethod,
      notes,
      items,
      total,
    } = body;

    if (!name || !email || !phone || !address || !city || !postalCode) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Order must contain at least one item" },
        { status: 400 }
      );
    }

    const order = await prisma.order.create({
      data: {
        name,
        email,
        phone,
        address,
        city,
        postalCode,
        country: country || "Indonesia",
        paymentMethod: paymentMethod || "BANK_TRANSFER",
        notes: notes || "",
        total,
        status: "PENDING",
        items: {
          create: items.map(
            (item: {
              productId: string;
              productName: string;
              productPrice: number;
              imageUrl?: string;
              size: string;
              quantity: number;
            }) => ({
              productId: item.productId,
              productName: item.productName,
              productPrice: item.productPrice,
              imageUrl: item.imageUrl || "",
              size: item.size,
              quantity: item.quantity,
            })
          ),
        },
      },
      include: {
        items: true,
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        items: true,
      },
    });

    const serialized = orders.map((order) => ({
      ...order,
      total: Number(order.total),
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      items: order.items.map((item) => ({
        ...item,
        productPrice: Number(item.productPrice),
        createdAt: item.createdAt.toISOString(),
      })),
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
