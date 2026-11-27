'use client'

type FigmaImageLoaderProps = {
	src: string
	width: number
	quality?: number
}

const figmaNextImageLoader = ({ src }: FigmaImageLoaderProps): string => src

export default figmaNextImageLoader
