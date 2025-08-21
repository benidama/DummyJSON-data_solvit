import { Link, useLocation } from "react-router-dom";
import type React from "react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
}

const Breadcrumb = ({
  items = [],
}: BreadcrumbProps): React.JSX.Element | null => {
  // Use React.JSX.Element instead of JSX.Element
  const location = useLocation();

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathSegments = location.pathname.split("/").filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [{ label: "Home", href: "/" }];

    let currentPath = "";
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;

      if (segment === "products" && pathSegments[index + 1]) {
        breadcrumbs.push({ label: "Products", href: "/" });
        if (pathSegments[index + 2] === "edit") {
          breadcrumbs.push({
            label: `Product ${pathSegments[index + 1]}`,
            href: `/products/${pathSegments[index + 1]}`,
          });
          breadcrumbs.push({ label: "Edit", href: currentPath });
        } else {
          breadcrumbs.push({
            label: `Product ${pathSegments[index + 1]}`,
            href: currentPath,
          });
        }
      } else if (segment === "categories") {
        if (pathSegments[index + 1]) {
          breadcrumbs.push({ label: "Categories", href: "/categories" });
          breadcrumbs.push({
            label:
              pathSegments[index + 1].charAt(0).toUpperCase() +
              pathSegments[index + 1].slice(1),
            href: currentPath,
          });
        } else {
          breadcrumbs.push({ label: "Categories", href: currentPath });
        }
      }
    });

    return breadcrumbs;
  };

  const breadcrumbs = items.length > 0 ? items : generateBreadcrumbs();

  if (breadcrumbs.length <= 1) return null;

  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb">
        {breadcrumbs.map((breadcrumb, index) => (
          <li
            key={index}
            className={`breadcrumb-item ${
              index === breadcrumbs.length - 1 ? "active" : ""
            }`}
          >
            {index === breadcrumbs.length - 1 ? (
              <span>{breadcrumb.label}</span>
            ) : (
              <Link to={breadcrumb.href}>{breadcrumb.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
