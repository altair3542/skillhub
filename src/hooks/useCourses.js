import { useEffect, useState } from 'react'

import { getCourses } from '../api/courseService'

function useCourses() {
  const [courses, setCourses] = useState([])
  const [isLaoding, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadCourses() {
    try {
      setIsLoading(true)
      setError("")

      const data = await getCourses()

      setCourses(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadCourses()
  }, [])

  return {
    courses,
    isLaoding,
    error,
    refetchCourses: loadCourses
  }
}

export default useCourses
