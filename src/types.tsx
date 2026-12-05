

export interface AudienceRating {
    id: number
    title: string
}

export interface User {
    name: string;
}

export interface CriticReview {
    id: number
    movieId: number
    description: string
    rating: Int16Array
    isPublished: boolean
    createdBy: string
    createdDate: string
    user: User
}

export interface Director {
    id: number
    name: string
    birthdate: string
    birthplace: string
    imageUrl: string
}

export interface Genre {
    id: number
    title: string
}

export interface SpoilerAlert {
    id: number
    synopsis: string
    runTime: number
    title: string
    imageUrl: string
    createdDate: string
    releaseDate: string
    genre: Genre
    audienceRating: AudienceRating
    director: Director
    criticReviews?: CriticReview[]
}