import { motion } from "framer-motion";
import { TrendingUp, Users, Clock, Award } from "lucide-react";

const stats = [
  { icon: Award, value: "2017", label: "Year Incorporated" },
  { icon: Users, value: "Full-Stack", label: "Engineering Scope" },
  { icon: TrendingUp, value: "Sprint-Based", label: "Agile Delivery" },
  { icon: Clock, value: "Dedicated", label: "Technical Support" },
];

export const PortfolioStatsSection = () => {
  return (
    <section className="py-16 bg-card/50">
      <div className="container-wide">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-4 sm:p-6 rounded-2xl bg-card border border-border"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 sm:mb-4"
              >
                <stat.icon className="text-primary" size={22} />
              </motion.div>
              <p className="text-lg sm:text-3xl lg:text-4xl font-display font-bold text-primary mb-1 leading-tight">
                {stat.value}
              </p>
              <p className="text-muted-foreground text-xs sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
