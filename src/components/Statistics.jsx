import { motion } from "framer-motion";

const Statistics = () => {
  const stats = [
    {
      value: "50K+",
      label: "Happy Customers",
      icon: "😊",
      color: "#4b2e2a",
    },
    {
      value: "120+",
      label: "Coffee Varieties",
      icon: "☕",
      color: "#8b4513",
    },
    {
      value: "20",
      label: "Years Experience",
      icon: "📅",
      color: "#654321",
    },
    {
      value: "15",
      label: "Awards Won",
      icon: "🏆",
      color: "#d4af37",
    },
  ];

  return (
    <section className="relative py-20 bg-gray-50 dark:bg-gray-900">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-amber-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="rounded-2xl bg-white dark:bg-gray-800 shadow-lg p-8 text-center"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>

              <motion.h2
                whileHover={{ scale: 1.1 }}
                style={{ color: stat.color }}
                className="text-4xl font-bold mb-2"
              >
                {stat.value}
              </motion.h2>

              <p className="text-gray-600 dark:text-gray-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;