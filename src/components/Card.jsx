import React, { useState } from "react";
import { Link } from "react-router-dom";

function Card() {

    const CARD_DATA = [
        {
            id: 1,
            image: "/assets/images/image 10.png",
            title: "Rahul",
            course: "F.E.D"
        },
        {
            id: 2,
            image: "/assets/images/image 11.png",
            title: "Vishal",
            course: "B.E.D"
        },
        {
            id: 3,
            image: "/assets/images/image 12.png",
            title: "Vinay",
            course: "UI-UX Design"
        },
        {
            id: 4,
            image: "/assets/images/image 18.png",
            title: "Vicky",
            course: "EDITOR"
        }
    ];

    const [search, setSearch] = useState("");

    const handleChange = (e) => {
        setSearch(e.target.value);
    };

    const filteredData = CARD_DATA.filter((student) =>
        student.title.toLowerCase().includes(search.toLowerCase()) ||
        student.course.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="h-screen w-full flex items-center justify-center">
            <div className="max-w-360 px-3 mx-auto">

                <input
                    type="text"
                    placeholder="Search with Name/Course"
                    className="border p-2 mb-5"
                    onChange={handleChange}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredData.length > 0 ? (
                        filteredData.map((student) => {
                            return (
                                <Link key={student.id} to={`/student/${student.id}`}>
                                    <div className="card shadow-lg p-4 rounded-2xl flex flex-col gap-4 hover:shadow-xl transition-all">

                                        <img
                                            src={student.image}
                                            alt="image"
                                            className="w-full h-45 object-cover rounded-xl"
                                        />

                                        <h2 className="text-xl font-semibold">
                                            {student.title}
                                        </h2>

                                        <p className="text-gray-600">
                                            {student.course}
                                        </p>

                                    </div>
                                </Link>
                            );
                        })
                    ) : (
                        <div className="col-span-full text-center text-gray-500 text-xl">
                            No student found
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Card;