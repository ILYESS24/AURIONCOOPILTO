import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const services = [
  { name: "Code Editor", route: "/dashboard/code" },
  { name: "Intelligent Canvas", route: "/dashboard/images" },
  { name: "Text Editor", route: "/dashboard/ai" },
  { name: "App Builder", route: "/dashboard/apps" },
  { name: "Agent AI", route: "/dashboard/agents" },
];

const ServiceList = () => {
  const navigate = useNavigate();

  const handleServiceClick = (route: string) => {
    navigate(route);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="flex flex-col gap-2 md:gap-3 text-right"
    >
      {services.map((service, index) => (
        <motion.div
          key={service.name}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
          className="group cursor-pointer"
          onClick={() => handleServiceClick(service.route)}
        >
          <motion.span
            className="text-white text-sm sm:text-base md:text-lg lg:text-xl font-medium leading-relaxed block font-body"
            whileHover={{ x: -8 }}
            transition={{ duration: 0.2 }}
          >
            {service.name}
          </motion.span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ServiceList;