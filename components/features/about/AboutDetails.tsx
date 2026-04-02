export function AboutDetails() {
  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
          My Story
        </h2>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            {`I am John Hester Ferrer Carbon, a passionate full stack developer who enjoys building modern, efficient, and user-friendly web applications. My journey in software development started with a simple curiosity about how digital systems work, which eventually grew into a strong interest in creating my own solutions.`}
          </p>

          <p>
            {`I have experience working with technologies such as React, Next.js, TypeScript, and Node.js. I focus on developing applications that are not only functional but also clean, scalable, and visually appealing. Writing maintainable code and following best practices are principles I consistently apply in my work.`}
          </p>

          <p>
            {`Outside of coding, I spend time exploring new technologies, improving my skills, and working on personal projects. I also enjoy learning from the developer community and continuously challenging myself to grow in this field.`}
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground">
            Goals & Vision
          </h3>

          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            {`My goal is to become a highly skilled developer capable of building impactful and meaningful applications. I aim to contribute to projects that solve real-world problems, improve user experiences, and make technology more accessible to a wider audience.`}
          </p>
        </div>
      </div>
    </section>
  );
}