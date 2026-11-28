export type BookingBarber = {
    id: string;
    name: string;
    slug: string;
    title?: string | null;
    image?: string | null;
};

export type AvailableSlot = {
    barberId: string;
    barberName: string;
    startAt: string;
    endAt: string;
    label: string;
};

export type BookingService = {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
    price: number;
    durationMinutes: number;
    category: {
        id: string;
        name: string;
        slug: string;
    };
};

export type AppointmentPayload = {
    serviceId: string;
    barberId?: string;
    startAt: string;
    firstName: string;
    lastName: string;
    email?: string;
    phone: string;
    customerNotes?: string;
};

export type CreatedAppointment = {
    id?: string;
    bookingReference: string;
    startAt: string;
    endAt: string;
    status: string;
    serviceName?: string;
    barber?: {
        name: string;
    };
};

async function request<T>(
    url: string,
    options?: RequestInit,
): Promise<T> {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            payload?.message ||
            payload?.error ||
            "Something went wrong. Please try again.",
        );
    }

    return payload as T;
}

export async function fetchBookingService(slug: string) {
    const response = await request<{ service: BookingService }>(
        `/api/booking/services/${encodeURIComponent(slug)}`,
    );

    return response.service;
}

export async function fetchBarbers() {
    const response = await request<
        { barbers?: BookingBarber[] } | BookingBarber[]
    >("/api/booking/barbers");

    return Array.isArray(response) ? response : response.barbers ?? [];
}

export async function fetchAvailability(
    serviceId: string,
    date: string,
    barberId?: string,
) {
    const params = new URLSearchParams({
        serviceId,
        date,
    });

    if (barberId) {
        params.set("barberId", barberId);
    }

    const response = await request<
        { slots?: AvailableSlot[] } | AvailableSlot[]
    >(`/api/booking/availability?${params.toString()}`);

    return Array.isArray(response) ? response : response.slots ?? [];
}

export async function createAppointment(payload: AppointmentPayload) {
    const response = await request<
        { appointment: CreatedAppointment } | CreatedAppointment
    >("/api/booking/appointments", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    return "appointment" in response
        ? response.appointment
        : response;
}