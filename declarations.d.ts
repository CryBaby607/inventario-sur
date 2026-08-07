// Type declarations for CSS modules and global CSS imports
declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}
