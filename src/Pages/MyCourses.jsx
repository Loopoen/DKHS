

import { useSelector }
from "react-redux"

function MyCourses() {

    const myCourses = useSelector(
        state => state.courses.myCourses
    )

    return (

        <div>

            <h2>
                Tổng khóa học:
                {myCourses.length}
            </h2>

            {
                myCourses.map(course => (

                    <div
                        key={course.id}
                        className="card"
                    >

                        <h3>
                            {course.title}
                        </h3>

                        <p>
                            {course.body}
                        </p>

                    </div>
                ))
            }

        </div>
    )
}

export default MyCourses