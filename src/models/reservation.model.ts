export interface ReservationModel {
    toyId: number,
    toyName: string,
    price: number,
    note: string,
    rating: number,
    createdAt: string,
    updatedAt: string | null,
    status: 'rezervisano' | 'pristiglo' | 'otkazano'
}
