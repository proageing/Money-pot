-- CreateTable
CREATE TABLE "ManageAccessToken" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "consumedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "potId" TEXT NOT NULL,

    CONSTRAINT "ManageAccessToken_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ManageAccessToken_tokenHash_key" ON "ManageAccessToken"("tokenHash");

-- CreateIndex
CREATE INDEX "ManageAccessToken_potId_idx" ON "ManageAccessToken"("potId");

-- AddForeignKey
ALTER TABLE "ManageAccessToken" ADD CONSTRAINT "ManageAccessToken_potId_fkey" FOREIGN KEY ("potId") REFERENCES "Pot"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
