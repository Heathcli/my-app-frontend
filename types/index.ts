export interface UserInfo {
    userName: string,
    isAdmin: boolean
}

export interface ArticleItemType {
    id: number,
    title: string,
    content: string,
    text: string,
    author: string,
    isOffline?: number,
    createdAt: string,
    updatedAt: string
}
