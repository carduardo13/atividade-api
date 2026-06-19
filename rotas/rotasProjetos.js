const { Router } = require("express")
const { getProjetos, getProjetoID,postProjetos,patchProjeto,deletProjeto } = require('../controladores/controllerProjetos')
const router = Router();


router.get('/', getProjetos);
router.get('/:id', getProjetoID);
router.post('/',postProjetos)
router.patch('/:id', patchProjeto);
router.delete('/:id', deletProjeto);

module.exports = router;