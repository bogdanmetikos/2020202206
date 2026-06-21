export interface ReviewModel {
    author: string,
    authorType: 'dete' | 'roditelj',
    text: string,
    rating: number
}

export interface ToyModel {
    toyId: number,
    name: string,
    description: string,
    type: string,
    ageGroup: string,
    targetGroup: 'svi' | 'dečak' | 'devojčica',
    productionDate: string,
    price: number,
    image: string,
    reviews: ReviewModel[]
}
