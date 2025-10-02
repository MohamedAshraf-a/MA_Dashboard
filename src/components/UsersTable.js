import { motion } from "framer-motion";

export default function UsersTable({ users, onSelect, dark }) {
  return (
    <div className="overflow-x-auto rounded-lg shadow">
      <table className="min-w-full table-auto divide-y divide-gray-200 dark:divide-gray-700 table-hover">
        <thead className={dark ? "bg-gray-700 text-gray-200" : "bg-gray-100"}>
          <tr>
            <th className="px-4 py-3 text-left text-sm">Name</th>
            <th className="px-4 py-3 text-left text-sm hidden sm:table-cell">Email</th>
            <th className="px-4 py-3 text-left text-sm hidden md:table-cell">Company</th>
          </tr>
        </thead>
        <motion.tbody
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.03 } }
          }}
        >
          {users.map(u => (
            <motion.tr
              key={u.id}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 }
              }}
              className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              onClick={() => onSelect(u)}
              transition={{ duration: 0.2 }}
            >
              <td className="px-4 py-3 text-sm">{u.name}</td>
              <td className="px-4 py-3 text-sm hidden sm:table-cell">{u.email}</td>
              <td className="px-4 py-3 text-sm hidden md:table-cell">{u.company?.name}</td>
            </motion.tr>
          ))}
        </motion.tbody>
      </table>
    </div>
  );
}
