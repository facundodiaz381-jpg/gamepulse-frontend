import { useParams } from 'react-router'

export default function PostDetail() {
  const { id } = useParams()

  return <h1>Publicación: {id}</h1>
}