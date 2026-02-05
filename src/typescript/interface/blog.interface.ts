import type { ChangeEvent } from "react"

export interface BlogInterface{
    id: number
    title: string
    description: string
    author: {
        authorId: number
        authorName: string
    }
    category: string

}

export interface HeaderInterFace{
    handleInput: (e:ChangeEvent<HTMLInputElement, Element>)=> void
    handleCategory: (e: ChangeEvent<HTMLSelectElement, Element>) => void
    handleAsc: ()=> void
    handleDesc: ()=> void
}

export interface PageInterface{
    page: number
    setPage: (page: number)=> void
}

export interface PostInterface{
    blog: BlogInterface
}